// ClipsVi Worker — сценарий и отдельная озвучка
// Cloudflare Worker. Secret: GEMINI_API_KEY
// Optional vars: SCRIPT_MODEL, TTS_MODEL, ALLOWED_ORIGIN
const API="https://generativelanguage.googleapis.com/v1beta/models/";
const SCRIPT_MODELS=["gemini-3.8-flash","gemini-3.6-flash","gemini-3.5-flash-lite"];
const TTS_MODELS=["gemini-3.8-flash-tts","gemini-3.1-flash-tts-preview"];
const cors=env=>({"Access-Control-Allow-Origin":env.ALLOWED_ORIGIN||"*","Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/json; charset=utf-8"});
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
 const system="Ты сценарист коротких вертикальных видео. Напиши содержательный, естественный сценарий на русском. Без приветствия, воды и выдуманных фактов. Разбей на короткие реплики, подходящие для показа субтитрами. Верни только JSON с полями title и segments, где segments — массив объектов {text}.";
 const result=await requestGemini([env.SCRIPT_MODEL,...SCRIPT_MODELS],{systemInstruction:{parts:[{text:system}]},contents:[{role:"user",parts:[{text:"Тема: "+prompt+"\nТон: "+tone+"\nДлительность: "+seconds+" секунд. Ориентир — "+Math.round(seconds*2.4)+" слов. Фон библиотеки: "+background}]}],generationConfig:{responseMimeType:"application/json",responseSchema:{type:"OBJECT",properties:{title:{type:"STRING"},segments:{type:"ARRAY",items:{type:"OBJECT",properties:{text:{type:"STRING"}},required:["text"]}}},required:["title","segments"]},temperature:.8,maxOutputTokens:4096}},env);
 let out;try{out=JSON.parse(text(result.data));}catch{throw new Error("ИИ вернул некорректный сценарий");}
 const segments=(out.segments||[]).map(s=>String(s.text||"").trim()).filter(Boolean).slice(0,80);
 if(!segments.length)throw new Error("ИИ не вернул реплики сценария");
 return {title:String(out.title||prompt).slice(0,120),segments,model:result.model};
}
async function tts(body,env){
 const value=String(body.text||"").trim().slice(0,12000);if(!value)throw new Error("Нет текста для озвучки");
 const result=await requestGemini([env.TTS_MODEL,...TTS_MODELS],{contents:[{role:"user",parts:[{text:"Прочитай естественно, выразительно и без добавлений: "+value}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:String(body.voice||"Kore")}}}}},env);
 const audio=(result.data?.candidates?.[0]?.content?.parts||[]).find(p=>p.inlineData?.data)?.inlineData?.data;
 if(!audio)throw new Error("Модель не вернула аудио");
 return {audio,mimeType:"audio/pcm;rate=24000",sampleRate:24000,model:result.model};
}
export default {async fetch(request,env){
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors(env)});
 const path=new URL(request.url).pathname;
 if(path==="/health"&&request.method==="GET")return json({ok:true,service:"ClipsVi Worker",configured:!!env.GEMINI_API_KEY,endpoints:["/script","/tts"]},200,env);
 if(!["/script","/tts"].includes(path))return json({error:"Маршрут не найден"},404,env);
 if(request.method!=="POST")return json({error:"Нужен POST"},405,env);
 if(!env.GEMINI_API_KEY)return json({error:"В Cloudflare не задан Secret GEMINI_API_KEY"},500,env);
 try{const body=await request.json();return json(path==="/script"?await script(body,env):await tts(body,env),200,env);}
 catch(e){return json({error:String(e.message||e).slice(0,1000)},502,env);}
}};
