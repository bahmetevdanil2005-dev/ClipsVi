import { icon } from '../components/icons.js';
export function render() {
  const section = document.createElement('section');
  section.className = 'view';
  section.innerHTML = `
    <p class="view-eyebrow">04 / DISCOVER</p>
    <h1 class="view-title">Новости<span style="color:var(--accent)">.</span></h1>
    <p class="view-description">Актуальные темы и инфоповоды для новых публикаций. Этот раздел станет источником идей и вдохновения.</p>
    <div class="placeholder-panel"><div><div class="placeholder-mark">${icon('news')}</div><h2 class="placeholder-title">Здесь будут новости и идеи</h2><p class="placeholder-note">Раздел пока находится в разработке</p></div></div>`;
  return section;
}