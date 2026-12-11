import '../components/motion-backgrounds.js';
const categories=[['backgrounds','Фоны','layers'],['subtitles','Субтитры','type'],['ui','UI','panels-top-left'],['infographics','Инфографика','chart-no-axes-combined'],['icons','Иконки','shapes'],['logos','Логотипы','badge'],['photos','Фото','image'],['videos','Видео','video'],['gifs','Гиф','film']];

function attachOriginalBackgrounds(grid,section){
const legacyBackgroundNames=["Сетка вниз","Лучи из центра","Точки вниз","Пульс из центра","Диагональные полосы","Плавный градиент","Матрица-лава","Точечная лава","Волновая матрица","Аврора-поток","Волновой перелив","Гиперпрыжок","Бинарный дождь","Линейный дождь"];
const backgroundCanvases=[];
let backgroundRunning=false;
legacyBackgroundNames.forEach((name,index)=>{
 const card=document.createElement("article");card.className="background-card";card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-pressed","false");
 const stage=document.createElement("div");stage.className="background-stage s"+(index+1);
 if(index<6||index===9){const layer=document.createElement("div");layer.className="layer";stage.appendChild(layer);}
 if(index===3){
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 400 500");svg.setAttribute("preserveAspectRatio","xMidYMid meet");
  svg.innerHTML='<g fill="none" stroke="rgba(37,99,235,.5)" stroke-width="1.8" stroke-linecap="round">'+[0,1,2].map((n)=>'<circle cx="200" cy="250" r="15"><animate attributeName="r" values="15;240" dur="3.5s" '+(n?'begin="'+(n*1.166)+'s" ':'')+'repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.9;0.9;0" keyTimes="0;0.18;0.72;1" dur="3.5s" '+(n?'begin="'+(n*1.166)+'s" ':'')+'repeatCount="indefinite"/><animate attributeName="stroke-width" values="2.2;1.2" dur="3.5s" '+(n?'begin="'+(n*1.166)+'s" ':'')+'repeatCount="indefinite"/></circle>').join("")+'</g>';
  stage.querySelector(".layer").appendChild(svg);
 }
 if(index>=6&&index<=8){
  const matrix=document.createElement("div");matrix.className="matrix";
  const cols=index===7?16:14,rows=Math.round(cols*4/3);
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
   const cell=document.createElement("div");cell.className="cell";
   if(index===6)cell.style.animationDelay=((Math.sin(x*.55+y*.35)+Math.cos(x*.30-y*.60))*.5*1.5-1.5)+"s";
   if(index===7){cell.style.animationDelay=(((Math.sin(x*.48+y*.32)+Math.cos(x*.27-y*.55)+Math.sin((x+y)*.18))/3)*1.6-1.6)+"s";}
   if(index===8){const cx=(cols-1)/2,cy=(rows-1)/2,maxD=Math.hypot(cx,cy)||1,d=Math.hypot(x-cx,y-cy)/maxD;cell.style.animationDelay=(-(1-d)*1.25)+"s";}
   matrix.appendChild(cell);
  }
  stage.appendChild(matrix);
 }
 if(index>=10){const canvas=document.createElement("canvas");canvas.className="background-canvas";canvas.dataset.effect=String(index+1);stage.appendChild(canvas);backgroundCanvases.push(canvas);}
 const label=document.createElement("span");label.className="background-card-label";label.textContent=String(index+1).padStart(2,"0")+" · "+name;
 stage.appendChild(label);card.appendChild(stage);grid.appendChild(card);
});

