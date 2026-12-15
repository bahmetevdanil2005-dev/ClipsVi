import { icon } from '../components/icons.js';

const STORAGE_KEY = 'clipsvi-theme-settings-v1';
const DEFAULTS = {
  accent: '#438cff',
  secondary: '#2563eb',
  highlight: '#60a5fa',
  font: 'Montserrat'
};
const FONTS = [
  { name: "Montserrat", label: "Montserrat", sample: "Геометричный универсальный" },
  { name: "Inter", label: "Inter", sample: "Чистый современный" },
  { name: "Manrope", label: "Manrope", sample: "Мягкий геометричный" },
  { name: "Rubik", label: "Rubik", sample: "Округлый выразительный" },
  { name: "IBM Plex Sans", label: "IBM Plex Sans", sample: "Редакционный технический" },
  { name: "Roboto", label: "Roboto", sample: "Универсальный нейтральный" },
  { name: "Open Sans", label: "Open Sans", sample: "Читаемый универсальный" },
  { name: "PT Sans", label: "PT Sans", sample: "Русский классический гротеск" },
  { name: "Ubuntu", label: "Ubuntu", sample: "Характерный гуманистический" },
  { name: "Golos Text", label: "Golos Text", sample: "Современный русский гротеск" },
  { name: "Fira Sans", label: "Fira Sans", sample: "Технический гротеск" },
  { name: "Oswald", label: "Oswald", sample: "Узкий высокий" },
  { name: "Roboto Condensed", label: "Roboto Condensed", sample: "Узкий компактный" },
  { name: "PT Serif", label: "PT Serif", sample: "Классический с засечками" },
  { name: "Noto Serif", label: "Noto Serif", sample: "Универсальная антиква" },
  { name: "Playfair Display", label: "Playfair Display", sample: "Контрастный журнальный" },
  { name: "Cormorant Garamond", label: "Cormorant Garamond", sample: "Изящный кинематографичный" },
  { name: "Lora", label: "Lora", sample: "Мягкий книжный" },
  { name: "Caveat", label: "Caveat", sample: "Рукописный" },
  { name: "Bad Script", label: "Bad Script", sample: "Рисованный от руки" },
  { name: "Comfortaa", label: "Comfortaa", sample: "Округлый мягкий" },
  { name: "Unbounded", label: "Unbounded", sample: "Футуристичный дисплейный" },
  { name: "Russo One", label: "Russo One", sample: "Жирный спортивный" },
  { name: "Yeseva One", label: "Yeseva One", sample: "Плакатный с засечками" },
  { name: "Noto Sans", label: "Noto Sans", sample: "Нейтральный универсальный" },
  { name: "Noto Sans Mono", label: "Noto Sans Mono", sample: "Моноширинный технический" }
];

function readSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }; }
  catch { return { ...DEFAULTS }; }
}
function validHex(value) { return /^#[0-9a-f]{6}$/i.test(value); }
// Настройки персонализируют только видеоряд. Глобальную тему приложения не меняем.
function applySettings(_value) {}
function hexToRgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
function saveSettings(value) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  applySettings(value);
}

export function applySavedTheme() { applySettings(readSettings()); }

