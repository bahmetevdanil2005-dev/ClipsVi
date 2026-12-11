import '../components/motion-backgrounds.js';
const WORKER_URL="https://video-radar-api.bahmetevdanil2005.workers.dev";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function wav(b64){const s=atob(b64),d=new Uint8Array(s.length);for(let i=0;i<s.length;i++)d[i]=s.charCodeAt(i);const b=new ArrayBuffer(44+d.length),v=new DataView(b),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));};w(0,"RIFF");v.setUint32(4,36+d.length,true);w(8,"WAVE");w(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,24000,true);v.setUint32(28,48000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,d.length,true);new Uint8Array(b,44).set(d);return new Blob([b],{type:"audio/wav"});}
const choose=(n)=>Math.floor(Math.random()*n);
export function render(){
 const root=document.createElement("section");root.className="view create-view";
 root.innerHTML=`<div class="create-heading"><div><p class="view-eyebrow">03 / CREATION</p><h1 class="view-title">Создать<span style="color:var(--accent)">.</span></h1><p class="view-description">Сценарий, оформление и сборка видео — прямо в ClipsVi.</p></div><span class="create-status">ГОТОВ К РАБОТЕ</span></div>
 <div class="create-layout"><div class="create-controls">
 <label class="create-label">ТЕМА ВИДЕО<textarea data-prompt rows="3" placeholder="Например: как один стартап изменил рынок музыки"></textarea></label>
 <div class="create-two"><label class="create-label">Длительность<select data-seconds><option value="15">15 секунд</option><option value="30" selected>30 секунд</option><option value="45">45 секунд</option><option value="60">60 секунд</option><option value="90">90 секунд</option></select></label><label class="create-label">Формат<select data-format><option value="9:16">Вертикальное 9:16</option><option value="16:9">Горизонтальное 16:9</option><option value="1:1">Квадратное 1:1</option></select></label></div>
 <label class="create-label">Тон<select data-tone><option>Живой и уверенный</option><option>Документальный</option><option>Дерзкий</option><option>Спокойный и экспертный</option><option>Интригующий</option></select></label>
 <div class="create-library-info"><span>Оформление</span><b data-library>Автоматический подбор из библиотеки</b><small>Фоны и стиль субтитров подбираются автоматически для каждой сцены.</small></div>
 <button class="create-primary" data-script>Создать сценарий <span>→</span></button><button class="create-secondary" data-voice disabled>Сгенерировать озвучку отдельно</button><button class="create-secondary" data-video disabled>Собрать и скачать видео</button><p class="create-message" data-msg>Укажи тему, чтобы начать.</p></div>
 <div class="create-preview-column"><div class="create-preview"><canvas data-canvas width="720" height="1280"></canvas><div class="create-player" data-player><button type="button" data-play aria-label="Воспроизвести">▶</button><input data-seek type="range" min="0" max="1000" value="0" aria-label="Позиция видео"><span data-time>00:00 / 00:00</span></div></div><div class="create-script"><div class="create-script-head"><b>Сценарий</b><span data-count>Пока пусто</span></div><div data-segments class="create-segments"><p>Здесь появятся реплики.</p></div></div></div></div>
 <div class="scene-editor-modal" data-editor hidden><div class="scene-editor-backdrop" data-editor-close></div><section class="scene-editor-dialog" role="dialog" aria-modal="true" aria-label="Настройка сцены"><header><div><small>НАСТРОЙКА СЦЕНЫ</small><h2 data-editor-title>Оформление сцены</h2></div><button type="button" data-editor-close aria-label="Закрыть">×</button></header><nav class="scene-editor-tabs"><button data-tab="backgrounds" class="is-active">Фон</button><button data-tab="subtitles">Субтитры</button><button data-tab="accents">Акцент</button><button data-tab="visuals">Инфографика / UI</button></nav><div class="scene-editor-body"><div class="scene-editor-live"><canvas data-editor-canvas width="360" height="640"></canvas><p>Предпросмотр выбранного оформления</p></div><div class="scene-editor-library" data-editor-grid></div></div><footer><span data-editor-status>Выбери элемент из библиотеки</span><button type="button" data-editor-apply>Применить к сцене</button></footer></section></div>`;
 const $=s=>root.querySelector(s),canvas=$("[data-canvas]"),ctx=canvas.getContext("2d",{alpha:true});
 let result=null,audioUrl=null,voiceBlob=null,playTimer=0,playing=false,position=0,duration=30,scenes=[],bgStates=new Map(),lastFrame=0,editingScene=-1,editorChoice=null,editorTab="backgrounds";
 const say=(t,err=false)=>{$("[data-msg]").textContent=t;$("[data-msg]").classList.toggle("is-error",err);};

 const libraryFrame=document.createElement("iframe");libraryFrame.setAttribute("aria-hidden","true");libraryFrame.tabIndex=-1;libraryFrame.style.cssText="position:fixed;left:-10000px;top:0;width:1200px;height:900px;opacity:0;pointer-events:none;border:0";libraryFrame.src=new URL("../../../infographic-reference.html",import.meta.url).href;document.body.appendChild(libraryFrame);
 const libraryReady=new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error("Не удалось загрузить библиотеку визуалов.")),12000);libraryFrame.addEventListener("load",()=>{clearTimeout(timer);const lib=libraryFrame.contentWindow?.clipviInfographicLibrary;if(!lib?.templates?.length){reject(Error("Библиотека визуалов не найдена."));return;}window.__clipsviVisualLibrary=lib;resolve(lib);},{once:true});});
 function makeLibraryImage(template,lib){const width=720,height=450;const safeCss=(lib.css+"\n.stage{background:transparent!important;border:0!important;box-shadow:none!important}.c{background:transparent!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");const markup='<div xmlns="http://www.w3.org/1999/xhtml" class="stage" style="--h:'+template.h+';width:'+width+'px;height:'+height+'px;aspect-ratio:16/10;display:grid;place-items:center;overflow:hidden;background:transparent"><style>'+safeCss+'</style>'+template.html+'</div>';const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'"><foreignObject width="100%" height="100%">'+markup+'</foreignObject></svg>';const img=new Image();const objectUrl=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));img.onload=()=>{URL.revokeObjectURL(objectUrl);if(root.isConnected&&result&&scenes.length)drawAt(position);};img.onerror=()=>URL.revokeObjectURL(objectUrl);img.src=objectUrl;return img;}
 function selectLibraryVisual(scene,index,lib){
  const text=scene.text.toLowerCase(),templates=lib.templates;
  const rules=[
   [/(сравн|до и после|раньше|теперь|\bvs\b)/i,/До \/ После|VS сравнение/],
   [/(процент|%|рост|сниз|увелич|доля|выруч|доход|статист|цифр|числ|показател)/i,/Столбцы роста|Линия тренда|Рост %|Кольцо прогресса|Счётчик|Круговая доля/],
   [/(деньги|рубл|цена|стоим|оплат|бюджет|плат[её]ж|покупк)/i,/Цена со скидкой|Платёжная карта|Операции/],
   [/(время|год|месяц|день|час|секунд|дедлайн|срок)/i,/Таймер подробный|Таймер/],
   [/(приложен|сервис|сайт|браузер|интерфейс|кнопк|экран|настройк|смартфон|телефон|платформ|аккаунт|поиск)/i,/Поиск в браузере|Уведомление|Запрос к AI/],
   [/(этап|шаг|процесс|запуск|разработ|план|путь|задач)/i,/Дорожная карта|Шаги|Статус этапов|Чек-лист/],
   [/(отзыв|оценк|рейтинг|клиент|пользоват|лайк|подписчик)/i,/Рейтинг|Отзыв|Лайки/],
   [/(сообщен|чат|телеграм|письм|уведомлен)/i,/Уведомление|Запрос к AI/]
  ];
  let match=null;
  for(const rule of rules){if(rule[0].test(text)){match=rule[1];break;}}
  const pool=match?templates.filter(t=>match.test(t.name)):templates.filter(t=>/Знаете ли вы|Пункты|Уведомление|Шаги/.test(t.name));
  const template=(pool.length?pool:templates)[index%(pool.length||templates.length)];
  scene.libraryImage=makeLibraryImage(template,lib);
  scene.libraryName=template.name;
 }
 const selectedBg=()=>localStorage.getItem("clipsvi-selected-background");
 const selectedSub=()=>Math.max(1,Math.min(8,Number(localStorage.getItem("clipsvi-selected-subtitle")||choose(8)+1)));
 function resize(){const fmt=$("[data-format]").value.split(":").map(Number);canvas.width=fmt[0]>fmt[1]?1280:fmt[0]===fmt[1]?900:720;canvas.height=fmt[0]>fmt[1]?720:fmt[0]===fmt[1]?900:1280;bgStates.clear();}
 function buildScenes(){const api=window.ClipViMotionBackgrounds;const count=api?.count||25;const saved=selectedBg();const chosen=saved===null?null:Number(saved);const pool=Array.from({length:count},(_,i)=>i+14);for(let i=pool.length-1;i>0;i--){const j=choose(i+1);[pool[i],pool[j]]=[pool[j],pool[i]];}return result.segments.map((seg,i)=>{const text=seg.text.toLowerCase();let visual="icon",glyph="✦",title="КЛЮЧЕВАЯ МЫСЛЬ",value="",detail="";if(/(процент|%|рост|сниз|увелич|доля|выруч|доход|миллион|тысяч|числ|статист|в\s*\d)/i.test(text)){visual="infographic";glyph="↗";title="ЦИФРЫ И ФАКТЫ";const m=text.match(/\d+[.,]?\d*\s*%?/);value=m?m[0]:"+24%";detail="показатель из сценария";}else if(/(приложен|сервис|сайт|интерфейс|нажми|кнопк|экран|настройк|смартфон|телефон|платформ|аккаунт)/i.test(text)){visual="ui";glyph="▣";title="ЦИФРОВОЙ ИНТЕРФЕЙС";}else if(/(время|год|месяц|день|час|секунд)/i.test(text)){glyph="◷";}else if(/(деньги|рубл|цена|стоим|оплат|бюджет)/i.test(text)){glyph="₽";}else if(/(идея|создал|изобрел|инновац|нейросет|искусственн)/i.test(text)){glyph="✦";}else if(/(безопас|защит|парол|данн)/i.test(text)){glyph="⌑";}else if(/(видео|ролик|съемк|монтаж)/i.test(text)){glyph="▶";}return({text:seg.text,visual,glyph,title,value,detail,bg:i===0&&chosen!==null&&chosen>=14&&chosen<39?chosen:pool[(i+(chosen!==null&&chosen>=14?1:0))%pool.length],sub:selectedSub()});});}
 function background(scene,t){const api=window.ClipViMotionBackgrounds,w=canvas.width,h=canvas.height;ctx.fillStyle="#edf3fc";ctx.fillRect(0,0,w,h);if(api&&scene.bg>=14){const idx=scene.bg-14,key=idx+":"+w+":"+h;let state=bgStates.get(key);try{if(!state){state=api.init(idx,w,h);bgStates.set(key,state);}ctx.save();ctx.translate(w/2,h/2);ctx.scale(1.55,1.55);ctx.translate(-w/2,-h/2);api.draw(idx,ctx,w,h,t,.033,state);ctx.restore();}catch(err){ctx.restore?.();bgStates.delete(key);ctx.save();ctx.fillStyle="#edf3fc";ctx.fillRect(0,0,w,h);ctx.restore();const fallback=(t*.45+idx*.7);ctx.save();ctx.strokeStyle="rgba(37,99,235,.24)";ctx.lineWidth=2;for(let n=0;n<18;n++){const a=n*.7+fallback,r=(n%9)/9*Math.max(w,h)*.55;ctx.beginPath();ctx.arc(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r,3+n%3,0,Math.PI*2);ctx.stroke();}ctx.restore();}}else{ctx.save();ctx.strokeStyle="rgba(37,99,235,.3)";ctx.lineWidth=2;for(let n=0;n<30;n++){const a=n*2.399+t*.2,r=(n%9)/9*Math.max(w,h)*.65;ctx.beginPath();ctx.arc(w/2+Math.cos(a)*r,h/2+Math.sin(a)*r,3+n%4,0,Math.PI*2);ctx.stroke();}ctx.restore();}}
 const subtitleStop=new Set("это этот эта эти того что чтобы если когда также очень один одна одно они она оно его её их для при как или но уже еще ещё где всех всего быть был была были есть нет можно нужно такой такая такие потому после перед между через будет будут".split(" "));
 const easeOut=t=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3);
 function makeSceneSubtitle(scene,index){
  const raw=String(scene.text);
  const marked=[...raw.matchAll(/\[([^\]]+)\]/g)].flatMap(m=>m[1].trim().toLocaleUpperCase("ru-RU").replace(/[^\p{L}\p{N}\s—-]/gu,"").split(/\s+/u)).filter(Boolean);
  const clean=raw.replace(/\[([^\]]+)\]/g,"$1");
  const words=clean.toLocaleUpperCase("ru-RU").replace(/[^\p{L}\p{N}\s—-]/gu,"").trim().split(/\s+/u).filter(Boolean);
  const keywords=[];
  if(marked.length){let cursor=0;for(const target of marked){const found=words.findIndex((w,i)=>i>=cursor&&w===target);if(found>=0){keywords.push(found);cursor=found+1;}}}
  if(!keywords.length){const candidates=words.map((word,i)=>({word,i})).filter(x=>x.word.length>3&&!subtitleStop.has(x.word.toLowerCase())&&!/^\d/.test(x.word));keywords.push((candidates.sort((a,b)=>b.word.length-a.word.length)[0]||{i:0}).i);}
  scene.subtitle={words,keywords,preset:scene.subtitle?.preset||index%8+1,accent:scene.subtitle?.accent||index%11+1};
 }
 function drawSubtitle(scene,localSeconds){
  const data=scene.subtitle;if(!data?.words?.length)return;
  const w=canvas.width,h=canvas.height,scale=w/720;
  const fontSize=Math.max(30,Math.min(66*scale,w*.092,h*.052));
  const gap=fontSize*.34,sceneDuration=duration/scenes.length;
  const wordDuration=sceneDuration/data.words.length;
  const wordIndex=Math.min(data.words.length-1,Math.floor(Math.max(0,localSeconds)/wordDuration));
  const word=data.words[wordIndex];
  const progress=easeOut((localSeconds-wordIndex*wordDuration)/Math.min(.13,wordDuration*.45));
  const accent=data.accent;
  ctx.save();ctx.textAlign="center";ctx.textBaseline="middle";
  ctx.font="900 "+fontSize+"px Montserrat,Arial,sans-serif";
  const textWidth=ctx.measureText(word).width;
  const x=w/2,y=h*.79,pad=fontSize*.18;
  const navy="#102b55",deep="#0a1d3b",mid="#234b7d";
  ctx.globalAlpha=progress;ctx.translate(x,y);
  const preset=data.preset;
  if(preset===1)ctx.translate(0,(1-progress)*fontSize*.24);
  if(preset===2)ctx.scale(.72+.28*progress,.72+.28*progress);
  if(preset===3){ctx.scale(1.08-.08*progress,1.08-.08*progress);if("filter"in ctx)ctx.filter="blur("+(1-progress)*fontSize*.07+"px)";}
  if(preset===4)ctx.scale(1,.12+.88*progress);
  if(preset===5)ctx.translate(0,-(1-progress)*fontSize*.3);
  if(preset===6)ctx.scale(.12+.88*progress,1);
  if(preset===7){ctx.scale(1.22-.22*progress,1.22-.22*progress);if("filter"in ctx)ctx.filter="blur("+(1-progress)*fontSize*.05+"px)";}
  if(preset===8){ctx.translate(0,-(1-progress)*fontSize*.38);ctx.scale(1,1.18-.18*progress);}
  ctx.shadowColor="rgba(10,29,59,.18)";ctx.shadowBlur=fontSize*.09;ctx.shadowOffsetY=fontSize*.035;
  ctx.fillStyle=navy;
  if(!data.keywords?.includes(wordIndex)){
   ctx.fillText(word,0,0);
  }else if(accent===1){
   ctx.fillText(word,0,0);
   ctx.shadowBlur=0;ctx.strokeStyle=navy;ctx.lineWidth=Math.max(2,fontSize*.055);
   ctx.beginPath();ctx.moveTo(-textWidth/2,y===0?0:fontSize*.58);ctx.lineTo(textWidth/2,fontSize*.58);ctx.stroke();
  }else if(accent===2){
   const grad=ctx.createLinearGradient(-textWidth/2,0,textWidth/2,0);
   grad.addColorStop(0,deep);grad.addColorStop(.5,"#315d91");grad.addColorStop(1,deep);
   ctx.fillStyle=grad;ctx.fillText(word,0,0);
  }else if(accent===3){
   ctx.shadowColor="rgba(16,43,85,.42)";ctx.shadowBlur=fontSize*.25;ctx.fillText(word,0,0);
  }else if(accent===4){
   ctx.shadowBlur=0;ctx.fillStyle="rgba(35,75,125,.16)";
   ctx.fillRect(-textWidth/2-pad,-fontSize*.52,textWidth+pad*2,fontSize*1.04);
   ctx.fillStyle=navy;ctx.fillText(word,0,0);
  }else if(accent===5){
   ctx.translate(0,-fontSize*.05*progress);ctx.scale(1+.035*progress,1+.035*progress);
   ctx.fillText(word,0,0);
  }else if(accent===6){
   ctx.fillText(word,0,0);ctx.shadowBlur=0;ctx.strokeStyle=mid;ctx.lineWidth=Math.max(2,fontSize*.045);
   const half=textWidth/2+pad,top=-fontSize*.53,bottom=fontSize*.53,arm=fontSize*.18;
   ctx.beginPath();ctx.moveTo(-half+arm,top);ctx.lineTo(-half,top);ctx.lineTo(-half,bottom);ctx.lineTo(-half+arm,bottom);ctx.moveTo(half-arm,top);ctx.lineTo(half,top);ctx.lineTo(half,bottom);ctx.lineTo(half-arm,bottom);ctx.stroke();
  }else if(accent===7){
   ctx.fillText(word,0,0);ctx.shadowBlur=0;ctx.strokeStyle="#ffffff";ctx.lineWidth=Math.max(3,fontSize*.075);
   const half=textWidth/2+pad*1.1,top=-fontSize*.58,bottom=fontSize*.58;
   ctx.beginPath();ctx.roundRect(-half,top,textWidth+pad*2.2,bottom-top,fontSize*1.16);ctx.stroke();
  }else if(accent===8){
   ctx.shadowBlur=0;ctx.fillStyle="#ffffff";
   ctx.beginPath();ctx.roundRect(-textWidth/2-pad,-fontSize*.48,textWidth+pad*2,fontSize*.96,fontSize*.48);ctx.fill();
   ctx.fillStyle="#0a0d13";ctx.fillText(word,0,0);
  }else if(accent===9||accent===10||accent===11){
   ctx.fillText(word,0,0);ctx.shadowBlur=0;const rays=12,inner=textWidth/2+pad*2,outer=inner+fontSize*.45;
   ctx.strokeStyle="#ffffff";ctx.lineWidth=Math.max(2,fontSize*.035);ctx.lineCap="round";
   for(let i=0;i<rays;i++){const a=(Math.PI*2*i/rays)+(accent===11?localSeconds*.22:0);ctx.beginPath();ctx.moveTo(Math.cos(a)*inner,Math.sin(a)*inner);ctx.lineTo(Math.cos(a)*outer,Math.sin(a)*outer);ctx.stroke();}
  }else{
   ctx.fillText(word,0,0);
  }
  ctx.restore();
 }
 function drawVisualElement(scene){const img=scene.libraryImage;if(!img||!img.complete||!img.naturalWidth)return;const maxW=canvas.width*.82,maxH=canvas.height*.34,ratio=Math.min(maxW/img.naturalWidth,maxH/img.naturalHeight),w=img.naturalWidth*ratio,h=img.naturalHeight*ratio;ctx.drawImage(img,(canvas.width-w)/2,canvas.height*.13,w,h);}
 function drawAt(seconds){if(!result||!scenes.length)return;const per=duration/scenes.length,idx=Math.min(scenes.length-1,Math.floor(seconds/per)),local=seconds-idx*per,scene=scenes[idx];background(scene,seconds);if(idx>0){const fade=Math.min(1,local/.45);if(fade<1){ctx.fillStyle="rgba(237,243,252,"+(1-fade)+")";ctx.fillRect(0,0,canvas.width,canvas.height);}}drawVisualElement(scene);drawSubtitle(scene,local);position=seconds;$("[data-seek]").value=String(Math.round(seconds/duration*1000));$("[data-time]").textContent=time(seconds)+" / "+time(duration);}
 const time=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0");
 function stop(){playing=false;cancelAnimationFrame(playTimer);$("[data-play]").textContent="▶";}
 function tick(now){if(!playing)return;if(!lastFrame)lastFrame=now;const delta=Math.min(.05,(now-lastFrame)/1000);lastFrame=now;position=Math.min(duration,position+delta);drawAt(position);if(position>=duration){stop();return;}playTimer=requestAnimationFrame(tick);}
 function play(){if(!result)return;if(position>=duration)position=0;playing=true;lastFrame=0;$("[data-play]").textContent="Ⅱ";playTimer=requestAnimationFrame(tick);}
 $("[data-play]").addEventListener("click",()=>playing?stop():play());
 $("[data-seek]").addEventListener("input",e=>{position=Number(e.target.value)/1000*duration;drawAt(position);});
 $("[data-format]").addEventListener("change",()=>{resize();if(result)drawAt(position);});
 resize();drawAt(0);
 function renderSegments(){
  $("[data-count]").textContent=result.segments.length+" реплик";
  $("[data-segments]").innerHTML=result.segments.map((seg,i)=>'<article class="scene-row" data-scene-row="'+i+'"><div class="scene-row-top"><span>'+String(i+1).padStart(2,"0")+'</span><button type="button" data-edit-style="'+i+'">Оформление сцены ↗</button></div><textarea data-edit-text="'+i+'" aria-label="Текст реплики '+(i+1)+'">'+esc(seg.text)+'</textarea><small>Ключевое слово выделяй квадратными скобками: [пример]</small></article>').join("");
  $("[data-segments]").querySelectorAll("[data-edit-text]").forEach(input=>input.addEventListener("input",()=>{
   const i=Number(input.dataset.editText),text=input.value;
   result.segments[i].text=text;scenes[i].text=text;makeSceneSubtitle(scenes[i],i);drawAt(position);
  }));
  $("[data-segments]").querySelectorAll("[data-edit-style]").forEach(button=>button.addEventListener("click",()=>openSceneEditor(Number(button.dataset.editStyle))));
 }
 function openSceneEditor(index){
  editingScene=index;editorChoice=null;editorTab="backgrounds";
  $("[data-editor-title]").textContent="Сцена "+String(index+1).padStart(2,"0");
  $("[data-editor]").hidden=false;renderEditorGrid();drawEditorPreview();
 }
 function renderEditorGrid(){
  const grid=$("[data-editor-grid]");grid.innerHTML="";
  root.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("is-active",b.dataset.tab===editorTab));
  const scene=scenes[editingScene],api=window.ClipViMotionBackgrounds;
  const add=(node,kind,value)=>{node.classList.add("scene-editor-option");node.dataset.kind=kind;node.dataset.value=String(value);node.addEventListener("click",()=>{grid.querySelectorAll(".is-picked,.is-selected").forEach(n=>{n.classList.remove("is-picked");n.classList.remove("is-selected");});node.classList.add("is-picked");node.classList.add("is-selected");editorChoice={kind,value};$("[data-editor-status]").textContent="Выбрано: "+(node.dataset.label||node.textContent.trim());drawEditorPreview();});grid.appendChild(node);};
  if(editorTab==="backgrounds"){
   (api?.names||[]).forEach((name,i)=>{const card=document.createElement("button");card.type="button";card.className="scene-bg-option";card.innerHTML='<canvas width="90" height="120"></canvas><span>'+String(i+15).padStart(2,"0")+' · '+esc(name)+'</span>';const c=card.querySelector("canvas"),cx=c.getContext("2d");try{const st=api.init(i,90,120);api.draw(i,cx,90,120,.8,.016,st);}catch(e){}card.dataset.label=name;add(card,"background",i+14);});
  }else if(editorTab==="subtitles"){
   for(let i=1;i<=8;i++){const card=document.createElement("button");card.type="button";card.className="subtitle-card";card.innerHTML='<span class="subtitle-card-number">'+String(i).padStart(2,"0")+'</span><div class="subtitle-demo anim-'+i+'"><div class="subtitle-line"><span class="subtitle-word" style="opacity:1;animation:none">ВАЖНАЯ МЫСЛЬ</span></div></div>';card.dataset.label="Стиль субтитров "+i;add(card,"subtitle",i);}
  }else if(editorTab==="accents"){
   const names=["Линия со свечением","Градиентный текст","Неоновое свечение","Маркер сбоку","Объёмный Pop","Мягкие скобки","Кольцо","Заливка цветом","Классические лучи","Лучи со свечением","Вращающиеся лучи"];
   names.forEach((name,i)=>{const card=document.createElement("button");card.type="button";card.className="accent-card kw-"+(i+1);card.innerHTML='<span class="subtitle-card-number">'+String(i+1).padStart(2,"0")+'</span><span class="kw-text">КЛЮЧЕВОЕ</span>';card.dataset.label=name;add(card,"accent",i+1);});
  }else{
   const lib=window.__clipsviVisualLibrary;
   (lib?.templates||[]).forEach((template,i)=>{const card=document.createElement("button");card.type="button";card.className="visual-option";card.innerHTML='<span class="visual-option-preview"></span><b>'+esc(template.name)+'</b>';const img=makeLibraryImage(template,lib);const preview=card.querySelector(".visual-option-preview");preview.appendChild(img);card.dataset.label=template.name;add(card,"visual",i);});
  }
  if(!grid.children.length)grid.innerHTML='<p class="scene-editor-empty">Библиотека пока не загрузилась.</p>';
 }
 function drawEditorPreview(){const c=$("[data-editor-canvas]"),cx=c.getContext("2d"),scene=scenes[editingScene];if(!scene)return;const old=canvas;const w=c.width,h=c.height;cx.fillStyle="#edf3fc";cx.fillRect(0,0,w,h);const api=window.ClipViMotionBackgrounds;const bg=editorChoice?.kind==="background"?editorChoice.value:scene.bg;try{if(api&&bg>=14){const st=api.init(bg-14,w,h);api.draw(bg-14,cx,w,h,1,.016,st);}}catch(e){}cx.textAlign="center";cx.textBaseline="middle";cx.font="900 30px Montserrat,Arial";cx.fillStyle="#102b55";const sub=editorChoice?.kind==="subtitle"?editorChoice.value:scene.subtitle.preset;const accent=editorChoice?.kind==="accent"?editorChoice.value:scene.subtitle.accent;cx.fillText(scene.subtitle.words?.[0]||"ПРЕДПРОСМОТР",w/2,h*.8);cx.font="bold 11px Montserrat,Arial";cx.fillStyle="#315d91";cx.fillText("СУБТИТРЫ "+sub+" · АКЦЕНТ "+accent,w/2,h*.9);if(editorChoice?.kind==="visual"){const lib=window.__clipsviVisualLibrary,t=lib?.templates?.[editorChoice.value];if(t){const img=makeLibraryImage(t,lib);img.onload=()=>{const ratio=Math.min(w*.8/img.width,h*.35/img.height);cx.drawImage(img,(w-img.width*ratio)/2,h*.12,img.width*ratio,img.height*ratio);};}}}
 $("[data-editor]").querySelectorAll("[data-editor-close]").forEach(b=>b.addEventListener("click",()=>{$("[data-editor]").hidden=true;}));
 root.querySelectorAll("[data-tab]").forEach(b=>b.addEventListener("click",()=>{editorTab=b.dataset.tab;editorChoice=null;renderEditorGrid();drawEditorPreview();}));
 $("[data-editor-apply]").addEventListener("click",()=>{if(!editorChoice||editingScene<0)return;const scene=scenes[editingScene],choice=editorChoice;if(choice.kind==="background")scene.bg=choice.value;if(choice.kind==="subtitle")scene.subtitle.preset=choice.value;if(choice.kind==="accent")scene.subtitle.accent=choice.value;if(choice.kind==="visual"){const lib=window.__clipsviVisualLibrary,t=lib?.templates?.[choice.value];if(t){scene.libraryImage=makeLibraryImage(t,lib);scene.libraryName=t.name;}}$("[data-editor]").hidden=true;drawAt(position);say("Оформление сцены обновлено.");});
 
 $("[data-script]").addEventListener("click",async()=>{const prompt=$("[data-prompt]").value.trim();if(!prompt)return say("Напиши тему видео.",true);const b=$("[data-script]");b.disabled=true;say("ИИ пишет сценарий…");try{let r;try{r=await fetch(WORKER_URL+"/script",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt,seconds:Number($("[data-seconds]").value),tone:$("[data-tone]").value})});}catch(networkError){throw Error("Не удалось связаться с сервером сценариев. Проверь публикацию Cloudflare Worker и настройки CORS для https://bahmetevdanil2005-dev.github.io. Подробности: "+(networkError.message||"сетевая ошибка"));}const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||"Ошибка Worker");const raw=d.segments??d.script?.segments??d.data?.segments??d.result?.segments??d.script??d.output;if(!Array.isArray(raw)||!raw.length)throw Error(d.error||"Worker вернул ответ без реплик.");const normalized=raw.map(s=>typeof s==="string"?s:(s?.text??s?.content??s?.script??s?.line??"")).map(s=>String(s).trim()).filter(Boolean);if(!normalized.length)throw Error("Сценарий пустой.");result={title:d.title??d.script?.title??prompt,segments:normalized.map(text=>({text}))};duration=Number($("[data-seconds]").value);const visualLibrary=await libraryReady;scenes=buildScenes();scenes.forEach((scene,i)=>{selectLibraryVisual(scene,i,visualLibrary);makeSceneSubtitle(scene,i);});bgStates.clear();position=0;stop();renderSegments();$("[data-voice]").disabled=$("[data-video]").disabled=false;drawAt(0);say("Сценарий готов. Оформление подобрано автоматически.");}catch(e){say(e.message||"Ошибка сценария.",true);}finally{b.disabled=false;}});
 $("[data-voice]").addEventListener("click",async()=>{if(!result)return;const b=$("[data-voice]");b.disabled=true;say("Генерирую озвучку…");try{const r=await fetch(WORKER_URL+"/tts",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:result.segments.map(s=>s.text).join("\n"),voice:"Kore"})}),d=await r.json();if(!r.ok)throw Error(d.error||"Ошибка озвучки");voiceBlob=wav(d.audio);if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=URL.createObjectURL(voiceBlob);const a=new Audio(audioUrl);await a.play();say("Озвучка готова.");}catch(e){say(e.message||"Ошибка озвучки.",true);}finally{b.disabled=false;}});
 $("[data-video]").addEventListener("click",async()=>{if(!result)return;const b=$("[data-video]");b.disabled=true;stop();try{resize();position=0;drawAt(0);if(!canvas.captureStream||!window.MediaRecorder)throw Error("Для записи открой ClipsVi в актуальном Chrome.");const stream=canvas.captureStream(30);let voice=null,audioContext=null;if(voiceBlob){voice=new Audio(URL.createObjectURL(voiceBlob));audioContext=new AudioContext();const source=audioContext.createMediaElementSource(voice),dest=audioContext.createMediaStreamDestination();source.connect(dest);dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));await audioContext.resume();await voice.play();}const mime=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));const rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined),chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};const done=new Promise(resolve=>rec.onstop=resolve);rec.start(500);const start=performance.now();await new Promise(resolve=>{const frame=now=>{const elapsed=Math.min(duration,(now-start)/1000);drawAt(elapsed);if(elapsed<duration)requestAnimationFrame(frame);else resolve();};requestAnimationFrame(frame);});rec.stop();await done;if(voice)voice.pause();if(audioContext)await audioContext.close();stream.getTracks().forEach(t=>t.stop());const blob=new Blob(chunks,{type:mime||"video/webm"}),href=URL.createObjectURL(blob),link=document.createElement("a");link.href=href;link.download=(result.title||"ClipsVi-video").replace(/[^a-zа-яё0-9-_ ]/gi,"").trim().replace(/\s+/g,"-")+".webm";link.click();setTimeout(()=>URL.revokeObjectURL(href),60000);say("Видео собрано и скачано в формате WebM.");}catch(e){say(e.message||"Не удалось собрать видео.",true);}finally{b.disabled=false;}});
 const observer=new MutationObserver(()=>{if(!root.isConnected){stop();if(audioUrl)URL.revokeObjectURL(audioUrl);libraryFrame.remove();observer.disconnect();}});observer.observe(root.parentNode||document.body,{childList:true,subtree:true});return root;
}