function stopLegacyBackgroundCanvases(){
 backgroundRunning=false;
 backgroundCanvases.forEach(canvas=>{if(canvas._raf)cancelAnimationFrame(canvas._raf);canvas._raf=0;});
}
function startLegacyBackgroundCanvases(){
 stopLegacyBackgroundCanvases();backgroundRunning=true;
 backgroundCanvases.forEach(canvas=>{
  const effect=Number(canvas.dataset.effect),ctx=canvas.getContext("2d");
  let w=1,h=1,dpr=1,t=0,stars=[],columns=[],lines=[];
  function resize(){
   const rect=canvas.parentElement.getBoundingClientRect();w=Math.max(1,rect.width);h=Math.max(1,rect.height);dpr=Math.min(window.devicePixelRatio||1,2);
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
   if(effect===12){stars=Array.from({length:250},()=>({x:(Math.random()-.5)*w*2,y:(Math.random()-.5)*h*2,z:Math.random()*w}));}
   if(effect===13){const fs=14;columns=Array.from({length:Math.floor(w/fs)},(_,i)=>({x:i*fs+fs/2,y:Math.random()*h-h,speed:1.5+Math.random()*2.5,chars:Array.from({length:Math.floor(Math.random()*12)+6},()=>Math.random()>.5?"1":"0")}));}
   if(effect===14){const gap=18;lines=Array.from({length:Math.floor(w/gap)},(_,i)=>({x:i*gap+gap/2,y:Math.random()*h,speed:3+Math.random()*4,length:20+Math.random()*40}));}
  }
  resize();canvas._resize=resize;
  let lastFrame=0;
  function draw(now=0){
   if(!backgroundRunning)return;
   if(now-lastFrame<33){canvas._raf=requestAnimationFrame(draw);return;}
   lastFrame=now;
   const palette=(()=>{try{const p=JSON.parse(localStorage.getItem("clipvi-video-palette")||"[]");return p.length?p:["#2563eb","#60a5fa"]}catch(_){return ["#2563eb","#60a5fa"]}})()
   const c1=palette[0]||"#5577ee",c2=palette[1]||c1;
   const rgb=hex=>{const h=hex.replace("#","");return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)].join(",")};
   if(effect===12||effect===13||effect===14||effect===11)ctx.clearRect(0,0,w,h);
   if(effect===11){
    ctx.lineWidth=2.5;ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle="rgba("+rgb(c1)+", 0.35)";
    const numLines=26;
    for(let i=0;i<numLines;i++){
     const yBase=(i/(numLines-1))*h,phase=i*.3,amp=15+Math.sin(i*1.5)*8,freq=.006+Math.sin(i*.8)*.002;
     ctx.beginPath();
     for(let x=-20;x<=w+20;x+=5){const y=yBase+Math.sin(x*freq+t+phase)*amp+Math.sin(x*.015-t*1.2+i*.5)*12;x===-20?ctx.moveTo(x,y):ctx.lineTo(x,y);}
     ctx.stroke();
    }
    ctx.globalCompositeOperation="source-atop";
    const shift1=(t*60)%(w*2)-w,grad1=ctx.createLinearGradient(shift1,0,shift1+w,0);
    grad1.addColorStop(0,"rgba("+rgb(c2)+", 0)");grad1.addColorStop(.5,"rgba("+rgb(c2)+", 0.85)");grad1.addColorStop(1,"rgba("+rgb(c2)+", 0)");ctx.fillStyle=grad1;ctx.fillRect(0,0,w,h);
    const shift2=(-t*35)%(w*2),grad2=ctx.createLinearGradient(shift2,0,shift2+w,0);
    grad2.addColorStop(0,"rgba("+rgb(c2)+", 0)");grad2.addColorStop(.5,"rgba("+rgb(c2)+", 0.9)");grad2.addColorStop(1,"rgba("+rgb(c2)+", 0)");ctx.fillStyle=grad2;ctx.fillRect(0,0,w,h);ctx.globalCompositeOperation="source-over";t+=.025;
   }else if(effect===12){
    ctx.fillStyle="rgba("+rgb(c2)+", 0.10)";ctx.fillRect(0,0,w,h);
    stars.forEach(star=>{const x=w/2+(star.x/star.z)*100,y=h/2+(star.y/star.z)*100,px=w/2+(star.x/(star.z+6))*100,py=h/2+(star.y/(star.z+6))*100;
     if(x>0&&x<w&&y>0&&y<h){ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(x,y);const alpha=Math.max(0,1-star.z/w);ctx.strokeStyle="rgba("+rgb(c1)+","+alpha+")";ctx.lineWidth=alpha*2.5;ctx.stroke();}
     star.z-=4;if(star.z<2){star.z=w*1.2;star.x=(Math.random()-.5)*w*2;star.y=(Math.random()-.5)*h*2;}
    });
   }else if(effect===13){
    ctx.clearRect(0,0,w,h);ctx.font="bold 14px monospace";ctx.textAlign="center";ctx.textBaseline="middle";
    columns.forEach(col=>{
     col.chars.forEach((char,index)=>{const alpha=(1-index/col.chars.length)*.8;ctx.fillStyle=index===0?"rgba("+rgb(c2)+","+(alpha+.2)+")":"rgba("+rgb(c1)+","+alpha+")";ctx.fillText(char,col.x,col.y-index*14);});
     col.y+=col.speed;if(col.y-col.chars.length*14>h){col.y=-28;col.speed=1.5+Math.random()*2.5;col.chars=Array.from({length:Math.floor(Math.random()*12)+6},()=>Math.random()>.5?"1":"0");}
     if(Math.random()<.1){const idx=Math.floor(Math.random()*col.chars.length);col.chars[idx]=Math.random()>.5?"1":"0";}
    });
   }else if(effect===14){
    ctx.lineWidth=1.8;ctx.lineCap="round";
    lines.forEach(line=>{const grad=ctx.createLinearGradient(line.x,line.y,line.x,line.y-line.length);grad.addColorStop(0,"rgba("+rgb(c1)+", 0.8)");grad.addColorStop(1,"rgba("+rgb(c2)+", 0)");ctx.strokeStyle=grad;ctx.beginPath();ctx.moveTo(line.x,line.y);ctx.lineTo(line.x,line.y-line.length);ctx.stroke();line.y+=line.speed;if(line.y-line.length>h){line.y=-line.length;line.speed=3+Math.random()*4;line.length=20+Math.random()*40;}});
   }
   canvas._raf=requestAnimationFrame(draw);
  }
  draw();
 });
}
window.addEventListener("resize",()=>{if(backgroundRunning)backgroundCanvases.forEach(canvas=>canvas._resize&&canvas._resize());});

const ClipViMotionBackgrounds=window.ClipViMotionBackgrounds;
const backgroundNames=[...legacyBackgroundNames,...ClipViMotionBackgrounds.names];
const motionLibraryCanvases=[];
legacyBackgroundNames.length;
ClipViMotionBackgrounds.names.forEach((name,index)=>{
 const card=document.createElement("article");card.className="background-card";card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-pressed","false");
 const stage=document.createElement("div");stage.className="background-stage motion-background-stage";
 const canvas=document.createElement("canvas");canvas.className="motion-background-canvas";canvas.dataset.effect=String(index);
 stage.appendChild(canvas);
 const label=document.createElement("span");label.className="background-card-label";label.textContent=String(legacyBackgroundNames.length+index+1).padStart(2,"0")+" · "+name;
 stage.appendChild(label);card.appendChild(stage);grid.appendChild(card);motionLibraryCanvases.push(canvas);
});
function startMotionLibraryCanvases(){
 stopMotionLibraryCanvases();
 const palette=(()=>{try{return JSON.parse(localStorage.getItem("clipvi-video-palette")||"[]")}catch(_){return []}})();
 ClipViMotionBackgrounds.setPalette(palette);
 motionLibraryCanvases.forEach((canvas,index)=>{
  const ctx=canvas.getContext("2d");let w=1,h=1,dpr=1,t=0,last=performance.now(),state=null;
  function resize(){const rect=canvas.parentElement.getBoundingClientRect();w=Math.max(1,rect.width);h=Math.max(1,rect.height);dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);state=ClipViMotionBackgrounds.init(index,w,h);}
  resize();canvas._resize=resize;
  function draw(now){if(!backgroundRunning)return;if(now-lastFrame<33){canvas._raf=requestAnimationFrame(draw);return;}const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;lastFrame=now;t+=dt;ClipViMotionBackgrounds.draw(index,ctx,w,h,t,dt,state);canvas._raf=requestAnimationFrame(draw);}
  let lastFrame=0;
  canvas._raf=requestAnimationFrame(draw);
 });
}
function stopMotionLibraryCanvases(){motionLibraryCanvases.forEach(canvas=>{if(canvas._raf)cancelAnimationFrame(canvas._raf);canvas._raf=0;});}
function startBackgroundCanvases(){startLegacyBackgroundCanvases();startMotionLibraryCanvases();}
function stopBackgroundCanvases(){stopLegacyBackgroundCanvases();stopMotionLibraryCanvases();}
window.addEventListener("resize",()=>{if(backgroundRunning)motionLibraryCanvases.forEach(canvas=>canvas._resize&&canvas._resize());});
// User media library: files are stored as Blobs in IndexedDB and survive page reloads.
const mediaInput=document.getElementById("media-file-input");
const mediaDropzone=document.getElementById("media-upload-zone");
const mediaGrid=document.getElementById("media-library-grid");
const mediaEmpty=document.getElementById("media-library-empty");
const mediaTitle=document.getElementById("media-panel-title");
const mediaCount=document.getElementById("media-total-count");
const mediaHint=document.getElementById("media-upload-hint");
const mediaStorageNote=document.getElementById("media-storage-note");
let currentMediaCategory="Видео";
let mediaDbPromise=null;
let mediaObjectUrls=[];
let brandObjectUrls=[];