export function render() {
  const section = document.createElement('section');
  section.className = 'view settings-view';
  const current = readSettings();
  applySettings(current);
  section.innerHTML = `
    <div class="settings-heading">
      <div><p class="view-eyebrow">ПЕРСОНАЛИЗАЦИЯ</p><h1 class="view-title">Настройки</h1>
      <p class="view-description">Создай собственный стиль ClipsVi. Изменения можно предварительно посмотреть и в любой момент вернуть стандартную тему.</p></div>
      <button class="settings-reset" type="button" data-reset>${icon('rotate-ccw')} <span>По умолчанию</span></button>
    </div>
    <div class="settings-layout">
      <div class="settings-main">
        <section class="settings-card">
          <div class="settings-card-head"><div><span class="settings-index">01</span><h2>Цветовая тема</h2></div><p>Настрой основные цвета интерфейса и элементов</p></div>
          <div class="settings-colors">
            ${[['accent','Акцентный цвет','Основные выделения'],['secondary','Дополнительный','Второй цвет темы'],['highlight','Цвет деталей','Акценты и маркеры']].map(([key,label,desc]) => `
              <label class="settings-color-row"><span><b>${label}</b><small>${desc}</small></span><span class="settings-color-control"><input type="color" data-color="${key}" aria-label="${label}"><input type="text" data-hex="${key}" maxlength="7" spellcheck="false" aria-label="HEX ${label}"></span></label>`).join('')}
          </div>
        </section>
        <section class="settings-card">
          <div class="settings-card-head"><div><span class="settings-index">02</span><h2>Палитра из изображения</h2></div><p>Загрузи фото — ClipsVi выделит сочетающиеся цвета</p></div>
          <label class="settings-upload" data-upload-zone>
            <input type="file" accept="image/*" data-image hidden>
            <span class="settings-upload-icon">${icon('image-plus')}</span><b>Загрузить изображение</b><small>PNG, JPG или WEBP · обработка происходит на устройстве</small>
          </label>
          <div class="settings-palette" data-palette hidden></div>
          <p class="settings-hint" data-image-status>Палитра появится здесь после загрузки изображения.</p>
          <button class="settings-apply-palette" type="button" data-apply-palette disabled>Применить палитру</button>
        </section>
        <section class="settings-card">
          <div class="settings-card-head"><div><span class="settings-index">03</span><h2>Шрифты</h2></div><p>Выбери гарнитуру и сразу оцени её в предпросмотре</p></div>
          <div class="settings-font-list">
            ${FONTS.map(font => `<button class="settings-font-option" type="button" data-font="${font.name}"><span class="settings-font-meta"><b>${font.label}</b><small>${font.sample}</small></span><span class="settings-font-sample" style="font-family:'${font.name}',sans-serif">Жж Яя 123</span><span class="settings-font-check">${icon('check')}</span></button>`).join('')}
          </div>
        </section>
      </div>
      <aside class="settings-preview-card">
        <div class="settings-preview-top"><span>ПРЕДПРОСМОТР</span><span class="settings-live"><i></i> LIVE</span></div>
        <div class="settings-preview" data-preview>
          <div class="settings-preview-art"><span class="settings-preview-orb"></span><span class="settings-preview-orb second"></span><span class="settings-preview-tag">CLIPSVI / STUDIO</span><div class="settings-preview-copy"><small>ТВОЙ СТИЛЬ</small><h3>Создавай<br>свои<br><em>истории.</em></h3><p>Создавай. Настраивай. Публикуй.</p></div><div class="settings-preview-button">Начать проект <span>↗</span></div></div>
        </div>
        <p class="settings-preview-note">Предпросмотр обновляется сразу при изменении цветов и шрифта.</p>
      </aside>
    </div>`;
  let value = { ...current };
  let extracted = [];
  const colorInputs = [...section.querySelectorAll('[data-color]')];
  const hexInputs = [...section.querySelectorAll('[data-hex]')];
  const paletteBox = section.querySelector('[data-palette]');
  const status = section.querySelector('[data-image-status]');
  const applyPalette = section.querySelector('[data-apply-palette]');

  function sync() {
    saveSettings(value);
    colorInputs.forEach(input => { input.value = value[input.dataset.color]; });
    hexInputs.forEach(input => { input.value = value[input.dataset.hex]; });
    section.querySelectorAll('[data-font]').forEach(button => button.classList.toggle('active', button.dataset.font === value.font));
    const preview = section.querySelector('[data-preview]');
    preview.style.setProperty('--preview-accent', value.accent);
    preview.style.setProperty('--preview-secondary', value.secondary);
    preview.style.setProperty('--preview-highlight', value.highlight);
    preview.style.fontFamily = value.font === 'Arial' ? 'Arial,sans-serif' : "'" + value.font + "',sans-serif";
  }
  colorInputs.forEach(input => input.addEventListener('input', () => {
    value[input.dataset.color] = input.value.toLowerCase(); sync();
  }));
  hexInputs.forEach(input => input.addEventListener('change', () => {
    const key = input.dataset.hex, hex = input.value.trim();
    if (validHex(hex)) { value[key] = hex.toLowerCase(); sync(); }
    else input.value = value[key];
  }));
  section.querySelectorAll('[data-font]').forEach(button => button.addEventListener('click', () => {
    value.font = button.dataset.font; sync();
  }));

  section.querySelector('[data-image]').addEventListener('change', async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { status.textContent = 'Выбери файл изображения.'; return; }
    status.textContent = 'Анализируем цвета изображения…';
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const img = await new Promise((resolve, reject) => {
        const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = dataUrl;
      });
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, 100 / Math.max(img.width, img.height));
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) throw new Error('Браузер не смог создать canvas для анализа изображения');
      // Прозрачные участки компонуем на нейтральном фоне, чтобы PNG не давал пустой выборки.
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const bins = new Map();
      let darkest=null, lightest=null, darkY=Infinity, lightY=-Infinity;
      for(let i=0;i<pixels.length;i+=4){
        const r=pixels[i],g=pixels[i+1],b=pixels[i+2],a=pixels[i+3];
        if(a<180)continue;
        const y=.2126*r+.7152*g+.0722*b;
        if(y<darkY){darkY=y;darkest={r,g,b};}
        if(y>lightY){lightY=y;lightest={r,g,b};}
        const qr=Math.round(r/12)*12,qg=Math.round(g/12)*12,qb=Math.round(b/12)*12;
        const key=[qr,qg,qb].map(v=>Math.min(255,v).toString(16).padStart(2,'0')).join('');
        const bin=bins.get(key)||{r:0,g:0,b:0,count:0};
        bin.r+=r;bin.g+=g;bin.b+=b;bin.count++;bins.set(key,bin);
      }
      const ranked=[...bins.values()].sort((a,b)=>b.count-a.count).map(p=>'#'+[p.r,p.g,p.b].map(v=>Math.round(v/p.count).toString(16).padStart(2,'0')).join(''));
      // Greedy color separation: compare each candidate only with colors already accepted.
      extracted=[];
      for(const hex of ranked){
        if(extracted.every(chosen=>colorDistance(hex,chosen)>30))extracted.push(hex);
        if(extracted.length===8)break;
      }
      if(!extracted.length && ranked.length)extracted=[ranked[0]];
      if(!extracted.length || !darkest || !lightest)throw new Error('Не удалось получить пиксели изображения для анализа');
      const seed=extracted;
      const pick=(i)=>seed[Math.min(i,seed.length-1)];
      const darkTone=rgbHex(darkest), lightTone=rgbHex(lightest);
      const palettes={
        backgrounds:{base:pick(0),deep:shadeColor(pick(0),-32),soft:pick(1),glow:pick(2),light:lightTone},
        icons:{primary:pick(0),secondary:pick(1),accent:pick(2),outline:lightTone,contrast:darkTone},
        subtitles:{text:lightTone,accent:pick(1),outline:darkTone,highlight:pick(2),background:darkTone},
        infographic:{surface:darkTone,surfaceAlt:shadeColor(darkTone,18),title:lightTone,text:lightTone,accent:pick(1),data:pick(2),line:pick(3),muted:shadeColor(lightTone,-28)}
      };
      value.palettes=palettes;
      renderGeneratedPalettes();
      paletteBox.hidden=false;
      status.textContent='Готово: созданы четыре отдельные палитры для видеоряда.';
      applyPalette.disabled=false;
    } catch (error) {
      console.error('ClipsVi photo palette analysis failed:', error);
      status.textContent = 'Не удалось проанализировать изображение: ' + (error?.message || 'неизвестная ошибка');
    }
  });
  function renderGeneratedPalettes(){
    const groups=[
      ['backgrounds','Фоны',['base','deep','soft','glow','light']],
      ['icons','Иконки',['primary','secondary','accent','outline','contrast']],
      ['subtitles','Субтитры',['text','accent','outline','highlight','background']],
      ['infographic','Инфографика',['surface','surfaceAlt','title','text','accent','data','line','muted']]
    ];
    paletteBox.innerHTML=groups.map(([key,label,roles])=>'<div class="settings-palette-group"><b>'+label+'</b><div class="settings-palette-swatches">'+roles.map(role=>'<label class="settings-role-swatch"><i style="background:'+value.palettes[key][role]+'"></i><small>'+role+'</small><input type="color" data-palette-color="'+key+'.'+role+'" value="'+value.palettes[key][role]+'" aria-label="'+label+' '+role+'"></label>').join('')+'</div></div>').join('');
    paletteBox.querySelectorAll('[data-palette-color]').forEach(input=>input.addEventListener('input',()=>{
      const [group,role]=input.dataset.paletteColor.split('.');
      value.palettes[group][role]=input.value.toLowerCase();
      input.previousElementSibling.style.background=input.value;
      saveSettings(value);
    }));
  }
  applyPalette.addEventListener('click', () => {
    if (!value.palettes) return;
    value.accent=value.palettes.subtitles.accent;
    value.secondary=value.palettes.icons.secondary;
    value.highlight=value.palettes.infographic.data;
    sync();
    renderGeneratedPalettes();
  });
  section.querySelector('[data-reset]').addEventListener('click', () => {
    value = { ...value, accent: DEFAULTS.accent, secondary: DEFAULTS.secondary, highlight: DEFAULTS.highlight, palettes: null };
    sync();
    paletteBox.hidden = true; applyPalette.disabled = true;
    status.textContent = 'Исходные цвета ClipsVi восстановлены.';
  });
  sync();
  return section;
}

