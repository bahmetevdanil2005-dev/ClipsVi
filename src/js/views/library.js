import '../components/motion-backgrounds.js';
import { createSubtitleLibrary, createAccentLibrary } from '../components/subtitles.js';
import { createIconGallery } from '../components/icon-gallery.js';
const categories=[['backgrounds','Фоны','layers'],['subtitles','Субтитры','type'],['ui','UI','panels-top-left'],['infographics','Инфографика','chart-no-axes-combined'],['icons','Иконки','shapes'],['logos','Логотипы','badge'],['photos','Фото','image'],['videos','Видео','video'],['gifs','Гиф','film']];

function attachOriginalBackgrounds(grid,section){
const legacyBackgroundNames=["Сетка вниз","Лучи из центра","Точки вниз","Пульс из центра","Диагональные полосы","Плавный градиент","Матрица-лава","Точечная лава","Волновая матрица","Аврора-поток","Волновой перелив","Гиперпрыжок","Бинарный дождь","Линейный дождь"];
const backgroundCanvases=[];

legacyBackgroundNames.forEach((name,index)=>{
 const card=document.createElement("article");card.className="background-card";card.dataset.backgroundIndex=String(index);card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-pressed","false");
 const stage=document.createElement("div");stage.className="background-stage s"+(index+1);
 if(index<6||index===9){const layer=document.createElement("div");layer.className="layer";stage.appendChild(layer);}
 if(index===3){
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 400 500");svg.setAttribute("preserveAspectRatio","xMidYMid meet");
  svg.innerHTML='<g fill="none" stroke="rgba(37,99,235,.5)" stroke-width="1.8" stroke-linecap="round">'+[0,1,2].map((n)=>'<circle cx="200" cy="250" r="15"><animate attributeName="r" values="15;240" dur="3.5s" '+(n?'begin="'+(n*1.166)+'s" ':'')+'repeatCount="indefinite"/><animate attributeName="opacity" values="0;0.9;0.9;0" keyTimes="0;0.18;0.72;1" dur="3.5s" '+(n?'begin="'+(n*1.166)+'s" ':'')+'repeatCount="indefinite"/><animate attributeName="stroke-width" values="2.2;1.2" dur="3.5s" '+(n?'begin="'+(n*1.166)+'s" ':'')+'repeatCount="indefinite"/></circle>').join("")+'</g>';
  stage.querySelector(".layer").appendChild(svg);if(svg.pauseAnimations)svg.pauseAnimations();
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
 backgroundCanvases.forEach(canvas=>{canvas._active=false;if(canvas._raf)cancelAnimationFrame(canvas._raf);canvas._raf=0;});
}
function startLegacyBackgroundCanvases(canvasIndex){
 stopLegacyBackgroundCanvases();
 const canvas=backgroundCanvases[canvasIndex];if(!canvas)return;canvas._active=true;
 [canvas].forEach(canvas=>{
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
   if(!canvas._active)return;
   if(now-lastFrame<33){canvas._raf=requestAnimationFrame(draw);return;}
   lastFrame=now;
   const c1="#2563eb",c2="#2563eb";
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




const ClipViMotionBackgrounds=window.ClipViMotionBackgrounds;
const backgroundNames=[...legacyBackgroundNames,...ClipViMotionBackgrounds.names];
const motionLibraryCanvases=[];
legacyBackgroundNames.length;
ClipViMotionBackgrounds.names.forEach((name,index)=>{
 const card=document.createElement("article");card.className="background-card";card.dataset.backgroundIndex=String(legacyBackgroundNames.length+index);card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-pressed","false");
 const stage=document.createElement("div");stage.className="background-stage motion-background-stage";
 const canvas=document.createElement("canvas");canvas.className="motion-background-canvas";canvas.dataset.effect=String(index);
 stage.appendChild(canvas);
 const label=document.createElement("span");label.className="background-card-label";label.textContent=String(legacyBackgroundNames.length+index+1).padStart(2,"0")+" · "+name;
 stage.appendChild(label);card.appendChild(stage);grid.appendChild(card);motionLibraryCanvases.push(canvas);
});
/* Paint one still frame into every motion preview; animation starts only on click. */
requestAnimationFrame(()=>{
 motionLibraryCanvases.forEach((canvas,index)=>{
  const rect=canvas.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=Math.round(rect.width*dpr);
  canvas.height=Math.round(rect.height*dpr);
  const ctx=canvas.getContext("2d");
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const state=ClipViMotionBackgrounds.init(index,rect.width,rect.height);
  ClipViMotionBackgrounds.draw(index,ctx,rect.width,rect.height,.65,0,state);
 });
});
function startMotionLibraryCanvases(activeIndex){
 stopMotionLibraryCanvases();
 const palette=(()=>{try{return JSON.parse(localStorage.getItem("clipvi-video-palette")||"[]")}catch(_){return []}})();
 ClipViMotionBackgrounds.setPalette(palette);
 const canvas=motionLibraryCanvases[activeIndex];if(!canvas)return;canvas._active=true;
 const index=activeIndex;
 {const ctx=canvas.getContext("2d");let w=1,h=1,dpr=1,t=0,last=performance.now(),state=null;
  function resize(){const rect=canvas.parentElement.getBoundingClientRect();w=Math.max(1,rect.width);h=Math.max(1,rect.height);dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);state=ClipViMotionBackgrounds.init(index,w,h);}
  resize();canvas._resize=resize;
  function draw(now){if(!canvas._active)return;if(now-lastFrame<33){canvas._raf=requestAnimationFrame(draw);return;}const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;lastFrame=now;t+=dt;ClipViMotionBackgrounds.draw(index,ctx,w,h,t,dt,state);canvas._raf=requestAnimationFrame(draw);}
  let lastFrame=0;
  canvas._raf=requestAnimationFrame(draw);
 }
}
function stopMotionLibraryCanvases(){motionLibraryCanvases.forEach(canvas=>{canvas._active=false;if(canvas._raf)cancelAnimationFrame(canvas._raf);canvas._raf=0;});}
function startBackgroundCanvases(index){
 stopBackgroundCanvases();
 if(!Number.isInteger(index)||index<0||index>=backgroundNames.length)return;
 if(index>=10&&index<14)startLegacyBackgroundCanvases(index-10);
 else if(index>=14)startMotionLibraryCanvases(index-14);
}
function stopBackgroundCanvases(){stopLegacyBackgroundCanvases();stopMotionLibraryCanvases();}

const handleResize=()=>{backgroundCanvases.concat(motionLibraryCanvases).forEach(canvas=>{if(canvas._active&&canvas._resize)canvas._resize();});};
window.addEventListener('resize',handleResize);
return {start:startBackgroundCanvases,stop:stopBackgroundCanvases,destroy(){stopBackgroundCanvases();window.removeEventListener('resize',handleResize);}};
}



export function render(){
 const section=document.createElement('section');section.className='view library-view';
 section.innerHTML='<div class="library-heading"><span class="library-total"><i data-lucide="layers"></i><b>39</b> фонов</span></div><nav class="library-categories" aria-label="Категории библиотеки">'+categories.map((c,i)=>'<button class="library-category'+(!i?' is-active':'')+'" type="button" data-category="'+c[0]+'" aria-pressed="'+(!i)+'"><i data-lucide="'+c[2]+'"></i><span>'+c[1]+'</span></button>').join('')+'</nav><div class="library-section-heading"><div><h2>Фоны</h2><p>Оригинальные фоны из ClipVi v0.5 без перерисовки</p></div><span class="library-count">39 элементов</span></div><div class="library-background-grid"></div><div class="library-subtitles" hidden><div class="subtitle-presets"></div><div class="accent-presets"></div></div><div class="library-icon-panel" hidden></div><div class="library-ui-panel" hidden><div class="grid ui-cards-grid">

    <!-- 01 -->
    <div class="stage">
      <span class="label">01. Watch Activity Ring</span>
      <div class="ring-3d">
        <svg viewBox="0 0 120 120">
          <defs>
            <linearGradient id="gradPink" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FF375F"/><stop offset="100%" stop-color="#FF2D55"/></linearGradient>
            <linearGradient id="gradGreen" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#32D74B"/><stop offset="100%" stop-color="#28B841"/></linearGradient>
            <linearGradient id="gradCyan" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#64D2FF"/><stop offset="100%" stop-color="#0A84FF"/></linearGradient>
          </defs>
          <circle class="bg" cx="60" cy="60" r="50"></circle>
          <circle class="r1" cx="60" cy="60" r="50"></circle>
          <circle class="r2" cx="60" cy="60" r="35"></circle>
          <circle class="r3" cx="60" cy="60" r="20"></circle>
        </svg>
      </div>
    </div>

    <!-- 02 -->
    <div class="stage">
      <span class="label">02. MagSafe Battery</span>
      <div class="battery-3d">
        <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
      </div>
    </div>

    <!-- 03 -->
    <div class="stage">
      <span class="label">03. Face ID Scan</span>
      <div class="faceid">
        <svg viewBox="0 0 100 100">
          <path class="grid-line" d="M10 10h80v80H10z" fill="none"/>
          <line class="grid-line" x1="30" y1="10" x2="30" y2="90"/>
          <line class="grid-line" x1="50" y1="10" x2="50" y2="90"/>
          <line class="grid-line" x1="70" y1="10" x2="70" y2="90"/>
          <line class="grid-line" x1="10" y1="30" x2="90" y2="30"/>
          <line class="grid-line" x1="10" y1="50" x2="90" y2="50"/>
          <line class="grid-line" x1="10" y1="70" x2="90" y2="70"/>
          <path class="corner" d="M10 25V10h15 M75 10h15v15 M90 75v15H75 M25 90H10V75" fill="none"/>
          <line class="scan-line" x1="15" y1="50" x2="85" y2="50"/>
        </svg>
      </div>
    </div>

    <!-- 04 -->
    <div class="stage">
      <span class="label">04. 3D Toggle</span>
      <div class="toggle-3d">
        <div class="toggle-bg-anim"></div>
        <div class="toggle-knob"></div>
      </div>
    </div>

    <!-- 05 -->
    <div class="stage">
      <span class="label">05. Siri AI Orb</span>
      <div class="siri-orb"></div>
    </div>

    <!-- 06 -->
    <div class="stage">
      <span class="label">06. Windows Cursor</span>
      <div class="win-cursor">
        <svg viewBox="0 0 32 32">
          <path d="M7 3 L7 26 L12.5 20.5 L16 29 L20.5 27.2 L17 19 L24.5 19 Z"
                fill="#ffffff" stroke="#0d0d0d" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
        <span class="cursor-ripple"></span>
      </div>
    </div>

    <!-- 07 -->
    <div class="stage">
      <span class="label">07. Windows Folder</span>
      <div class="win-folder">
        <div class="folder-back"></div>
        <div class="folder-papers">
          <span></span>
          <span></span>
        </div>
        <div class="folder-front"></div>
      </div>
    </div>

    <!-- 08 -->
    <div class="stage">
      <span class="label">08. Windows 11 Window</span>
      <div class="win-window">
        <div class="win-titlebar">
          <span class="win-title">Проводник</span>
          <div class="win-controls">
            <div class="win-btn min"></div>
            <div class="win-btn max"></div>
            <div class="win-btn close"></div>
          </div>
        </div>
        <div class="win-content">
          <div class="win-sidebar">
            <span class="si"></span>
            <span class="si"></span>
            <span class="si"></span>
            <span class="si"></span>
          </div>
          <div class="win-grid">
            <div class="win-tile"></div>
            <div class="win-tile"></div>
            <div class="win-tile"></div>
            <div class="win-tile"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 09. MACBOOK (симметричный) -->
    <div class="stage">
      <span class="label">09. MacBook</span>
      <div class="macbook">
        <div class="mac-screen">
          <svg viewBox="0 0 24 24">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
          </svg>
        </div>
        <div class="mac-base"></div>
      </div>
    </div>

    <!-- 10 -->
    <div class="stage">
      <span class="label">10. macOS Dock</span>
      <div class="mac-dock">
        <span class="dock-icon"></span>
        <span class="dock-icon"></span>
        <span class="dock-icon"></span>
        <span class="dock-icon"></span>
        <span class="dock-icon"></span>
      </div>
    </div>

    <!-- 11 -->
    <div class="stage">
      <span class="label">11. Traffic Lights</span>
      <div class="traffic">
        <span class="tl tl-red"></span>
        <span class="tl tl-yellow"></span>
        <span class="tl tl-green"></span>
      </div>
    </div>

    <!-- 12 -->
    <div class="stage">
      <span class="label">12. AirDrop</span>
      <div class="airdrop">
        <div class="ad-ring ad-r1"></div>
        <div class="ad-ring ad-r2"></div>
        <div class="ad-ring ad-r3"></div>
        <div class="ad-core">
          <svg viewBox="0 0 24 24">
            <path d="M12 3c-2.5 0-4.5 2-4.5 4.5S9.5 12 12 12s4.5-2 4.5-4.5S14.5 3 12 3zm0 7c-1.4 0-2.5-1.1-2.5-2.5S10.6 5 12 5s2.5 1.1 2.5 2.5S13.4 10 12 10zM3 20v-1c0-2.8 2.2-5 5-5h8c2.8 0 5 2.2 5 5v1H3z"/>
          </svg>
        </div>
      </div>
    </div>

    <!-- 13 -->
    <div class="stage">
      <span class="label">13. Telegram Send</span>
      <div class="tg-plane">
        <svg viewBox="0 0 48 48">
          <defs>
            <linearGradient id="planeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#64D2FF"/>
              <stop offset="100%" stop-color="#0A84FF"/>
            </linearGradient>
          </defs>
          <path d="M44 4L4 22l14 4 4 14 6-8 12 8 4-36z" fill="url(#planeGrad)"/>
          <path d="M18 26L44 4 22 32l-2 6-2-12z" fill="rgba(255,255,255,0.35)"/>
        </svg>
      </div>
    </div>

    <!-- 14 -->
    <div class="stage">
      <span class="label">14. Telegram Chat</span>
      <div class="tg-chat">
        <div class="tg-bubble tg-in">
          <span class="typing"><i></i><i></i><i></i></span>
        </div>
        <div class="tg-bubble tg-out">Привет! 👋</div>
      </div>
    </div>

    <!-- 15 -->
    <div class="stage">
      <span class="label">15. Voice Message</span>
      <div class="tg-voice">
        <div class="voice-play">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
        <div class="voice-wave">
          <i></i><i></i><i></i><i></i><i></i><i></i>
          <i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
        <span class="voice-time">0:12</span>
      </div>
    </div>

    <!-- 16 -->
    <div class="stage">
      <span class="label">16. Reactions</span>
      <div class="tg-react">
        <div class="react-bubble">
          <span>👍</span><span>❤️</span><span>🔥</span>
        </div>
        <span class="float-heart h1"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z"/></svg></span>
        <span class="float-heart h2"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z"/></svg></span>
        <span class="float-heart h3"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z"/></svg></span>
      </div>
    </div>

    <!-- 17. CLOCK -->
    <div class="stage">
      <span class="label">17. Clock</span>
      <div class="clock">
        <span class="tick t12"></span>
        <span class="tick t3"></span>
        <span class="tick t6"></span>
        <span class="tick t9"></span>
        <div class="hand hour"></div>
        <div class="hand minute"></div>
        <div class="hand second"></div>
        <div class="center-dot"></div>
      </div>
    </div>

    <!-- 18. WINDOWS MONITOR -->
    <div class="stage">
      <span class="label">18. Windows Monitor</span>
      <div class="monitor">
        <div class="monitor-screen">
          <div class="win11-logo">
            <span></span><span></span><span></span><span></span>
          </div>
          <div class="monitor-taskbar">
            <span class="tb-icon active"></span>
            <span class="tb-icon"></span>
            <span class="tb-icon"></span>
            <span class="tb-icon"></span>
            <span class="tb-icon"></span>
          </div>
        </div>
        <div class="monitor-stand"></div>
        <div class="monitor-base"></div>
      </div>
    </div>

    <!-- 19. IPHONE -->
    <div class="stage">
      <span class="label">19. iPhone</span>
      <div class="iphone">
        <div class="iphone-screen">
          <div class="dynamic-island"></div>
          <svg class="apple-logo-mini" viewBox="0 0 24 24">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
          </svg>
          <div class="home-bar"></div>
        </div>
      </div>
    </div>

  

  <!-- V01 Connect -->
  <div class="stage vpn-stage">
    <span class="label">V01 · Connect Button</span>
    <div class="v01">
      <button class="v01-btn">
        <svg viewBox="0 0 24 24">
          <path d="M12 3v9"/>
          <path d="M6.5 6.5a8 8 0 1 0 11 0"/>
        </svg>
      </button>
      <div class="v01-status">
        <span class="v01-off">Disconnected</span>
        <span class="v01-conn">Connecting...</span>
        <span class="v01-on">Connected</span>
      </div>
      <div class="v01-server">
        <span class="flag nl"></span>
        Amsterdam · 24 ms
      </div>
    </div>
  </div>

  <!-- V02 Server Selector -->
  <div class="stage vpn-stage">
    <span class="label">V02 · Server Selector</span>
    <div class="v02-wrap">
      <div class="v02-trigger">
        <div class="v02-flag-wrap">
          <span class="flag nl v02-flag-old"></span>
          <span class="flag pl v02-flag-new"></span>
        </div>
        <div class="v02-name">
          <div class="v02-name-main">
            <span class="v02-old">Netherlands</span>
            <span class="v02-new">Poland</span>
          </div>
          <div class="v02-name-sub">Amsterdam</div>
        </div>
        <svg class="v02-chev" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
      <div class="v02-dropdown">
        <div class="v02-opt o1">
          <span class="flag nl"></span>
          <span class="v02-opt-name">Netherlands</span>
        </div>
        <div class="v02-opt o2">
          <span class="flag pl"></span>
          <span class="v02-opt-name">Poland</span>
          <svg class="v02-check" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <div class="v02-opt">
          <span class="flag de"></span>
          <span class="v02-opt-name">Germany</span>
        </div>
        <div class="v02-opt">
          <span class="flag ch"></span>
          <span class="v02-opt-name">Switzerland</span>
        </div>
      </div>
    </div>
  </div>

  <!-- V03 iPhone DinoVPN -->
  <div class="stage vpn-stage iphone-stage">
    <span class="label">V03 · iPhone · DinoVPN</span>
    <div class="iphone-wrap">
      <div class="iphone">
        <div class="iphone-screen">

          <!-- Dynamic Island -->
          <div class="dynamic-island"></div>

          <!-- Status bar -->
          <div class="ip-status-bar">
            <div class="ip-status-left">
              <span class="ip-time">20:36</span>
              <svg class="ip-location" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
            </div>
            <div class="ip-status-right">
              <svg viewBox="0 0 16 12" fill="currentColor"><rect x="0" y="8" width="2.5" height="4" rx="0.5"/><rect x="3.5" y="6" width="2.5" height="6" rx="0.5"/><rect x="7" y="3" width="2.5" height="9" rx="0.5"/><rect x="10.5" y="0" width="2.5" height="12" rx="0.5"/></svg>
              <svg viewBox="0 0 16 12" fill="currentColor"><path d="M8 11.5c-.8 0-1.5-.7-1.5-1.5S7.2 8.5 8 8.5s1.5.7 1.5 1.5-0.7 1.5-1.5 1.5zM4.5 7.5C6 6 8 5.5 8 5.5s2 0.5 3.5 2l1.2-1.2C10.5 4.2 8.5 3.5 8 3.5s-2.5 0.7-4.7 2.8L4.5 7.5zM1.3 4.3C3.8 2 6.5 1 8 1s4.2 1 6.7 3.3l1.2-1.2C13.2 0.6 10 0 8 0S2.8 0.6 0.1 3.1L1.3 4.3z"/></svg>
              <div class="ip-battery"><i></i></div>
            </div>
          </div>

          <!-- Header -->
          <div class="happ-header">
            <div class="happ-icon-btn">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </div>
            <div class="happ-icon-btn">
              <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </div>
          </div>

          <!-- Power -->
          <div class="happ-power-wrap">
            <div class="power-btn">
              <span class="ripple"></span>
              <svg viewBox="0 0 24 24">
                <path d="M12 3v9"/>
                <path d="M6.5 6.5a8 8 0 1 0 11 0"/>
              </svg>
            </div>
            <div class="hide-all">Скрыть все</div>
          </div>

          <!-- Status -->
          <div class="happ-status">
            <span class="hs-off">Not connected</span>
            <span class="hs-conn">Connecting...</span>
            <span class="hs-on">Connected</span>
          </div>

          <!-- Connection stats (только когда подключено) -->
          <div class="connection-stats">
            <div class="conn-stat dl">
              <svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="5 12 12 19 19 12"/></svg>
              <div class="val">
                <span>142 KB/s</span>
                <span>2.4 MB/s</span>
                <span>1.8 MB/s</span>
              </div>
            </div>
            <div class="conn-stat ul">
              <svg viewBox="0 0 24 24"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
              <div class="val">
                <span>34 KB/s</span>
                <span>512 KB/s</span>
                <span>680 KB/s</span>
              </div>
            </div>
          </div>

          <!-- Subscription -->
          <div class="sub-card">
            <div class="sub-header">
              <svg class="sub-chevron" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
              <span class="sub-name">DinoVPN</span>
              <div class="sub-actions">
                <svg class="rotating" viewBox="0 0 24 24"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
              </div>
            </div>
            <div class="sub-meta">22.07.2026 20:30 | Автообновление • 12 ч.</div>
            <div class="traffic-row">
              <div class="traffic-info">i</div>
              <div class="traffic-bar-wrap">
                <i></i>
                <span>7 GB/∞</span>
              </div>
              <span class="traffic-expires">Истекает: 21.07.2028</span>
              <svg class="traffic-plane" viewBox="0 0 24 24"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>
            </div>
          </div>

          <!-- Server list -->
          <div class="server-list">
            <div class="server-item">
              <span class="server-flag flag-nl"></span>
              <div class="server-info">
                <div class="server-name">Нидерланды VLESS (⚡ Быстрый)</div>
                <div class="server-desc">VLESS | TCP | Reality</div>
              </div>
              <svg class="server-chevron" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <div class="server-item">
              <span class="server-flag flag-nl"></span>
              <div class="server-info">
                <div class="server-name">Нидерланды XHTTP (⚡ Быстрый)</div>
                <div class="server-desc">VLESS | xhttp | Reality</div>
              </div>
              <svg class="server-chevron" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <div class="server-item">
              <span class="server-flag flag-nl"></span>
              <div class="server-info">
                <div class="server-name">Нидерланды HY2 (⚡ Быстрый)</div>
                <div class="server-desc">Hysteria | hysteria | TLS</div>
              </div>
              <svg class="server-chevron" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <div class="server-item">
              <span class="server-flag flag-br"></span>
              <div class="server-info">
                <div class="server-name">Бразилия VLESS (⚡ Быстрый)</div>
                <div class="server-desc">VLESS | TCP | Reality</div>
              </div>
              <svg class="server-chevron" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <div class="server-item">
              <span class="server-flag flag-br"></span>
              <div class="server-info">
                <div class="server-name">Бразилия XHTTP (⚡ Быстрый)</div>                <div class="server-desc">VLESS | xhttp | Reality</div>
              </div>
              <svg class="server-chevron" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <div class="server-item">
              <span class="server-flag flag-br"></span>
              <div class="server-info">
                <div class="server-name">Бразилия HY2 (⚡ Быстрый)</div>
                <div class="server-desc">Hysteria | hysteria | TLS</div>
              </div>
              <svg class="server-chevron" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <div class="server-item">
              <span class="server-flag flag-ru"></span>
              <div class="server-info">
                <div class="server-name">Россия VLESS (⚡ Быстрый)</div>
                <div class="server-desc">VLESS | TCP | Reality</div>
              </div>
              <svg class="server-chevron" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
            <div class="server-item">
              <span class="server-flag flag-ru"></span>
              <div class="server-info">
                <div class="server-name">Россия XHTTP (⚡ Быстрый)</div>
                <div class="server-desc">VLESS | xhttp | Reality</div>
              </div>
              <svg class="server-chevron" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
            </div>
          </div>

          <!-- Home indicator -->
          <div class="home-indicator"></div>

        </div>
      </div>
    </div>
  </div>

</div></div><div class="library-logo-panel" hidden><iframe class="library-reference-frame logo-reference-frame" src="./logos-reference.html?v=logo-only-rounded-4" title="Оригинальная коллекция логотипов" loading="lazy"></iframe></div><div class="library-infographic-panel" hidden><iframe class="library-reference-frame infographic-reference-frame" src="./infographic-reference.html" title="Оригинальная коллекция инфографики" loading="lazy"></iframe></div><div class="library-empty-state" hidden><span class="library-empty-icon"><i data-lucide="sparkles"></i></span><h2 class="library-empty-title"></h2><p>Эта категория появится здесь на следующих этапах разработки.</p></div>';
 const grid=section.querySelector('.library-background-grid'),heading=section.querySelector('.library-section-heading'),empty=section.querySelector('.library-empty-state'),total=section.querySelector('.library-total'),subtitles=section.querySelector('.library-subtitles');
 const uiPanel=section.querySelector('.library-ui-panel'),logoPanel=section.querySelector('.library-logo-panel'),infographicPanel=section.querySelector('.library-infographic-panel'),iconPanel=section.querySelector('.library-icon-panel');
 const subtitleControls=createSubtitleLibrary(subtitles.querySelector('.subtitle-presets'));
 const accentControls=createAccentLibrary(subtitles.querySelector('.accent-presets'));
 const iconControls=createIconGallery(iconPanel);
 const backgroundControls=attachOriginalBackgrounds(grid,section);

 let selectedCard=null;
 const selectCard=card=>{
  const next=selectedCard===card?null:card;
  grid.querySelectorAll('.background-card').forEach(item=>{const on=item===next;item.classList.toggle('is-selected',on);item.setAttribute('aria-pressed',String(on));});
  selectedCard=next;
  if(next)localStorage.setItem('clipsvi-selected-background',String(Number(next.dataset.backgroundIndex)));
  grid.querySelectorAll('.s4 svg').forEach(svg=>{if(svg.pauseAnimations)svg.pauseAnimations();});
  if(next){const svg=next.querySelector('.s4 svg');if(svg&&svg.unpauseAnimations)svg.unpauseAnimations();backgroundControls.start(Number(next.dataset.backgroundIndex));}
  else backgroundControls.stop();
 };
 grid.addEventListener('click',e=>{const card=e.target.closest('.background-card');if(card)selectCard(card);});
 grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.background-card')){e.preventDefault();selectCard(e.target);}});
 section.querySelectorAll('.library-category').forEach(btn=>btn.addEventListener('click',()=>{
  section.querySelectorAll('.library-category').forEach(b=>{const on=b===btn;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));});
  const isBackgrounds=btn.dataset.category==='backgrounds';
  const isSubtitles=btn.dataset.category==='subtitles';
  const isUi=btn.dataset.category==='ui',isLogos=btn.dataset.category==='logos',isInfographics=btn.dataset.category==='infographics',isIcons=btn.dataset.category==='icons';
  grid.hidden=heading.hidden=total.hidden=!isBackgrounds;subtitles.hidden=!isSubtitles;iconPanel.hidden=!isIcons;uiPanel.hidden=!isUi;logoPanel.hidden=!isLogos;infographicPanel.hidden=!isInfographics;empty.hidden=isBackgrounds||isSubtitles||isUi||isLogos||isInfographics||isIcons;
  if(!isSubtitles){subtitleControls.stop();accentControls.stop();}
  if(!isIcons)iconControls.stop();
  if(!isBackgrounds){if(!isUi&&!isLogos&&!isInfographics&&!isIcons)empty.querySelector('h2').textContent=categories.find(c=>c[0]===btn.dataset.category)[1];backgroundControls.stop();selectedCard=null;grid.querySelectorAll('.s4 svg').forEach(svg=>{if(svg.pauseAnimations)svg.pauseAnimations();});grid.querySelectorAll('.background-card').forEach(card=>{card.classList.remove('is-selected');card.setAttribute('aria-pressed','false');});}
 }));
 section.querySelectorAll('.library-reference-frame').forEach(frame=>frame.addEventListener('load',()=>{try{const doc=frame.contentDocument;const height=doc.documentElement.scrollHeight;frame.style.height=Math.max(500,height+24)+'px';}catch{}}));
 const observer=new MutationObserver(()=>{if(!section.isConnected){backgroundControls.destroy();subtitleControls.stop();accentControls.stop();iconControls.destroy();observer.disconnect();}});
 observer.observe(section.parentNode||document.body,{childList:true,subtree:true});
 return section;
}