// Curated official brand symbols from the Simple Icons open-source collection.
const popularBrands=[
 ["Adobe","adobe","EB1000","adobe"],["Amazon","amazon","111111","amazon"],["Apple","apple","111111","apple"],["Google","google","4285F4","google-icon"],["Microsoft","microsoft","5E5E5E","microsoft"],["Meta","meta","0866FF","meta"],["Instagram","instagram","E4405F","instagram"],["Facebook","facebook","0866FF","facebook"],["X","x","111111","x"],["TikTok","tiktok","111111","tiktok"],
 ["YouTube","youtube","FF0033","youtube"],["Netflix","netflix","E50914","netflix"],["Spotify","spotify","1DB954","spotify"],["Twitch","twitch","9146FF","twitch"],["Discord","discord","5865F2","discord"],["Telegram","telegram","26A5E4","telegram"],["WhatsApp","whatsapp","25D366","whatsapp"],["LinkedIn","linkedin","0A66C2","linkedin"],["GitHub","github","181717","github"],["Reddit","reddit","FF4500","reddit"],
 ["Figma","figma","F24E1E","figma"],["Canva","canva","00C4CC","canva"],["Slack","slack","4A154B","slack"],["Notion","notion","111111","notion"],["OpenAI","openai","412991","openai"],["NVIDIA","nvidia","76B900","nvidia"],["Samsung","samsung","1428A0","samsung"],["Sony","sony","000000","sony"],["PlayStation","playstation","003791","playstation"],["Xbox","xbox","107C10","xbox"],
 ["Nike","nike","111111","nike"],["Adidas","adidas","000000","adidas"],["Puma","puma","242B2F","puma"],["Coca-Cola","cocacola","E61D2B","cocacola"],["Pepsi","pepsi","004B93","pepsi"],["McDonald's","mcdonalds","FFC72C","mcdonalds"],["Starbucks","starbucks","006241","starbucks"],["Uber","uber","000000","uber"],["Airbnb","airbnb","FF5A5F","airbnb"],["Tesla","tesla","E82127","tesla"],
 ["Toyota","toyota","EB0A1E","toyota"],["Mastercard","mastercard","EB001B","mastercard"],["Visa","visa","1A1F71","visa"],["PayPal","paypal","003087","paypal"],["eBay","ebay","E53238","ebay"],["IKEA","ikea","0051BA","ikea"],["LEGO","lego","D01012","lego"],["Pinterest","pinterest","BD081C","pinterest"],["Snapchat","snapchat","FFFC00","snapchat"],["WordPress","wordpress","21759B","wordpress"],
 ["Яндекс","yandex","FC3F1D","yandex"],["Яндекс Маркет","yandex-market","FFCC00","yandex-market"],["Яндекс Go","yandex-go","FC3F1D","yandex-go"],["VK","vk","0077FF","vk"],["Одноклассники","odnoklassniki","EE8208","odnoklassniki"],["Касперский","kaspersky","009982","kaspersky"],["2ГИС","2gis","00A54F","2gis"],["Авито","avito","00AAFF","avito"],["Ozon","ozon","005BFF","ozon"],["Wildberries","wildberries","CB11AB","wildberries"],["Мегамаркет","megamarket","FF4B55","megamarket"],
 ["Сбер","sber","21A038","sber"],["Т-Банк","tbank","FFDD2D","tbank"],["Альфа-Банк","alfa-bank","EF3124","alfa-bank"],["ВТБ","vtb","00AEEF","vtb"],["Газпромбанк","gazprombank","0077C8","gazprombank"],["Россельхозбанк","rshb","78BE20","rshb"],["Совкомбанк","sovcombank","00AEEF","sovcombank"],["Почта Банк","pochtabank","F15A22","pochtabank"],["Открытие","otkritie","00AEEF","otkritie"],["Райффайзенбанк","raiffeisen","FEE600","raiffeisen"],
 ["МТС","mts","E30611","mts"],["Билайн","beeline","FFCC00","beeline"],["МегаФон","megafon","00B956","megafon"],["Ростелеком","rostelecom","7700FF","rostelecom"],["РЖД","rzd","D0003B","rzd"],["Госуслуги","gosuslugi","0066B3","gosuslugi"],["RuTube","rutube","FF0033","rutube"],["Кинопоиск","kinopoisk","FF5500","kinopoisk"],["Почта Mail","mailru","005FF9","mailru"],["HeadHunter","hh","D6001C","hh"],["СДЭК","cdek","6A2C91","cdek"],
 // 50 additional international brands
 ["Threads","threads","000000","threads"],["Bluesky","bluesky","0285FF","bluesky"],["Tumblr","tumblr","35465C","tumblr"],["Mastodon","mastodon","6364FF","mastodon"],["Pinterest Business","pinterest-business","BD081C","pinterest"],["Vimeo","vimeo","1AB7EA","vimeo"],["Dailymotion","dailymotion","0066DC","dailymotion"],["Kick","kick","53FC18","kick"],["Rumble","rumble","85C742","rumble"],["WeChat","wechat","07C160","wechat"],
 ["Line","line","00C300","line"],["KakaoTalk","kakaotalk","FFCD00","kakaotalk"],["Signal","signal","3A76F0","signal"],["Viber","viber","7360F2","viber"],["Skype","skype","00AFF0","skype"],["Zoom","zoom","2D8CFF","zoom"],["Microsoft Teams","microsoft-teams","6264A7","microsoftteams"],["Trello","trello","0052CC","trello"],["Asana","asana","F06A6A","asana"],["Jira","jira","0052CC","jira"],
 ["Dropbox","dropbox","0061FF","dropbox"],["Box","box","0061D5","box"],["Evernote","evernote","00A82D","evernote"],["Obsidian","obsidian","7C3AED","obsidian"],["Linear","linear","5E6AD2","linear"],["Shopify","shopify","7AB55C","shopify"],["Payoneer","payoneer","FF4800","payoneer"],["Stripe","stripe","635BFF","stripe"],["Wise","wise","9FE870","wise"],["Revolut","revolut","191C1F","revolut"],
 ["H&M","hm","E50010","hm"],["Zara","zara","000000","zara"],["Uniqlo","uniqlo","FF0000","uniqlo"],["Gucci","gucci","1B1B1B","gucci"],["Prada","prada","000000","prada"],["Louis Vuitton","louis-vuitton","8A6E4B","louisvuitton"],["Chanel","chanel","000000","chanel"],["Dior","dior","000000","dior"],["Burberry","burberry","000000","burberry"],["Lacoste","lacoste","004526","lacoste"],
 ["New Balance","new-balance","CF0A2C","newbalance"],["Under Armour","under-armour","1D1D1D","underarmour"],["Reebok","reebok","E41D2D","reebok"],["ASICS","asics","001E62","asics"],["The North Face","the-north-face","000000","thenorthface"],["Converse","converse","000000","converse"],["Vans","vans","000000","vans"],["Porsche","porsche","B12B28","porsche"],["Ferrari","ferrari","D40000","ferrari"],["Mercedes-Benz","mercedes-benz","000000","mercedes"],
 // 50 additional Russian brands and organizations
 ["Лента","lenta","0054A6","lenta"],["Магнит","magnit","E31E24","magnit"],["Пятёрочка","pyaterochka","E30613","pyaterochka"],["Перекрёсток","perekrestok","00A650","perekrestok"],["ВкусВилл","vkusvill","00A651","vkusvill"],["Дикси","dixy","E31E24","dixy"],["Самокат","samokat","FF4D4D","samokat"],["Яндекс Лавка","yandex-lavka","FC3F1D","yandex-lavka"],["Купер","kuper","6B4EFF","kuper"],["Lamoda","lamoda","000000","lamoda"],
 ["Циан","cian","00AEEF","cian"],["Домклик","domclick","21A038","domclick"],["СберМаркетинг","sbermarketing","21A038","sber"],["Роснефть","rosneft","E31E24","rosneft"],["Газпром","gazprom","0066B3","gazprom"],["Лукойл","lukoil","D71920","lukoil"],["Татнефть","tatneft","006B3F","tatneft"],["Новатэк","novatek","00529B","novatek"],["Норникель","nornickel","0072BC","nornickel"],["Северсталь","severstal","0066B3","severstal"],
 ["Полюс","polyus","E2B13C","polyus"],["ФосАгро","phosagro","006B3F","phosagro"],["Ростех","rostec","0072BC","rostec"],["Росатом","rosatom","E31E24","rosatom"],["Роскосмос","roscosmos","0055A4","roscosmos"],["Аэрофлот","aeroflot","003DA5","aeroflot"],["Победа","pobeda","FFCC00","pobeda"],["S7 Airlines","s7","B5D334","s7airlines"],["Уральские авиалинии","ural-airlines","D71920","uralairlines"],["Почта России","pochta","0055A4","pochta"],
 ["Т2","t2","000000","t2"],["Yota","yota","000000","yota"],["Дом.ru","domru","00AEEF","domru"],["Selectel","selectel","00AEEF","selectel"],["VK Музыка","vk-music","0077FF","vk"],["Дзен","dzen","000000","dzen"],["Читай-город","chitai-gorod","E31E24","chitai-gorod"],["Литрес","litres","F15A24","litres"],["IVI","ivi","FF4D4D","ivi"],["Okko","okko","000000","okko"],
 ["Матч ТВ","matchtv","00AEEF","matchtv"],["Чемпионат","championat","E31E24","championat"],["РБК","rbc","111111","rbc"],["Т⁠—Ж","tjournal","111111","tjournal"],["КонсультантПлюс","consultantplus","006B3F","consultantplus"],["1С","1c","D71920","1c"],["Контур","kontur","00AEEF","kontur"],["Точка","tochka","000000","tochka"],["ЮMoney","yoomoney","8B3FFD","yoomoney"],["QIWI","qiwi","FF6C00","qiwi"]
];
const brandSection=document.getElementById("brand-logo-section");
const brandGrid=document.getElementById("brand-logo-grid");
function brandCard(name,src){
 const card=document.createElement("article");card.className="brand-logo-card";
 const image=document.createElement("img");image.loading="lazy";image.alt=name;image.decoding="async";image.src=src;
 const label=document.createElement("span");label.className="brand-logo-name";label.textContent=name;
 card.append(image,label);
 card.addEventListener("click",()=>{if(navigator.clipboard?.writeText)navigator.clipboard.writeText(name).then(()=>toast("Бренд выбран · "+name)).catch(()=>toast("Выбран бренд · "+name));else toast("Выбран бренд · "+name);brandGrid.querySelectorAll(".brand-logo-card.selected").forEach(item=>item.classList.remove("selected"));card.classList.add("selected");});
 return card;
}
const BRAND_SOURCES={};
async function refreshUserLogoNames(){try{const files=await mediaRequest("readonly",s=>s.getAll());window.clipviUserLogoNames=files.filter(f=>f.category==="Логотипы").map(f=>f.displayName||f.name.replace(/\.[^.]+$/,""))}catch(_){}}
window.clipviLogoSources=async function(name){
 const low=String(name).toLowerCase();
 try{const files=await mediaRequest("readonly",s=>s.getAll());const f=files.find(x=>x.category==="Логотипы"&&String(x.displayName||x.name.replace(/\.[^.]+$/,"")).toLowerCase()===low&&((x.type||"").startsWith("image/")||/\.svg$/i.test(x.name)));if(f)return{user:URL.createObjectURL(f.blob)};}catch(_){}
 if(!Object.keys(BRAND_SOURCES).length)renderBrandLogos(true);
 return{urls:BRAND_SOURCES[low]||null};
};
async function renderBrandLogos(dry){
 if(!brandGrid&&!dry)return;
 if(!dry){brandObjectUrls.forEach(url=>URL.revokeObjectURL(url));brandObjectUrls=[];
 brandGrid.innerHTML="";}
 const traceLogoUrls={
  yandex:"yandex.svg","yandex-market":"yandex-market.svg","yandex-go":"yandex-go.svg","2gis":"2gis.svg",avito:"avito.svg",megamarket:"mega-market.svg",
  sber:"sber.svg",tbank:"t-bank.svg","alfa-bank":"alfa-bank.svg",vtb:"vtb.svg",gazprombank:"https://trace-logos.ru/assets/logos/pngs/gazprom-bank.png",rshb:"rshb.svg",sovcombank:"sovcombank.svg",
  otkritie:"otkritie.svg",raiffeisen:"raiffeisen.svg",beeline:"beeline.svg",megafon:"megafon.svg",rzd:"rzd.svg",gosuslugi:"gosuslugi.svg",rutube:"rutube.svg",mailru:"mail-ru.svg",hh:"https://trace-logos.ru/assets/logos/pngs/apple/26/color/headhunter.png",cdek:"sdek.svg"
 };
 const iconifyBrandIds={
  "pobeda":"pobeda","s7":"s7-airlines","ural-airlines":"ural-airlines","pochta":"russian-post","t2":"t2","yota":"yota","domru":"domru","selectel":"selectel","vk-music":"vk","dzen":"dzen","chitai-gorod":"chitai-gorod","litres":"litres","ivi":"ivi","okko":"okko","matchtv":"matchtv","championat":"championat","rbc":"rbc","tjournal":"t-j","consultantplus":"consultantplus","1c":"1c","kontur":"kontur","tochka":"tochka","yoomoney":"yoomoney",
  "mercedes-benz":"mercedes-benz","lenta":"lenta","magnit":"magnit","pyaterochka":"pyaterochka","perekrestok":"perekrestok","vkusvill":"vkusvill","dixy":"dixy","samokat":"samokat","yandex-lavka":"yandex-lavka","kuper":"kuper","lamoda":"lamoda","cian":"cian","domclick":"domclick","sbermarketing":"sbermarketing","rosneft":"rosneft","gazprom":"gazprom","lukoil":"lukoil","tatneft":"tatneft","novatek":"novatek","nornickel":"nornickel","severstal":"severstal","polyus":"polyus","phosagro":"phosagro","rostec":"rostec","rosatom":"rosatom","roscosmos":"roscosmos",
  "asics":"asics","the-north-face":"thenorthface","converse":"converse","vans":"vans","burberry":"burberry","lacoste":"lacoste","new-balance":"newbalance","under-armour":"underarmour","gucci":"gucci","prada":"prada","louis-vuitton":"louisvuitton","chanel":"chanel","hm":"hm","microsoft-teams":"microsoft-teams","skype":"skype","pinterest-business":"pinterest",
  "rostelecom":"rostelecom","mts":"mts","pochtabank":"postbank"
 };
 const brandDomains={
  "pobeda":"flypobeda.ru","s7":"s7.ru","ural-airlines":"uralairlines.ru","pochta":"russianpost.ru","t2":"t2.ru","yota":"yota.ru","domru":"dom.ru","selectel":"selectel.ru","vk-music":"music.vk.com","dzen":"dzen.ru","chitai-gorod":"chitai-gorod.ru","litres":"litres.ru","ivi":"ivi.ru","okko":"okko.tv","matchtv":"matchtv.ru","championat":"championat.com","rbc":"rbc.ru","tjournal":"t-j.ru","consultantplus":"consultant.ru","1c":"1c.ru","kontur":"kontur.ru","tochka":"tochka.com","yoomoney":"yoomoney.ru",
  "mercedes-benz":"mercedes-benz.com","lenta":"lenta.com","magnit":"magnit.com","pyaterochka":"5ka.ru","perekrestok":"perekrestok.ru","vkusvill":"vkusvill.ru","dixy":"dixy.ru","samokat":"samokat.ru","yandex-lavka":"lavka.yandex.ru","kuper":"kuper.ru","lamoda":"lamoda.ru","cian":"cian.ru","domclick":"domclick.ru","sbermarketing":"sbermarketing.ru","rosneft":"rosneft.ru","gazprom":"gazprom.ru","lukoil":"lukoil.ru","tatneft":"tatneft.ru","novatek":"novatek.ru","nornickel":"nornickel.com","severstal":"severstal.com","polyus":"polyus.com","phosagro":"phosagro.ru","rostec":"rostec.ru","rosatom":"rosatom.ru","roscosmos":"roscosmos.ru",
  "asics":"asics.com","the-north-face":"thenorthface.com","converse":"converse.com","vans":"vans.com","burberry":"burberry.com","lacoste":"lacoste.com","new-balance":"newbalance.com","under-armour":"underarmour.com","gucci":"gucci.com","prada":"prada.com","louis-vuitton":"louisvuitton.com","chanel":"chanel.com","hm":"hm.com","microsoft-teams":"microsoft.com","skype":"skype.com","pinterest-business":"pinterest.com",
  "rostelecom":"rt.ru","mts":"mts.ru","pochtabank":"pochtabank.ru",
  "aeroflot":"aeroflot.ru","pobeda":"flypobeda.ru","s7airlines":"s7.ru","uralairlines":"uralairlines.ru"
 };
 const traceBase="https://trace-logos.ru/assets/logos/svgs/";
 const traceSlugs=new Set(Object.keys(traceLogoUrls));
 const officialLogoSlugs={adobe:"adobe",amazon:"amazon",google:"google",microsoft:"microsoft",linkedin:"linkedin",canva:"canva",slack:"slack",openai:"openai",xbox:"xbox",lego:"lego",yandex:"yandex",vk:"vk",kaspersky:"kaspersky",ozon:"ozon",wildberries:"wildberries",sber:"sber",tbank:"tbank",mts:"mts",beeline:"beeline",megafon:"megafon",avito:"avito"};
 popularBrands.forEach(([name,slug,color,iconifySlug])=>{
  const officialSlug=officialLogoSlugs[slug];
  const traceFile=traceLogoUrls[slug];
  const iconifyRussian={
  mts:["https://api.iconify.design/logos:mts.svg","https://logos-download.com/wp-content/uploads/2023/01/MTS_(Russia)_Logo_2023.svg"],
  rostelecom:["https://www.company.rt.ru/upload/iblock/brand/rostelecom_logo.png","https://api.iconify.design/logos:rostelecom.svg"],
  pochtabank:["https://api.iconify.design/logos:postbank.svg","https://api.iconify.design/logos:pochta-bank.svg"]
 };
  const iconifyId=iconifyBrandIds[slug];
  const simpleIconAliases={"s7":"s7airlines","ural-airlines":"uralairlines","pochta":"russianpost","t2":"tele2","domru":"domru","vk-music":"vk","tjournal":"tjournal","1c":"1c","yoomoney":"yoomoney","the-north-face":"thenorthface","new-balance":"newbalance","under-armour":"underarmour","louis-vuitton":"louisvuitton","pinterest-business":"pinterest"};
  const simpleSlug=simpleIconAliases[slug]||slug;
  const sources=[...(traceFile?[traceFile.startsWith("http")?traceFile:traceBase+traceFile]:[]),...(iconifySlug?["https://api.iconify.design/logos:"+iconifySlug+".svg"]:[]),...(iconifyRussian[slug]||[]),...(iconifyId&&iconifyId!==iconifySlug?["https://api.iconify.design/logos:"+iconifyId+".svg"]:[]),...(officialSlug?["https://thesvg.org/icons/"+officialSlug+"/default.svg"]:[]), "https://cdn.simpleicons.org/"+(iconifySlug||simpleSlug)+"/"+color, "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/"+(iconifySlug||simpleSlug)+".svg", "https://cdn.simpleicons.org/"+simpleSlug+"/"+color, "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/"+simpleSlug+".svg", ...(brandDomains[slug]?["https://www.google.com/s2/favicons?domain="+encodeURIComponent(brandDomains[slug])+"&sz=128"]:[])];
  if(slug==="pepsi")sources.unshift("https://cdn.simpleicons.org/pepsi/004B93","https://thesvg.org/icons/pepsi/default.svg");
  const uniqueSources=[...new Set(sources)];
  BRAND_SOURCES[name.toLowerCase()]=uniqueSources;if(dry)return;
  const card=brandCard(name,uniqueSources[0]);card.dataset.brand=name;
  const mark=card.querySelector("img");let sourceIndex=0;
  mark.addEventListener("error",()=>{
   sourceIndex++;
   if(sourceIndex<uniqueSources.length)mark.src=uniqueSources[sourceIndex];
   else{card.classList.add("logo-unavailable");mark.remove();}
  });
  if(slug==="google")mark.classList.add("brand-google-mark");
  if(slug==="tiktok")card.classList.add("brand-tiktok-card");
  brandGrid.appendChild(card);
 });
 if(dry)return;
 try{
  const files=await mediaRequest("readonly",store=>store.getAll());
  files.filter(file=>file.category==="Логотипы").sort((a,b)=>a.createdAt-b.createdAt).forEach(file=>{
   const card=document.createElement("article");card.className="brand-logo-card user-brand-logo";
   const url=URL.createObjectURL(file.blob);brandObjectUrls.push(url);
   if(file.type.startsWith("image/")||/\\.svg$/i.test(file.name)){const image=document.createElement("img");image.src=url;image.alt=file.displayName||file.name;image.loading="lazy";card.appendChild(image);}
   else{const type=document.createElement("span");type.className="media-logo-file";type.textContent=/\\.pdf$/i.test(file.name)?"PDF":/\\.ai$/i.test(file.name)?"AI":"EPS";card.appendChild(type);}
   const nameInput=document.createElement("input");nameInput.type="text";nameInput.className="brand-logo-name-input";nameInput.value=file.displayName||file.name.replace(/\\.[^.]+$/,"");nameInput.placeholder="Название логотипа";nameInput.setAttribute("aria-label","Название логотипа");
   nameInput.addEventListener("click",event=>event.stopPropagation());
   nameInput.addEventListener("change",async()=>{const displayName=nameInput.value.trim()||file.name;nameInput.value=displayName;try{await mediaRequest("readwrite",store=>store.put({...file,displayName}));file.displayName=displayName;if(card.querySelector("img"))card.querySelector("img").alt=displayName;toast("Имя логотипа сохранено");}catch(error){toast("Не удалось сохранить имя");}});
   card.appendChild(nameInput);
   const remove=document.createElement("button");remove.type="button";remove.className="brand-logo-remove";remove.title="Удалить логотип";remove.innerHTML="×";
   remove.addEventListener("click",async event=>{event.stopPropagation();await mediaRequest("readwrite",store=>store.delete(file.id));toast("Логотип удалён");await renderBrandLogos();});
   card.appendChild(remove);brandGrid.appendChild(card);
  });
  const count=document.getElementById("brand-logo-count");if(count)count.textContent=popularBrands.length+files.filter(file=>file.category==="Логотипы").length+" логотипов";
 }catch(error){console.warn("Could not load uploaded brand logos",error);}
}
const mediaConfig={
 "Видео":{accept:"video/*",hint:"MP4, WebM, MOV и другие видеоформаты"},
 "Гиф":{accept:".gif,image/gif",hint:"GIF-анимации"},
 "Логотипы":{accept:"image/*,.svg,.ai,.eps,.pdf",hint:"PNG, SVG, WebP и другие файлы логотипов"}
};
function openMediaDb(){
 if(mediaDbPromise)return mediaDbPromise;
 mediaDbPromise=new Promise((resolve,reject)=>{
  const request=indexedDB.open("clipvi-media-library",1);
  request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("files")){const store=db.createObjectStore("files",{keyPath:"id",autoIncrement:true});store.createIndex("category","category",{unique:false});}};
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error||new Error("Не удалось открыть хранилище"));
 });
 return mediaDbPromise;
}
async function mediaRequest(mode,action){
 const db=await openMediaDb();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("files",mode);
  const request=action(tx.objectStore("files"));
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error||tx.error);
  tx.onabort=()=>reject(tx.error||new Error("Операция отменена"));
 });
}
async function openMediaCategory(category){
 currentMediaCategory=category;
 if(brandSection){brandSection.hidden=category!=="Логотипы";if(category==="Логотипы")await renderBrandLogos();}
 mediaTitle.textContent=category;
 mediaInput.accept=mediaConfig[category].accept;
 mediaHint.textContent=mediaConfig[category].hint+" · можно выбрать несколько файлов";
 await renderMediaLibrary();
}
function formatMediaSize(bytes){
 if(bytes<1024*1024)return (bytes/1024).toFixed(0)+" КБ";
 return (bytes/(1024*1024)).toFixed(1)+" МБ";
}
function releaseMediaUrls(){
 mediaObjectUrls.forEach(url=>URL.revokeObjectURL(url));
 mediaObjectUrls=[];
}
async function renderMediaLibrary(){
 releaseMediaUrls();
 try{
  const all=await mediaRequest("readonly",store=>store.getAll());
  const files=all.filter(file=>file.category===currentMediaCategory).sort((a,b)=>b.createdAt-a.createdAt);
  mediaGrid.innerHTML="";
  files.forEach(file=>{
   const card=document.createElement("article");card.className="media-library-card";
   const url=URL.createObjectURL(file.blob);mediaObjectUrls.push(url);
   const isVectorDoc=file.category==="Логотипы"&&/\\.(ai|eps|pdf)$/i.test(file.name)&&!file.type.startsWith("image/");
   const preview=document.createElement(file.category==="Видео"?"video":isVectorDoc?"div":"img");
   preview.className="media-library-preview"+(file.category==="Логотипы"?" media-logo-preview":"")+(isVectorDoc?" media-logo-file":"");
   if(file.category==="Видео"){preview.src=url;preview.controls=true;preview.preload="metadata";}
   else if(isVectorDoc){preview.textContent=/\\.pdf$/i.test(file.name)?"PDF":/\\.ai$/i.test(file.name)?"AI":"EPS";}
   else{preview.src=url;preview.alt=file.name;}
   const info=document.createElement("div");info.className="media-library-info";
   const name=document.createElement("input");name.type="text";name.className="media-library-name-input";name.value=file.displayName||file.name;name.placeholder="Название файла";name.setAttribute("aria-label","Название файла");
   name.addEventListener("change",async()=>{const displayName=name.value.trim()||file.name;name.value=displayName;try{await mediaRequest("readwrite",store=>store.put({...file,displayName}));toast("Название сохранено");}catch(error){toast("Не удалось сохранить название");}});
   const meta=document.createElement("span");meta.textContent=file.name+" · "+formatMediaSize(file.size);meta.title=file.name;
   info.append(name,meta);
   const remove=document.createElement("button");remove.type="button";remove.className="media-delete-button";remove.setAttribute("aria-label","Удалить "+file.name);remove.innerHTML='<i data-lucide="trash-2"></i>';
   remove.addEventListener("click",async()=>{try{await mediaRequest("readwrite",store=>store.delete(file.id));toast("Файл удалён");await renderMediaLibrary();}catch(error){toast("Не удалось удалить файл");}});
   card.append(preview,info,remove);mediaGrid.appendChild(card);
  });
  mediaCount.textContent=files.length+" файлов";
  mediaEmpty.hidden=files.length>0||currentMediaCategory==="Логотипы";
  mediaGrid.hidden=files.length===0||currentMediaCategory==="Логотипы";
  refreshClipViIcons();
 }catch(error){
  mediaStorageNote.textContent="Не удалось открыть локальное хранилище. Проверьте настройки браузера.";
  toast("Хранилище файлов недоступно");
 }
}
async function addMediaFiles(fileList){
 const files=[...fileList];
 if(!files.length)return;
 let added=0,skipped=0;
 try{
  const db=await openMediaDb();
  for(const file of files){
    const valid=currentMediaCategory==="Видео"?file.type.startsWith("video/"):
    currentMediaCategory==="Гиф"?(file.type==="image/gif"||file.name.toLowerCase().endsWith(".gif")):
    currentMediaCategory==="Логотипы"?(file.type.startsWith("image/")||/\\.(svg|ai|eps|pdf)$/i.test(file.name)):
    false;
   if(!valid){skipped++;continue;}
   await mediaRequest("readwrite",store=>store.add({category:currentMediaCategory,name:file.name,type:file.type,size:file.size,createdAt:Date.now(),blob:file}));
   added++;
  }
  await renderMediaLibrary();
  if(added)toast("Добавлено файлов: "+added);
  if(skipped)toast("Пропущено неподходящих файлов: "+skipped);
 }catch(error){
  mediaStorageNote.textContent="Не хватило места или браузер запретил запись. Попробуйте файлы меньшего размера.";
  toast("Не удалось сохранить файлы в браузере");
 }
 mediaInput.value="";
}
mediaDropzone.addEventListener("click",()=>mediaInput.click());
mediaInput.addEventListener("change",()=>addMediaFiles(mediaInput.files));
["dragenter","dragover"].forEach(type=>mediaDropzone.addEventListener(type,event=>{event.preventDefault();mediaDropzone.classList.add("drag-over");}));
["dragleave","drop"].forEach(type=>mediaDropzone.addEventListener(type,event=>{event.preventDefault();mediaDropzone.classList.remove("drag-over");}));
mediaDropzone.addEventListener("drop",event=>addMediaFiles(event.dataTransfer.files));

