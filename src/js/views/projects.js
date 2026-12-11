import { icon } from '../components/icons.js';
import { listProjects, deleteProject, saveDraft } from '../project-store.js';
export function render() {
 const section=document.createElement('section');section.className='view projects-view';
 section.innerHTML=`
  <p class="view-eyebrow">01 / WORKSPACE</p>
  <h1 class="view-title">Проекты<span style="color:var(--accent)">.</span></h1>
  <p class="view-description">Готовые видео хранятся здесь. Черновик создания автоматически сохраняется отдельно.</p>
  <div class="projects-list" data-projects><div class="placeholder-panel"><div><div class="placeholder-mark">${icon('projects')}</div><h2 class="placeholder-title">Загружаю проекты…</h2></div></div></div>`;
 const list=section.querySelector('[data-projects]');
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 async function refresh(){
  try{
   const projects=(await listProjects()).sort((a,b)=>b.createdAt-a.createdAt);
   if(!projects.length){list.innerHTML='<div class="placeholder-panel"><div><div class="placeholder-mark">'+icon('projects')+'</div><h2 class="placeholder-title">Пока нет готовых видео</h2><p class="placeholder-note">Собери видео в разделе «Создать» — оно автоматически появится здесь.</p></div></div>';return;}
   list.innerHTML=projects.map(p=>'<article class="project-card" data-id="'+esc(p.id)+'"><div class="project-card-preview"><span>▶</span></div><div class="project-card-info"><h2>'+esc(p.title||"Без названия")+'</h2><p>'+new Date(p.createdAt).toLocaleString('ru-RU')+' · '+esc(p.format||"9:16")+' · '+Math.round(p.duration||0)+' сек.</p><small>'+((p.segments||[]).length)+' реплик · WEBM</small></div><div class="project-card-actions"><button type="button" data-edit="'+esc(p.id)+'">Редактировать</button><button type="button" data-download="'+esc(p.id)+'">Скачать</button><button type="button" data-delete="'+esc(p.id)+'" aria-label="Удалить проект">Удалить</button></div></article>').join('');
   list.querySelectorAll('[data-edit]').forEach(btn=>btn.addEventListener('click',async()=>{const project=projects.find(x=>x.id===btn.dataset.edit);if(!project)return;if(!project.editableDraft){alert('Этот проект создан до появления редактирования. Его видео можно скачать, но исходные настройки сцен не сохранены.');return;}btn.disabled=true;try{await saveDraft({...project.editableDraft,projectId:project.id,projectCreatedAt:project.createdAt});window.dispatchEvent(new CustomEvent('clipsvi:navigate',{detail:{view:'create'}}));}catch(e){alert('Не удалось открыть проект: '+(e.message||e));btn.disabled=false;}}));
   list.querySelectorAll('[data-download]').forEach(btn=>btn.addEventListener('click',async()=>{const p=projects.find(x=>x.id===btn.dataset.download);if(!p?.video)return;const url=URL.createObjectURL(p.video),a=document.createElement('a');a.href=url;a.download=(p.title||'ClipsVi-video').replace(/[^a-zа-яё0-9-_ ]/gi,'').trim().replace(/\s+/g,'-')+'.webm';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);}));
   list.querySelectorAll('[data-delete]').forEach(btn=>btn.addEventListener('click',async()=>{if(!confirm('Удалить это видео из проектов?'))return;await deleteProject(btn.dataset.delete);refresh();}));
  }catch(e){list.innerHTML='<p class="create-message is-error">Не удалось загрузить проекты: '+esc(e.message||e)+'</p>';}
 }
 refresh();return section;
}
