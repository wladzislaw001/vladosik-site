const $ = (selector) => document.querySelector(selector);
const pages = [...document.querySelectorAll('.page')];
const listeningFrame = $('#listening-frame');
// Resolve all gallery routes relative to this installation, including on project Pages.
const galleryRoot = new URL('./', document.baseURI);
function galleryPath(url) {
  if (url?.origin !== galleryRoot.origin || !url.pathname.startsWith(galleryRoot.pathname)) return '';
  return '/' + url.pathname.slice(galleryRoot.pathname.length);
}
const listeningPaths = /^\/(?:read\/(?:alive|installments|threshold)\.html|workhub\/(?:index\.html)?|media-library\/(?:index\.html)?|authors\/(?:index\.html)?)$/;
function listeningDestination(anchor) {
  if (!anchor.startsWith('#listen=')) return null;
  try {
    // Older bookmarks have the short /read/... form. Never frame another repository.
    const route = decodeURIComponent(anchor.slice(8));
    const url = new URL(route.startsWith('/') && !route.startsWith(galleryRoot.pathname) ? '.' + route : route, galleryRoot);
    return listeningPaths.test(galleryPath(url)) ? url : null;
  } catch {
    return null;
  }
}
function navigate() {
  const anchor = location.hash.startsWith('#music=') ? '#music' : location.hash;
  if (anchor === '#support') {
    location.replace('support/');
    return;
  }
  const destination = listeningDestination(anchor);
  const page = destination ? $('#listening-room') : pages.find((item) => '#'+item.id === anchor) || pages[0];
  if (!destination && (anchor === '#workhub' || anchor === '#partners')) {
    location.replace('workhub/index.html'+(anchor === '#partners'?'#how':''));
    return;
  }
  if (destination && listeningFrame.src !== destination.href) listeningFrame.src = destination.href;
  document.body.dataset.page = page.id;
  document.body.classList.toggle('embedded-workhub', galleryPath(destination).startsWith('/workhub/'));
  document.body.classList.toggle('embedded-studio', galleryPath(destination).startsWith('/authors/'));
  pages.forEach((item) => { item.hidden = item !== page; });
  document.querySelectorAll('nav a').forEach((a) => {
    if (a.hash === '#'+page.id) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  setCat(false);
  window.scrollTo(0,0);
}
function plainClick(event) {
  return !event.defaultPrevented && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
}
document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!plainClick(event) || !link || link.target || link.hasAttribute('download')) return;
  if (link.closest('#cat-panel')) setCat(false);
  if (!document.body.classList.contains('music-session')) return;
  const url = new URL(link.href);
  if (galleryPath(url) === '/support/') {
    link.target = '_blank';
    link.rel = 'noopener';
    setTimeout(() => link.removeAttribute('target'), 0);
    return;
  }
  if (!listeningPaths.test(galleryPath(url))) return;
  event.preventDefault();
  location.hash = 'listen='+encodeURIComponent(galleryPath(url)+url.search+url.hash);
});
listeningFrame.addEventListener('load', () => {
  try {
    const frameDocument = listeningFrame.contentDocument;
    if (!frameDocument) return;
    frameDocument.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!plainClick(event) || !link || link.target || link.hasAttribute('download')) return;
      const url = new URL(link.href);
      if (!['/','/index.html'].includes(galleryPath(url))) return;
      event.preventDefault();
      location.hash = url.hash || '#home';
    });
  } catch {}
});
function setCat(open) {
  $('#cat-panel').hidden = !open;
  $('#cat').setAttribute('aria-expanded', String(open));
}
$('#cat').addEventListener('click', () => setCat($('#cat-panel').hidden));
const mascotButton = $('#cat');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let walking;
let walkTimer;

function stopWalking() {
  walking?.cancel();
  mascotButton.classList.remove('is-walking', 'faces-right');
}

