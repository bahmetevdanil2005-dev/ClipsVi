import { renderHeader } from './components/header.js';
import { refreshIcons } from './components/icons.js';
import { renderFloatingIsland } from './components/floating-island.js';
import * as projects from './views/projects.js';
import * as library from './views/library.js';
import * as create from './views/create.js';
import * as news from './views/news.js';
import * as settings from './views/settings.js';

const views = { projects, library, create, news, settings };
const viewTitles = { projects: 'Проекты', create: 'Создать видео', library: 'Библиотека', news: 'Новости', settings: 'Настройки' };
let activeView = 'projects';
let navigating = false;

const headerRoot = document.getElementById('app-header');
const contentRoot = document.getElementById('app-content');
const islandRoot = document.getElementById('app-island');

headerRoot.append(renderHeader());
const sectionTitle = headerRoot.querySelector('[data-header-title]');
function updateHeaderTitle(view) { if (sectionTitle) sectionTitle.textContent = viewTitles[view] || ''; }
updateHeaderTitle(activeView);

function paintIsland() {
  const buttons = islandRoot.querySelectorAll('.island-button');
  if (!buttons.length) {
    islandRoot.append(renderFloatingIsland(activeView, navigateTo));
    refreshIcons(islandRoot);
    return;
  }

  buttons.forEach(button => {
    const isActive = button.dataset.route === activeView;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-current', isActive ? 'page' : 'false');
  });
}

function showInitialView() {
  const view = views[activeView].render();
  view.classList.add('is-entering');
  contentRoot.replaceChildren(view);
  refreshIcons(contentRoot);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    view.classList.remove('is-entering');
    view.classList.add('is-visible');
  }));
  paintIsland();
}

function navigateTo(nextView) {
  if (!views[nextView] || nextView === activeView || navigating) return;
  navigating = true;
  const current = contentRoot.querySelector('.view');
  if (current) current.classList.add('is-leaving');
  window.setTimeout(() => {
    try {
      const next = views[nextView].render();
      activeView = nextView;
      updateHeaderTitle(activeView);
      next.classList.add('is-entering');
      contentRoot.replaceChildren(next);
      refreshIcons(contentRoot);
      paintIsland();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        next.classList.remove('is-entering');
        next.classList.add('is-visible');
      }));
    } catch (error) {
      console.error('Не удалось открыть раздел:', nextView, error);
    } finally {
      window.setTimeout(() => { navigating = false; }, 430);
    }
  }, 180);
}

window.addEventListener('clipsvi:navigate',event=>{const target=event.detail?.view;if(target&&views[target])navigateTo(target);});

showInitialView();

// News Radar from ClipVi v0.4: resize the embedded workspace and pass selected news into the video creator.
window.addEventListener('message', event => {
  if (event.origin !== window.location.origin) return;
  const frame = document.querySelector('.news-radar-frame');
  if (!frame || event.source !== frame.contentWindow) return;

  if (event.data?.type === 'clipvi-news-height') {
    const height = Number(event.data.height);
    if (Number.isFinite(height)) frame.style.height = Math.max(800, Math.min(12000, height)) + 'px';
    return;
  }

  if (event.data?.type === 'clipvi-create-video') {
    const title = String(event.data.title || '').trim();
    const prompt = String(event.data.prompt || '').trim();
    navigateTo('create');
    window.setTimeout(() => {
      const createView = contentRoot.querySelector('.create-view');
      const promptField = createView?.querySelector('[data-prompt]');
      const formatField = createView?.querySelector('[data-format]');
      if (promptField) {
        promptField.value = [title, prompt].filter(Boolean).join('\\n\\n');
        promptField.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (formatField && /горизонтальное видео|16:9/i.test(prompt)) {
        formatField.value = '16:9';
        formatField.dispatchEvent(new Event('change', { bubbles: true }));
      } else if (formatField && /вертикальное видео|9:16/i.test(prompt)) {
        formatField.value = '9:16';
        formatField.dispatchEvent(new Event('change', { bubbles: true }));
      }
      promptField?.focus();
    }, 260);
  }
});
