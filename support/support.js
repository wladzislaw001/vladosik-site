'use strict';

const copy = {
  ru: {
    home:'Главная', books:'Книги', music:'Музыка',
    first:'Поддержать', second:'автора', cat:'Кот AMISCat держит светящееся сердце над раскрытой книгой',
    intro:'Я Владислав. Пишу книги под именем V.V.V., выпускаю музыку как S-94 и создаю WorkHub.',
    why:'Ваша поддержка помогает мне оплачивать повседневные расходы и оставлять время на новые главы, записи и разработку.',
    donate:'Поддержать через Revolut', qr:'QR-код', once:'Разовый перевод. Сумму вы выбираете в Revolut.',
    patron:'Обсудить регулярную поддержку', what:'Над чем я работаю',
    pages:['В «Жизни в рассрочку» у мужчины на кассе не проходит оплата. Из этой сцены выросла история для двоих «72 часа без денег». Её можно пройти на одном телефоне.','Читать книги','Играть вдвоём'],
    sound:['Для радио я сделал новую версию «Коллапса» с английским вокалом. Замедлил темп, смягчил звучание и оставил короткую паузу после вопроса «Can you hear me?»','Слушать S-94','«Коллапс» в Spotify'],
    code:['Капает кран. Как объяснить мастеру, что случилось, и разобраться в смете? В демо WorkHub я показываю, как пройти этот путь от фотографии до списка работ.','Открыть демо WorkHub'],
    shareTitle:'Поделиться с друзьями', shareWhy:'Иногда новый читатель или слушатель появляется благодаря одному сообщению. Спасибо, что рассказываете обо мне.',
    share:'Поделиться страницей', close:'Закрыть', scan:'Перевод в Revolut',
    scanHelp:'Наведите камеру телефона на QR-код. Перед переводом проверьте получателя и сумму в Revolut.',
    copyPay:'Скопировать ссылку на перевод', regular:'Регулярная поддержка',
    regularHelp:'Напишите мне, если хотите помогать регулярно. Сумму и сроки обсудим лично. Автоматических списаний нет.',
    letter:'Текст письма можно изменить', compose:'Открыть в почте', fallback:'Если почта не открылась, скопируйте адрес и текст.',
    copyMail:'Копировать адрес', copyText:'Копировать текст', url:'Ссылка на эту страницу', copyUrl:'Скопировать ссылку', byMail:'Отправить по почте',
    template:'Здравствуйте, Владислав!\n\nХочу поддерживать вашу работу регулярно. Давайте обсудим, какая помощь сейчас нужна и как её можно организовать.',
    copied:'Скопировано', manual:'Выделите и скопируйте вручную'
  },
  en: {
    home:'Home', books:'Books', music:'Music',
    first:'Support', second:'the author', cat:'AMISCat holding a glowing heart over an open book',
    intro:'I’m Uladzislau. I write books as V.V.V., release music as S-94 and build WorkHub.',
    why:'Your support helps me cover everyday expenses so I can set aside time to write the next chapter, record music and work on the app.',
    donate:'Support via Revolut', qr:'QR code', once:'One-time transfer. Choose the amount in Revolut.',
    patron:'Discuss ongoing support', what:'What I’m working on',
    pages:['In Life on Installments, a man’s card is declined at the checkout. That scene grew into 72 Hours Without Money, an interactive story for two people sharing one phone.','Read the books','Play together'],
    sound:['I made a radio version of Collapse with English vocals. I slowed the beat, softened the sound and left a short pause after the question “Can you hear me?”','Listen to S-94','Collapse on Spotify'],
    code:['The tap is dripping. What do you tell the plumber? How do you make sense of the quote? In the WorkHub demo, I show how a photo of the problem can lead to a list of repairs.','Try the WorkHub demo'],
    shareTitle:'Tell a friend', shareWhy:'Sometimes a single message brings a new reader or listener here. Thanks for passing my work along.',
    share:'Share this page', close:'Close', scan:'Transfer via Revolut',
    scanHelp:'Scan the QR code with your phone. Check the recipient and the amount in Revolut before confirming.',
    copyPay:'Copy payment link', regular:'Ongoing support',
    regularHelp:'If you’d like to support me regularly, write to me. We can agree on an amount and a schedule together. There are no automatic charges.',
    letter:'You can edit this message', compose:'Open email app', fallback:'If your email app doesn’t open, copy the address and message.',
    copyMail:'Copy address', copyText:'Copy message', url:'Link to this page', copyUrl:'Copy link', byMail:'Share by email',
    template:'Hello Uladzislau,\n\nI’d like to support your work on a regular basis. Could we discuss what would help you most and how to arrange it?',
    copied:'Copied', manual:'Select and copy manually'
  },
  pl: {
    home:'Start', books:'Książki', music:'Muzyka',
    first:'Wesprzyj', second:'autora', cat:'Kot AMISCat trzyma świecące serce nad otwartą książką',
    intro:'Mam na imię Uladzislau. Piszę książki jako V.V.V., nagrywam muzykę jako S-94 i rozwijam WorkHub.',
    why:'Dzięki Twojemu wsparciu mogę pokryć część codziennych wydatków i poświęcić więcej czasu na pisanie, nagrania i pracę nad aplikacją.',
    donate:'Wesprzyj przez Revolut', qr:'Kod QR', once:'Jednorazowy przelew. Kwotę wybierasz w Revolut.',
    patron:'Porozmawiajmy o stałym wsparciu', what:'Nad czym pracuję',
    pages:['W „Życiu na raty” mężczyzna próbuje zapłacić przy kasie. Terminal odrzuca kartę. Z tej sceny powstała interaktywna opowieść „72 godziny bez pieniędzy”, w którą można zagrać we dwójkę na jednym telefonie.','Czytaj książki','Zagraj we dwójkę'],
    sound:['Na potrzeby radia przygotowałem nową wersję utworu „Collapse” z angielskim wokalem. Zwolniłem tempo, złagodziłem brzmienie i zostawiłem krótką pauzę po pytaniu „Can you hear me?”.','Posłuchaj S-94','„Collapse” w Spotify'],
    code:['Z kranu kapie woda. Jak opisać problem hydraulikowi i zrozumieć kosztorys? W wersji demonstracyjnej WorkHub pokazuję, jak na podstawie zdjęcia ustalić zakres prac.','Wypróbuj WorkHub'],
    shareTitle:'Opowiedz o mnie znajomym', shareWhy:'Czasem wystarczy jedna wiadomość, by trafił tu nowy czytelnik albo słuchacz. Dziękuję, że polecasz moją twórczość.',
    share:'Udostępnij stronę', close:'Zamknij', scan:'Przelew przez Revolut',
    scanHelp:'Zeskanuj kod QR telefonem. Przed zatwierdzeniem przelewu sprawdź odbiorcę i kwotę w Revolut.',
    copyPay:'Skopiuj link do przelewu', regular:'Stałe wsparcie',
    regularHelp:'Napisz do mnie, jeśli chcesz mnie wspierać regularnie. Wspólnie ustalimy kwotę i terminy. Płatności nie będą pobierane automatycznie.',
    letter:'Możesz zmienić treść wiadomości', compose:'Otwórz pocztę', fallback:'Jeśli poczta się nie otwiera, skopiuj adres i treść wiadomości.',
    copyMail:'Kopiuj adres', copyText:'Kopiuj treść', url:'Link do tej strony', copyUrl:'Kopiuj link', byMail:'Wyślij e-mailem',
    template:'Dzień dobry!\n\nChcę regularnie wspierać Pana twórczość. Czy możemy porozmawiać o tym, jaka pomoc najbardziej by się teraz przydała i jak ją zorganizować?',
    copied:'Skopiowano', manual:'Zaznacz i skopiuj ręcznie'
  }
};
const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const author = 'hello.s94.vvv@gmail.com';
const storageKey = 'amiscat-gravity-lang';
const workLinks = {
  pages:['../#books','../72/#pair-ru'],
  sound:['../#music','https://open.spotify.com/track/7gknP5gbmgUEabAhXr4V8x'],
  code:['../workhub/index.html#demo']
};
const drafts = new Map();
let lang;
let project = 'pages';
const pageUrl = () => new URL('./?lang='+lang,location.href).href;
const mailto = (to,subject,body) => 'mailto:'+to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replace(/\r?\n/g,'\r\n'));
function updateLetter() {
  const message = $('letter').value;
  drafts.set(lang,message);
  $('write').href=mailto(author,'AMISCat · '+copy[lang].regular,message);
  document.querySelector('[data-copy="body"]').disabled=!message.trim();
}
function pickWork(name) {
  project=name;
  all('[data-work]').forEach(b=>{
    const active=b.dataset.work===name;
    b.setAttribute('aria-pressed',String(active));
    $(b.dataset.work).hidden=!active;
  });
  const [story,primary,extra]=copy[lang][name];
  $('story').textContent=story;
  $('work-link').href=workLinks[name][0];
  $('work-link').textContent=primary;
  $('extra').hidden=!extra;
  if(extra) {
    $('extra').href=workLinks[name][1];
    $('extra').textContent=extra;
  }
}
function localise(language) {
  lang=Object.hasOwn(copy,language)?language:'ru';
  const words=copy[lang];
  document.documentElement.lang=lang;
  document.title=words.first+' '+words.second+' · AMISCat';
  document.querySelector('meta[name=description]').content=words.intro+' '+words.why;
  all('[data-i]').forEach(n=>n.textContent=words[n.dataset.i]);
  all('[data-alt]').forEach(n=>n.alt=words[n.dataset.alt]);
  all('[data-label]').forEach(n=>n.setAttribute('aria-label',words[n.dataset.label]));
  all('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(lang===b.dataset.lang)));
  try {localStorage.setItem(storageKey,lang)} catch {}
  $('letter').value=drafts.get(lang)??words.template;
  updateLetter();
  $('share-url').value=pageUrl();
  $('share-mail').href=mailto('',document.title,pageUrl());
  const gameLanguage=lang==='ru'?'ru':'en';
  document.querySelector('[data-game]').href='../72/#'+gameLanguage;
  document.querySelector('[data-workhub]').href='../workhub/index.html?lang='+lang;
  workLinks.pages[1]='../72/'+(gameLanguage==='ru'?'#pair-ru':'#pair');
  workLinks.code[0]='../workhub/index.html?lang='+lang+'#demo';
  pickWork(project);
}
all('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
  localise(b.dataset.lang);
  history.replaceState(null,'',pageUrl());
}));
all('[data-work]').forEach(b=>b.addEventListener('click',()=>pickWork(b.dataset.work)));
all('[data-open]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.open).showModal()));
all('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
all('dialog').forEach(d=>d.addEventListener('click',event=>{
  if (event.target!==d) return;
  const r=d.getBoundingClientRect();
  if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) d.close();
}));
$('letter').addEventListener('input',updateLetter);
$('share-page').addEventListener('click',async()=>{
  if(navigator.share) {
    try {await navigator.share({title:document.title,url:pageUrl()});return}
    catch(error) {if(error.name==='AbortError')return}
  }
  $('send').showModal();
});
$('share-url').addEventListener('click',e=>e.target.select());
const notices = new WeakMap();
all('[data-copy]').forEach(button=>{
  const label=button.querySelector('span')||button;
  label.setAttribute('aria-live','polite');
  button.addEventListener('click',async()=>{
    const which=button.dataset.copy;
    const source={pay:$('transfer').href,url:pageUrl(),body:$('letter').value,mail:author}[which];
    clearTimeout(notices.get(button));
    try {
      await navigator.clipboard.writeText(source);
      label.textContent=copy[lang].copied;
    } catch {
      const field={pay:document.querySelector('.pay-url'),url:$('share-url'),body:$('letter'),mail:document.querySelector('#patronage .email')}[which];
      if(field.select) {field.focus();field.select()}
      else {const range=document.createRange();range.selectNodeContents(field);getSelection().removeAllRanges();getSelection().addRange(range)}
      label.textContent=copy[lang].manual;
    }
    notices.set(button,setTimeout(()=>label.textContent=copy[lang][label.dataset.i],2600));
  });
});
let initial = new URL(location.href).searchParams.get('lang');
if(!initial) try {initial=localStorage.getItem(storageKey)} catch {}
localise(initial);