async function walkMascot() {
  if (document.hidden || reducedMotion.matches || mascotButton.matches(':hover, :focus-visible, [aria-expanded="true"]')) return;
  const distance = Math.min(180, Math.round(innerWidth * 0.28));
  mascotButton.classList.add('is-walking');
  walking = mascotButton.animate([{ translate: '0 0' }, { translate: `-${distance}px 0` }], { duration: 2200, fill: 'forwards' });
  try {
    await walking.finished;
    mascotButton.classList.add('faces-right');
    const previous = walking;
    walking = mascotButton.animate([{ translate: `-${distance}px 0` }, { translate: '0 0' }], { duration: 2200, fill: 'forwards' });
    previous.cancel();
    await walking.finished;
  } catch {
    // An opened menu, focused control or reduced motion stops the walk.
  } finally {
    stopWalking();
  }
}

function scheduleWalk() {
  clearInterval(walkTimer);
  stopWalking();
  if (!reducedMotion.matches) walkTimer = setInterval(walkMascot, 13000);
}
mascotButton.addEventListener('click', stopWalking);
mascotButton.addEventListener('focus', stopWalking);
reducedMotion.addEventListener('change', scheduleWalk);
scheduleWalk();
addEventListener('hashchange', navigate);
navigate();

addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !$('#cat-panel').hidden) {
    setCat(false);
    $('#cat').focus();
  }
});

const books = [
  ['installments','Жизнь в рассрочку','О труде, долгах и цене обычной жизни.','bJy_EQAAQBAJ'],
  ['threshold','На пороге неизвестного','О технологиях, работе и переменах, к которым мы быстро привыкаем.','xcO8EQAAQBAJ'],
  ['alive','Когда мир разучился быть живым','О внимании, одиночестве и усталости в цифровую эпоху.','vpOvEQAAQBAJ']
];
for (const [slug,title,summary,googleId] of books) {
  const card = document.createElement('article');
  card.className = 'tile book-entry';
  const image = new Image();
  image.src = 'media/'+slug+'.jpg';
  image.alt = 'Обложка «'+title+'»';
  image.className = 'cover';
  const h = document.createElement('h2');
  h.textContent = title;
  h.dataset.gravity=slug;
  const p = document.createElement('p');
  p.textContent = summary;
  p.dataset.gravity=slug+'Summary';
  const readerUrl = 'read/'+slug+'.html';
  const coverLink = document.createElement('a');
  coverLink.className = 'book-cover-link';
  coverLink.href = readerUrl;
  coverLink.setAttribute('aria-labelledby', 'book-title-'+slug);
  image.alt = '';
  coverLink.append(image);
  h.id = 'book-title-'+slug;

  const readLink = document.createElement('a');
  readLink.className = 'book-read-link';
  readLink.href = readerUrl;
  readLink.textContent = 'Читать онлайн';
  readLink.dataset.gravity = 'readBook';

  const link = document.createElement('a');
  link.className = 'book-download-link';
  link.href = 'media/'+slug+'.epub';
  link.download = slug+'.epub';
  link.textContent = 'Скачать EPUB';
  link.dataset.gravity='download';
  const actions = document.createElement('div');
  actions.className = 'book-actions';
  actions.append(readLink,link);
  const supportLink = document.createElement('a');
  supportLink.className = 'book-support-link';
  supportLink.href = 'https://play.google.com/store/books/details?id='+googleId;

  const seal = new Image(36,36);
  seal.alt = '';
  seal.src = 'media/amiscat-seal.png';
  const supportText = document.createElement('span');
  const supportTitle = document.createElement('strong');
  supportTitle.textContent = 'Поддержать кота';
  supportTitle.dataset.gravity = 'supportCat';
  const buyText = document.createElement('small');
  buyText.textContent = 'Купить в Google Play';
  buyText.dataset.gravity = 'buyBook';
  supportText.append(supportTitle,buyText);
  supportLink.append(seal,supportText);

  card.append(coverLink,h,p,actions,supportLink);
  $('#book-list').append(card);
}

