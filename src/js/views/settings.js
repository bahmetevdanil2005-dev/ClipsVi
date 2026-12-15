import { icon } from '../components/icons.js';

const STORAGE_KEY = 'clipsvi-theme-settings-v1';
const DEFAULTS = {
  accent: '#438cff',
  secondary: '#8b5cf6',
  highlight: '#28c6b7',
  font: 'Montserrat'
};
const FONTS = [
  { name: "Montserrat", label: "Montserrat", sample: "Гротеск · геометричный" },
  { name: "Inter", label: "Inter", sample: "Гротеск · нейтральный" },
  { name: "Manrope", label: "Manrope", sample: "Гротеск · мягкий" },
  { name: "Space Grotesk", label: "Space Grotesk", sample: "Гротеск · технологичный" },
  { name: "Rubik", label: "Rubik", sample: "Гротеск · дружелюбный" },
  { name: "IBM Plex Sans", label: "IBM Plex Sans", sample: "Гротеск · редакционный" },
  { name: "Anton", label: "Anton", sample: "Жирный · плакатный" },
  { name: "Archivo Black", label: "Archivo Black", sample: "Жирный · массивный" },
  { name: "Russo One", label: "Russo One", sample: "Жирный · спортивный" },
  { name: "Unbounded", label: "Unbounded", sample: "Дисплейный · футуристичный" },
  { name: "Bungee", label: "Bungee", sample: "Дисплейный · комиксный" },
  { name: "Righteous", label: "Righteous", sample: "Дисплейный · округлый" },
  { name: "Bebas Neue", label: "Bebas Neue", sample: "Узкий · высокий" },
  { name: "Oswald", label: "Oswald", sample: "Узкий · редакционный" },
  { name: "Barlow Condensed", label: "Barlow Condensed", sample: "Узкий · современный" },
  { name: "Teko", label: "Teko", sample: "Узкий · спортивный" },
  { name: "Roboto Condensed", label: "Roboto Condensed", sample: "Узкий · универсальный" },
  { name: "Caveat", label: "Caveat", sample: "Рукописный · живой" },
  { name: "Permanent Marker", label: "Permanent Marker", sample: "Рисованный · маркерный" },
  { name: "Pacifico", label: "Pacifico", sample: "Рукописный · плавный" },
  { name: "Lobster", label: "Lobster", sample: "Рукописный · винтажный" },
  { name: "Comfortaa", label: "Comfortaa", sample: "Округлый · мягкий" },
  { name: "Playfair Display", label: "Playfair Display", sample: "С засечками · классический" },
  { name: "Cormorant Garamond", label: "Cormorant Garamond", sample: "С засечками · журнальный" },
  { name: "Abril Fatface", label: "Abril Fatface", sample: "С засечками · плакатный" },
  { name: "Press Start 2P", label: "Press Start 2P", sample: "Пиксельный · ретро" },
  { name: "Arial", label: "Arial", sample: "Системный" }
];

function readSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }; }
  catch { return { ...DEFAULTS }; }
}
function validHex(value) { return /^#[0-9a-f]{6}$/i.test(value); }
function applySettings(value) {
  const root = document.documentElement;
  root.style.setProperty('--accent', value.accent);
  root.style.setProperty('--accent-soft', hexToRgba(value.accent, .15));
  root.style.setProperty('--theme-secondary', value.secondary);
  root.style.setProperty('--theme-highlight', value.highlight);
  root.style.setProperty('--font-main', value.font === 'Arial' ? 'Arial, sans-serif' : "'" + value.font + "', sans-serif");
  document.body.style.fontFamily = 'var(--font-main)';
}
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
      <button class="settings-reset" type="button" data-reset>${icon('rotate-ccw')} <span>Сбросить</span></button>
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
            ${FONTS.map(font => `<button class="settings-font-option" type="button" data-font="${font.name}"><span class="settings-font-meta"><b>${font.label}</b><small>${font.sample}</small></span><span class="settings-font-sample" style="font-family:'${font.name}',sans-serif">Аа Бб 123</span><span class="settings-font-check">${icon('check')}</span></button>`).join('')}
          </div>
        </section>
      </div>
      <aside class="settings-preview-card">
        <div class="settings-preview-top"><span>ПРЕДПРОСМОТР</span><span class="settings-live"><i></i> LIVE</span></div>
        <div class="settings-preview" data-preview>
          <div class="settings-preview-art"><span class="settings-preview-orb"></span><span class="settings-preview-orb second"></span><span class="settings-preview-tag">CLIPSVI / STUDIO</span><div class="settings-preview-copy"><small>ТВОЙ СТИЛЬ</small><h3>Идеи<br>становятся<br><em>видео.</em></h3><p>Создавай. Настраивай. Публикуй.</p></div><div class="settings-preview-button">Начать проект <span>↗</span></div></div>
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
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const bins = new Map();
      for (let i = 0; i < pixels.length; i += 16) {
        const r=pixels[i], g=pixels[i+1], b=pixels[i+2], a=pixels[i+3];
        if (a < 180) continue;
        const max=Math.max(r,g,b), min=Math.min(r,g,b), sat=max ? (max-min)/max : 0;
        if (max < 35 || min > 238 || sat < .12) continue;
        const qr=Math.round(r/24)*24, qg=Math.round(g/24)*24, qb=Math.round(b/24)*24;
        const key=[Math.min(255,qr),Math.min(255,qg),Math.min(255,qb)].map(x=>x.toString(16).padStart(2,'0')).join('');
        bins.set(key,(bins.get(key)||0)+1);
      }
      extracted = [...bins.entries()].sort((a,b)=>b[1]-a[1]).map(([hex])=>'#'+hex).filter((hex,i,arr)=>arr.every((other,j)=>i===j||colorDistance(hex,other)>52)).slice(0,6);
      if (!extracted.length) extracted = ['#438cff','#8b5cf6','#28c6b7'];
      paletteBox.hidden = false;
      paletteBox.innerHTML = extracted.map((hex,i)=>`<button type="button" class="settings-swatch" data-swatch="${hex}" title="${hex}" aria-label="Выбрать ${hex}"><i style="background:${hex}"></i><small>${hex}</small></button>`).join('');
      paletteBox.querySelectorAll('[data-swatch]').forEach((swatch,i)=>swatch.addEventListener('click',()=>{
        value.accent=extracted[i]; sync();
        paletteBox.querySelectorAll('.settings-swatch').forEach(el=>el.classList.toggle('selected',el===swatch));
      }));
      status.textContent = `Найдено оттенков: ${extracted.length}. Выбери один или примени палитру целиком.`;
      applyPalette.disabled = false;
    } catch {
      status.textContent = 'Не удалось прочитать изображение. Попробуй другой файл.';
    }
  });
  applyPalette.addEventListener('click', () => {
    if (!extracted.length) return;
    value.accent = extracted[0];
    value.secondary = extracted[1] || shiftHue(extracted[0], 125);
    value.highlight = extracted[2] || shiftHue(extracted[0], 205);
    sync();
  });
  section.querySelector('[data-reset]').addEventListener('click', () => {
    value = { ...DEFAULTS };
    localStorage.removeItem(STORAGE_KEY);
    sync();
    paletteBox.hidden = true; applyPalette.disabled = true;
    status.textContent = 'Стандартная тема восстановлена.';
  });
  sync();
  return section;
}

function colorDistance(a,b) {
  const x=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16));
  const y=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));
  return Math.sqrt(x.reduce((sum,n,i)=>sum+(n-y[i])**2,0));
}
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
