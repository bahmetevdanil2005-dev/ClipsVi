const ICONS = [
  ["clapperboard","Кинохлопушка"],["cut-clip","Разрезать"],["trim-clip","Обрезка"],["transition","Переход"],
  ["speed-ramp","Скорость"],["reverse-clip","Реверс"],["rotate-clip","Поворот"],["green-screen","Хромакей"],
  ["stabilize","Стабилизация"],["thumbnail","Обложка"],["export-video","Экспорт"],["resolution","Качество"],
  ["aspect-ratio","Формат"],["mute-track","Без звука"],["voiceover","Озвучка"],["screen-record","Запись экрана"],
  ["merge-clips","Объединить"],["add-caption","Субтитры"],["video-filter","Фильтр"],["heart","Избранное"],
  ["bell","Уведомления"],["search","Поиск"],["star","Звезда"],["app-grid","Приложения"]
];
const ASSET_BASE = "https://generativeicons.com/assets/";
let playerReady;

function ensurePlayer(){
 if(!playerReady){
  playerReady=customElements.whenDefined("dotlottie-wc").catch(()=>null);
 }
 return playerReady;
}

export function createIconGallery(root){
 if(!root)return {stop(){}};
 root.innerHTML='<div class="icon-gallery-intro"><span class="icon-gallery-kicker">GENERATIVE ICONS / LOTTIEFILES</span><h2>Анимированные иконки</h2><p>Оригинальные Lottie-анимации. Иконки проигрываются при появлении на экране — нажми, чтобы повторить.</p></div><div class="icon-gallery-grid"></div><p class="icon-gallery-credit">Animated assets · Generative Icons · MIT License</p>';
 const grid=root.querySelector(".icon-gallery-grid");
 grid.innerHTML=ICONS.map(([id,label],i)=>'<button class="icon-tile" type="button" data-icon="'+id+'" aria-label="'+label+'" aria-pressed="false"><span class="icon-tile-art"><span class="icon-tile-loader"></span></span><span class="icon-tile-name">'+label+'</span><span class="icon-tile-index">'+String(i+1).padStart(2,"0")+'</span></button>').join("");
 const tiles=[...grid.querySelectorAll(".icon-tile")];
 let active=null,disposed=false;
 const loadTile=async tile=>{
  if(tile.dataset.loaded==="true"||disposed)return;
  tile.dataset.loaded="true";
  await ensurePlayer();
  if(disposed||!tile.isConnected)return;
  const player=document.createElement("dotlottie-wc");
  player.className="icon-lottie-player";
  player.setAttribute("src",ASSET_BASE+tile.dataset.icon+".lottie");
  player.setAttribute("autoplay","");
  player.setAttribute("mode","forward");
  player.setAttribute("speed","1");
  player.addEventListener("load",()=>{tile.classList.add("is-loaded");tile.querySelector(".icon-tile-loader")?.remove();});
  player.addEventListener("loadError",()=>{tile.classList.add("has-error");tile.querySelector(".icon-tile-loader")?.remove();});
  tile.querySelector(".icon-tile-art").appendChild(player);
  tile._player=player;
 };
 const replay=tile=>{
  const player=tile._player;
  if(!player?.dotLottie)return;
  try{player.dotLottie.stop();player.dotLottie.play();}catch(_){}
 };
 const observer=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   const tile=entry.target;
   if(entry.isIntersecting){loadTile(tile);if(tile.dataset.loaded==="true")replay(tile);}
   else if(tile._player?.dotLottie){try{tile._player.dotLottie.pause();}catch(_){}}
  });
 },{root:null,rootMargin:"80px",threshold:.15}):null;
 tiles.forEach(tile=>observer?observer.observe(tile):loadTile(tile));
 grid.addEventListener("click",e=>{
  const tile=e.target.closest(".icon-tile");if(!tile)return;
  if(active&&active!==tile){active.classList.remove("is-active");active.setAttribute("aria-pressed","false");}
  active=tile;tile.classList.add("is-active");tile.setAttribute("aria-pressed","true");
  if(tile.dataset.loaded!=="true")loadTile(tile);else replay(tile);
 });
 return {stop(){tiles.forEach(tile=>{try{tile._player?.dotLottie?.pause();}catch(_){}});if(active){active.classList.remove("is-active");active.setAttribute("aria-pressed","false");active=null;}},destroy(){disposed=true;observer?.disconnect();tiles.forEach(tile=>{try{tile._player?.dotLottie?.destroy();}catch(_){}})}};
}
