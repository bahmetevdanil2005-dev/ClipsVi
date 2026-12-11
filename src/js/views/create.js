import { icon } from '../components/icons.js';
export function render() {
  const section = document.createElement('section');
  section.className = 'view';
  section.innerHTML = `
    <p class="view-eyebrow">03 / CREATION</p>
    <h1 class="view-title">Создать<span style="color:var(--accent)">.</span></h1>
    <p class="view-description">Главное место для воплощения идей в видео. Здесь постепенно появится редактор ClipsVi.</p>
    <div class="placeholder-panel"><div><div class="placeholder-mark">${icon('create')}</div><h2 class="placeholder-title">Пространство для создания</h2><p class="placeholder-note">Редактор пока находится в разработке</p></div></div>`;
  return section;
}