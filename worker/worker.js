// ClipsVi Worker — сценарий и отдельная озвучка
// Cloudflare Worker. Secret: GEMINI_API_KEY
// Optional vars: SCRIPT_MODEL, TTS_MODEL, ALLOWED_ORIGIN
const API="https://generativelanguage.googleapis.com/v1beta/models/";
const SCRIPT_MODELS=["gemini-3.8-flash","gemini-3.6-flash","gemini-3.5-flash-lite"];
const TTS_MODELS=["gemini-3.8-flash-tts","gemini-3.1-flash-tts-preview"];
const cors=env=>({"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json; charset=utf-8"});
const json=(data,status,env)=>new Response(JSON.stringify(data),{status,headers:cors(env)});
const text=d=>(d?.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("").trim();
async function requestGemini(models,body,env){
 let errors=[];
 for(const model of [...new Set(models.filter(Boolean))]){
  try{
   const r=await fetch(API+model+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},body:JSON.stringify(body),signal:AbortSignal.timeout(90000)});
   const d=await r.json().catch(()=>({}));
   if(r.ok)return {data:d,model};
   errors.push(model+" HTTP "+r.status+": "+(d.error?.message||"ошибка"));
   if([401,403].includes(r.status))break;
  }catch(e){errors.push(model+": "+String(e.message||e));}
 }
 throw new Error(errors.join(" | ")||"Gemini недоступен");
}
async function script(body,env){
 const prompt=String(body.prompt||"").trim();if(!prompt)throw new Error("Укажи тему видео");
 const seconds=Math.max(10,Math.min(180,Number(body.seconds)||30));
 const tone=String(body.tone||"живой и уверенный").slice(0,80);
 const background=String(body.background||"Синий градиент");
 const system="Ты сценарист коротких вертикальных видео и арт-директор. Напиши содержательный естественный сценарий на русском. Без приветствия, воды и выдуманных фактов. Разбей на короткие реплики. Не используй дефисы, тире и маркированные символы. Для каждой реплики выбери максимум ОДИН элемент из библиотеки ClipsVi: ui, infographic, icon, logo или none. Подбирай только реально подходящий элемент по конкретному смыслу реплики. visualKeyword должен содержать 1–3 конкретных ключевых слова на русском, а для иконок добавляй рядом распространённый английский синоним (например: смартфон smartphone, поиск search, график chart), чтобы найти точный элемент в каталоге. UI выбирай для упоминания конкретных приложений, экранов и интерфейсов. infographic — для чисел, сравнений, этапов и процессов. icon — только если смысл реплики можно точно обозначить подходящей иконкой. logo — только если прямо назван бренд. Если подходящего элемента нет, ставь none. Не выбирай случайные категории и не назначай элемент ради заполнения кадра. Верни JSON title и segments, массив объектов {text, visualType, visualKeyword}.";
 const result=await requestGemini([env.SCRIPT_MODEL,...SCRIPT_MODELS],{systemInstruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:"Тема: "+prompt+"\nТон: "+tone+"\nДлительность: "+seconds+" секунд. Ориентир — "+Math.round(seconds*2.4)+" слов. Фон библиотеки: "+background}]}],generationConfig:{responseMimeType:"application/json",responseSchema:{type:"OBJECT",properties:{title:{type:"STRING"},segments:{type:"ARRAY",items:{type:"OBJECT",properties:{text:{type:"STRING"},visualType:{type:"STRING",enum:["ui","infographic","icon","logo","none"]},visualKeyword:{type:"STRING"}},required:["text","visualType","visualKeyword"]}}},required:["title","segments"]},temperature:.8,maxOutputTokens:4096}},env);
 let out;try{out=JSON.parse(text(result.data));}catch{throw new Error("ИИ вернул некорректный сценарий");}
 const segments=(out.segments||[]).map(s=>({text:String(s.text||"").replace(/[—–−-]/g," ").replace(/\s+/g," ").trim(),visualType:["ui","infographic","icon","logo","none"].includes(s.visualType)?s.visualType:"none",visualKeyword:String(s.visualKeyword||"").slice(0,80)})).filter(s=>s.text).slice(0,80);
 if(!segments.length)throw new Error("ИИ не вернул реплики сценария");
 return {title:String(out.title||prompt).slice(0,120),segments,model:result.model};
}
async function tts(body,env){
 const value=String(body.text||"").trim().slice(0,12000);if(!value)throw new Error("Нет текста для озвучки");
 const result=await requestGemini([env.TTS_MODEL,...TTS_MODELS],{contents:[{role:"user",parts:[{text:value}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:String(body.voice||"Kore")}}}}},env);
 const audio=(result.data?.candidates?.[0]?.content?.parts||[]).find(p=>p.inlineData?.data)?.inlineData?.data;
 if(!audio)throw new Error("Модель не вернула аудио");
 return {audio,mimeType:"audio/pcm;rate=24000",sampleRate:24000,model:result.model};
}