// Large curated Iconify collection: vector assets are imported on demand from open icon sets.
const iconPanel=document.getElementById("library-icon-panel")||document.createElement("section");
const iconGrid=document.getElementById("icon-library-grid")||document.createElement("div");
const iconSearch=document.getElementById("icon-search")||document.createElement("input");
const iconCategoryList=document.getElementById("icon-category-list")||document.createElement("div");
const ICON_SET="line-md";
const iconCatalog=[["Уведомления и связь", "bell-loop", "bell-alert-loop", "bell-twotone-loop", "email", "email-opened", "email-multiple", "email-alert", "chat-round-dots", "chat-bubble", "chat-alert", "phone-call-loop", "phone-incoming", "phone-outgoing", "telegram", "discord", "rss"], ["Интерфейс", "home", "home-twotone", "cog-loop", "cog-filled-loop", "search", "menu", "close", "confirm", "check-all", "plus-circle", "minus-circle", "filter", "edit", "link", "external-link", "switch", "switch-off", "grid-3", "list-3", "hash", "at", "arrow-right-circle", "arrow-up-circle", "arrow-down-circle", "backup-restore", "round-360", "log-in", "log-out"], ["Загрузка и данные", "download-loop", "upload-loop", "downloading-loop", "uploading-loop", "loading-loop", "loading-alt-loop", "cloud-alt-loop", "cloud-alt-download-loop", "cloud-alt-upload-loop", "cloud-alt-braces-loop", "cloud-alt-print-loop", "cloud-alt-tags-loop", "speed-loop", "speedometer-loop", "gauge-loop", "gauge-full"], ["Технологии", "computer", "laptop", "monitor", "cellphone", "tablet", "watch-loop", "engine", "document-code", "monitor-screenshot", "cellphone-screenshot"], ["Документы и файлы", "document", "document-list", "document-report", "document-add", "file-document", "file-search", "file-download", "file-upload", "folder", "folder-zip", "folder-multiple", "folder-network", "clipboard-list", "clipboard-check", "check-list-3", "text-box", "calendar", "image", "briefcase", "briefcase-check"], ["Люди и эмоции", "person", "person-add", "person-search", "account", "emoji-smile", "emoji-grin", "emoji-smile-wink", "emoji-neutral", "emoji-frown", "emoji-cry", "emoji-angry", "heart", "heart-filled", "thumbs-up", "thumbs-down", "star-pulsating-loop", "star-alt", "star"], ["Безопасность и символы", "security", "security-filled", "security-off", "alert-loop", "alert-circle-loop", "alert-square-loop", "question-circle", "hazard-lights-loop", "cookie-settings", "construction", "cancel", "close-circle", "lightbulb", "lightbulb-filled", "lightbulb-off-loop"], ["Навигация и транспорт", "map-marker-loop", "map-marker-alt-loop", "map-marker-multiple-loop", "my-location-loop", "compass-loop", "compass-filled-loop", "navigation-right-up", "turn-right", "u-turn-right", "roundabout-right", "car-light", "steering", "brake"], ["Медиа и звук", "play", "pause", "play-to-pause-transition", "volume-high", "volume-medium", "volume-low", "volume-high-off", "folder-music", "youtube"], ["Погода и природа", "sunny-loop", "sunny-filled-loop", "moon-loop", "moon-alt-loop", "light-dark-loop", "weather-cloudy-loop", "water", "paint-drop", "sun-rising-loop", "moon-rising-loop"], ["Еда и напитки", "coffee-loop", "beer-loop", "pizza", "taco", "cake", "cookie", "mushroom", "peanut"]];
let activeIconCategory="Все";
const iconItems=iconCatalog.flatMap(([category,...names])=>names.map(name=>({category,name})));
const iconCategories=["Все",...iconCatalog.map(row=>row[0])];
iconCategories.forEach(category=>{
 const button=document.createElement("button");button.type="button";button.className="icon-category"+(category==="Все"?" active":"");button.textContent=category;
 button.addEventListener("click",()=>{activeIconCategory=category;iconCategoryList.querySelectorAll("button").forEach(item=>item.classList.toggle("active",item===button));renderIconCatalog();});
 iconCategoryList.appendChild(button);
});
function renderIconCatalog(){
 const query=iconSearch.value.trim().toLowerCase();
 const filtered=iconItems.filter(item=>(activeIconCategory==="Все"||item.category===activeIconCategory)&&(!query||(item.name+" "+item.category).toLowerCase().includes(query)));
 iconGrid.innerHTML="";
 filtered.forEach((item,index)=>{
  const card=document.createElement("button");card.type="button";card.className="icon-library-card";card.style.setProperty("--icon-delay",Math.min(index%30,29)*18+"ms");
  const art=document.createElement("span");art.className="icon-library-art";
   const iconWrap=document.createElement("span");iconWrap.className="icon-library-svg";art.appendChild(iconWrap);
   const palette=(()=>{try{return JSON.parse(localStorage.getItem("clipvi-video-palette")||"[]")}catch(_){return []}})();
   const iconColor=palette.length?palette[index%palette.length]:(localStorage.getItem("clipvi-video-accent")||"#5577ee");
   const iconEl=document.createElement("iconify-icon");
   iconEl.setAttribute("icon",ICON_SET+":"+item.name);
   iconEl.setAttribute("width","27");
   iconEl.setAttribute("height","27");
   iconEl.style.color=iconColor;
   iconEl.style.display="block";
   iconWrap.appendChild(iconEl);
   card.appendChild(art);
   const name=document.createElement("span");name.className="icon-library-name";name.textContent=item.name.replace(/-/g," ");card.appendChild(name);
   const topic=document.createElement("span");topic.className="icon-library-topic";topic.textContent=item.category;card.appendChild(topic);
  card.addEventListener("click",()=>{
   iconGrid.querySelectorAll(".icon-library-card.selected").forEach(old=>old.classList.remove("selected"));
   card.classList.add("selected");
   const value=ICON_SET+":"+item.name;
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(value).then(()=>toast("Иконка выбрана · "+value)).catch(()=>toast("Выбрана иконка · "+value));
   else toast("Выбрана иконка · "+value);
  });
  iconGrid.appendChild(card);
 });
 const iconCount=document.getElementById("icon-total-count");if(iconCount)iconCount.textContent=filtered.length+" иконок";
 if(!filtered.length)iconGrid.innerHTML='<div class="icon-no-results">Ничего не найдено. Попробуйте другой запрос.</div>';
}
iconSearch.addEventListener("input",renderIconCatalog);
renderIconCatalog();




