export function renderHeader() {
  const root = document.createElement('header');
  root.className = 'app-header';
  root.innerHTML = `
    <a class="brand" href="./" aria-label="ClipsVi — главная">
      <span class="brand-symbol">C</span><span class="brand-name">ClipsVi</span>
    </a>
    <div class="header-caption"><span class="header-dot"></span><span>Ваше пространство для идей</span></div>
  `;
  return root;
}