async function align(body,env){
 const audio=String(body.audio||"").trim(),value=String(body.text||"").trim().slice(0,12000);
 if(!audio||!value)throw new Error("Для синхронизации нужны текст и аудио");
 const raw=Uint8Array.from(atob(audio),c=>c.charCodeAt(0));
 const wav=new Uint8Array(44+raw.length),view=new DataView(wav.buffer);
 const write=(o,s)=>{for(let i=0;i<s.length;i++)wav[o+i]=s.charCodeAt(i);};
 write(0,"RIFF");view.setUint32(4,36+raw.length,true);write(8,"WAVE");write(12,"fmt ");view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,1,true);view.setUint32(24,24000,true);view.setUint32(28,48000,true);view.setUint16(32,2,true);view.setUint16(34,16,true);write(36,"data");view.setUint32(40,raw.length,true);
 let binary="";for(let i=0;i<wav.length;i+=0x8000)binary+=String.fromCharCode(...wav.subarray(i,i+0x8000));
 const audioWav=btoa(binary),audioDuration=raw.length/48000;
 const prompt="Прослушай приложенное аудио и выполни forced alignment с данным точным текстом. Не переписывай и не исправляй текст. Верни каждое слово по порядку, включая короткие слова, отдельным элементом. Для каждого слова укажи start и end в секундах от начала аудио. Времена должны соответствовать реальному звучанию, не распределяй слова равномерно. Текст:\\n"+value+"\\nАудио длится примерно "+audioDuration.toFixed(2)+" секунды.";
 const alignmentSchema={
  type:"OBJECT",
  properties:{
   words:{
    type:"ARRAY",
    items:{
     type:"OBJECT",
     properties:{
      text:{type:"STRING"},
      start:{type:"NUMBER"},
      end:{type:"NUMBER"}
     },
     required:["text","start","end"]
    }
   }
  },
  required:["words"]
 };
 const result=await requestGemini(
  [env.ALIGN_MODEL,"gemini-3.8-flash","gemini-3.6-flash","gemini-3.5-flash-lite"],
  {
   contents:[{
    role:"user",
    parts:[
     {text:prompt},
     {inlineData:{mimeType:"audio/wav",data:audioWav}}
    ]
   }],
   generationConfig:{
    responseMimeType:"application/json",
    responseSchema:alignmentSchema,
    temperature:0,
    maxOutputTokens:8192
   }
  },
  env
 );
 let out;try{out=JSON.parse(text(result.data));}catch{throw new Error("Не удалось разобрать временные метки аудио");}
 const words=(out.words||[]).filter(w=>Number.isFinite(Number(w.start))&&Number.isFinite(Number(w.end))&&Number(w.end)>Number(w.start)).map(w=>({text:String(w.text||""),start:Math.max(0,Number(w.start)),end:Math.min(audioDuration,Number(w.end))}));
 if(!words.length)throw new Error("Модель не вернула временные метки слов");
 return {words,audioDuration,model:result.model};
}

export default {async fetch(request,env){
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors(env)});
 const path=new URL(request.url).pathname;
 if(path==="/health"&&request.method==="GET")return json({ok:true,service:"ClipsVi Worker",configured:!!env.GEMINI_API_KEY,endpoints:["/script","/tts","/align"]},200,env);
 if(!["/script","/tts","/align"].includes(path))return json({error:"Маршрут не найден"},404,env);
 if(request.method!=="POST")return json({error:"Нужен POST"},405,env);
 if(!env.GEMINI_API_KEY)return json({error:"В Cloudflare не задан Secret GEMINI_API_KEY"},500,env);
 try{const body=await request.json();return json(path==="/script"?await script(body,env):path==="/tts"?await tts(body,env):await align(body,env),200,env);}
 catch(e){return json({error:String(e.message||e).slice(0,1000)},502,env);}
}};
