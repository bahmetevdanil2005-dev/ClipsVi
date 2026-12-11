const phrases=[
 "Создавайте магию в каждом кадре",
 "Ваши эмоции важнее всего",
 "Идеальный монтаж начинается здесь",
 "Добавьте динамику и ритм",
 "Цвет решает настроение сцены",
 "Звук погружает в атмосферу",
 "Субтитры делают контент доступным",
 "Экспериментируйте со стилями",
 "Найдите свой уникальный почерк",
 "Творите и вдохновляйте других"
];

export function createSubtitleLibrary(root){
 root.innerHTML='<div class="library-section-heading"><div><h2>Субтитры</h2><p>Оригинальные стили и анимации из ClipVi v0.5</p></div><span class="library-count">8 стилей</span></div><div class="subtitle-grid"></div>';
 const grid=root.querySelector('.subtitle-grid');
 for(let i=1;i<=8;i++){
  const card=document.createElement('article');
  card.className='subtitle-card';
  card.tabIndex=0;
  card.setAttribute('role','button');
  card.setAttribute('aria-pressed','false');
  card.innerHTML='<span class="subtitle-card-number">'+String(i).padStart(2,'0')+'</span><div class="subtitle-demo anim-'+i+'"></div>';
  grid.appendChild(card);
 }
 let activeCard=null;
 function stop(card){
  if(!card)return;
  if(card._subtitleTimer)clearInterval(card._subtitleTimer);
  card._subtitleTimer=null;
  const demo=card.querySelector('.subtitle-demo');
  if(demo)demo.innerHTML='';
  card.classList.remove('is-selected');
  card.setAttribute('aria-pressed','false');
 }
 function start(card){
  if(activeCard===card){stop(card);activeCard=null;return;}
  if(activeCard)stop(activeCard);
  activeCard=card;
  card.classList.add('is-selected');
  card.setAttribute('aria-pressed','true');
  const demo=card.querySelector('.subtitle-demo');
  let phraseIndex=0;
  const showNext=()=>{
   demo.querySelectorAll('.subtitle-line').forEach(old=>{
    old.style.opacity='0';
    window.setTimeout(()=>old.remove(),400);
   });
   const line=document.createElement('div');
   line.className='subtitle-line';
   phrases[phraseIndex].split(' ').forEach((word,index)=>{
    const span=document.createElement('span');
    span.className='subtitle-word';
    span.textContent=word;
    span.style.animationDelay=(index*.08)+'s';
    line.appendChild(span);
   });
   phraseIndex=(phraseIndex+1)%phrases.length;
   demo.appendChild(line);
  };
  showNext();
  card._subtitleTimer=window.setInterval(showNext,2500);
 }
 grid.addEventListener('click',event=>{
  const card=event.target.closest('.subtitle-card');
  if(card)start(card);
 });
 grid.addEventListener('keydown',event=>{
  if((event.key==='Enter'||event.key===' ')&&event.target.matches('.subtitle-card')){
   event.preventDefault();start(event.target);
  }
 });
 return {stop(){if(activeCard)stop(activeCard);activeCard=null;}};
}