const steps = {
  home: '<h2>W czym możemy pomóc?</h2><div class="phone-flow"><button data-phone="request">Szukam fachowca →</button><button class="option" data-phone="jobs">Szukam zleceń →</button></div>',
  request: '<h2>Nowe zlecenie</h2><p>Montaż szafy · Poznań</p><label>Dodaj zdjęcie<input id="demo-photo" type="file" accept="image/*"></label><p id="photo-status"></p><button data-phone="quote">Zobacz przykładowe wyceny</button>',
  quote: '<h2>Przykładowe wyceny</h2><p>Montaż szafy · Poznań</p><div class="phone-flow"><button class="option" data-price="450" data-phone="schedule">450 zł · jutro, 14:00</button><button class="option" data-price="490" data-phone="schedule">490 zł · pojutrze, 10:00</button></div>',
  schedule: '<h2>Podsumowanie</h2><p id="summary"></p><p>Płatność i raty będą dostępne po uzgodnieniu integracji z partnerem.</p><button data-phone="done">Potwierdź w demo</button>',
  done: '<h2>Rezerwacja demonstracyjna</h2><p>Ten scenariusz pokazuje, jak klient może potwierdzić zlecenie.</p><button data-phone="home">Wróć na start</button>',
  jobs: '<h2>Lokalne zlecenia</h2><label>Miasto<select id="city"><option>Wszystkie</option><option>Poznań</option><option>Warszawa</option></select></label><div class="phone-flow" id="job-list"></div>',
  job: '<h2 id="job-title"></h2><p>Przykładowe zlecenie. W pełnej wersji wykonawca może zadać pytanie i zaproponować cenę.</p><button data-phone="chat">Otwórz czat demonstracyjny</button>',
  chat: '<h2>Czat demonstracyjny</h2><p>Cześć! Czy możesz podać wymiary szafy?</p><form id="phone-chat"><label>Wiadomość<input name="message" maxlength="180" required></label><button>Dodaj</button></form><ul id="phone-messages"></ul>',
  profile: '<h2>Profil wykonawcy</h2><p>Przykład · Poznań · Montaż mebli</p><p>Docelowo: dostępność, historia realizacji i opinie po wykonaniu usługi.</p>'
};
let price = '450', jobTitle = '';
const jobs = [['Poznań','Montaż szafy'],['Warszawa','Montaż półek']];
const phoneMessages = [];
function renderJobs(city) {
  for (const [place,title] of jobs) {
    if (city !== 'Wszystkie' && city !== place) continue;
    const b = document.createElement('button');
    b.className = 'option'; b.dataset.phone = 'job'; b.dataset.job = title;
    b.textContent = title+' · '+place;
    $('#job-list').append(b);
  }
}
function phone(step) {
  $('#phone-screen').innerHTML = steps[step];
  document.querySelectorAll('.phone-nav button').forEach((el) => {
    if (el.dataset.phone === step) el.setAttribute('aria-current','page');
    else el.removeAttribute('aria-current');
  });
  if (step === 'jobs') renderJobs('Wszystkie');
  if (step === 'chat') fillList('#phone-messages',phoneMessages);
  if (step === 'schedule') $('#summary').textContent = 'Montaż szafy · '+price+' zł · '+(price==='450'?'jutro, 14:00':'pojutrze, 10:00');
  if (step === 'job') $('#job-title').textContent = jobTitle;
}
$('.phone').addEventListener('click',(e) => {
  const b = e.target.closest('[data-phone]');
  if (!b) return;
  if (b.dataset.price) price = b.dataset.price;
  if (b.dataset.job) jobTitle = b.dataset.job;
  phone(b.dataset.phone);
});
$('.phone').addEventListener('change',(e) => {
  if (e.target.id === 'city') { $('#job-list').replaceChildren(); renderJobs(e.target.value); }
  if (e.target.id === 'demo-photo') $('#photo-status').textContent = e.target.files[0]?.name || '';
});
$('.phone').addEventListener('submit',(e) => {
  e.preventDefault();
  phoneMessages.push(e.target.elements.message.value.trim());
  fillList('#phone-messages',phoneMessages);
  e.target.reset();
});
phone('home');

