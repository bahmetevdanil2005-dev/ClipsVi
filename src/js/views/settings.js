import { icon } from '../components/icons.js';
export function render() {
  const section = document.createElement('section');
  section.className = 'view';
  section.innerHTML = `
    <p class="view-eyebrow">05 / PREFERENCES</p>
    <h1 class="view-title">Настройки<span style="color:var(--accent)">.</span></h1>
    <p class="view-description">Настройте ClipsVi под себя. Здесь будут параметры интерфейса, аккаунта и приложения.</p>
    <div class="placeholder-panel"><div><div class="placeholder-mark">${icon('settings')}</div><h2 class="placeholder-title">Настройки приложения</h2><p class="placeholder-note">Раздел пока находится в разработке</p></div></div>`;
  return section;
}