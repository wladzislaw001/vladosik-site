const labels={
  ru:{library:'Медиатека',music:'Музыка',books:'Книги',support:'Поддержать',read:'Читать',all:'Открыть плеер',yandex:'Яндекс Музыка ↗',titles:['Жизнь в рассрочку','На пороге неизвестного','Когда мир разучился быть живым']},
  en:{library:'Library',music:'Music',books:'Books',support:'Support',read:'Read in Russian',all:'Open player',yandex:'Yandex Music ↗',titles:['Life on Installments','On the Threshold of the Unknown','When the World Forgot How to Be Alive']},
  pl:{library:'Biblioteka',music:'Muzyka',books:'Książki',support:'Wesprzyj',read:'Czytaj po rosyjsku',all:'Otwórz odtwarzacz',yandex:'Yandex Music ↗',titles:['Życie na raty','Na progu nieznanego','Kiedy świat zapomniał, jak żyć']}
};
const books=document.querySelector('#books');
['installments','threshold','alive'].forEach((slug,i)=>{
  const row=document.createElement('article');
  row.innerHTML=`<a href="../read/${slug}.html"><img src="../media/${slug}.jpg" alt=""></a><div><a class="title" href="../read/${slug}.html" data-book="${i}"></a>
  <div class="links"><a href="../read/${slug}.html" data-text="read"></a><a href="../media/${slug}.epub" download>EPUB ↓</a></div></div>`;
  books.append(row);
});
function language(lang) {
  if (!Object.hasOwn(labels,lang)) lang='ru';
  const t=labels[lang];
  document.documentElement.lang=lang;
  document.title=t.library+' · AMISCat';
  document.querySelectorAll('[data-text]').forEach(el=>el.textContent=t[el.dataset.text]);
  document.querySelectorAll('[data-book]').forEach(el=>{
    el.textContent=t.titles[Number(el.dataset.book)];
    el.closest('article').querySelector('img').alt=el.textContent;
  });
  document.querySelectorAll('button[lang]').forEach(btn=>btn.setAttribute('aria-pressed', String(btn.lang===lang)));
  document.querySelector('[data-text="support"]').href='../support/?lang='+lang;
  try{localStorage.setItem('amiscat-gravity-lang',lang)}catch{}
}
let current='ru';
try{ current=localStorage.getItem('amiscat-gravity-lang')||current }catch{}
language(new URLSearchParams(location.search).get('lang')||current);
document.querySelectorAll('button[lang]').forEach(btn=>btn.onclick=()=>language(btn.lang));
async function showTracks(){
  const response=await fetch('../catalog.json');
  if (!response.ok) return;
  const {works}=await response.json();
  const tracks=document.querySelector('#tracks');
  for (const item of works) {
    if (item.kind!=='track'||item.state!=='published') continue;
    const row=document.createElement('li');
    row.id='work-'+item.id;
    const link=document.createElement('a');
    link.href='../#music='+encodeURIComponent(item.id);
    const title=document.createElement('strong');
    title.textContent=item.title;
    const time=document.createElement('span');
    time.textContent=item.duration||'';
    link.append(title,time);
    row.append(link);
    tracks.append(row);
  }
  const target=document.getElementById(location.hash.slice(1));
  if (target && target.id.startsWith('work-')) target.scrollIntoView({block:'center'});
}
showTracks().catch(()=>{});
