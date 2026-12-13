import { icon } from '../components/icons.js';
export function render() {
  const section = document.createElement('section');
  section.className = 'view';
  section.innerHTML = `
    <div class="placeholder-panel"><div><div class="placeholder-mark">${icon('news')}</div><h2 class="placeholder-title">Здесь будут новости и идеи</h2><p class="placeholder-note">Раздел пока находится в разработке</p></div></div>`;
  return section;
}