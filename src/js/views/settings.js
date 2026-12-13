import { icon } from '../components/icons.js';
export function render() {
  const section = document.createElement('section');
  section.className = 'view';
  section.innerHTML = `
    <h1 class="view-title">Настройки</h1>
    <div class="placeholder-panel"><div><div class="placeholder-mark">${icon('settings')}</div><h2 class="placeholder-title">Настройки приложения</h2><p class="placeholder-note">Раздел пока находится в разработке</p></div></div>`;
  return section;
}