window.addEventListener("message",event=>{
 if(event.origin!==window.location.origin)return;
 if(event.data?.type==="clipvi-create-video"){
  const frame=document.querySelector(".ideas-embed iframe");
  if(!frame||event.source!==frame.contentWindow)return;
  const titleInput=document.getElementById("video-title");
  const promptInput=document.getElementById("video-topic");
  const title=String(event.data.title||"").trim();
  const prompt=String(event.data.prompt||"").trim();
  const formatValue=event.data.format==="horizontal"?"horizontal":"vertical";
  const formatButton=document.querySelector('#format-choices .choice-button[data-value="'+formatValue+'"]');
  if(formatButton)formatButton.click();
  if(!title||!prompt)return;
  titleInput.value=title.slice(0,80);
  promptInput.value=prompt;
  showView("create");
  titleInput.dispatchEvent(new Event("input",{bubbles:true}));
  promptInput.dispatchEvent(new Event("input",{bubbles:true}));
  requestAnimationFrame(()=>{promptInput.focus();promptInput.setSelectionRange(promptInput.value.length,promptInput.value.length);});
  return;
 }
 if(event.data?.type==="clipvi-news-height"){const frame=document.querySelector(".ideas-embed iframe");if(frame&&Number.isFinite(event.data.height))frame.style.height=Math.max(700,event.data.height)+"px";return;}if(event.data?.type!=="clipvi-infographic-height")return;const frame=document.querySelector(".infographic-reference-frame");if(frame&&Number.isFinite(event.data.height))frame.style.height=Math.max(500,event.data.height)+"px";
});
return {start:startBackgroundCanvases,stop:stopBackgroundCanvases};
}

