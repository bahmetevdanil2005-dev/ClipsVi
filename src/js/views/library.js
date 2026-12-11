import { icon } from '../components/icons.js';
export function render() {
  const section = document.createElement('section');
  section.className = 'view';
  section.innerHTML = `
    <p class="view-eyebrow">02 / ASSETS</p>
    <h1 class="view-title">Библиотека<span style="color:var(--accent)">.</span></h1>
    <p class="view-description">Материалы, которые помогают создавать ваши видео. В будущем здесь будут фоны, субтитры, элементы и медиа.</p>
    <div class="placeholder-panel"><div><div class="placeholder-mark">${icon('library')}</div><h2 class="placeholder-title">Ваша библиотека появится здесь</h2><p class="placeholder-note">Раздел пока находится в разработке</p></div></div>`;
  return section;
}