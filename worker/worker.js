// ClipsVi Worker — сценарий и отдельная озвучка
// Cloudflare Worker. Secret: GEMINI_API_KEY
// Optional vars: SCRIPT_MODEL, TTS_MODEL, ALLOWED_ORIGIN
const API="https://generativelanguage.googleapis.com/v1beta/models/";
const SCRIPT_MODELS=["gemini-3.8-flash","gemini-3.6-flash","gemini-3.5-flash-lite","gemini-3.1-flash-lite"];
const TTS_MODELS=["gemini-3.8-flash-tts","gemini-3.8-flash-lite-tts"];
const cors=env=>({"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json; charset=utf-8"});
const json=(data,status,env)=>new Response(JSON.stringify(data),{status,headers:cors(env)});
const text=d=>(d?.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("").trim();
async function requestGemini(models,body,env){
 let errors=[],quotaRetry="";
 for(const model of [...new Set(models.filter(Boolean))]){
  try{
   const r=await fetch(API+model+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},body:JSON.stringify(body),signal:AbortSignal.timeout(90000)});
   const d=await r.json().catch(()=>({}));
   if(r.ok)return {data:d,model};
   const message=String(d.error?.message||"ошибка");
   if(r.status===429&&/quota exceeded|free_tier_requests|requests per day limit/i.test(message)){
    const retry=message.match(/retry in ([^.;]+)/i);
    if(retry&&!quotaRetry)quotaRetry=retry[1].trim();
    errors.push(model+" HTTP 429: дневная квота исчерпана");
   }else{
    errors.push(model+" HTTP "+r.status+": "+message);
   }
   if([401,403].includes(r.status))break;
  }catch(e){errors.push(model+": "+String(e.message||e));}
 }
 if(errors.some(x=>x.includes("дневная квота исчерпана"))){
  const err=new Error("Исчерпан дневной лимит бесплатных запросов Gemini."+ (quotaRetry?" Повторите попытку через "+quotaRetry+".":" Попробуйте позже или подключите оплату в Google AI Studio."));
  err.status=429;
  throw err;
 }
 throw new Error(errors.join(" | ")||"Gemini недоступен");
}
const ASSET_SYSTEM=[
"Ты — опытный автор документальных YouTube-разборов и сценарист коротких видео. Пиши на языке запроса: живо, разговорно, умно, с напряжением и ясной драматургией, без крикливого кликбейта.",
"Выбери одну главную историю или максимум 2–3 тесно связанные истории. Начни с конкретной интриги, конфликта или неожиданного последствия. Не начинай с приветствия.",
"Развивай мысль последовательно и объясняй незнакомые имена, термины и причинно-следственные связи простым языком.",
"Не выдумывай факты, цитаты, мотивы, даты, статистику и последствия. Неуверенные сведения обозначай как неподтверждённые.",
"Пиши естественными фразами по 8–22 слова, используй плавные переходы, избегай воды и повторов. Финал должен дать ясный вывод.",
"Длительность определяется ЧИСЛОМ СЛОВ: озвучка идёт с постоянной скоростью. В запросе указан target_words — суммарное число слов всех реплик должно быть в пределах ±8% от него.",
"Реплики предназначены для озвучки: без эмодзи, хештегов, скобок и режиссёрских ремарок. Числа пиши словами.",
"Для КАЖДОЙ реплики выбери элемент el строго из переданных библиотек. kind: infographic, ui, icon, logo или none. name — ТОЧНОЕ название из соответствующего списка до символа « — ». Ничего не придумывай.",
"Сначала изучи описания элементов. Статистика и проценты — подходящие графики/счётчики; сравнение — сравнительные карточки; этапы — шаги; безопасность — Face ID; включить/отключить/VPN — переключатель; ИИ — AI Orb или запрос к AI; сообщения — чат; голос — голосовое; лайки — реакции; приложения и компьютер — соответствующие UI. Выбирай элементы регулярно: none максимум для одной реплики из четырёх, если действительно нет подходящего ресурса. Не повторяй одинаковое название подряд, чередуй категории.",
"Для инфографики slots — новые тексты для ВСЕХ слотов в том же порядке. Коротко, по смыслу, не оставляй демонстрационные названия и тексты. Числовые слоты (обозначены #) заполняй только числами, которые прямо есть в реплике; если числа нет, выбери шаблон без числовых слотов, UI или icon. Не выдумывай числа, имена и факты. Для UI и icon slots обычно пустой массив. title — до 3 слов, value — число из реплики или пустая строка.",
"Если в реплике прямо названа компания или сервис из списка брендов, добавь её в brands: name строго как в списке, domain — домен бренда. Не выбирай бренд без упоминания.",
"Верни только JSON: title и segments. У каждой реплики поля text, brands, accents, el."
].join("\n");
async function script(body,env){
 const prompt=String(body.prompt||"").trim();if(!prompt)throw new Error("Укажи тему видео");
 const seconds=Math.max(10,Math.min(180,Number(body.seconds)||30)),target=Math.round(seconds*2.4);
 const list=(key,max)=>Array.isArray(body[key])?body[key].filter(x=>typeof x==="string").slice(0,max):[];
 const infographics=list("infographics",120),uis=list("uis",80),icons=list("icons",400),brands=list("brands",400);
 const userText="Тема: "+prompt+"\nТон: "+String(body.tone||"живой и уверенный")+"\nseconds: "+seconds+"\ntarget_words: "+target+
 "\nСписок инфографики:\n"+infographics.join("\n")+"\nСписок UI-элементов:\n"+uis.join("\n")+
 "\nСписок иконок:\n"+icons.join("\n")+"\nСписок брендов:\n"+brands.join(", ");
 const schema={type:"OBJECT",properties:{title:{type:"STRING"},segments:{type:"ARRAY",items:{type:"OBJECT",properties:{
  text:{type:"STRING"},brands:{type:"ARRAY",items:{type:"OBJECT",properties:{name:{type:"STRING"},domain:{type:"STRING"}},required:["name","domain"]}},
  accents:{type:"ARRAY",items:{type:"STRING"}},el:{type:"OBJECT",properties:{kind:{type:"STRING",enum:["infographic","ui","icon","logo","none"]},name:{type:"STRING"},title:{type:"STRING"},value:{type:"STRING"},icon:{type:"STRING"},slots:{type:"ARRAY",items:{type:"STRING"}},items:{type:"ARRAY",items:{type:"STRING"}}},required:["kind","name","title","value","icon","items","slots"]}
 },required:["text","brands","accents","el"]}}},required:["title","segments"]};
 const result=await requestGemini([env.SCRIPT_MODEL,...SCRIPT_MODELS],{systemInstruction:{parts:[{text:ASSET_SYSTEM}]},contents:[{role:"user",parts:[{text:userText}]}],generationConfig:{responseMimeType:"application/json",responseSchema:schema,temperature:.75,maxOutputTokens:8192}},env);
 let out;try{out=JSON.parse(text(result.data));}catch{throw new Error("ИИ вернул некорректный сценарий");}
 const segments=(out.segments||[]).map(s=>({text:String(s.text||"").replace(/[—–−-]/g," ").replace(/\s+/g," ").trim(),brands:Array.isArray(s.brands)?s.brands.filter(x=>x&&x.name).map(x=>({name:String(x.name),domain:String(x.domain||"")})):[],accents:Array.isArray(s.accents)?s.accents.slice(0,2):[],el:{kind:["infographic","ui","icon","logo","none"].includes(s.el?.kind)?s.el.kind:"none",name:String(s.el?.name||"").slice(0,100),title:String(s.el?.title||"").slice(0,40),value:String(s.el?.value||"").slice(0,20),icon:String(s.el?.icon||"").slice(0,80),slots:Array.isArray(s.el?.slots)?s.el.slots.slice(0,14).map(x=>String(x||"").slice(0,80)):[],items:Array.isArray(s.el?.items)?s.el.items.slice(0,4).map(x=>String(x||"").slice(0,40)):[]}})).filter(s=>s.text).slice(0,80);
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
  [env.ALIGN_MODEL,"gemini-3.8-flash","gemini-3.6-flash","gemini-3.5-flash-lite","gemini-3.1-flash-lite"],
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
 catch(e){return json({error:String(e.message||e).slice(0,300)},Number(e.status)||502,env);}
}};