function load(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
}
function save(key,value) {
  try { localStorage.setItem(key,JSON.stringify(value)); }
  catch { /* The current session still keeps demo entries in memory. */ }
}
function fillList(selector,items) {
  $(selector).replaceChildren(...items.map((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    return li;
  }));
}
const posts = load('vvv-demo-posts');
const messages = load('vvv-demo-messages');
function renderPosts() {
  const list = $('#posts');
  list.replaceChildren();
  if (!posts.length) list.textContent = 'Здесь появятся твои объявления.';
  for (const item of [...posts].reverse()) {
    const card = document.createElement('article');
    card.className = 'tile';
    for (const [tag,value] of [['small',item.category],['h2',item.title],['p',item.description]]) {
      const element = document.createElement(tag); element.textContent = value; card.append(element);
    }
    if (/^https?:\/\//i.test(item.url)) {
      const link = document.createElement('a'); link.href = item.url; link.textContent = 'Открыть ссылку ↗'; card.append(link);
    }
    list.append(card);
  }
}
$('#post-form').addEventListener('submit',(e) => {
  e.preventDefault();
  const post = Object.fromEntries(new FormData(e.target));
  if (!post.title.trim() || !post.description.trim()) return;
  posts.push(post);
  save('vvv-demo-posts', posts);
  renderPosts();
  e.target.reset();
});
$('#community-chat').addEventListener('submit',(e) => {
  e.preventDefault();
  const message = e.target.elements.message.value.trim();
  if (!message) return;
  messages.push(message);
  save('vvv-demo-messages', messages);
  fillList('#messages',messages);
  e.target.reset();
});
renderPosts();
fillList('#messages',messages);

