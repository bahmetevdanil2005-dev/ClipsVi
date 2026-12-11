const icons = [
  ['sparkles','Искры','glow'],['orbit','Орбита','orbit'],['atom','Атом','spin'],['audio-waveform','Звук','wave'],['command','Команда','press'],['zap','Энергия','flash'],['fingerprint','Отпечаток','scan'],['aperture','Диафрагма','spin'],['rocket','Ракета','float'],['heart-pulse','Пульс','pulse'],['scan-eye','Сканер','scan'],['wand-sparkles','Магия','glow'],['globe-2','Глобус','orbit'],['layers-3','Слои','float'],['flame','Пламя','flicker'],['infinity','Бесконечность','wave'],['shield-check','Защита','pulse'],['circuit-board','Схема','flash'],['gem','Кристалл','float'],['telescope','Телескоп','scan'],['cloud-lightning','Облако','flash'],['sun-medium','Солнце','spin'],['moon-star','Луна','float'],['bot','Нейросеть','pulse']
 ];

export function createIconGallery(root){
 if(!root)return {stop(){}};
 root.innerHTML='<div class="icon-gallery-intro"><span class="icon-gallery-kicker">ICON SYSTEM / 01</span><h2>Анимированные иконки</h2><p>Нажми на любую — посмотри её движение. Одновременно активна только одна.</p></div><div class="icon-gallery-grid"></div>';
 const grid=root.querySelector('.icon-gallery-grid');
 grid.innerHTML=icons.map(([name,label,motion],i)=>'<button class="icon-tile" type="button" data-motion="'+motion+'" aria-pressed="false"><span class="icon-tile-art"><i data-lucide="'+name+'"></i></span><span class="icon-tile-name">'+label+'</span><span class="icon-tile-index">'+String(i+1).padStart(2,'0')+'</span></button>').join('');
 if(window.lucide)window.lucide.createIcons({root,attrs:{'stroke-width':1.55}});
 let active=null;
 const stop=()=>{if(active){active.classList.remove('is-active');active.setAttribute('aria-pressed','false');active=null;}};
 const activate=tile=>{if(active===tile){stop();return;}stop();active=tile;tile.classList.add('is-active');tile.setAttribute('aria-pressed','true');};
 grid.addEventListener('click',e=>{const tile=e.target.closest('.icon-tile');if(tile)activate(tile);});
 grid.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.icon-tile')){e.preventDefault();activate(e.target);}});
 return {stop};
}