function colorDistance(a,b) {
  const x=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16));
  const y=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));
  return Math.sqrt(x.reduce((sum,n,i)=>sum+(n-y[i])**2,0));
}
function rgbHex(p){return '#'+[p.r,p.g,p.b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');}
function contrastColor(hex){const n=parseInt(hex.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255;return (r*.299+g*.587+b*.114)>150?'#111722':'#f7f9fc';}
function shadeColor(hex,amount){const n=parseInt(hex.slice(1),16),f=v=>Math.max(0,Math.min(255,v+amount)).toString(16).padStart(2,'0');return '#'+f(n>>16)+f((n>>8)&255)+f(n&255);}
function shiftHue(hex, degrees) {
  const n=parseInt(hex.slice(1),16), r=(n>>16)/255, g=((n>>8)&255)/255, b=(n&255)/255;
  const max=Math.max(r,g,b), min=Math.min(r,g,b), d=max-min;
  let h=0, s=max===0?0:d/max, l=(max+min)/2;
  if(d){if(max===r)h=((g-b)/d+(g<b?6:0))/6;else if(max===g)h=((b-r)/d+2)/6;else h=((r-g)/d+4)/6;}
  h=(h+degrees/360)%1;
  const hue=(p,q,t)=>{if(t<0)t++;if(t>1)t--;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;};
  const q=l<.5?l*(1+s):l+s-l*s, p=2*l-q;
  const rgb=s?[hue(p,q,h+1/3),hue(p,q,h),hue(p,q,h-1/3)]:[l,l,l];
  return '#'+rgb.map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
}