const gravityText = {
  ru:{supportNav:'Поддержать',supportAuthor:'Поддержать автора',studios:'Авторы',meaning:"Сбой гравитации",doorBooks:"Открыть книги",doorMusic:"Войти в студию",doorWork:"Попробовать WorkHub",epub:'3 книги',workhubHint:'Демо приложения',home:'Главная',books:'Книги',music:'Музыка',tagline:'Книги V.V.V., музыка S‑94 и WorkHub в одной галерее.',musicSubtitle:'Музыка AMISCat',spotify:'«Коллапс» в Spotify',yandexMusic:'S‑94 в Яндекс Музыке',catalogue:'Каталог S‑94',mediaLibrary:'Медиатека',contact:'Контакты',download:'Скачать EPUB',readBook:'Читать онлайн',supportCat:'Поддержать кота',buyBook:'Купить в Google Play'},
  en:{supportNav:'Support',supportAuthor:'Support the author',studios:'Authors',meaning:"A glitch in gravity",doorBooks:"Open the books",doorMusic:"Enter the studio",doorWork:"Try WorkHub",epub:'3 books',workhubHint:'Interactive demo',home:'Home',books:'Books',music:'Music',tagline:'Books by V.V.V., music by S‑94, and WorkHub in one gallery.',musicSubtitle:'Music by AMISCat',spotify:'Collapse on Spotify',yandexMusic:'S‑94 on Yandex Music',catalogue:'S‑94 catalogue',mediaLibrary:'Media library',contact:'Contact',download:'Download EPUB',readBook:'Read online',supportCat:'Support the cat',buyBook:'Buy on Google Play',installments:'Life in Instalments',threshold:'On the Threshold of the Unknown',alive:'When the World Forgot How to Be Alive',installmentsSummary:'On work, debt, and the cost of everyday life.',thresholdSummary:'On technology, work, and the changes we quickly get used to.',aliveSummary:'On attention, solitude, and fatigue in the digital age.'},
  pl:{supportNav:'Wesprzyj',supportAuthor:'Wesprzyj autora',studios:'Autorzy',meaning:"Błąd grawitacji",doorBooks:"Otwórz książki",doorMusic:"Wejdź do studia",doorWork:"Wypróbuj WorkHub",epub:'3 książki',workhubHint:'Interaktywne demo',home:'Start',books:'Książki',music:'Muzyka',tagline:'Książki V.V.V., muzyka S‑94 i WorkHub w jednej galerii.',musicSubtitle:'Muzyka AMISCat',spotify:'Kolaps w Spotify',yandexMusic:'S‑94 w Yandex Music',catalogue:'Katalog S‑94',mediaLibrary:'Mediateka',contact:'Kontakt',download:'Pobierz EPUB',readBook:'Czytaj online',supportCat:'Wesprzyj kota',buyBook:'Kup w Google Play',installments:'Życie na raty',threshold:'Na progu nieznanego',alive:'Kiedy świat zapomniał, jak być żywy',installmentsSummary:'O pracy, długach i koszcie zwykłego życia.',thresholdSummary:'O technologii, pracy i zmianach, do których szybko się przyzwyczajamy.',aliveSummary:'O uwadze, samotności i zmęczeniu w epoce cyfrowej.'}
};
const gravityOriginal = [...document.querySelectorAll('[data-gravity]')].map(node=>[node,node.textContent]);
function changeGravityLanguage(lang){
  if(!Object.hasOwn(gravityText,lang))lang='ru';
  document.documentElement.lang=lang;
  mascotButton.setAttribute('aria-label', {ru:'Меню AMISCat',en:'AMISCat menu',pl:'Menu AMISCat'}[lang]);
  document.querySelectorAll('a[href^="support/"]').forEach(a => a.setAttribute('href','support/?lang='+lang));
  gravityOriginal.forEach(([node,original])=>{node.textContent=gravityText[lang][node.dataset.gravity]??original;});
  document.querySelectorAll('[data-gravity-lang]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.gravityLang===lang)));
  try{localStorage.setItem('amiscat-gravity-lang',lang);}catch{}
}
document.querySelectorAll('[data-gravity-lang]').forEach(button=>button.addEventListener('click',()=>changeGravityLanguage(button.dataset.gravityLang)));
let gravityLanguage='ru';
try{gravityLanguage=localStorage.getItem('amiscat-gravity-lang')??'ru';}catch{}
changeGravityLanguage(gravityLanguage);

const atrium = document.querySelector('.gravity-home');
const atriumContent = atrium.querySelector('.gravity-hero');
const portalNav = atrium.querySelector('.portal-doors');
const atriumCopy = atrium.querySelector('.gravity-copy');
const doorways = [...portalNav.querySelectorAll('[data-door-box]')].map(entry=>({
  entry, box:entry.dataset.doorBox.split(',').map(Number)
}));
const atriumArt = new Image();
function placeRoomEntrances(){
  const {clientWidth: width,clientHeight: height}=atrium;
  const {naturalWidth: originalWidth,naturalHeight: originalHeight}=atriumArt;
  if(!width||!height||!originalWidth)return;
  const scale=Math.max(width/originalWidth,height/originalHeight);
  const artWidth=originalWidth*scale,artHeight=originalHeight*scale;
  const background=getComputedStyle(atrium);
  const left=(width-artWidth)*parseFloat(background.backgroundPositionX)/100;
  const top=(height-artHeight)*parseFloat(background.backgroundPositionY)/100;
  const localLeft=atriumContent.getBoundingClientRect().left-atrium.getBoundingClientRect().left;
  const boxes=doorways.map(({box:[x,y,w,h]})=>[left+x*artWidth,top+y*artHeight,w*artWidth,h*artHeight]);
  const copyBottom = atriumCopy.getBoundingClientRect().bottom - atrium.getBoundingClientRect().top;
  const aligned = width >= 1000 && boxes.every(([x,y,w,h]) =>
    x >= 7 && x + w <= width - 7 && y >= copyBottom + 8 && h >= 62 && y + h <= height - 7
  );
  portalNav.classList.toggle('portals-aligned',aligned);
  doorways.forEach(({entry,box:[x,y,w,h]},i)=>{
    if(aligned){
      const [entryX,entryY,entryW,entryH]=boxes[i];
      entry.style.setProperty('--entry-x',(entryX-localLeft)+'px');
      entry.style.setProperty('--entry-y',entryY+'px');
      entry.style.setProperty('--entry-width',entryW+'px');
      entry.style.setProperty('--entry-height',entryH+'px');
    }else{
      const thumbWidth=entry.clientWidth,thumbHeight=entry.clientHeight;
      const thumbScale=Math.max(thumbWidth/(w*originalWidth),thumbHeight/(h*originalHeight));
      const imageWidth=originalWidth*thumbScale,imageHeight=originalHeight*thumbScale;
      entry.style.setProperty('--door-image-size',imageWidth+'px '+imageHeight+'px');
      entry.style.setProperty('--door-image-position',(thumbWidth/2-(x+w/2)*imageWidth)+'px '+(thumbHeight/2-(y+h/2)*imageHeight)+'px');
    }
  });
}
atriumArt.addEventListener('load',placeRoomEntrances);
atriumArt.src=atrium.dataset.cigarArt;
new ResizeObserver(placeRoomEntrances).observe(atrium);