export function render(){
 const section=document.createElement('section');section.className='view library-view';
 section.innerHTML='<div class="library-heading"><div><p class="view-eyebrow">02 / ASSETS</p><h1 class="view-title">Библиотека<span style="color:var(--accent)">.</span></h1><p class="view-description">Все элементы для твоих видео — в одном месте.</p></div><span class="library-total"><i data-lucide="layers"></i><b>39</b> фонов</span></div><nav class="library-categories" aria-label="Категории библиотеки">'+categories.map((c,i)=>'<button class="library-category'+(!i?' is-active':'')+'" type="button" data-category="'+c[0]+'" aria-pressed="'+(!i)+'"><i data-lucide="'+c[2]+'"></i><span>'+c[1]+'</span></button>').join('')+'</nav><div class="library-section-heading"><div><h2>Фоны</h2><p>Оригинальные фоны из ClipVi v0.5 без перерисовки</p></div><span class="library-count">39 элементов</span></div><div class="library-background-grid"></div><div class="library-empty-state" hidden><span class="library-empty-icon"><i data-lucide="sparkles"></i></span><h2 class="library-empty-title"></h2><p>Эта категория появится здесь на следующих этапах разработки.</p></div>';
 const grid=section.querySelector('.library-background-grid'),heading=section.querySelector('.library-section-heading'),empty=section.querySelector('.library-empty-state'),total=section.querySelector('.library-total');
 const backgroundControls=attachOriginalBackgrounds(grid,section);
 requestAnimationFrame(()=>{if(section.isConnected&&!grid.hidden)backgroundControls.start();});
 const selectCard=card=>{grid.querySelectorAll('.background-card').forEach(item=>{const on=item===card;item.classList.toggle('is-selected',on);item.setAttribute('aria-pressed',String(on));});};
 grid.addEventListener('click',e=>{const card=e.target.closest('.background-card');if(card)selectCard(card);});
 grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.background-card')){e.preventDefault();selectCard(e.target);}});
 section.querySelectorAll('.library-category').forEach(btn=>btn.addEventListener('click',()=>{
  section.querySelectorAll('.library-category').forEach(b=>{const on=b===btn;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));});
  const isBackgrounds=btn.dataset.category==='backgrounds';
  grid.hidden=heading.hidden=total.hidden=!isBackgrounds;empty.hidden=isBackgrounds;
  if(!isBackgrounds){empty.querySelector('h2').textContent=categories.find(c=>c[0]===btn.dataset.category)[1];backgroundControls.stop();}
  else backgroundControls.start();
 }));
 const observer=new MutationObserver(()=>{if(!section.isConnected){backgroundControls.stop();observer.disconnect();}});
 observer.observe(section.parentNode||document.body,{childList:true,subtree:true});
 return section;
}
