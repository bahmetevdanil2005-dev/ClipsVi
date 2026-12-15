export function render() {
  const section = document.createElement('section');
  section.className = 'view news-view';
  section.innerHTML = `
    <div class="news-radar-embed" style="width:100%;margin-top:8px;border:1px solid rgba(255,255,255,.1);border-radius:24px;overflow:hidden;background:#050608">
      <iframe class="news-radar-frame" src="./news-radar.html?v=clipsvi-v1" title="Новостной радар и студия идей" loading="eager" style="display:block;width:100%;height:1100px;border:0;background:#000"></iframe>
    </div>`;
  return section;
}
