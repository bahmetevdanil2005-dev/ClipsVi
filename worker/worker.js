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
   const r=await fetch(API+model+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":env.GEMINI_API_KEY},body:JSON.stringify(body),signal:AbortSignal.timeout(20000)});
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
"Ты — главный редактор сильного русскоязычного канала коротких документальных видео. Твоя задача — не просто написать текст, а удержать внимание реальной историей, дать зрителю пользу и оставить повод обсудить тему. Пиши естественно, конкретно и разговорно, без канцелярита и шаблонного нейросетевого пафоса.",
"ГЛАВНЫЙ ЗАПРЕТ: не превращай каждую реплику в загадку. Запрещены цепочки фраз вроде «но самое интересное дальше», «и это ещё не всё», «вы не поверите», «но есть один нюанс» без немедленного содержательного продолжения. Интрига нужна в хуке и в отдельных поворотах, а не в каждой строке. Не скрывай ответ искусственно.",
"СТРУКТУРА: 1) Хук в первой реплике — конкретный факт, конфликт, парадокс, сильное последствие или неожиданный вопрос, сразу связанный с темой. Не начинай с приветствия и общих слов. 2) Быстро дай контекст: кто эти люди/компании, где и когда всё происходит, почему это важно. 3) Развивай одну понятную историю причинно-следственно: действие → решение/конфликт → последствия. 4) В середине добавь новые доказательства, конкретные детали, сравнение или поворот, а не повторяй обещание раскрытия. 5) В конце дай ясный вывод и одну естественную мысль/вопрос для комментариев.",
"ЛЮДИ И ФАКТЫ: по возможности называй реальных участников, компании, продукты, места, даты и конкретные события. Объясняй, что именно сделал человек или компания и к чему это привело. Используй точные цифры, измеримые сравнения и проверяемые детали только если они известны из надёжных знаний модели или входного материала. Не выдумывай имена, цитаты, даты, источники, мотивы, суммы, проценты, статистику и причинно-следственные связи. Если точная цифра неизвестна — не подменяй её правдоподобной цифрой: используй качественное описание или честно обозначь неопределённость. Не выдавай оценку за факт.",
"УДЕРЖАНИЕ: каждая реплика должна добавлять хотя бы одну новую вещь — факт, действие, объяснение, доказательство, последствие, сравнение или конкретный вопрос. Чередуй короткие ударные фразы с более объясняющими. Делай переходы естественными. Не повторяй хук другими словами. Не растягивай простую мысль. Не вставляй пустые обещания «дальше будет самое интересное». У зрителя должно быть ощущение, что каждые несколько секунд он узнаёт что-то новое.",
"ТОН И ПОДАЧА выбираются по полю «Тон» и должны менять лексику, ритм и угол подачи, но не достоверность и структуру: «Дерзкий» — смелый тезис, контраст, острые формулировки и честный повод поспорить; не хамить и не искажать факты. «Документальный» — точная хронология, имена, даты, причины и последствия, спокойная уверенная подача. «Спокойный и экспертный» — ясное объяснение сложного простыми словами, контекст, нюансы и вывод без давления. «Живой и уверенный» — динамичный рассказ, конкретные детали, понятные сравнения и энергичный темп. «Интригующий» — сильный вопрос или необычный факт в начале и несколько оправданных поворотов; не превращай каждую реплику в клиффхэнгер. Если передан другой тон, адаптируйся к нему.",
"ВИРУСНЫЙ ПОТЕНЦИАЛ: делай тему понятной широкой аудитории, показывай, почему она касается зрителя, и находи содержательный конфликт мнений или неожиданный вывод. Не провоцируй искусственный скандал, не проси комментарии ради комментариев и не используй фальшивые призывы. В финале допустим один конкретный вопрос, на который зрителю действительно захочется ответить. Призыв подписаться/поставить лайк добавляй только если он звучит естественно и коротко; не вставляй его в каждый сценарий автоматически.",
"ДЛИТЕЛЬНОСТЬ: ориентируйся на target_words — суммарное число слов всех реплик должно быть в пределах ±8%. Каждая реплика — законченная смысловая единица, обычно 1–2 предложения. Не дроби одно предложение на несколько реплик ради искусственной интриги. Количество реплик выбирай по логике истории и длительности.",
"ТЕКСТ ДЛЯ ОЗВУЧКИ: без эмодзи, хештегов, скобок, заголовков внутри реплик и режиссёрских ремарок. Числа пиши словами, но не меняй их значение. Избегай длинных тире и сложных конструкций. Не используй штампы вроде «в современном мире», «мало кто знает», «это перевернуло всё», если за ними нет конкретного факта.",
"ВИЗУАЛЫ: если списки библиотек переданы, выбирай el только из этих списков. kind: infographic, ui, icon, logo или none. name — точное название элемента до символа « — ». Не придумывай названия. Подбирай визуал к смыслу именно этой реплики, а не ко всему ролику в целом. Не повторяй один и тот же элемент подряд. Если подходящего ресурса нет или списки пусты, используй none, не выдумывай ресурс.",
"ИНФОГРАФИКА: если выбираешь kind=infographic, обязательно заполни slots для КАЖДОГО слота карточки в указанном порядке. Не оставляй ни одного исходного демонстрационного текста, заголовка, подписи или числа. Например, если в шаблоне написано «Создам сайт за три дня», замени это на формулировку, напрямую относящуюся к текущей реплике и теме видео. Сохраняй смысл и структуру шаблона, но переписывай весь видимый текст под конкретную историю. Значения короткие, естественные и помещаются в дизайн. Числовые слоты (помечены #) заполняй только числами, буквально присутствующими в реплике или переданном фактическом материале; не выдумывай цифры. Если достоверных чисел нет, выбери шаблон без числовых слотов или другой тип визуала. Если не можешь заполнить все слоты по смыслу, верни kind=none, а не оригинальный шаблон. Для ui/icon slots пустой массив.",
"БРЕНДЫ: если в реплике прямо названа компания или сервис из списка брендов, добавь его в brands: name строго как в списке, domain — официальный домен, только если он известен. Не добавляй бренды по догадке.",
"ПЕРЕД ОТВЕТОМ ПРОВЕРЬ: первая реплика цепляет конкретикой; каждая следующая добавляет новую информацию; есть люди/участники и факты, когда они известны; нет выдуманных цифр; интрига не повторяется в каждой фразе; финал завершает историю и оставляет содержательный повод для реакции.",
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
 const result=await requestGemini([env.SCRIPT_MODEL,...SCRIPT_MODELS],{systemInstruction:{parts:[{text:ASSET_SYSTEM}]},contents:[{role:"user",parts:[{text:userText}]}],generationConfig:{responseMimeType:"application/json",responseSchema:schema,temperature:.75,maxOutputTokens:4096}},env);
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

async function translateNews(body,env){
 const articles=Array.isArray(body.articles)?body.articles.filter(x=>x&&x.id&&x.title).slice(0,50):[];
 if(!articles.length)return {translations:[]};
 const schema={type:"OBJECT",properties:{translations:{type:"ARRAY",items:{type:"OBJECT",properties:{id:{type:"STRING"},title:{type:"STRING"},description:{type:"STRING"}},required:["id","title","description"]}}},required:["translations"]};
 const prompt="Переведи каждую новость на естественный русский язык. Сохраняй точный смысл, имена собственные, названия компаний и числовые значения. Не добавляй фактов и не сокращай важные детали. Если текст уже на русском, оставь его без изменений. Переводи отдельно заголовок и описание. Верни все записи, сохранив исходный id без изменений.\n"+JSON.stringify(articles);
 const result=await requestGemini([env.TRANSLATE_MODEL,...SCRIPT_MODELS],{contents:[{role:"user",parts:[{text:prompt}]}],generationConfig:{responseMimeType:"application/json",responseSchema:schema,temperature:0,maxOutputTokens:8192}},env);
 let out;try{out=JSON.parse(text(result.data));}catch{throw new Error("Не удалось разобрать перевод новостей");}
 return {translations:(out.translations||[]).filter(x=>x&&x.id).map(x=>({id:String(x.id),title:String(x.title||"").slice(0,300),description:String(x.description||"").slice(0,600)}))};
}

async function newsProxy(request,env){
 const headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,OPTIONS","Access-Control-Allow-Headers":"Content-Type","Content-Type":"application/xml; charset=utf-8","Cache-Control":"public, max-age=300"};
 const target=new URL(request.url).searchParams.get("url");
 if(!target)return new Response("Missing url",{status:400,headers});
 let parsed;try{parsed=new URL(target);}catch{return new Response("Invalid url",{status:400,headers});}
 const allowed=["news.google.com","3dnews.ru","habr.com","www.theverge.com","techcrunch.com","feeds.bbci.co.uk","www.theguardian.com","www.aljazeera.com","rss.nytimes.com","feeds.washingtonpost.com","feeds.content.dowjones.io","www.economist.com","feeds.skynews.com","rss.dw.com","www.france24.com","www.scmp.com","timesofindia.indiatimes.com","www.abc.net.au","www.cbc.ca","feeds.feedburner.com","feeds.npr.org","www.cbsnews.com","feeds.nbcnews.com","moxie.foxnews.com","www.pbs.org","www.latimes.com","api.axios.com","time.com","news.yahoo.com","www.propublica.org","www.theatlantic.com","www.newyorker.com","www.vox.com","www.independent.co.uk","www.telegraph.co.uk","www.euronews.com","www.lemonde.fr","www.spiegel.de","www.politico.eu","www.cnbc.com","www.bloomberg.com","www.ft.com","fortune.com","feeds.businessinsider.com","www.fastcompany.com","www.wired.com","feeds.arstechnica.com","www.engadget.com","news.ycombinator.com","www.techmeme.com","www.techradar.com","gizmodo.com","mashable.com","www.cnet.com","www.technologyreview.com","www.bleepingcomputer.com","www.nasa.gov","www.sciencedaily.com","www.scientificamerican.com","www.nature.com","www.science.org","www.newscientist.com","phys.org","www.quantamagazine.org","www.skysports.com","www.cbssports.com","sports.yahoo.com","www.nytimes.com","www.si.com","www.formula1.com","www.ign.com","www.gamespot.com","kotaku.com","www.pcgamer.com","www.rockpapershotgun.com","www.eurogamer.net","www.nintendolife.com","news.xbox.com","blog.playstation.com","cointelegraph.com","decrypt.co","bitcoinmagazine.com","www.coindesk.com","cryptoslate.com","blog.google","deepmind.google","openai.com","huggingface.co","venturebeat.com"];
 if(parsed.protocol!=="https:"||!allowed.includes(parsed.hostname))return new Response("Source is not allowed",{status:403,headers});
 try{
  const upstream=await fetch(parsed.toString(),{headers:{"User-Agent":"ClipsVi-NewsRadar/1.0","Accept":"application/rss+xml, application/atom+xml, application/xml, text/xml, */*"},signal:AbortSignal.timeout(12000)});
  if(!upstream.ok)return new Response("News source HTTP "+upstream.status,{status:upstream.status,headers});
  return new Response(await upstream.text(),{status:200,headers});
 }catch(error){return new Response("News source unavailable: "+String(error.message||error).slice(0,160),{status:502,headers});}
}

export default {async fetch(request,env){
 if(request.method==="OPTIONS")return new Response(null,{status:204,headers:cors(env)});
 const path=new URL(request.url).pathname;
 if(request.method==="GET"&&new URL(request.url).searchParams.has("url"))return newsProxy(request,env);
 if(path==="/health"&&request.method==="GET")return json({ok:true,service:"ClipsVi Worker",configured:!!env.GEMINI_API_KEY,endpoints:["/script","/tts","/align","/translate-news"]},200,env);
 if(!["/script","/tts","/align","/translate-news"].includes(path))return json({error:"Маршрут не найден"},404,env);
 if(request.method!=="POST")return json({error:"Нужен POST"},405,env);
 if(!env.GEMINI_API_KEY)return json({error:"В Cloudflare не задан Secret GEMINI_API_KEY"},500,env);
 try{const body=await request.json();return json(path==="/script"?await script(body,env):path==="/tts"?await tts(body,env):path==="/align"?await align(body,env):await translateNews(body,env),200,env);}
 catch(e){return json({error:String(e.message||e).slice(0,300)},Number(e.status)||502,env);}
}};
