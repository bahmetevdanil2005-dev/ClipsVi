import { icon } from '../components/icons.js';
export function render() {
  const section = document.createElement('section');
  section.className = 'view';
  section.innerHTML = `
    <p class="view-eyebrow">01 / WORKSPACE</p>
    <h1 class="view-title">Проекты<span style="color:var(--accent)">.</span></h1>
    <p class="view-description">Все ваши работы в одном месте. Здесь появится пространство для управления проектами и черновиками.</p>
    <div class="placeholder-panel"><div><div class="placeholder-mark">${icon('projects')}</div><h2 class="placeholder-title">Здесь будут ваши проекты</h2><p class="placeholder-note">Раздел пока находится в разработке</p></div></div>`;
  return section;
}