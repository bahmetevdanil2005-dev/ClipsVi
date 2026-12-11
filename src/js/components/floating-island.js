import { icon } from './icons.js';

const items = [
  { id: 'projects', label: 'Проекты', icon: 'projects' },
  { id: 'library', label: 'Библиотека', icon: 'library' },
  { id: 'create', label: 'Создать', icon: 'create', primary: true },
  { id: 'news', label: 'Новости', icon: 'news' },
  { id: 'settings', label: 'Настройки', icon: 'settings' }
];

export function renderFloatingIsland(activeId, onNavigate) {
  const wrap = document.createElement('nav');
  wrap.className = 'island-wrap';
  wrap.setAttribute('aria-label', 'Основная навигация');
  const island = document.createElement('div');
  island.className = 'floating-island';
  items.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `island-button${item.primary ? ' create-button' : ''}${activeId === item.id ? ' is-active' : ''}`;
    button.dataset.route = item.id;
    button.setAttribute('aria-label', item.label);
    button.setAttribute('aria-current', activeId === item.id ? 'page' : 'false');
    button.innerHTML = `${icon(item.icon)}<span class="island-label">${item.label}</span>`;
    button.addEventListener('click', () => onNavigate(item.id));
    island.append(button);
  });
  wrap.append(island);
  return wrap;
}