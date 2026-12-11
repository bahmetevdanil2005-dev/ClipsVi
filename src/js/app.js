import { renderHeader } from './components/header.js';
import { renderFloatingIsland } from './components/floating-island.js';
import * as projects from './views/projects.js';
import * as library from './views/library.js';
import * as create from './views/create.js';
import * as news from './views/news.js';
import * as settings from './views/settings.js';

const views = { projects, library, create, news, settings };
let activeView = 'projects';
let navigating = false;

const headerRoot = document.getElementById('app-header');
const contentRoot = document.getElementById('app-content');
const islandRoot = document.getElementById('app-island');

headerRoot.append(renderHeader());

function paintIsland() {
  islandRoot.replaceChildren(renderFloatingIsland(activeView, navigateTo));
}

function showInitialView() {
  const view = views[activeView].render();
  view.classList.add('is-entering');
  contentRoot.replaceChildren(view);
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
    activeView = nextView;
    const next = views[nextView].render();
    next.classList.add('is-entering');
    contentRoot.replaceChildren(next);
    paintIsland();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      next.classList.remove('is-entering');
      next.classList.add('is-visible');
    }));
    window.setTimeout(() => { navigating = false; }, 430);
  }, 180);
}

showInitialView();