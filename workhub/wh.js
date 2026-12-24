'use strict';
(()=>{
const texts={
 role:'Klient|Клиент|Клієнт|Customer',
 pro:'Fachowiec|Мастер|Майстер|Tradesperson',
 place:'Białystok|Белосток|Білосток|Białystok',
 demo:'Prototyp|Прототип|Прототип|Prototype',
 market:'Giełda usług|Биржа услуг|Біржа послуг|Marketplace',
 info:'Jak to działa|Как это работает|Як це працює|How it works',
 lang:'Język|Язык|Мова|Language',
 add:'Nowa wycena|Новая смета|Новий кошторис|New quote',
 swap:'Zmień przykład|Сменить пример|Змінити приклад|Change example',
 compare:'Porównanie|Сравнение|Порівняння|Compare',
 confirm:'Potwierdzenia|Подтверждения|Підтвердження|Approvals',
 log:'Historia|История|Історія|History',
 repair:'Wymiana baterii umywalkowej|Замена смесителя|Заміна змішувача|Basin tap replacement',
 cabinet:'Montaż szafy|Сборка шкафа|Монтаж шафи|Wardrobe assembly',
 lawn:'Koszenie trawnika|Стрижка газона|Косіння газону|Lawn mowing',
 part:'Bateria umywalkowa|Смеситель|Змішувач|Basin tap',
 kit:'Zestaw mocowań|Комплект креплений|Комплект кріплень|Mounting kit',
 cut:'Wywóz trawy|Вывоз травы|Вивезення трави|Grass removal',
 service:'Dojazd i montaż|Выезд и монтаж|Виїзд і монтаж|Travel and fitting',
 title:'Wiadomości fachowca|Сообщения мастера|Повідомлення майстра|Messages from the pro',
 edit:'Edytuj|Изменить|Змінити|Edit',
 was:'Pierwsza wycena|Первая смета|Перша пропозиція|Initial quote',
 now:'Po zmianie|После изменения|Після зміни|Revised quote',
 pairs:'Oryginalne wiadomości|Исходные сообщения|Оригінальні повідомлення|Original messages',
 payer:'Kto płaci za materiały?|Кто платит за материалы?|Хто платить за матеріали?|Who pays for materials?',
 paycut:'Kto opłaca wywóz?|Кто оплачивает вывоз?|Хто оплачує вивезення?|Who pays for removal?',
 both:'Uzgodnione|Согласовано|Погоджено|Agreed',
 progress:'Do potwierdzenia|На согласовании|На погодженні|Awaiting approval',
 needs:'Do wyjaśnienia|Нужно уточнить|Потрібно уточнити|Clarification needed',
 price:'Łączny koszt klienta|Полная стоимость для клиента|Загальна вартість для клієнта|Total customer cost',
 before:'Poprzednio|Раньше|Раніше|Previously',
 unknown:'Do ustalenia|Неизвестно|Невідомо|Not specified',
 v:'Wersja|Версия|Версія|Version',
 label:'Analiza wyceny|Анализ сметы|Аналіз кошторису|Quote review',
 incl:'W cenie|Включено|Включено|Included',
 inclby:'W cenie usługi|В цене услуги|У вартості послуги|Included in service',
 extra:'Po stronie klienta|За счёт клиента|За рахунок клієнта|Paid by customer',
 warn:'Ta sama cena, inny zakres|Та же цена, другие условия|Та сама ціна, інші умови|Same price, different terms',
 changed:'Zmiana kosztu całkowitego|Изменение для клиента|Зміна для клієнта|Customer cost changed',
 steady:'Porównaj zakres prac|Сравни объём работ|Порівняй обсяг робіт|Check the scope',
 same:'Bez zmiany kosztu|Расходы не изменились|Вартість без змін|No cost change',
 why:'Teraz kupujesz baterię osobno.|Теперь смеситель покупаешь ты.|Тепер змішувач купуєш ти.|You now buy the tap separately.',
 whykit:'Teraz kupujesz mocowania osobno.|Теперь крепления покупаешь ты.|Тепер кріплення купуєш ти.|You now buy the fixings separately.',
 whycut:'Teraz samodzielnie opłacasz wywóz trawy.|Теперь вывоз травы за твой счёт.|Тепер вивезення трави власним коштом.|You now pay for grass removal separately.',
 rev:'Teraz oferta obejmuje także ten koszt.|Теперь эта статья включена в смету.|Тепер ці витрати включені в кошторис.|That cost is now included.',
 owner:'Sprawdź, kto pokrywa dodatkowe koszty.|Проверь, кто оплачивает дополнительные расходы.|Перевір, хто оплачує додаткові витрати.|Check who pays the additional costs.',
 do:'Sprawdź ustalenia|Проверить условия|Перевірити умови|Review agreement',
 ask:'Przygotuj pytanie|Задать вопрос|Підготувати запитання|Draft a question',
 cost:'Dodatkowy koszt klienta|Доплата клиента|Доплата клієнта|Extra customer cost',
 line:'Kwota dla fachowca|Мастеру|Майстру|Fee for the pro',
 userprice:'Kwotę zakupu podał klient.|Цену покупки указал клиент.|Вартість покупки вказав клієнт.|Purchase amount supplied by the customer.',
 need:'Brakuje informacji o cenie lub o tym, kto płaci. Sprawdź obie wiadomości.|Не хватает цены или информации о том, кто платит. Проверь оба сообщения.|Бракує ціни або інформації про те, хто платить. Перевір обидва повідомлення.|A price or responsibility is missing. Check both messages.',
 adjust:'Uzupełnij dane|Уточнить данные|Уточнити дані|Complete details',
 sim:'Dane przykładowe. Bez wysyłania i płatności.|Учебный пример. Без отправки и оплаты.|Навчальний приклад. Без надсилання та оплати.|Sample data. No messages or payments are sent.',
 privacy:'Analiza na tym urządzeniu|Анализ на устройстве|Аналіз на пристрої|On-device analysis',
 askH:'Pytanie do fachowca|Вопрос мастеру|Запитання майстру|Ask the pro',
 ask1:'Czy cena obejmuje zakup baterii, dojazd i montaż? Ile zapłacę łącznie, jeśli kupię baterię osobno?|Цена включает смеситель, выезд и монтаж? Какова полная сумма, если я куплю его сам?|Ціна включає змішувач, виїзд та монтаж? Яка загальна сума, якщо я придбаю його окремо?|Does the price include the tap, travel and fitting? How much will it be in total if I buy the tap separately?',
 ask2:'Czy kwota za montaż obejmuje mocowania? Kto je kupi i ile będą kosztować?|Входит ли крепёж в стоимость сборки? Кто его купит и сколько он стоит?|Чи входять кріплення у вартість монтажу? Хто їх купить і скільки вони коштують?|Does the price include the fixings? Who buys them and what will they cost?',
 ask3:'Czy cena obejmuje wywóz trawy? Jeśli nie, kto go zorganizuje i jaka będzie dopłata?|Входит ли в цену вывоз травы? Если нет, кто его организует и сколько нужно доплатить?|Чи входить у ціну вивезення трави? Якщо ні, хто його організує і яка буде доплата?|Is grass removal included? If it costs extra, who will arrange it and how much will it be?',
 copy:'Kopiuj pytanie|Скопировать вопрос|Скопіювати запитання|Copy question',
 copied:'Skopiowano|Скопировано|Скопійовано|Copied',
 manually:'Zaznacz i skopiuj tekst|Выдели и скопируй текст|Виділи й скопіюй текст|Select and copy the text',
 manual:'Popraw dane|Исправить данные|Виправити дані|Correct fields',
 exception:'Uzupełniono ręcznie|Введено вручную|Введено вручну|Manual input',
 input:'Wklej krótką wycenę po polsku, ukraińsku lub rosyjsku. Użyj jednej kwoty w zł. Pomiń dane osobowe.|Вставь короткую смету на польском, украинском или русском. Укажи одну сумму в злотых. Удали личные данные.|Встав короткий кошторис польською, українською або російською. Вкажи одну суму в злотих. Прибери персональні дані.|Paste a short quote in Polish, Ukrainian or Russian with a single PLN amount. Remove personal details.',
 read:'Przeanalizuj|Проанализировать|Проаналізувати|Analyse',
 save:'Zapisz wersję|Сохранить версию|Зберегти версію|Save version',
 valid:'Podaj kwotę od 0 do 999 999 zł, maksymalnie dwa miejsca po przecinku.|Введи от 0 до 999 999 zł, не больше двух знаков после запятой.|Введи від 0 до 999 999 zł, не більше двох цифр після коми.|Enter 0–999,999 PLN with up to two decimal places.',
 skip:'Jeśli nie znasz ceny, zostaw puste pole.|Если цена неизвестна, оставь поле пустым.|Якщо ціна невідома, залиш поле порожнім.|Leave blank if the price is unknown.',
 manualHint:'Sprawdź odczyt. Jeśli poprawisz kwotę lub stronę, oznaczymy to jako zmianę ręczną.|Проверь результат. Исправления суммы или плательщика будут отмечены как ручные.|Перевір результат. Зміни суми або платника будуть позначені як ручні.|Check the result. Any edits to fee or payer will be labelled as manual.',
 new:'Wklej dwie wyceny|Вставить две сметы|Вставити два кошториси|Paste two quotes',
 topic:'Rodzaj prac|Вид услуги|Вид робіт|Type of job',
 presets:'Przykłady|Примеры|Приклади|Examples',
 reset:'Nowa sprawa zastąpi bieżący przykład i jego historię. Możesz najpierw pobrać aktualne ustalenia.|Новое дело заменит текущий пример и его историю. Сначала можно скачать условия.|Нова справа замінить поточний приклад та його історію. Спершу можна завантажити умови.|Starting a new case replaces this example and its history. You can download the terms first.',
 confirmTitle:'Wspólne ustalenia|Общие условия|Спільні умови|Shared terms',
 consent:'Obie strony potwierdzają tę samą wersję. Każda zmiana wymaga ponownych potwierdzeń.|Обе стороны подтверждают одну версию. После изменений нужны новые подтверждения.|Обидві сторони підтверджують одну версію. Після змін потрібні нові підтвердження.|Both parties review the same version. Changes require fresh approvals.',
 simulation:'Symulacja dwóch ról na jednym urządzeniu. Bez podpisu prawnego.|Две роли на одном устройстве. Это демонстрация без юридической подписи.|Дві ролі на одному пристрої. Демонстрація без юридичного підпису.|Two roles simulated on one device. No legal signature.',
 ok:'Potwierdzam|Подтверждаю|Підтверджую|Confirm',
 accepted:'Potwierdzono|Подтверждено|Підтверджено|Confirmed',
 undo:'Cofnij|Отозвать|Відкликати|Undo',
 done:'Obie strony potwierdziły tę wersję.|Обе стороны подтвердили эту версию.|Обидві сторони підтвердили цю версію.|Both parties confirmed this version.',
 history:'Historia ustaleń|История согласований|Історія узгоджень|Agreement history',
 export:'Pobierz ustalenia|Скачать условия|Завантажити умови|Download terms',
 raw:'Oryginał|Оригинал|Оригінал|Original',
 data:'Wiadomości i potwierdzenia pozostają w pamięci tej karty. Odświeżenie przywróci przykład. Pobierz ustalenia przed wyjściem.|Сообщения и подтверждения хранятся в этой вкладке до перезагрузки. Скачай условия перед выходом.|Повідомлення та підтвердження зберігаються у вкладці до перезавантаження. Завантаж умови перед виходом.|Messages and approvals stay in this tab until refresh. Download terms before leaving.',
 method:'Amis rozpoznaje, kto ponosi koszt, na podstawie krótkich wiadomości PL, UA lub RU. Lokalny klasyfikator uczył się na przykładowych zdaniach. Reguły odczytują kwoty, a kalkulator sumuje koszty. Sprawdź wynik w oryginale.|Amis определяет плательщика по коротким сообщениям PL, UA и RU. Локальная модель обучена на учебных фразах. Правила считывают суммы, калькулятор складывает расходы. Проверь результат по оригиналу.|Amis визначає платника за короткими повідомленнями PL, UA і RU. Локальна модель навчена на прикладах. Правила зчитують суми, калькулятор додає витрати. Перевір результат за оригіналом.|Amis identifies who pays from short PL, UA or RU messages. A local classifier learned from sample phrases. Rules read amounts and a calculator adds costs. Check the original.',
 how:'Porównaj dwie wiadomości o tej samej pracy. Wpisz własny koszt, jeśli część kupuje klient. Sprawdź wynik z fachowcem i potwierdźcie wspólną wersję.|Сравни два сообщения об одной работе. Введи свои расходы, если деталь покупает клиент. Проверь результат с мастером и подтвердите общую версию.|Порівняй два повідомлення про ту саму роботу. Введи свої витрати, якщо деталь купує клієнт. Перевір результат з майстром і підтвердьте спільну версію.|Compare two messages for the same job. Enter the customer’s extra cost when relevant. Check with the pro and confirm together.',
 close:'Zamknij|Закрыть|Закрити|Close',
 needtext:'Wprowadź obie wiadomości.|Введи оба сообщения.|Введи обидва повідомлення.|Enter both messages.',
 update:'Zapisano zmianę. Potwierdzenia zostały wyzerowane.|Изменения сохранены. Подтверждения сброшены.|Зміни збережено. Підтвердження скинуто.|Changes saved. Approvals have been reset.',
 net:'Kwoty brutto w PLN|Суммы в злотых с налогами|Суми у злотих із податками|Amounts in PLN incl. tax',
 langQ:'Język pytania|Язык вопроса|Мова запитання|Question language',
 select:'Wybierz przykład lub porównaj własne wiadomości.|Выбери пример или сравни свои сообщения.|Вибери приклад або порівняй свої повідомлення.|Choose an example or compare your own quotes.'
};

const codes=['pl','ru','uk','en'], titles=['Polski','Русский','Українська','English'], q=new URLSearchParams(location.search);
let lang=Math.max(0,codes.indexOf(q.get('lang')==='ua'?'uk':q.get('lang')));
const $=x=>document.getElementById(x), esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), t=(k,l=lang)=>texts[k].split('|')[l], cash=n=>n==null?t('unknown'):Number(n.toFixed(2)).toLocaleString(codes[lang],{maximumFractionDigits:2})+' zł';
const icons={pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0 M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',plus:'M5 12h14M12 5v14',check:'M4 12l5 5L20 6',close:'M5 5l14 14M5 19L19 5',edit:'M4 16 16 4a3 3 0 0 1 4 4L8 20l-5 1zM14 6l4 4',help:'M9 9a3 3 0 1 1 5 2c-1 1-2 1-2 3M12 17v.2 M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0',down:'M6 9l6 6 6-6',chat:'M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 4V6a2 2 0 0 1 2-2M8 9h8M8 13h5',history:'M3 4v5h5M4 8a9 9 0 1 1-1 7M12 7v5l3 2',shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',save:'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',copy:'M9 9h12v12H9zM15 6V3H3v12h3',two:'M3 4h7v16H3zM14 4h7v16h-7z',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',same:'M4 8h16M4 16h16',spark:'M10 3c1 7 2 8 9 9-7 1-8 2-9 9-1-7-2-8-9-9C8 11 9 10 10 3ZM20 1v6m-3-3h6',people:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20v-2q0-4 8-4t8 4v2M17 4q5 4 0 8m2 3q3 1 3 5',alert:'M12 7v6m0 4v.1M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20',tool:'M14 5a5 5 0 0 0-1 6l-9 8a2 2 0 0 0 3 3l8-9a6 6 0 0 0 7-7l-4 4-3-3 4-4a6 6 0 0 0-5 2'};
const ic=k=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const cases=[
 ['repair','part','why','550 zł za nową baterię umywalkową, dojazd i montaż.','За виїзд і монтаж 550 zł. Змішувач купує клієнт.',140],
 ['cabinet','kit','whykit','Montaż szafy 220 zł. Zestaw mocowań w cenie.','Montaż szafy 220 zł. Zestaw mocowań kupuje klient.',35],
 ['lawn','cut','whycut','Koszenie 180 zł. Wywóz trawy w cenie.','Koszenie 180 zł. Wywóz trawy po stronie klienta.',null]];
// Supplying an item and including its price are different commitments.
const read=(raw,kind=topic)=>{
 let {amount,payer,evidence}=Amis.read(raw);
 const topics=[/bateri|kran|смесител|змішувач|кран|зм[еі]шувач/iu,/mocowa|kołk|wkręt|kotw|śrub|кр[еі]п|дюбел|анкер/iu,/traw|wyw[óo]z|трав|в[иы]в[оеі]з/iu];
 if(!topics[kind].test(raw)||topics.some((r,i)=>i!==kind&&r.test(raw))) {payer='unknown';evidence=''}
 if(payer==='pro'&&!/(?:w cenie|wlicz|obejmuje|zawiera|[ву] ц[еі]н|[ву] варт|включ|вход[ия]|(?:zł|pln|злот\p{L}*)\s+za |(?:zł|pln|злот\p{L}*)\s+за )/iu.test(raw))payer='unknown';
 return {raw,amount,payer,evidence,extra:null,manual:false}
};
let topic=0, versions=[],page='compare',demo=true;
const data=()=>cases[topic],current=()=>versions.at(-1), first=()=>current().a, last=()=>current().b;
const full=x=>x.amount==null||x.payer==='unknown'||(x.payer==='client'&&x.extra==null)?null:Math.round(100*(x.amount+(x.payer==='client'?x.extra:0)))/100;
function start(i,a,b,sample){
 if(!steps.includes(page))stack=['home','jobs'];talk=[];reply='';topic=i;demo=sample;page='compare';versions=[{a,b,ok:[false,false]}];render()
}
function preset(i){let x=cases[i];start(i,read(x[3],i),{...read(x[4],i),extra:x[5]},true)}
function changed(a,b){
 if(JSON.stringify([a,b])!==JSON.stringify([first(),last()])){
 versions.push({a,b,ok:[false,false]});notice(t('update'));demo=false}
 page='compare';render()
}
const tag=x=>x.payer==='client'?'extra':x.payer==='pro'?'inclby':'unknown';
const state=(v=current())=>full(v.a)==null||full(v.b)==null?'needs':v.ok.every(Boolean)?'both':'progress';
const ver=()=>t('v')+' '+(versions.length+1);
const opts=(list,now)=>list.map((s,i)=>`<option value="${i}" ${i===now?'selected':''}>${s}</option>`).join('');
const select=(id,items,value,label)=>`<span class="select"><select aria-label="${label}" id="${id}">${opts(items,value)}</select>${ic('down')}</span>`;
const btn=(action,k,icon='',cl='')=>`<button type="button" data-a="${action}" class="${cl}">${icon?ic(icon):''}${t(k)}</button>`;
const switchLang=(id,chosen)=>select(id,titles.map((x,i)=>['PL','RU','UA','EN'][i]+' · '+x),chosen,t('lang'));
const shortLang=n=>/[іїєґ]/iu.test(n)?'UA':/[ыэёъ]/iu.test(n)?'RU':/[а-я]/iu.test(n)?'UA / RU':/[a-z]/iu.test(n)?'PL':'';
function message(x,i){
 const idx=x.evidence?x.raw.indexOf(x.evidence):-1;
 const text=idx<0?esc(x.raw):esc(x.raw.slice(0,idx))+'<mark>'+esc(x.evidence)+'</mark>'+esc(x.raw.slice(idx+x.evidence.length));
 return `<article class="msg ${i?'new':'prev'}"><div class="line"><strong>${t(i?'now':'was')}</strong><span class="badge">${shortLang(x.raw)}</span>${btn('edit'+i,'edit','edit','link')}</div>
 <blockquote>${text}</blockquote><div class="line meta">${ic(x.payer==='unknown'?'alert':i?'spark':'check')} ${t(tag(x))}${x.manual?' · '+t('exception'):''}<b>${cash(x.amount)}</b></div></article>`
}
const pair=(a,b)=>`<div class="line row"><span>${a}</span><b>${b}</b></div>`;
function result(){
 let a=first(),b=last(),m=full(a),n=full(b),d=m!=null&&n!=null?Math.round((n-m)*100)/100:null;
 const flip=a.payer!==b.payer, title=d==null?'needs':!d?'same':flip&&a.amount===b.amount?'warn':'changed';
 const caption=flip&&a.payer==='pro'&&b.payer==='client'?data()[2]:flip&&a.payer==='client'&&b.payer==='pro'?'rev':'owner';
 return `<section class="summary paper"><div class="blue"><div class="orbit"></div><div class="line"><strong>${ic('spark')} Amis AI</strong><span>${t('label')}</span></div><img class="cat" alt="" src="amis-wave.webp">
 <span class="priceL">${t('price')}</span>
 <div class="price ${n===null?'small':''}">${cash(n)} ${d!==null&&d!==0?`<b class="${d<0?'minus':''}">${d>0?'+':''}${cash(d)}</b>`:''}</div>
 <span class="last">${t('before')} · ${cash(m)}</span></div>
 <div class="inside"><div class="signal"><strong>${t(title)}</strong><p>${t(caption)}${d==null?' '+t('need'):''}</p></div>
 ${pair(t('line'),cash(b.amount))}
 <div class="line row"><span>${t(data()[1])}${b.payer==='client'?`<button class="mini" data-a="edit1" aria-label="${t('cost')}">${ic('edit')}</button>`:''}</span><b>${b.payer==='client'?cash(b.extra):t(tag(b))}</b></div>
 ${b.payer==='client'&&b.extra!==null?`<div class="smalltxt">${t('userprice')}</div>`:''}
 ${page==='compare'?btn(d==null?'fill':'confirm',d==null?'adjust':'do',d==null?'edit':'people','primary wide'):btn('compare','compare','two','outline wide')}
 </div></section>`
}
function approvals(){return `<section class="paper left"><div class="line"><h2>${t('confirmTitle')}</h2><span class="badge">${ver()}</span></div><p>${t('consent')}</p>
 ${state()==='needs'?`<p class="signal">${t('need')}</p>${btn('fill','adjust','edit','primary')}`:`<div class="terms">${pair(t('line'),cash(last().amount))}${pair(t(data()[1]),t(tag(last())))}${pair(t('price'),cash(full(last())))}</div>
 ${['role','pro'].map((k,i)=>`<div class="line approve"><div><strong>${t(k)}</strong><div class="${current().ok[i]?'green':''}">${t(current().ok[i]?'accepted':'progress')}</div></div>${btn('consent'+i,current().ok[i]?'undo':'ok',current().ok[i]?'':'check',current().ok[i]?'link':'outline')}</div>`).join('')}
 ${state()==='both'?`<p class="done">${ic('check')}${t('done')}</p>`:''}`}
 <p class="smalltxt">${t('simulation')}</p>${btn('export','export','save','link')} </section>`}
function history(){return `<section class="paper left"><h2>${t('history')}</h2><p>${t('data')}</p>${versions.slice().reverse().map((v,i)=>`<details ${i?'':'open'}><summary>${t('v')} ${versions.length-i+1} · ${cash(full(v.b))} · ${v.ok.filter(Boolean).length}/2</summary>${[v.a,v.b].map((x,j)=>`<p><strong>${t(j?'now':'was')} · ${cash(full(x))}</strong><br>${esc(x.raw)}<br>${t(tag(x))}${x.manual?' · '+t('exception'):''}</p>`).join('')}<small>${t('role')} · ${t(v.ok[0]?'accepted':'progress')} &nbsp; / &nbsp; ${t('pro')} · ${t(v.ok[1]?'accepted':'progress')}</small></details>`).join('')}${btn('export','export','save','link')} </section>`}



Object.assign(texts,{
 home:'Start|Главная|Головна|Home',jobs:'Zlecenia|Заявки|Заявки|Jobs',assist:'Amis AI|Амис AI|Аміс AI|Amis AI',inbox:'Czat|Чаты|Чати|Chats',profile:'Profil|Профиль|Профіль|Profile',
 services:'Usługi|Услуги|Послуги|Services',all:'Wszystkie|Все|Усі|View all',useDraft:'Przejdź do ofert|Перейти к предложениям|До пропозицій|Explore offers',
 boardNote:'Po wysłaniu w trybie demo treść i miniatura zdjęcia zostaną zapisane w tej przeglądarce. Nie wpisuj danych osobowych.|При отправке в деморежиме текст и миниатюра фото сохранятся в этом браузере. Не вводи личные данные.|Після надсилання у деморежимі текст і мініатюра фото збережуться у браузері. Не вказуй особисті дані.|Submitting the demo stores the text and thumbnail in this browser. Leave out personal details.',
 boardSend:'Pokaż oferty demo|Показать демоотклики|Показати демовідгуки|See demo offers',
 when:'Kiedy?|Когда удобно?|Коли зручно?|When?',
 today:'Dzisiaj|Сегодня|Сьогодні|Today', tomorrow:'Jutro|Завтра|Завтра|Tomorrow',weekend:'W weekend|На выходных|На вихідних|This weekend',
 mine:'Moje zlecenia|Мои заявки|Мої заявки|My jobs',
 hello:'Cześć, tu Amis!|Привет, я Амис!|Привіт, я Аміс!|Hi, I’m Amis!',
 help:'W czym Ci<br>pomóc?|Чем тебе<br>помочь?|Чим тобі<br>допомогти?|How can<br>I help?',
 write:'Opisz, co trzeba zrobić…|Опиши задачу…|Опиши завдання…|What do you need?',
 photo:'Dodaj zdjęcie|Добавить фото|Додати фото|Attach a photo',removePhoto:'Usuń zdjęcie|Убрать фото|Прибрати фото|Remove photo',
 notify:'Powiadomienia|Уведомления|Сповіщення|Notifications',back:'Wstecz|Назад|Назад|Back',
 newJob:'Nowe zlecenie|Новая заявка|Нова заявка|New job',
 proPanel:'Strefa fachowca|Кабинет мастера|Кабінет майстра|Pro workspace',
 customerPanel:'Zamów usługę|Заказать услугу|Замовити послугу|Book a service',
 next:'Dalej|Далее|Далі|Continue',tip:'Opiszę zlecenie i pomogę sprawdzić koszt.|Помогу составить заявку и проверить цену.|Допоможу скласти заявку та перевірити ціну.|I can draft a request and check the quote.',
 issue:'Cieknie kran w łazience|Течёт кран в ванной|Тече кран у ванній|The bathroom tap leaks',
 intro:'Co się stało? Napisz kilka słów lub wybierz usługę.|Что случилось? Напиши пару слов или выбери услугу.|Що сталося? Напиши кілька слів або обери послугу.|What happened? Type a few words or choose a service.',
 other:'Zmień usługę|Сменить услугу|Змінити послугу|Change service',
 aDetail:'Dodaj szczegóły…|Добавь подробности…|Додай подробиці…|Add details…',
 noImageAI:'Zdjęcie dodane do zlecenia. Opisz problem słowami.|Фото прикреплено к заявке. Опиши проблему словами.|Фото додано до заявки. Опиши проблему словами.|Photo attached. Describe the issue in words.',
 badFile:'Wybierz zdjęcie do 12 MB.|Выбери фото до 12 МБ.|Вибери фото до 12 МБ.|Choose a photo up to 12 MB.',
 photosafe:'Zdjęcie zostaje na urządzeniu.|Фото останется на устройстве.|Фото залишиться на пристрої.|Your photo stays on this device.',
 review:'Sprawdź zlecenie|Проверить заявку|Перевірити заявку|Review job',
 saveJob:'Zapisz w zleceniach|Сохранить в заявках|Зберегти в заявках|Save to jobs',
 saved:'Zapisano w tej karcie|Сохранено в этой вкладке|Збережено в цій вкладці|Saved in this tab',
 savedJob:'Szkic|Черновик|Чернетка|Draft',
 text:'Opis zlecenia|Описание заявки|Опис заявки|Job details',empty:'Dodaj opis zlecenia.|Добавь описание заявки.|Додай опис заявки.|Add a job description.',
 fromAmis:'Amis proponuje|Амис предлагает|Аміс пропонує|Amis suggests',
 reqline:'Proszę podać łączny koszt z dojazdem i materiałami oraz termin.|Уточните, пожалуйста, полную цену с выездом и материалами, а также дату работ.|Уточніть, будь ласка, повну ціну з виїздом і матеріалами та дату робіт.|Please confirm the date and total including travel and materials.',
 copyJob:'Kopiuj opis|Скопировать заявку|Скопіювати заявку|Copy job description',
 msg:'Wiadomości|Сообщения|Повідомлення|Messages',send:'Wyślij|Отправить|Надіслати|Send',
 diff:'Zmiana w wycenie|Изменение в смете|Зміна в кошторисі|Quote changed',
 check:'Sprawdź wycenę|Проверить смету|Перевірити кошторис|Check quote',take:'Zobacz szczegóły|Подробнее|Детальніше|See details',
 papers:'Ustalenia|Условия|Умови|Terms',
 say:'Wpisz wiadomość…|Сообщение…|Повідомлення…|Message…',askCost:'Ile zapłacę łącznie?|Сколько я заплачу всего?|Скільки я заплачу загалом?|How much will I pay in total?',
 qdemo:'Czat demonstracyjny|Демочат|Демочат|Demo chat',
 local:'Demo · bez wysyłania|Демо · без отправки|Демо · без надсилання|Demo · no messages sent',
 del:'Usuń szkic|Удалить черновик|Видалити чернетку|Delete draft',
 startOver:'Zacznij od nowa|Начать заново|Розпочати спочатку|Start again',
 marketHint:'Profile, oferty i rezerwacje w wersji demo.|Профили, предложения и запись в деморежиме.|Профілі, пропозиції та запис у деморежимі.|Demo profiles, offers and appointments.',
 prevJob:'Wycena w toku|Текущая смета|Поточний кошторис|Current quote',
 personal:'Mój profil|Мой профиль|Мій профіль|My profile',
 example:'Przykład|Пример|Приклад|Example',storage:'Szkice są dostępne do odświeżenia strony.|Черновики доступны до перезагрузки страницы.|Чернетки доступні до перезавантаження сторінки.|Drafts stay here until you reload.',
 inboxTip:'Pomogę opisać zlecenie|Помогу составить заявку|Допоможу скласти заявку|Let’s draft a request',
 selectQ:'Co chcesz zlecić?|Какая нужна услуга?|Яка потрібна послуга?|What do you need?',
 editJob:'Edytuj szkic|Изменить черновик|Змінити чернетку|Edit draft',
 svc0:'Hydraulik|Сантехник|Сантехнік|Plumber',svc1:'Meble|Мебель|Меблі|Furniture',svc2:'Ogród|Сад|Сад|Garden',svc3:'Elektryk|Электрик|Електрик|Electrician',
 svc4:'Sprzątanie|Уборка|Прибирання|Cleaning',svc5:'AGD|Техника|Техніка|Appliances',svc6:'Malowanie|Покраска|Фарбування|Painting',svc7:'Inne|Другое|Інше|Other'
});
Object.assign(icons,{
 home:'M3 10.5 12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-4.8v-6a2.7 2.7 0 0 0-5.4 0v6H4.5A1.5 1.5 0 0 1 3 19.5Z',
 jobs:'M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M8 3h8v4H8zM8 12h8M8 16h5',
 inbox:'M21.5 11.7a9.45 9.45 0 0 1-13.6 8.5l-5.2 1.2 1.2-5.1A9.48 9.48 0 1 1 21.5 11.7ZM8 10h8m-8 4h5',
 profile:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-1q0-5 8-5t8 5v1Z',
 camera:'M3.5 7H7l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9q0-2 1.5-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 bell:'M18.5 9a6.5 6.5 0 1 0-13 0c0 6-2.2 5.4-2.2 7.8 0 .9 1 1.2 2 1.2h13.4c1 0 2-.3 2-1.2 0-2.4-2.2-1.8-2.2-7.8ZM10 21q2 2 4 0',
 go:'M4 12h16m-7-7 7 7-7 7',right:'m9 6 6 6-6 6',back:'m15 5-7 7 7 7',send:'M12 20V4m-7 7 7-7 7 7',
 pro:'M3 9q0-2 2-2h14q2 0 2 2v10q0 2-2 2H5q-2 0-2-2ZM8 7V5q0-2 2-2h4q2 0 2 2v2M3 12q9 4 18 0m-9 1v3',
 svc0:'M4 3h9M8.5 3v5M2 8h12a7 7 0 0 1 7 7v.5h-6V15q0-2-2-2H2ZM2 6v9m16 3q-3 3 0 4 3-1 0-4Z',
 svc1:'M5 11V7q0-3 3-3h8q3 0 3 3v4M7 15v-2a2.5 2.5 0 0 0-5 0v4q0 2 2 2h16q2 0 2-2v-4a2.5 2.5 0 0 0-5 0v2ZM5 19v2m14-2v2',
 svc2:'M20 3C17 6 6 2 4 12c-1 8 9 10 14 4 3-4 3-9 2-13ZM3 21l11-11',
 svc3:'M14 2 4 14h7l-1 8 10-12h-7z',
 svc4:'M5 7h10m-9 0-2 14h12L14 7m-6 0V4l5-1v4m4-1 3-1m-3 5 3 1M8 15h4',
 svc5:'M5 2h14v20H5zM5 7h14M8 4.5h1M16 14a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 svc6:'M3 3h15v6H3ZM18 6h3v7h-9v3m-1 0h2v6h-2Z',
 svc7:icons.grid
});
const avatar='<img class="face" src="amis-wave.webp" alt="">';
const star='<svg class="stars" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 2Q11.6 11 20 12Q11.6 13 10 22Q8.5 13 0 12Q8.5 11 10 2ZM19 0Q19.8 4.6 24 5Q19.8 5.4 19 10Q18.2 5.4 14 5Q18.2 4.6 19 0Z"/></svg>';
const lab=(a,k,i,c='round')=>`<button data-a="${a}" aria-label="${t(k)}" class="${c}">${ic(i)}</button>`;
const jump=(a,k,i,tail='',sub='')=>`<button data-a="${a}" class="jump"><span class="sq">${ic(i)}</span><span class="grow">${t(k)}${sub?`<small>${sub}</small>`:''}</span>${tail}${ic('right')}</button>`;
const city=()=>`<span class="city">${ic('pin')}${t('place')}</span>`;
const tabkeys=['home','jobs','assist','inbox','profile'],steps=['compare','confirm','log'];
const fresh=()=>({id:0,kind:null,body:'',details:'',photo:'',note:''});
let task=fresh(),list=[],cursor=null,reply='',talk=[],seen=false,stack=[],marketRole='client',returnTo=null,bridge=null;

/* Białystok home services. Labels and prompts for the twelve built-in sample jobs. */
Object.assign(icons,{
 album:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5q0-2 2-2Zm-2 14 5-5 4 4 5-6 4 5M10 8a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 1 1 3.2 0Z',
 about:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM12 11v6m0-10v.3',
 store:'M4 11v10h16V11M2 8l2-5h16l2 5v1a3.3 3.3 0 0 1-6.6 0 3.4 3.4 0 0 1-6.8 0 3.3 3.3 0 0 1-6.6 0ZM9 21v-6h6v6',
 bank:'M2 9h20L12 3ZM5 12v6m5-6v6m4-6v6m5-6v6M3 21h18',
 expand:'M8 4H4v4m16 0V4h-4M4 16v4h4m8 0h4v-4',
 arrowUp:'M5 19 19 5M7 5h12v12',
 team:'M2 21h20M4 21V3h11v18m0-13h5v13M8 7h3M8 11h3M8 15h3',
 heart:'M12 21S2 15 2 8.2a5.4 5.4 0 0 1 10-2.3 5.4 5.4 0 0 1 10 2.3C22 15 12 21 12 21Z',
 clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM12 6v6l4 2'
});
Object.assign(texts,{
 slogan:'Od zdjęcia do|От фото до|Від фото до|From photo to',
 focusWord:'wyceny|сметы|кошторису|quote',
 tagline:'WorkHub łączy klientów z lokalnymi fachowcami. Amis pomoże opisać problem i sprawdzić, czy wycena obejmuje materiały.|WorkHub помогает найти мастера рядом. Амис составит с тобой заявку и проверит, входят ли материалы в цену.|WorkHub допомагає знайти майстра поруч. Аміс допоможе описати проблему й перевірити, чи входять матеріали у вартість.|WorkHub connects you with local pros. Amis helps describe the job and check whether materials are included in the price.',
 pick:'Wybierz zdjęcie usterki|Выбери фото проблемы|Обери фото проблеми|Pick a job photo',
 album:'Galeria zleceń|Галерея заявок|Галерея заявок|Job gallery',
 every:'Wszystkie|Все фото|Усі фото|All photos',
 previous:'Poprzednie zdjęcie|Предыдущее фото|Попереднє фото|Previous photo',
 nextPic:'Następne zdjęcie|Следующее фото|Наступне фото|Next photo',
 upload:'Dodaj własne zdjęcie|Загрузить своё фото|Додати власне фото|Upload your own photo',
 larger:'Powiększ zdjęcie|Увеличить фото|Збільшити фото|Enlarge photo',
 startWith:'Utwórz zlecenie z Amisem|Создать заявку с Амисом|Створити заявку з Амісом|Start a request with Amis',
 replaceMsg:'Masz już otwarty opis. Możesz zapisać go jako szkic lub zastąpić przykładem.|У тебя уже есть описание. Можно сохранить его в черновиках или заменить примером.|У тебе вже є опис. Можна зберегти його в чернетках або замінити прикладом.|You already have a request open. Save it as a draft or replace it with this example.',
 replaceNow:'Zastąp przykładem|Заменить примером|Замінити прикладом|Replace with example',
 keepDraft:'Zachowaj szkic i otwórz przykład|Сохранить черновик и открыть пример|Зберегти чернетку й відкрити приклад|Save draft and open example',
 usePhoto:'Dodaj do bieżącego opisu|Прикрепить к моему описанию|Додати до мого опису|Attach to my description',
 prepared:'Przykładowe zdjęcie i opis|Готовый пример с описанием|Готовий приклад з описом|Sample photo and description',
 about:'O WorkHub AI|О WorkHub ИИ|Про WorkHub ШІ|About WorkHub AI',
 benefits:'Komu pomaga WorkHub AI?|Кому полезен WorkHub ИИ?|Кому корисний WorkHub ШІ?|Who benefits from WorkHub AI?',
 viewRoles:'Wszystkie role|Все роли|Усі ролі|All roles',
 peopleSide:'Klienci|Клиенты|Клієнти|Customers',
 prosSide:'Wykonawcy|Исполнители|Виконавці|Workers',
 orgsSide:'Partnerzy|Партнёры|Партнери|Partners',
 peopleLine:'Znają pełny koszt przed umówieniem wizyty.|Узнают полную цену до визита мастера.|Знають повну ціну до візиту майстра.|Check the full cost before booking a visit.',
 prosLine:'Znajdują zlecenia w okolicy na wolne terminy.|Находят заказы рядом в свободное время.|Знаходять замовлення поруч на вільний час.|Find local jobs that fit their schedule.',
 orgsLine:'Oferują ekipę, materiały lub raty do konkretnego zlecenia.|Предлагают бригаду, материалы или рассрочку под заказ.|Пропонують бригаду, матеріали або розстрочку під замовлення.|Offer a crew, materials or financing for a specific job.',
 demoSide:'Wersja demonstracyjna|Демоверсия|Демоверсія|Interactive demo',
 testControls:'Wypróbuj|Попробовать|Спробувати|Try it',
 roleDemo:'Przykładowe zlecenia i ceny. Demo nie wysyła zgłoszeń ani wniosków do banku.|Цены и заказы приведены для примера. Демо не отправляет заявки мастерам или в банк.|Ціни й замовлення наведено для прикладу. Демо не надсилає заявок майстрам чи до банку.|Sample jobs and prices. The demo does not send requests to pros or banks.',
 noPhoto:'Nie udało się otworzyć zdjęcia. Spróbuj ponownie.|Не удалось открыть фото. Попробуй ещё раз.|Не вдалося відкрити фото. Спробуй ще раз.|Could not load this photo. Please try again.'
});
const local=s=>s.split('|')[lang];
const groups=[['peopleSide','peopleLine','people'],['prosSide','prosLine','tool'],['orgsSide','orgsLine','pro']];
const audiences=[
 [0,'home','compare','Klient|Заказчик|Замовник|Customer',
 'Gdy cena montażu się nie zmienia, a baterię trzeba kupić osobno, Amis pokaże dopłatę. W przykładzie koszt rośnie z 550 do 690 zł.|Мастер оставил цену прежней, но смеситель теперь покупаешь ты. Амис покажет, почему вместо 550 zł выйдет 690 zł.|Майстер залишив ціну без змін, але змішувач тепер купуєш ти. Аміс покаже, чому замість 550 zł вийде 690 zł.|The fitting quote stays the same but the tap now costs extra. Amis shows why 550 zł becomes 690 zł.',
 'Sprawdź koszt|Посмотреть смету|Перевірити кошторис|Check the quote'],
 [0,'heart','client','Seniorzy i ich bliscy|Пожилые люди и близкие|Літні люди та їхні рідні|Seniors and families',
 'Sprawdzisz, kto przyjdzie, kiedy odbędzie się wizyta i ile ma kosztować usługa. Możesz to omówić z bliską osobą.|До визита можно вместе с близкими проверить, кто придёт, в какое время и сколько стоит работа.|До візиту можна разом із рідними перевірити, хто прийде, о котрій годині й скільки коштує робота.|Before the visit, check the professional’s name, the time and the price with someone you trust.',
 'Zobacz rezerwację|Как выбрать мастера|Як обрати майстра|Explore booking'],
 [1,'tool','pro','Fachowiec|Частный мастер|Приватний майстер|Independent pro',
 'Podajesz obszar dojazdu, stawki i terminy. Zdjęcie od klienta pomaga ocenić zakres prac przed wyjazdem.|Укажи район выезда, расценки и свободное время. По фото проще оценить объём работ до поездки.|Вкажи район виїзду, розцінки й вільний час. Фото допоможе оцінити обсяг до поїздки.|Set your rates, travel area and availability. A photo helps you assess the job before making the trip.',
 'Znajdź klientów|Найти клиентов|Знайти клієнтів|Find clients'],
 [1,'clock','gig','Praca dorywcza|Разовая подработка|Разовий підробіток|Occasional work',
 'Masz wolną sobotę? Sprawdź miejsce, czas i stawkę za jednorazowe zadanie, zanim na nie odpowiesz.|Свободна суббота? Посмотри район, время и оплату за разовую работу и реши, подходит ли она тебе.|Вільна субота? Перевір район, час і оплату за разову роботу, перш ніж відгукнутися.|Free on Saturday? Check the location, hours and pay for a one-off job before you reply.',
 'Zobacz zadanie|Посмотреть задание|Переглянути завдання|See a gig'],
 [2,'team','firms','Firma usługowa|Сервисная компания|Сервісна компанія|Service company',
 'Na podstawie opisu pracy możesz wybrać ekipę i zaproponować klientowi konkretną cenę.|По описанию работ можно подобрать свободную бригаду и предложить клиенту цену.|За описом робіт можна підібрати бригаду й запропонувати клієнтові ціну.|Use the job description to choose a crew and quote a price.',
 'Dobierz ekipę|Подобрать бригаду|Підібрати бригаду|Assign a crew'],
 [2,'store','stores','Sklep budowlany|Магазин стройматериалов|Будівельний магазин|Home improvement store',
 'Kompletujesz materiały do konkretnej naprawy. Klient widzi cenę koszyka oddzielnie od robocizny.|Собери корзину для конкретного ремонта. Клиент отдельно увидит стоимость материалов и работы.|Збери кошик для конкретного ремонту. Клієнт окремо побачить вартість матеріалів і робіт.|Put together a basket for the repair. The customer can see the cost of materials separately from labour.',
 'Ułóż koszyk|Собрать корзину|Зібрати кошик|Build a basket'],
 [2,'bank','bank','Bank|Банк|Банк|Bank',
 'Bank rozpatruje finansowanie materiałów, transportu i prac według kosztorysu po pomiarze.|Банк рассматривает финансирование материалов, доставки и работы по смете после замера.|Банк розглядає фінансування матеріалів, доставки й роботи за кошторисом після вимірів.|After the survey, the bank can consider financing supplies, transport and labour together.',
 'Zobacz przykład rat|Пример рассрочки|Приклад розстрочки|See instalment example']
];


const examples=[
 [0,'Cieknący kran|Течёт кран|Тече кран|Dripping tap','Po zakręceniu kranu w kuchni nadal kapie woda.|Из крана на кухне капает вода, даже когда он закрыт.|З крана на кухні крапає вода, навіть коли його закрито.|My kitchen tap keeps dripping even when turned off.','Czy woda kapie z wylewki, czy spod uchwytu? Kiedy możesz przyjąć hydraulika?|Капает из носика или из-под ручки? Когда удобно принять сантехника?|Крапає з виливу чи з-під ручки? Коли зручно прийняти сантехніка?|Is the water coming from the spout or the handle? When can a plumber visit?'],
 [6,'Łuszcząca się farba|Облезла краска|Лущиться фарба|Peeling paint','Na ścianie łuszczy się farba. Trzeba przygotować podłoże i pomalować ścianę.|На стене отходит краска. Нужно подготовить поверхность и перекрасить стену.|На стіні лущиться фарба. Треба підготувати поверхню й перефарбувати стіну.|Paint is peeling off the wall. The surface needs preparation and repainting.'],
 [7,'Zepsuta klamka|Сломана ручка|Зламана ручка|Broken handle','Klamka w drzwiach jest luźna i opada. Potrzebuję naprawy lub wymiany.|Дверная ручка разболталась и провисает. Нужен ремонт или замена.|Дверна ручка розхиталася й провисає. Потрібен ремонт або заміна.|My door handle is loose and sagging. It needs repair or replacement.','Czy to drzwi wejściowe, czy wewnętrzne? Czy da się je otworzyć?|Дверь входная или межкомнатная? Её можно открыть?|Двері вхідні чи міжкімнатні? Їх можна відчинити?|Is this an interior or exterior door? Can it still be opened?'],
 [0,'Wyciek pod zlewem|Течь под мойкой|Теча під мийкою|Leaking drain','Woda kapie ze złącza rury odpływowej pod zlewem. Proszę usunąć wyciek.|Под мойкой капает вода на стыке сливной трубы. Нужно устранить течь.|Під мийкою капає вода на стику зливної труби. Треба усунути протікання.|Water drips from the drain pipe joint under my sink. I need the leak fixed.','Czy cieknie cały czas, czy tylko podczas korzystania ze zlewu?|Течёт постоянно или только когда пользуешься раковиной?|Тече постійно чи тільки коли користуєшся раковиною?|Does it drip constantly or only when you use the sink?'],
 [1,'Montaż regału|Сборка стеллажа|Складання стелажа|Shelf assembly','Potrzebuję pomocy przy złożeniu regału i zamocowaniu go do ściany.|Нужно собрать стеллаж и закрепить его на стене.|Потрібно зібрати стелаж і закріпити його на стіні.|I need a shelving unit assembled and secured to the wall.'],
 [7,'Podniesione panele|Вздулся пол|Здулося покриття|Buckled floor','Panele podłogowe podniosły się na łączeniu. Potrzebna jest ocena i naprawa.|На стыке поднялся ламинат. Нужно выяснить причину и отремонтировать пол.|На стику піднявся ламінат. Треба з’ясувати причину й відремонтувати підлогу.|Floorboards have lifted at a joint. I need an assessment and repair.','Jak duży jest uszkodzony fragment? Czy masz zapasowe panele?|Какой участок повреждён? Есть ли запасные панели?|Яка ділянка пошкоджена? Чи є запасні панелі?|How large is the damaged area? Do you have spare boards?'],
 [7,'Pęknięta płytka|Треснула плитка|Тріснула плитка|Cracked tile','W łazience pękła płytka podłogowa. Potrzebuję wymiany.|В ванной треснула напольная плитка. Нужно её заменить.|У ванній тріснула плитка на підлозі. Потрібна заміна.|A floor tile in my bathroom has cracked and needs replacing.','Ile płytek trzeba wymienić? Masz takie same na zapas?|Сколько плиток надо заменить? Есть такие же в запасе?|Скільки плиток треба замінити? Є такі самі в запасі?|How many tiles need replacing? Do you have matching spares?'],
 [0,'Zatkany odpływ|Засор в сливе|Забитий злив|Blocked drain','Woda w umywalce spływa bardzo powoli. Potrzebuję udrożnienia odpływu.|Вода в раковине уходит очень медленно. Нужно прочистить слив.|Вода в раковині стікає дуже повільно. Треба прочистити злив.|My sink drains very slowly. I need the drain cleared.','Czy problem dotyczy tylko tej umywalki? Od kiedy?|Проблема только в этой раковине? Давно началась?|Проблема лише в цій раковині? Коли почалася?|Does this affect just one sink? When did it start?'],
 [7,'Poręcz przy wannie|Поручень у ванны|Поручень біля ванни|Bath grab rail','Uchwyt przy wannie się rusza. Proszę sprawdzić mocowania i bezpiecznie go zamocować.|Поручень у ванны шатается. Нужно проверить крепления и надёжно закрепить его.|Поручень біля ванни хитається. Треба перевірити кріплення й надійно закріпити його.|The grab rail by the bath is loose. Please check the fixings and secure it.','Która strona się rusza? Czy wokół mocowania są pęknięcia?|С какой стороны шатается поручень? Видны ли трещины у крепления?|З якого боку хитається поручень? Чи є тріщини біля кріплення?|Which end is loose? Do you see any cracks near the mounting plate?'],
 [7,'Wąskie drzwi|Узкий проём|Вузькі двері|Narrow doorway','Wózek nie mieści się w drzwiach. Potrzebuję pomiaru i wyceny dostosowania przejścia.|Инвалидная коляска не проходит в дверь. Нужно измерить проём и оценить стоимость его расширения.|Крісло колісне не проходить у двері. Потрібен замір і оцінка вартості розширення отвору.|A wheelchair will not fit through the door. I need measurements and a quote for adapting the opening.','Jak szerokie są drzwi i wózek? Czy w przejściu jest próg?|Какая ширина двери и коляски? Есть ли порог?|Яка ширина дверей і крісла? Чи є поріг?|How wide are the doorway and the wheelchair? Is there a threshold?'],
 [4,'Po remoncie|После ремонта|Після ремонту|After renovation','Po drobnym remoncie potrzebuję sprzątania mieszkania.|Нужно убрать квартиру после небольшого ремонта.|Потрібно прибрати квартиру після невеликого ремонту.|I need the flat cleaned after minor renovations.'],
 [3,'Lampa nie świeci|Не горит светильник|Не горить світильник|Light not working','Jedna z trzech lamp w przedpokoju nie świeci. Potrzebuję elektryka do sprawdzenia i naprawy.|В прихожей не горит один из трёх потолочных светильников. Нужен электрик для проверки и ремонта.|У передпокої не горить один із трьох стельових світильників. Потрібен електрик для перевірки та ремонту.|One of the three downlights in my hallway is out. I need an electrician to check and fix it.','Kiedy lampa przestała świecić? Czy wcześniej migała?|Когда погас светильник? До этого он мигал?|Коли згас світильник? Чи блимав він раніше?|When did the light go out? Did it flicker before that?'],
];


let groupStart=0,viewed=null,storyLang=-1,galleryOpen=false;
const jobPic=i=>'job-'+i+'.webp?v=62';
const picTitle=i=>local(examples[i][1]);
const wrapPic=i=>(i+examples.length)%examples.length;
function photoButton(i){
 return `<button class="pcard" data-a="see${i}" aria-label="${picTitle(i)}"><img src="${jobPic(i)}" alt=""><span>${picTitle(i)}</span>${ic('expand')}</button>`
}
function strip(){
 $('strip').innerHTML=[0,1,2,3].map(n=>photoButton(wrapPic(groupStart+n))).join('');
 $('strip').parentNode.querySelectorAll('.dotPage').forEach((e,i)=>e.setAttribute('aria-current',i===Math.floor(groupStart/4)));
 markPhoto()
}
function markPhoto(){
 document.querySelectorAll('#strip .pcard').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='see'+viewed))
}

// One persistent choice for the showcase, phone and embedded job board.
Object.assign(texts,{
 themeTitle:'Motyw|Тема|Тема|Theme',
 chooseLook:'Wybierz motyw|Выбери тему|Обери тему|Choose a theme',
 lookGravity:'Gravity|Gravity|Gravity|Gravity',
 lookJade:'Szmaragd|Изумруд|Смарагд|Emerald',
 lookLight:'Jasny|Светлая|Світла|Light',
 lookDone:'Gotowe|Готово|Готово|Done',
 themeTip:'Motyw zmieni się na stronie i w telefonie.|Тема меняется на странице и в телефоне.|Тема змінюється на сторінці й у телефоні.|Your choice applies to the page and the phone.',
 siteHome:'Strona główna AMISCat|Главная AMISCat|Головна AMISCat|AMISCat home',
 titleA:'Od zdjęcia|От фото|Від фото|From photo',
 titleB:'do wyceny|до сметы|до кошторису|to quote',
 introLine:'Pokaż Amisowi problem. Pomoże opisać zlecenie, znaleźć fachowca i sprawdzić koszt materiałów.|Покажи Амису проблему. Он поможет составить заявку, найти мастера и проверить стоимость материалов.|Покажи Амісу проблему. Він допоможе скласти заявку, знайти майстра й перевірити вартість матеріалів.|Show Amis the problem. He’ll help you write a request, find a local pro and check material costs.'
});
icons.paint='M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1.6-3.2A2.3 2.3 0 0 1 16.4 14H18a3 3 0 0 0 3-3c0-4.6-4-8-9-8Z M7.6 13a.6.6 0 1 0-1.2 0 .6.6 0 1 0 1.2 0 M10 8.4a.6.6 0 1 0-1.2 0 .6.6 0 1 0 1.2 0 M15.4 8a.6.6 0 1 0-1.2 0 .6.6 0 1 0 1.2 0';
const looks={gravity:['lookGravity','#081225'],jade:['lookJade','#061b19'],light:['lookLight','#f6f8fc']};
const skin=()=>document.documentElement.dataset.theme;
function switchLook(id){
 if(!Object.hasOwn(looks,id))return;
 document.documentElement.dataset.theme=id;
 document.querySelector('meta[name="theme-color"]').content=looks[id][1];
 document.querySelectorAll('[data-look]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.look===id)));
 try{localStorage.setItem('whLook',id)}catch{}
 if(q.has('theme')||q.get('screen')==='themes')try{
  const u=new URL(location.href);
  if(q.has('theme'))u.searchParams.set('theme',id);
  if(u.searchParams.get('screen')==='themes')u.searchParams.delete('screen');
  window.history.replaceState(null,'',u)
 }catch{}
}
function lookChoices(){
 return `<div class="looks" role="group" aria-label="${t('chooseLook')}">${Object.entries(looks).map(([id,[k]])=>`<button data-a="skin-${id}" data-look="${id}" aria-pressed="${skin()===id}"><span class="miniature" aria-hidden="true"><img src="amis-wave.webp" alt=""><i></i>${ic('check')}</span><span>${t(k)}</span></button>`).join('')}</div>`
}
function lookMenu(){
 dialog('chooseLook',`${lookChoices()}<p class="lookTip">${t('themeTip')}</p>${btn('close','lookDone','','primary wide')}`)
}
Object.assign(texts,{
 whAI:'AI|ИИ|ШІ|AI',
 whHow:'Jak pomaga Amis?|Как помогает Амис?|Як допомагає Аміс?|How does Amis help?',
 whLine:'Opisz problem. Amis znajdzie fachowców w okolicy i porówna koszt pracy, materiałów i dostawy.|Опиши задачу. Амис найдёт мастеров рядом и сравнит стоимость работ, материалов и доставки.|Опиши завдання. Аміс знайде майстрів поруч і порівняє вартість робіт, матеріалів та доставки.|Describe the job. Amis finds local pros and compares labour, materials and delivery costs.',
 whIntro:'Napisz „kapie pod zlewem”. Amis dopyta o szczegóły i przygotuje opis dla fachowca. Możesz go poprawić przed wysłaniem.|Напиши «капает под раковиной». Амис уточнит детали и составит заявку для мастера. Перед отправкой её можно исправить.|Напиши «капає під раковиною». Аміс уточнить деталі та підготує заявку для майстра. Перед надсиланням її можна виправити.|Type “there’s a leak under my sink”. Amis asks for details and drafts a job description. You can edit it before sending.',
 whCost:'Za co zapłacę?|За что я плачу?|За що я плачу?|What am I paying for?',
 whPrice:'Porównaj koszt pracy, materiałów i dostawy. Jeśli czegoś brakuje w ofercie, Amis przygotuje pytanie do fachowca.|Сравни стоимость работы, материалов и доставки. Если в смете чего-то нет, Амис подготовит вопрос мастеру.|Порівняй вартість роботи, матеріалів і доставки. Якщо в кошторисі чогось бракує, Аміс підготує запитання майстру.|Compare labour, materials and delivery. When a quote leaves something out, Amis drafts a question for the pro.',
 whProduct:'Czy to właściwy model?|Ту ли модель привезли?|Чи ту модель привезли?|Is this the right model?',
 whMatch:'Wpisz kod z pudełka i cenę z paragonu. Jeżeli różnią się od zamówienia, możesz poprosić o wymianę lub wyjaśnienie przed montażem.|Введи код с коробки и цену из чека. Если они отличаются от заказа, до установки можно попросить обмен или уточнить цену.|Введи код із коробки та ціну з чека. Якщо вони відрізняються від замовлення, до монтажу можна попросити обмін або уточнити ціну.|Enter the code on the box and price on the receipt. If they differ from the order, request an exchange or check the price before installation.',
 whHaul:'Kto rozładuje towar?|Кто разгрузит материалы?|Хто розвантажить матеріали?|Who unloads the truck?',
 whTruck:'Przy dostawie dachu Amis doliczy rozładunek i pokaże, która opcja jest tańsza. Jeśli brakuje ceny, zaznaczy to w wycenie.|Для крыши Амис сравнит доставку с разгрузкой и без неё. Если цена разгрузки неизвестна, он предупредит об этом.|Для даху Аміс порівняє доставку з розвантаженням і без нього. Якщо ціна розвантаження невідома, він попередить про це.|For roofing supplies, Amis compares delivery with and without unloading. If the fee is unknown, it flags the missing price.',
 whAgain:'Co jeśli znów cieknie?|А если снова потечёт?|А якщо знову потече?|What if it leaks again?',
 whProof:'W sekcji „Mój dom” sprawdzisz datę naprawy i gwarancję wykonawcy, jeśli jej udzielił. Gwarancję produktu dodasz osobno.|В разделе «Мой дом» найдёшь дату ремонта и гарантию мастера, если он её дал. Гарантию на товар можно добавить отдельно.|У розділі «Мій дім» знайдеш дату ремонту та гарантію майстра, якщо він її надав. Гарантію на товар можна додати окремо.|My home keeps the repair date and any warranty the pro provided. Add product cover separately.',
 whLead:'Mam czas na zlecenie|Ищу заказы рядом|Шукаю замовлення поруч|I’m looking for jobs',
 whPros:'Wybierz zlecenie w okolicy. Podyktuj lub wpisz materiały i stawkę. Amis przygotuje wycenę do sprawdzenia.|Выбери заявку поблизости. Продиктуй или напиши, что купить и сколько стоит работа. Амис соберёт смету для проверки.|Обери заявку поруч. Продиктуй або напиши, що купити і скільки коштує робота. Аміс підготує кошторис для перевірки.|Find a nearby request. Type or dictate materials and labour costs. Amis drafts a quote for you to review.',
 whDemo:'Demo używa przykładów i prostych reguł. Do własnego zdjęcia dodaj opis. Zapisy są lokalne. Nikt nie otrzyma zamówienia ani płatności.|В демо Амис работает на примерах и по правилам. К своему фото добавь описание. Данные хранятся в браузере. Заявки и деньги никуда не отправляются.|У демо Аміс працює на прикладах і за правилами. Додай опис до власного фото. Дані зберігаються у браузері. Заявки й гроші нікуди не надсилаються.|This demo uses examples and rules. Add a description to your own photo. Data stays in this browser. No bookings or payments are sent.'
});
const whTitle=()=>'WorkHub '+t('whAI');
const whInfoLink=(desktop=false)=>`<button data-a="whHow" class="whHow ${desktop?'whStory':'whPhone'}">${star}${t('whHow')}${ic('right')}</button>`;
function whHow(){
 const items=[['qxOpen0','whCost','whPrice','axDoc'],['axTry','whProduct','whMatch','axScan'],['axPilot','whHaul','whTruck','freight'],['myHome','whAgain','whProof','homePass'],['leads','whLead','whPros','pvMic']];
 dialog('about',`<div class="whAbout">
 ${axTip(t('whIntro'))}${btn('write','write','edit','primary wide')}
 <p class="fine">${t('whDemo')}</p>
 ${items.map(([key,title,body,ico])=>axLabel(key,t(title),t(body),ico)).join('')}
 ${btn('benefits','viewRoles','people','outline wide')}</div>`)
}


function userIntro(){
 return `<section class="userIntro"><img alt="" src="amis-studio.webp"><div><h2>${whTitle()}</h2>${city()}<small>${t('demoSide')}</small></div></section>
 <section class="settingsLooks"><h2>${ic('paint')} ${t('themeTitle')}</h2>${lookChoices()}</section>`
}


function paintStory(){
 if(storyLang===lang)return;
 storyLang=lang;
 $('introSide').innerHTML=`<div class="storyBrand">
 <a class="mast" aria-label="${t('siteHome')}" href="../?lang=${codes[lang]==='uk'?'pl':codes[lang]}"><img src="amiscat-seal.png" alt="">AMISCat<sup>™</sup></a>
 <strong class="mark">${whTitle()}</strong>${city()}
 <button data-a="about" class="demoLabel">${ic('about')}${t('demoSide')}</button>
 <button data-a="themes" class="paletteBtn">${ic('paint')}${t('themeTitle')}</button>
 </div>
 <div class="headline"><div class="architect"><img src="amis-studio.webp" alt="Amis" fetchpriority="high"></div>
 <h1>${t('titleA')}<br><em>${t('titleB')}</em><i aria-hidden="true">/</i></h1>
 <p>${t('whLine')}</p><div class="whPlus">${whInfoLink(true)}
<button data-a="loanExample">${ic('bankIcon')}${local('Raty|Рассрочка|Розстрочка|Financing')}</button>
<button data-a="warranties">${ic('shield')}${local('Gwarancja|Гарантия|Гарантія|Warranty')}</button></div></div>
 <section class="photosSide">
 <div class="storyLine"><h2>${t('pick')}</h2><button data-a="album" class="allLink">${t('every')} (12) ${ic('right')}</button></div>
 <div id="strip" aria-live="polite"></div>
 <div class="carouselBar">${launch("firms")}${lab('prevGroup','previous','back','nudge')}${[0,1,2].map(i=>`<button aria-label="${t('album')} · ${i*4+1}–${i*4+4}" data-a="page${i}" class="dotPage"></button>`).join('')}${lab('nextGroup','nextPic','right','nudge')}${launch('gigs')}</div>
 </section>
 <section class="peopleSide">
 <div class="storyLine"><h2>${local('Korzyści dla partnerów|Плюсы для партнёров|Переваги для партнерів|Benefits for partners')}</h2><button class="allLink" data-a="benefits">${t('viewRoles')} ${ic('right')}</button></div>
 ${partnerKeys()}${proofStrip()}</section>`;
 strip()
}
function roleSheet(group=-1,about=false){
 const entries=audiences.filter(([n])=>group<0||group===n);
 dialog(about?'about':group<0?'benefits':groups[group][0],
 (about?`<p>${t('whLine')}</p>${btn('whHow','whHow','spark','outline wide')}${gwExplain()}${btn('benefits','partnerInfo','people','outline wide')}${jump('album','album','album')}`:'')+
 `<div class="roleSheet">${entries.map(([g,icon,dest,name,desc,action])=>`<article class="a${g}"><span class="ico">${ic(icon)}</span><div><strong>${local(name)}</strong><p>${local(desc)}</p><button class="link" data-a="route-${dest}">${local(action)}${ic('go')}</button></div></article>`).join('')}</div>
 ${group>=0?btn('benefits','viewRoles','people','outline wide'):''}<p class="fine">${t('roleDemo')}</p>`)
}
function allPhotos(){
 viewed=null;markPhoto();galleryOpen=true;
 dialog('album',`<div class="albumTools">${btn('upload','upload','camera','outline wide')}</div>
 <section class="contactSheet">${examples.map((x,i)=>photoButton(i)).join('')}</section>`)
}
const picHead=i=>`<div class="picCount">${lab('prevPhoto','previous','back')}<span>${i+1} / ${examples.length}</span>${lab('nextPhoto','nextPic','right')}</div>`;
function detail(i,grid=false){
 viewed=wrapPic(i);galleryOpen=grid;
 if(viewed<groupStart||viewed>=groupStart+4){groupStart=Math.floor(viewed/4)*4;strip()}
 markPhoto();
 const n=viewed;
 dialog('album',`<div class="fullPic">
 <button class="zoomPic" data-a="zoom" aria-label="${t('larger')}"><img src="${jobPic(n)}" alt="${picTitle(n)}">${ic('expand')}</button>
 <div class="picMeta"><button data-a="album">${ic('grid')} ${t('every')}</button>${picHead(n)}</div>
 <strong>${picTitle(n)}</strong><p>${local(examples[n][2])}</p>
 ${btn('usePic','startWith','spark','primary wide')}
 ${task.body||task.note||task.details?btn('attachPic','usePhoto','album','link wide'):''}</div>`)
}
function zoomPic(){
 const el=$('zoom');
 el.innerHTML=`<div class="zoomBox"><div class="zoomLine"><b>${picTitle(viewed)}</b>${lab('cancelZoom','close','close')}</div><img alt="${picTitle(viewed)}" src="${jobPic(viewed)}">${picHead(viewed)}${btn('usePic','startWith','spark','primary wide')}</div>`;
 if(!el.open)el.showModal()
}
function shiftPic(steps){
 const big=$('zoom').open;
 detail(viewed+steps,galleryOpen);if(big)zoomPic()
}
let fetching=false;
async function selectPic(mode){
 if(fetching||viewed==null)return;
 if($('zoom').open)$('zoom').close();
 if(mode==='usePic'&&(task.note||task.body||task.details||task.photo||task.text)){
   const clean=task.sample!=null&&!task.note&&!task.details&&!task.when&&!task.text&&task.body===local(examples[task.sample][2]);
   if(!clean)return dialog('startOver',`<p>${t('replaceMsg')}</p>${btn('saveAndUse','keepDraft','save','primary wide')}${btn('replacePic','replaceNow','','outline wide')}${btn('keepPic','back','back','link wide')}`)
 }
 const n=viewed,src=jobPic(n);
 fetching=true;
 try{
  const res=await fetch(src);
  if(!res.ok)throw Error();
  const blob=await res.blob();
  if(n!==viewed||$('veil').hidden)return;
  const file=new File([blob],'workhub-'+n+'.webp',{type:blob.type||'image/webp'});
  if(mode==='saveAndUse'){
    let saved={...task,kind:task.kind??Guide.detect(task.note),text:task.text||compile(),id:task.id||Date.now()};
    if(!saved.body&&!saved.details)saved.body=saved.note||t('photo');
    list=[saved,...list.filter(x=>x.id!==saved.id)]
  }
  discard();
  if(mode!=='attachPic')task={...fresh(),kind:examples[n][0],body:local(examples[n][2]),sample:n};
  else delete task.sample;
  task.photo=src;task.file=file;go('assist');
  if(mode==='attachPic')bottom()
 }catch{notice(t('noPhoto'))}finally{fetching=false}
}
function sideAction(key){
 if(key==='whHow')return whHow();
 if(key==='roofRepair68'||key==='keepTask68'){delete task.route;task.explicit=true;return go('review')}
 if(key==='heavy68')return openFreight(2,0,1);
 if(key==='light68')return openFreight(0,0,1);
 if(key==='themes')return lookMenu();
 if(key.startsWith('skin-'))return switchLook(key.slice(5));
 if(key==='about')return roleSheet(-1,true);
 if(key==='benefits')return roleSheet();
 if(/^role\d$/.test(key))return roleSheet(+key.slice(-1));
 if(key==='route-bank')return bankExample();
 if(key==='route-stores')return tapOpen();
 if(key.startsWith('route-')){
   const dest=key.slice(6);
   if(dest==='compare')return go(dest);
   marketRole=dest;bridge=null;return go('board')
 }
 if(key==='album'||key==='photo')return allPhotos();
 if(key==='upload')return $('photo').click();
 if(key==='prevGroup'||key==='nextGroup'||/^page\d$/.test(key)){
   groupStart=key.startsWith('page')?+key.slice(-1)*4:wrapPic(groupStart+(key==='prevGroup'?-4:4));
   return strip()
 }
 if(/^see\d+$/.test(key))return detail(+key.slice(3),galleryOpen);
 if(key==='prevPhoto'||key==='nextPhoto')return shiftPic(key==='prevPhoto'?-1:1);
 if(key==='zoom')return zoomPic();
 if(key==='cancelZoom')return $('zoom').close();
 if(key==='keepPic')return detail(viewed,galleryOpen);
 if(['usePic','replacePic','saveAndUse','attachPic'].includes(key))return selectPic(key);
 return false
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('zoom').open){e.stopImmediatePropagation();return}
 if(viewed===null||!document.querySelector('.fullPic'))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();shiftPic(e.key==='ArrowRight'?1:-1)
 }
});
$('zoom').addEventListener('click',e=>{if(e.target===$('zoom'))$('zoom').close()});
let swipe=null;
document.addEventListener('touchstart',e=>{
 const target=e.target.closest('#strip,.zoomPic,#zoom img');
 swipe=target?[e.touches[0].clientX,e.touches[0].clientY,target.id==='strip']:null
},{passive:true});
document.addEventListener('touchend',e=>{
 if(!swipe)return;
 const [x,y,isStrip]=swipe;swipe=null;
 const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.6){
   if(isStrip)sideAction(dx>0?'prevGroup':'nextGroup');
   else if(viewed!==null)shiftPic(dx>0?-1:1)
 }
},{passive:true});


const shortTitle=()=>topic===0?['Wymiana baterii','Замена смесителя','Заміна змішувача','Replace a tap'][lang]:t(data()[0]);
const delta=()=>[first(),last()].some(x=>full(x)===null)?null:Math.round((full(last())-full(first()))*100)/100;
function diff(){let d=delta();return d===null?t('needs'):d===0?t('same'):(d>0?'+':'')+cash(d)}
const whatsNew=()=>state()==='both'?t('both'):delta()===null?t('needs'):delta()?t('diff'):t('same');
function caption(){
 let a=first(),b=last();
 return t(a.payer==='pro'&&b.payer==='client'?data()[2]:a.payer==='client'&&b.payer==='pro'?'rev':a.payer==='unknown'||b.payer==='unknown'?'need':'steady')
}
const brief=i=>Guide.brief(i,lang);
const iconTile=i=>`<span class="tile s${i}">${ic('svc'+i)}</span>`;
const sub=(k,act)=>`<div class="sub line"><h2>${t(k)}</h2>${act?`<button data-a="${act}" class="link">${t('all')}${ic('right')}</button>`:''}</div>`;
const services=all=>`<div class="tiles">${(all?[0,3,1,4,2,5,6,7]:[0,3,1,4]).map(i=>`<button data-a="svc${i}">${iconTile(i)}${t('svc'+i)}</button>`).join('')}</div>`;
function card(){
 let d=delta();
 return `<section class="paper work"><button class="job" data-a="thread">
 <span class="thumb">${topic===0?'<img src="job-0.webp?v=62" alt="">':iconTile(topic)}</span><span class="grow"><strong>${shortTitle()}</strong><small><i class="dot ${state()}"></i>${t(state())}<span class='cityTail'> · ${t('place')}</span></small></span>${ic('right')}</button>
 <button data-a="compare" class="risk">${star}<span>${whatsNew()}</span>${d&&state()!=='both'?`<b class="${d<0?'green':''}">${diff()}</b>`:''}${ic('right')}</button></section>`
}
const draftTile=x=>`<button class="job paper item" data-a="draft${x.id}"><span class="thumb">${x.photo?`<img src="${x.photo}" alt="">`:iconTile(x.kind)}</span><span class="grow"><strong>${brief(x.kind)}</strong><small>${t('savedJob')} · ${esc(x.body||x.details)}</small></span>${ic('right')}</button>`;

// WorkHub demo. The phone and the full marketplace use the same local request ids.
Object.assign(texts,{
 firms:'Dla firm|Для компаний|Для компаній|Companies',
 leads:'Zlecenia w pobliżu|Клиенты рядом|Клієнти поруч|Nearby leads',
 registerBiz:'Profil firmy|Профиль компании|Профіль компанії|Company profile',
 registerNow:'Zarejestruj firmę|Зарегистрировать компанию|Зареєструвати компанію|Register company',
 companyEdit:'Edytuj profil|Изменить профиль|Змінити профіль|Edit profile',
 gigs:'Praca dorywcza|Подработка|Підробіток|Side jobs',
 vacancy:'Szczegóły pracy|Условия подработки|Умови підробітку|Shift details',
 lead:'Zapytanie klienta|Заявка клиента|Заявка клієнта|Customer request',
 matches:'Oferty dla Ciebie|Предложения|Пропозиції|Your offers',
 timeslot:'Termin wizyty|Время визита|Час візиту|Visit time',
 findNow:'Znajdź fachowca|Найти мастера|Знайти майстра|Find a pro',
 vacancyApply:'Zgłoś się w demo|Откликнуться в демо|Відгукнутися в демо|Apply in demo',
 removeApply:'Wycofaj zgłoszenie|Отозвать отклик|Відкликати відгук|Withdraw application',
 noSend:'Demo · tylko w tej przeglądarce|Демо · только в этом браузере|Демо · лише в цьому браузері|Demo · only in this browser',
 openOrders:'Moje zapytania|Мои заявки|Мої заявки|My requests',
 viewAsClient:'Widok klienta|Как видит клиент|Як бачить клієнт|View as customer',
 quoteNow:'Złóż ofertę w demo|Предложить цену в демо|Запропонувати ціну в демо|Quote in demo',
 completeBiz:'Zapisz profil|Сохранить профиль|Зберегти профіль|Save profile',
 exampleBiz:'Wypełnij przykładem|Заполнить примером|Заповнити прикладом|Use sample details',
 scheduleNow:'Potwierdź w demo|Подтвердить в демо|Підтвердити в демо|Confirm in demo',
 openFull:'Czat i szczegóły zlecenia|Чат и детали заявки|Чат і деталі заявки|Chat and job details',
 newVisit:'Zmień termin|Перенести визит|Перенести візит|Reschedule',
 stopVisit:'Odwołaj wizytę|Отменить визит|Скасувати візит|Cancel visit',
 visitOk:'Wizyta potwierdzona|Визит подтверждён|Візит підтверджено|Visit confirmed',
 withdrawn:'Wizyta odwołana|Визит отменён|Візит скасовано|Visit cancelled',
 district:'Dzielnica|Район|Район|District',
 quickPost:'Treść i miniatura zdjęcia zostaną w tej przeglądarce. To demo. Nie podawaj danych osobowych.|Текст и миниатюра фото останутся в этом браузере. Это демо. Не указывай личные данные.|Текст і мініатюра фото залишаться в цьому браузері. Це демо. Не вказуй особистих даних.|Demo only. Text and a thumbnail stay in this browser. Omit personal details.',
 saveLocalErr:'Brak miejsca. Zwolnij pamięć w przeglądarce.|Не удалось сохранить. Проверь доступ к хранилищу браузера и свободное место.|Не вдалося зберегти. Перевір пам’ять браузера.|Could not save. Check browser storage permissions and space.',
});
icons.casework='M5 7h14a2 2 0 0 1 2 2v10H3V9a2 2 0 0 1 2-2Zm4 0V4h6v3m-12 5 9 2 9-2m-9 0v4';
icons.tower='M2 21h20M5 21V4l10-2v19m0-13h5v13M8 8h.3M11.5 8h.3M8 12h.3M11.5 12h.3M9 21v-5h2v5';
icons.clockwork='M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l4 2';
icons.loupe='M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6';
const demoGigs=[{"id":"g1","title":"Załadunek kartonów|Погрузка коробок|Завантаження коробок|Loading boxes","place":"Nowe Miasto","day":"today","start":"17:00","hours":3,"rate":42,"kind":"move","text":"Przenieś kartony z parteru do auta. Każdy waży do 8 kg.|Перенести коробки с первого этажа в машину. Каждая весит до 8 кг.|Перенести коробки з першого поверху в авто. Кожна важить до 8 кг.|Load boxes from the ground floor into a van. Each weighs up to 8 kg.","need":"Pełne buty. Rękawice dostaniesz na miejscu.|Закрытая обувь. Перчатки выдадут на месте.|Закрите взуття. Рукавички видадуть на місці.|Wear closed shoes. Gloves provided."},{"id":"g2","title":"Obsługa szatni|Работа в гардеробе|Робота в гардеробі|Cloakroom attendant","place":"Centrum","day":"today","start":"18:00","hours":4,"rate":38,"kind":"event","text":"Przyjmuj kurtki, wydawaj numerki i zwracaj rzeczy po koncercie.|Принять куртки, выдать номерки и вернуть вещи после концерта.|Прийняти куртки, видати номерки й повернути речі після концерту.|Take coats, hand out tickets and return coats after the concert.","need":"Podstawowy polski do rozmowy z gośćmi.|Базовый польский для общения с гостями.|Базова польська для спілкування з гостями.|Basic Polish to speak with guests."},{"id":"g3","title":"Montaż krzeseł|Сборка стульев|Складання стільців|Assembling chairs","place":"Wygoda","day":"tomorrow","start":"10:00","hours":4,"rate":45,"kind":"help","text":"Złóż osiem krzeseł według instrukcji i sprawdź, czy są stabilne.|Собрать восемь стульев по инструкции и проверить устойчивость.|Скласти вісім стільців за інструкцією та перевірити стійкість.|Assemble eight chairs using the instructions and check each one is stable.","need":"Przyda się wprawa w montażu. Narzędzia są na miejscu.|Желателен опыт сборки. Инструменты на месте.|Бажано мати досвід складання. Інструменти на місці.|Assembly experience helpful. Tools provided."},{"id":"g4","title":"Sprzątanie biura|Уборка офиса|Прибирання офісу|Office cleaning","place":"Piaski","day":"tomorrow","start":"17:00","hours":3,"rate":40,"kind":"clean","text":"Odkurz dwa pokoje, umyj podłogę w kuchni i opróżnij kosze.|Пропылесосить две комнаты, вымыть пол на кухне и вынести мусор.|Пропилососити дві кімнати, помити підлогу на кухні й винести сміття.|Vacuum two rooms, mop the kitchen floor and empty the bins.","need":"Sprzęt i środki czystości są na miejscu.|Инвентарь и моющие средства на месте.|Інвентар і мийні засоби на місці.|Equipment and cleaning supplies provided."},{"id":"g5","title":"Pomoc przy przeprowadzce|Помощь при переезде|Допомога з переїздом|Moving assistance","place":"Antoniuk","day":"sat","start":"09:00","hours":5,"rate":44,"kind":"move","text":"Zapakuj książki, opisz kartony i zwieź je windą do holu.|Упаковать книги, подписать коробки и спустить их на лифте в холл.|Запакувати книжки, підписати коробки та спустити їх ліфтом у хол.|Pack books, label boxes and take them down to the lobby in the lift.","need":"Korzystaj z wózka na miejscu. Bez noszenia mebli.|Для коробок есть тележка. Мебель носить не нужно.|Для коробок є візок. Меблі носити не потрібно.|A trolley is provided. No furniture to move."},{"id":"g6","title":"Pakowanie zamówień|Упаковка заказов|Пакування замовлень|Packing orders","place":"Białostoczek","day":"sat","start":"12:00","hours":6,"rate":37,"kind":"help","text":"Dobierz produkty z listy, zapakuj je i naklej etykiety na paczki.|Собрать товары по списку, упаковать и наклеить этикетки на посылки.|Зібрати товари за списком, запакувати та наклеїти етикетки на посилки.|Pick items from a list, pack them and label the parcels.","need":"Bez doświadczenia. Na początku pokażemy, co robić.|Опыт не нужен. В начале смены всё покажут.|Досвід не потрібен. На початку зміни все покажуть.|No experience needed. Training provided on arrival."},{"id":"g7","title":"Punkt startowy biegu|Стартовая зона забега|Стартова зона забігу|Race check-in","place":"Dojlidy","day":"sun","start":"08:00","hours":4,"rate":40,"kind":"event","text":"Sprawdzaj nazwiska na liście i rozdawaj biegaczom pakiety startowe.|Сверять фамилии со списком и выдавать участникам стартовые пакеты.|Звіряти прізвища зі списком і видавати учасникам стартові пакети.|Check names against a list and hand out race packs to runners.","need":"Praca na zewnątrz. Ubierz się stosownie do pogody.|Работа на улице. Оденься по погоде.|Робота надворі. Одягнися відповідно до погоди.|Outdoor shift. Dress for the weather."},{"id":"g8","title":"Porządki po warsztatach|Уборка после занятий|Прибирання після занять|Workshop cleanup","place":"Słoneczny Stok","day":"sun","start":"15:00","hours":3,"rate":39,"kind":"clean","text":"Zbierz materiały plastyczne, wytrzyj stoły i zamieć salę.|Собрать материалы для рисования, протереть столы и подмести зал.|Зібрати матеріали для малювання, витерти столи й підмести залу.|Collect art supplies, wipe the tables and sweep the room.","need":"Wszystko jest na miejscu. Nie potrzebujesz sprzętu.|Всё есть на месте. Ничего приносить не нужно.|Усе є на місці. Нічого приносити не потрібно.|Everything is provided. No equipment needed."}];
const ACTIVITY='wh-activity-1', RECORDS='workhub-demo-requests-v1';
const readLocal=key=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}};
const writeLocal=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true}catch{notice(t('saveLocalErr'));return false}};
function loadBook(){
 const b=readLocal(RECORDS);
 return {records:Array.isArray(b.records)?b.records.filter(j=>j&&/^WH-\d+$/.test(j.id)&&Number.isInteger(j.category)&&j.category>=0&&j.category<8):[],inbox:Array.isArray(b.inbox)?b.inbox:[],activeId:b.activeId||null}
}
const activity=()=>({responses:{},bids:{},...readLocal(ACTIVITY)});
const districts=['Centrum','Antoniuk','Białostoczek','Bojary','Dojlidy','Dziesięciny I','Dziesięciny II','Jaroszówka','Kawaleryjskie','Leśna Dolina','Mickiewicza','Młodych','Nowe Miasto','Piaski','Piasta I','Piasta II','Przydworcowe','Sienkiewicza','Skorupy','Słoneczny Stok','Starosielce','Wygoda','Wysoki Stoczek','Zawady','Bacieczki','Dojlidy Górne','Zielone Wzgórza','Bagnówka'].sort((a,b)=>a.localeCompare(b,'pl'));
const related=()=>loadBook().records.filter(j=>!j.installmentExample).reverse();
const demoOnly=()=>`<p class="statusNote">${ic('about')}${t('noSend')}</p>`;
const launch=(key)=>`<button type="button" class="portal ${key}" data-a="${key}">${ic(key==='firms'?'tower':'casework')}<span>${t(key)}</span>${key==='gigs'?`<b>${demoGigs.length+freightCount()}</b>`:''}</button>`;
const portals=()=>`<div class="portals">${launch('firms')}${launch('gigs')}</div>`;
const shortLabel=(job)=>job.fromShop&&job.purchase?goodsName(job.purchase.n):Number.isInteger(job.sample)&&examples[job.sample]?picTitle(job.sample):brief(job.service??[0,3,1,5,2,4,4,7][job.category]);
const issueImage=j=>{
 const url=Number.isInteger(j.sample)&&examples[j.sample]?jobPic(j.sample):j.photos?.[0];
 return url&&/^(?:job-\d+\.webp|data:image\/(?:jpeg|png|webp);base64,)/.test(url)?url:null
};
const avatarJob=j=>issueImage(j)?`<img src="${esc(issueImage(j))}" alt="">`:iconTile(j.service??[0,3,1,5,2,4,4,7][j.category]);
let focusOrder='',activeGig='',focusLead='',asCompany=true,dataFilter='all',queryText='',leadFilter='all',leadQuery='',visitOffer=null,daySlot='',sampleBiz=false;
const buttonLine=(a,txt,icon)=>`<button class="link" data-a="${a}">${icon?ic(icon):''}${txt}</button>`;
const option=(v,s,sel)=>`<option value="${esc(v)}" ${sel===v?'selected':''}>${esc(s)}</option>`;
function searchBox(text,prompt){
 return `<label class="finder">${ic('loupe')}<input id="searchPlace" type="search" value="${esc(text)}" placeholder="${prompt}" aria-label="${prompt}" autocomplete="off" maxlength="70"></label>`
}
function filters(opts,selected){
 return `<div class="filterBar">${opts.map(([id,s])=>`<button data-a="filter-${id}" aria-pressed="${selected===id}">${s}</button>`).join('')}</div>`
}
const flatString=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l');
const searchMatch=(query,...fields)=>flatString(query.trim()).split(/\s+/).every(part=>flatString(fields.join(' ')).includes(part));
const emptyList=()=>`<div class="paper emptyList">${local('Brak wyników|Ничего не нашлось|Нічого не знайдено|No matches')}${buttonLine('clearFilters',local('Wyczyść filtry|Сбросить фильтры|Скинути фільтри|Clear filters'))}</div>`;
const dayMs=86400000;
function warsaw(){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',year:'numeric',month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,Number(x.value)]));
 return Date.UTC(parts.year,parts.month-1,parts.day,parts.hour,parts.minute)
}
const dateFmt=(n,full=false)=>new Date(n).toLocaleDateString(['pl-PL','ru-RU','uk-UA','en-GB'][lang],{timeZone:'UTC',day:'2-digit',month:full?'2-digit':'short',...(full?{year:'numeric'}:{weekday:'short'})});
const hourFmt=n=>new Date(n).toISOString().slice(11,16);
const labelSlot=n=>dateFmt(n,true)+' • '+hourFmt(n);
const mid=n=>Math.floor(n/dayMs)*dayMs;
function shiftDate(v,now){
 const day=new Date(now).getUTCDay(), [h,m]=v.start.split(':').map(Number);
 let gap=v.day==='today'?0:v.day==='tomorrow'?1:((v.day==='sat'?6:7)-day)%7;
 let start=mid(now)+gap*dayMs+(h*60+m)*60000;
 if(start<=now)start+=(v.day==='today'?1:7)*dayMs;
 return start
}
function showShift(n,v){
 return `${dateFmt(n)} · ${hourFmt(n)}–${hourFmt(n+3600000*v.hours)}`
}
const totalPay=v=>v.rate*v.hours+' zł';
const replied=()=>local('Zgłoszono|Отклик есть|Відгук є|Applied');
const payCaption=()=>local('brutto|до вычетов|до вирахувань|gross');
const currentReply=(v,now)=>v&&v.start>now?v:null;
function gigRows(){return shiftRows()+freightJobs(dataFilter,queryText)||emptyList()}
function shiftRows(){
 const now=warsaw(),replies=Object.fromEntries(Object.entries(activity().responses).filter(([,r])=>currentReply(r,now)));
 const rows=demoGigs.map(v=>[v,replies[v.id]?.start||shiftDate(v,now)]).filter(([v,n])=>
  (dataFilter==='all'||(dataFilter==='mine'&&replies[v.id])||(dataFilter==='weekend'&&[0,6].includes(new Date(n).getUTCDay()))||(dataFilter==='soon'&&n>=now&&mid(n)<=mid(now)+dayMs))&&searchMatch(queryText,v.place,v.title,v.text,v.need,v.rate,totalPay(v),v.start,'Białystok',t('place'))).sort((a,b)=>a[1]-b[1]);
 return rows.map(([v,n])=>`<button class="paper post" data-a="shift-${v.id}">
 <span class="postTop"><strong>${local(v.title)}</strong><b>${totalPay(v)}</b></span>
 <span>${ic('pin')}${v.place} · ${v.rate} zł/h</span><span>${ic('clockwork')}${showShift(n,v)}</span>
 ${replies[v.id]?`<span class="flag">${ic('check')} ${replied()}</span>`:''}</button>`).join('')
}
function gigs(){
 const jobs=gigRows();
 return `<div class="marketTop greenTop"><strong>${city()}<span><span id="gigCount">${jobs.split('class="paper post').length-1}</span> ${local('ofert|предложений|пропозицій|shifts')}</span></strong>
 <p>${local('Oferty demo. Wynagrodzenie brutto za zmianę.|Демовакансии. Оплата за смену до вычетов.|Демовакансії. Оплата за зміну до вирахувань.|Demo jobs. Rates are gross for each shift.')}</p></div>
 ${searchBox(queryText,local('Praca lub dzielnica|Работа или район|Робота або район|Job or district'))}
 ${filters([['all',local('Wszystkie|Все|Усі|All')],['soon',local('Do jutra|До завтра|До завтра|By tomorrow')],['weekend',local('Weekend|Выходные|Вихідні|Weekend')],['mine',local('Moje|Мои|Мої|Mine')]],dataFilter)}
 <div id="postList" aria-live="polite">${jobs}</div>${demoOnly()}`
}
function vacancy(){
 const v=demoGigs.find(x=>x.id===activeGig),r=currentReply(activity().responses[v.id],warsaw()),n=r?.start||shiftDate(v,warsaw());
 return `<section class="paper opportunity">
 <div class="marketTop greenTop"><strong>${local(v.title)}</strong><div class="pay">${totalPay(v)} <small>${payCaption()}</small></div>
 <p>${v.hours} h × ${v.rate} zł/h</p></div>
 <div class="outlineBody"><span class="metaLine">${ic('pin')}${t('place')} · ${v.place}</span>
 <span class="metaLine">${ic('clockwork')}${showShift(n,v)}</span>
 <p>${local(v.text)}</p><p>${local(v.need)}</p>
 ${r?`<div class="success">${ic('check')}${local('Zgłoszenie zapisane w demo|Отклик сохранён в демо|Відгук збережено в демо|Demo application saved')}</div>${r.message?`<p>${esc(r.message)}</p>`:''}${btn('undoGig','removeApply','','outline wide')}`:
 `<label>${local('Wiadomość (opcjonalnie)|Сообщение (по желанию)|Повідомлення (за бажанням)|Message (optional)')}<textarea maxlength="300" rows="2" id="gigNote"></textarea></label>
 <button class="primary wide" data-a="applyGig" data-at="${n}">${t('vacancyApply')}</button>`}
 ${demoOnly()}</div></section>`
}


// Example briefs are kept separate from the customer's own history.
const demoLeads=[
 [4,'Centrum',4200,'Montaż 24 regałów|Сборка 24 стеллажей|Монтаж 24 стелажів|Assemble 24 shelving units','Nowe biuro, 3 piętra. Potrzebna ekipa do montażu i mocowania regałów. Materiały na miejscu.|Новый офис, три этажа. Нужно собрать стеллажи и закрепить их на стенах. Материалы на месте.|Новий офіс, три поверхи. Потрібно зібрати стелажі та закріпити їх на стінах. Матеріали на місці.|Three office floors. Assemble the shelving and secure it to the walls. Materials on site.'],
 [10,'Wygoda',3200,'Sprzątanie 600 m²|Уборка 600 м²|Прибирання 600 м²|Clean 600 m²','Magazyn po remoncie. Mycie posadzek i okien. Potrzebny własny sprzęt.|Склад после ремонта. Вымыть полы и окна. Нужна бригада со своим оборудованием.|Склад після ремонту. Вимити підлогу та вікна. Потрібна бригада зі своїм обладнанням.|Warehouse after renovation. Clean floors and windows using your own equipment.'],
 [3,'Bojary',360,'Naprawa odpływu|Ремонт слива|Ремонт зливу|Fix a leak'],
 [11,'Nowe Miasto',1850,'Oświetlenie biura|Освещение офиса|Освітлення офісу|Office lighting','Sprawdzenie 18 opraw i wymiana uszkodzonych. Potrzebny elektryk z uprawnieniami.|Проверить 18 светильников, заменить неисправные. Нужен электрик с допуском.|Перевірити 18 світильників, замінити несправні. Потрібен електрик з допуском.|A qualified electrician is needed to check 18 light fittings and replace faulty ones.'],
 [1,'Dojlidy',7600,'Malowanie klatek schodowych|Покраска подъездов|Фарбування під’їздів|Paint stairwells','Dwie klatki, po cztery piętra. Przygotowanie ścian i dwie warstwy farby.|Два подъезда по четыре этажа. Подготовить стены и покрасить в два слоя.|Два під’їзди по чотири поверхи. Підготувати стіни та пофарбувати у два шари.|Two four-storey stairwells. Prepare walls and apply two coats of paint.'],
 [6,'Piaski',650,'Wymiana płytek|Замена плитки|Заміна плитки|Replace cracked tiles']
];
const hasVisit=j=>j?.booked&&j.booked.state!=='cancelled';
const realOpen=j=>!hasVisit(j)&&(!j.selected||j.booked?.state==='cancelled');
const bidRole=()=>asCompany?'firm':'pro';
const ownBid=j=>j.demo?activity().bids[j.id+bidRole()]:j[bidRole()];
function leadsData(){
 return [...related(),...demoLeads.map(([sample,place,budget,title,desc],i)=>({id:'B-'+(101+i),demo:true,sample,service:examples[sample][0],address:place,budget,heading:local(title),description:local(desc||examples[sample][2])}))]
}
const bidStatus=j=>hasVisit(j)?(j.booked.kind===bidRole()?t(hasProof(j.id)?'gwProof':'visitOk'):local('Zajęte|Исполнитель выбран|Виконавця обрано|Assigned')):local('Oferta złożona|Цена предложена|Ціну запропоновано|Quoted');
const detailCity=j=>esc(j.address||t('place'));
const leadTitle=j=>j.heading||shortLabel(j);
const jobService=j=>j.service??[0,3,1,5,2,4,4,7][j.category];
const addrShort=j=>esc(j.district||j.address?.split(',')[0]||t('place'));
function leadRows(){
 const biz=activity().biz;
 let rows=leadsData().filter(j=>
  (realOpen(j)||ownBid(j))&&
  (leadFilter==='all'||leadFilter==='mine'&&ownBid(j)||leadFilter==='fresh'&&realOpen(j)&&!ownBid(j)||leadFilter==='fit'&&(!biz||biz.kind<0||jobService(j)===biz.kind))&&searchMatch(leadQuery,leadTitle(j),brief(jobService(j)),j.description,j.address,j.district,j.id,j.budget,'Białystok',t('place'),ownBid(j)?.name));
 return rows.map(j=>{
  const bid=ownBid(j);
  return `<button class="paper post leadItem" data-a="lead-${j.id}">
   <span class="thumb">${avatarJob(j)}</span><span class="grow"><strong>${esc(leadTitle(j))}</strong>
   <small>${addrShort(j)} · ${esc(j.id)}</small>
   <span class="leadCost">${bid?bidStatus(j)+' · '+esc(bid.price)+' zł':j.budget?esc(j.budget)+' zł':local('Do wyceny|Нужна смета|Потрібен кошторис|Quote needed')}</span></span>${ic('right')}</button>`
 }).join('')||emptyList()
}
const feedState={};
function leadsFeed(){
 const company=page==='firms';
 if(company!==asCompany){
  feedState[bidRole()]={leadFilter,leadQuery};
  asCompany=company;
  ({leadFilter,leadQuery}=feedState[bidRole()]||{leadFilter:'all',leadQuery:''})
 }
 if(leadFilter==='fit'&&(!asCompany||!(activity().biz?.kind>=0)))leadFilter='all';
 const biz=activity().biz;
 let org=biz?`<strong>${esc(biz.name)}</strong><p>${biz.kind<0?local('Wszystkie usługi|Все услуги|Усі послуги|All services'):brief(biz.kind)} · ${biz.staff} ${local('os.|чел.|осіб|staff')}</p>`:`<strong>${local('Zlecenia dla firm|Заказы для компаний|Замовлення для компаній|Company projects')}</strong><p>${local('Sprawdź zakres prac i budżet. Zarejestruj firmę, aby wysłać wycenę.|Посмотри объём работ и бюджет. Чтобы предложить цену, зарегистрируй компанию.|Переглянь обсяг робіт і бюджет. Щоб запропонувати ціну, зареєструй компанію.|Browse scope and budget. Register your company to submit a quote.')}</p>`;
 return `${asCompany?`<div class="marketTop">${org}${btn('registerBiz',biz?'companyEdit':'registerNow','tower','outline wide')}</div>`:''}
 ${demoOnly()}
 ${searchBox(leadQuery,local('Usługa, dzielnica, numer|Услуга, район, номер|Послуга, район, номер|Service, area, ID'))}
 ${filters([['all',local('Wszystkie|Все|Усі|All')],['fresh',local('Nowe|Новые|Нові|New')],...(biz&&asCompany&&biz.kind>=0?[['fit',local('Profil|По профилю|За профілем|Matched')]]:[]),['mine',local('Moje|Мои|Мої|Mine')]],leadFilter)}
 <div id="postList" aria-live="polite">${leadRows()}</div>
 ${btn(asCompany?'oldFirms':'boardPro',asCompany?'market':'proPanel','grid','outline wide')}`
}
function selectField(id,label,options){
 return `<label>${label}<span class="select"><select id="${id}">${options}</select>${ic('down')}</span></label>`
}
function registerBiz(){
 let biz=sampleBiz?{name:'Podlasie Serwis',staff:'250+',kind:-1}:activity().biz;
 const range=['1–9','10–49','50–249','250+'];
 return `<section class="paper outlineBody connectForm">
 ${demoOnly()}<p>${local('Użyj danych fikcyjnych. Profil zapisze się tylko na tym urządzeniu.|Используй вымышленные данные. Профиль сохранится только на этом устройстве.|Використай вигадані дані. Профіль збережеться лише на цьому пристрої.|Use fictional details. This demo profile stays on this device.')}</p>
 ${activity().biz?'':btn('demoBiz','exampleBiz','spark','link')}
 <label>${local('Nazwa firmy|Название компании|Назва компанії|Company name')}<input id="bizName" required maxlength="60" autocomplete="off" value="${esc(biz?.name||'')}" placeholder="Podlasie Serwis"></label>
 ${selectField('bizStaff',local('Liczba pracowników|Сотрудников|Працівників|Employees'),range.map(v=>option(v,v,biz?.staff||'50–249')).join(''))}
 ${selectField('bizKind',local('Specjalizacja|Специализация|Спеціалізація|Speciality'),option(-1,local('Wszystkie usługi|Все услуги|Усі послуги|All services'),biz?.kind??-1)+Array.from({length:8},(_,i)=>option(i,brief(i),biz?.kind)).join(''))}
 ${city()}${btn('saveBiz',activity().biz?'completeBiz':'registerNow','check','primary wide')}</section>`
}
const newBid=()=>local('Zmień ofertę|Изменить предложение|Змінити пропозицію|Edit quote');
function lead(){
 const j=leadsData().find(x=>x.id===focusLead);
 if(!j)return btn('back','back','back','outline wide');
 const bid=ownBid(j),biz=activity().biz;
 let response=bid?`<div class="success">${ic('check')}${bidStatus(j)} · ${esc(bid.price)} zł</div><p>${esc(bid.name)} ${bid.note?' · '+esc(bid.note):''}</p>${hasVisit(j)&&j.booked.kind===bidRole()?`<p>${esc(j.booked.slot)}</p>`:''}`:'';
 const action=!realOpen(j)?'':asCompany&&!biz?btn('registerBiz','registerNow','tower','primary wide'):buttonLine('placeBid',bid?newBid():t('quoteNow'),bid?'edit':'casework').replace('class="link"','class="primary wide"');
 return `<div class="paper opportunity">
 <div class="marketTop"><span class="postTop"><strong>${esc(leadTitle(j))}</strong><span>${esc(j.id)}</span></span>
 <p>${detailCity(j)}</p>${j.budget?`<div class="leadCost">${local('Budżet|Бюджет|Бюджет|Budget')} · ${esc(j.budget)} zł</div>`:''}</div>
 <div class="outlineBody">${response}
 <div class="briefBody">${issueImage(j)?`<button class="thumb expandIssue" data-a="inspectPhoto" aria-label="${t('larger')}">${avatarJob(j)}${ic('expand')}</button>`:`<span class="thumb">${avatarJob(j)}</span>`}<p>${esc(j.description)}</p></div>
 ${purchaseBox(j,true)}${gwBadge(bid)}${bid&&(realOpen(j)||j.booked?.kind===bidRole())?chooseGoods(j):''}${action}${realOpen(j)&&(!asCompany||biz)?btn('proVoice','proVoice','pvMic','outline wide'):''}${!j.demo?btn('buyer-'+j.id,'viewAsClient','','outline wide'):''}
 ${demoOnly()}</div></div>`
}
function bidDialog(){
 const j=leadsData().find(x=>x.id===focusLead),b=j&&ownBid(j),biz=activity().biz;
 if(!j)return render();
 if(!realOpen(j))return;
 if(asCompany&&!biz)return go('registerBiz');
 dialog('quoteNow',`<div class="connectForm"><b>${esc(leadTitle(j))} · ${j.id}</b>
 ${asCompany?`<p>${esc(biz.name)}</p>`:`<label>${local('Imię w demo|Имя в демо|Ім’я в демо|Demo name')}<input id="workerName" required maxlength="42" value="${esc(b?.name||'Adam K.')}"></label>`}
 <label>${local('Robocizna (zł)|Стоимость работы (zł)|Вартість роботи (zł)|Labour (zł)')}<input id="bidCost" inputmode="decimal" type="number" step="0.01" min="0.01" max="9999999" required value="${esc(b?.price??'')}"></label>
 ${selectField('bidWarranty',t('gwTerm'),gwTerms.map(months=>option(months,gwTerm({months}),b?.warranty??0)).join(''))}
 <label>${local('Ekipa, termin i zakres prac|Бригада, сроки и состав работ|Бригада, терміни й склад робіт|Crew, timing and scope')}<textarea id="bidText" maxlength="240" rows="2">${esc(b?.note||'')}</textarea></label>
 ${demoOnly()}${btn('saveBid','quoteNow','check','primary wide')}</div>`)
}
function saveBid(){
 const input=$('bidCost'),name=asCompany?activity().biz?.name:$('workerName').value.trim();
 if(!name){
  if(asCompany){closePanel();return go('registerBiz')}
  $('workerName').value='';$('workerName').reportValidity();return
 }
 if(!input.reportValidity()||!Number.isFinite(input.valueAsNumber))return;
 const bid={name,warranty:+$('bidWarranty').value,price:input.valueAsNumber,note:$('bidText').value.trim()};
 const book=loadBook(),j=book.records.find(r=>r.id===focusLead);
 if(j){
  if(!realOpen(j)){closePanel();render();return}
  j[bidRole()]=bid;
  book.inbox.push({requestId:j.id,recipient:'client',label:asCompany?9:8,name,amount:bid.price,read:false});
  if(!writeLocal(RECORDS,book))return;
 }else if(/^B-\d+$/.test(focusLead)){
  const a=activity();a.bids[focusLead+bidRole()]=bid;
  if(!writeLocal(ACTIVITY,a))return;
 }else return;
 closePanel();render()
}


// Client shortcut. Persist an order only on an explicit request to see demo offers.
const offersByKind=[
 [['HydroFix',150,190],['DripFix',170,220]],
 [['MontujTo',120,220],['FixPoint',140,240]],
 [['GardenGo',70,100],['GreenHands',75,105]],
 [['WattPro',140,190],['VoltMax',160,230]],
 [['HomeHelp',50,80],['Dom Assist',60,85]],
 [['AGD Serwis',130,190],['Technik Domowy',150,220]],
 [['Kolor Pro',240,380],['MalujDom',300,420]],
 [['FixPoint',120,220],['Dom Assist',140,250]]
];
const matchSet=j=>{
 const k=jobService(j);
 return ['firm','pro'].filter(r=>j[r]).map(r=>({...j[r],kind:r,cost:j[r].price+' zł'}))
 .concat(offersByKind[k].map(([name,lo,hi],i)=>({kind:'sample',name,range:[lo,hi],warranty:i?12:6,cost:lo+'–'+hi+([2,4].includes(k)?' zł/h':' zł')})))
};
const findRecord=()=>related().find(x=>x.id===focusOrder);
const activeState=j=>hasVisit(j)?t('visitOk'):j.booked?.state==='cancelled'?t('withdrawn'):j.pro||j.firm?local('Nowa wycena|Есть смета|Є кошторис|Quote received'):t('matches');
function clientRow(j){
 return `<button class="job paper item" data-a="buyer-${j.id}"><span class="thumb">${avatarJob(j)}</span>
 <span class="grow"><strong>${esc(shortLabel(j))}</strong><small>${j.id} · ${hasProof(j.id)?t('gwProof'):activeState(j)}</small>${hasProof(j.id)?gwBadge({warranty:gwRecords()[j.id].months}):hasVisit(j)?gwBadge(j.booked):''}</span>${ic('right')}</button>`
}
function jobOptions(x){
 return `<div class="connectForm orderFields">${selectField('area',t('district'),option('',t('place'),x.district)+districts.map(d=>option(d,d,x.district)).join(''))}
 <label>${local('Budżet w zł (opcjonalnie)|Бюджет в zł (по желанию)|Бюджет у zł (за бажанням)|Budget in zł (optional)')}<input type="number" id="jobBudget" inputmode="numeric" value="${esc(x.budget||'')}" min="1" max="9999999" step="1"></label></div>`
}
function readFields(){
 const x=page==='details'?cursor:task;
 if($('area'))x.district=$('area').value;
 if($('jobBudget'))x.budget=$('jobBudget').value;
}
async function thumbFor(x){
 if(!x.photo)return [];
 if(!x.file)return [];
 const bitmap=await createImageBitmap(x.file);
 try{
  const c=document.createElement('canvas'),ratio=Math.min(1,480/Math.max(bitmap.width,bitmap.height));
  c.width=Math.max(1,Math.round(bitmap.width*ratio));c.height=Math.max(1,Math.round(bitmap.height*ratio));
  c.getContext('2d').drawImage(bitmap,0,0,c.width,c.height);
  return [c.toDataURL('image/jpeg',.72)]
 }finally{bitmap.close()}
}
async function findPros(b){
 const isDetail=page==='details',x=isDetail?cursor:task;
 const desc=(isDetail?x.text:$('description').value).trim();
 if(!desc){notice(t('empty'));return $('description')?.focus()}
 if($('jobBudget')&&!$('jobBudget').reportValidity())return;
 readFields();
 b.disabled=true;
 try{
  const photos=await thumbFor(x);
  if(!b.isConnected)return;
  const data=loadBook(),service=x.kind??Guide.detect(desc);
  const same=x.resultId&&data.records.find(j=>j.id===x.resultId&&j.description===desc&&j.service===service&&j.district===(x.district||'')&&j.budget===(x.budget||'')&&j.when===x.when&&JSON.stringify(j.photos||[])===JSON.stringify(photos));
  if(same)focusOrder=same.id;
  else{
   const next=1+data.records.reduce((n,j)=>Math.max(n,+j.id.slice(3)||0),0);
   const id='WH-'+String(next).padStart(3,'0');
   data.records.push({id,description:desc,category:[0,2,4,1,6,3,7,7][service],type:'one',photos,sample:x.sample,service,
    address:[t('place'),x.district].filter(Boolean).join(', '),district:x.district||'',budget:x.budget||'',when:x.when,createdAt:Date.now()});
   data.activeId=id;
   for(const recipient of ['pro','firm'])data.inbox.push({recipient,requestId:id,label:7,read:false});
   if(!writeLocal(RECORDS,data))return;
   focusOrder=x.resultId=id;
  }
  if(!isDetail){list=list.filter(d=>d.id!==x.id);discard();task=fresh()}
  stack=['home','jobs'];page='matches';render()
 }catch{notice(t('badFile'))}finally{b.disabled=false}
}
function matches(){
 const j=findRecord();
 if(!j)return btn('jobs','jobs','','outline wide');
 let section;
 if(hasVisit(j)){
  section=`<section class="paper outlineBody appointment"><div class="success">${ic('check')}${t(hasProof(j.id)?'gwProof':'visitOk')}</div><h2>${esc(j.booked.name)}</h2>
  <p>${esc(j.booked.slot)} · ${detailCity(j)}</p>${j.booked.note?'<p>'+esc(j.booked.note)+'</p>':''}
  ${j.booked.cost?`<p>${esc(j.booked.cost)}</p>`:''}
  ${gwBadge(j.booked)}${chooseGoods(j)}${!j.purchase||j.purchase.received?warrantyPanel(j):`<p class="fine">${local('Potwierdź odbiór zakupu przed odbiorem prac.|Сначала подтверди получение товара, затем прими работу.|Спочатку підтвердь отримання товару, тоді прийми роботу.|Confirm receipt of the purchase before accepting the work.')}</p>`}${hasProof(j.id)?'':btn('changeVisit','newVisit','clockwork','outline wide')+btn('cancelVisit','stopVisit','','link wide')}${opinionActions(false)}</section>`
 }else{
  section=`${j.booked?`<p>${t('withdrawn')}</p>`:''}
  <div class="offerStack">${matchSet(j).map((o,i)=>`<div class="proCard paper"><button class="post" data-a="choosePro-${i}">
  <span class="postTop"><strong>${esc(o.name)}</strong><b>${esc(o.cost)}</b></span>${gwBadge(o)}${j.purchase?labourSum(o,j.purchase.total):''}
  ${o.note?`<span class="quoteNote">${esc(o.note)}</span>`:''}
  <span class="offerAction">${o.kind==='firm'?local('Firma|Компания|Компанія|Company'):o.kind==='sample'?t('example'):t('pro')} · ${local('Wybierz termin|Выбрать время|Обрати час|Choose a time')} ${ic('right')}</span></button>${reviewLink(o,i,j)}</div>`).join('')}</div>
  <p class="fine">${local('Przykładowe stawki za pracę. Ustal koszt materiałów i dojazdu przed wizytą.|В примерах указана стоимость работы. Уточни цену материалов и выезда до визита.|У прикладах вказано ціну роботи. Уточни вартість матеріалів і виїзду до візиту.|Sample prices cover labour. Check materials and travel costs before a visit.')}</p>`
 }
 return `<details class="paper orderSummary"><summary><span class="thumb">${avatarJob(j)}</span><span class="grow"><strong>${esc(shortLabel(j))}</strong><small>${j.id} · ${detailCity(j)}</small></span>${ic('down')}</summary>
 <p>${esc(j.description)}</p>${j.budget?`<b>${esc(j.budget)} zł</b>`:''}</details>
 ${demoOnly()}${advice(j)}${atLink(j)}${purchaseBox(j)}${section}${jobService(j)===0&&!hasProof(j.id)?btn('axCompareTap','axCost','axDoc','outline wide')+quoteSummary(0,axJobCost(j)):''}${gwExplain()}
 ${hasProof(j.id)?'':btn('fullOrder','openFull','inbox','outline wide')}
 ${btn('jobs','mine','','link wide')}`
}
function futureSlots(j){
 const now=warsaw(),today=mid(now),slots=[];
 const busy=new Set(related().filter(x=>x.id!==j.id&&hasVisit(x)&&!hasProof(x.id)).map(x=>x.booked.at));
 for(let i=j.when==='tomorrow'?1:0;i<=14+busy.size*7;i++){
  const date=today+i*dayMs;
  if(j.when==='weekend'&&![0,6].includes(new Date(date).getUTCDay()))continue;
  for(const hr of [10,12,14.5,18]){
   const at=date+hr*3600000;
   if(at>now+30*60000&&!busy.has(at)&&(!hasVisit(j)||j.booked.slot!==labelSlot(at)&&j.booked.at!==at))slots.push(at);
  }
  if(slots.length>=7)break
 }
 return slots;
}
const visitVersion=j=>JSON.stringify([j.booked,j.selected,j.firm,j.pro,j.purchase]);
let visitSeen='';
function timeslot(){
 const j=findRecord();
 if(!j||!visitOffer)return btn('jobs','jobs','','outline wide');
 const slots=futureSlots(j),days=[...new Set(slots.map(mid))];daySlot=0;
 return `<section class="paper outlineBody"><div class="postTop"><strong>${esc(visitOffer.name)}</strong><b>${esc(visitOffer.cost||'')}</b></div>${gwBadge(visitOffer)}${j.purchase?labourSum(visitOffer,j.purchase.total):''}
 <p>${esc(shortLabel(j))} · ${detailCity(j)}</p>
 <small>${local('Czas w Polsce|Время по Польше|Час у Польщі|Polish time')}</small>
 ${['today','tomorrow'].includes(j.when)&&days[0]!==mid(warsaw())+(j.when==='tomorrow'?dayMs:0)?'<p>'+local('Wybierz inny dostępny termin.|На выбранную дату нет мест. Выбери другой день.|Немає місць на обрану дату. Вибери інший день.|No slots on the requested date. Choose another day.')+'</p>':''}
 ${days.map(d=>`<h3>${dateFmt(d)}</h3><div class="hours">${slots.filter(n=>mid(n)===d).map(n=>`<button aria-pressed="false" data-a="hour-${n}">${hourFmt(n)}</button>`).join('')}</div>`).join('')}
 <button data-a="confirmVisit" disabled class="primary wide">${t('scheduleNow')}</button>
 ${demoOnly()}</section>`
}
function storeVisit(cancel=false){
 const data=loadBook(),j=data.records.find(x=>x.id===focusOrder);
 if(!j||hasProof(j.id)||visitSeen!==visitVersion(j)){
  if(cancel){closePanel();render()}else back();
  return notice(local('Zlecenie się zmieniło. Sprawdź szczegóły.|Заказ изменился. Проверь условия.|Замовлення змінилося. Перевір умови.|This job changed. Check the details.'))
 }
 const old=hasVisit(j)?j.booked:null;
 if(old&&(avLocked(j.id)||axRecord(j.id).hold))return avOpen(j.id);
 if(cancel){
  if(!old)return;
  j.booked.state='cancelled';delete j.selected;if(!axUpdate(j.id,{step:0,active:false,before:null,middle:null,after:null,lines:null,hold:false,asked:false,invoice:null,difference:0}))return;
 }else{
  if(!visitOffer||!daySlot||!futureSlots(j).includes(daySlot)){
   daySlot=0;render();notice(local('Wybierz inną godzinę|Выбери другое время|Обери інший час|Choose another time'));return
  }
  const {kind,name,cost}=visitOffer;
  j.selected={kind,name};
  j.booked={kind,name,cost,note:visitOffer.note,warranty:visitOffer.warranty,range:visitOffer.range,price:visitOffer.price,at:daySlot,slot:labelSlot(daySlot),state:old?'rescheduled':'confirmed'}
 }
 for(const recipient of ['client',j.booked.kind])if(recipient!=='sample')data.inbox.push({requestId:j.id,recipient,label:cancel?16:old?15:14,name:j.booked.name,slot:j.booked.slot,previousSlot:old?.slot||'',read:false});
 data.activeId=j.id;
 if(!writeLocal(RECORDS,data))return;
 if(cancel){closePanel();render()}else back()
}


function openPortal(id){
 if(id==='firms'||id==='leads'){
  const next=id==='firms'?'firm':'pro';
  if(next===bidRole()){leadQuery='';leadFilter='all'}else delete feedState[next]
 }
 if(id==='gigs'){dataFilter='all';queryText=''}
 if(id==='registerBiz')sampleBiz=false;
 go(id)
}
function showBuyer(id){
 focusOrder=id;go('matches')
}
function redrawList(){
 const pane=$('postList');
 if(!pane)return;
 pane.innerHTML=page==='gigs'?gigRows():leadRows();
 if($('gigCount'))$('gigCount').textContent=pane.querySelectorAll('.post').length
}
document.addEventListener('input',e=>{
 const id=e.target.id;
 if(id==='searchPlace'){
  if(page==='gigs')queryText=e.target.value;else leadQuery=e.target.value;
  redrawList()
 }
 if(id==='jobBudget'||id==='area')readFields()
});
function connectAction(k,b){
 if(k==='route-pro')return openPortal('leads');
 if(['gigs','firms','leads','registerBiz'].includes(k))return openPortal(k);
 if(k==='route-firms'||k==='route-gig')return openPortal(k==='route-firms'?'firms':'gigs');
 if(k==='oldFirms'){marketRole='firms';bridge=null;return go('board')}
 if(k==='fullOrder'){marketRole='client';bridge={saved:focusOrder};return go('board')}
 if(k==='clearFilters'){
  if(page==='gigs'){dataFilter='all';queryText=''}else{leadFilter='all';leadQuery=''}
  return render()
 }
 if(k.startsWith('filter-')){
  const value=k.slice(7);
  if(page==='gigs')dataFilter=value;else leadFilter=value;
  b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  return redrawList()
 }
 if(k.startsWith('shift-')){activeGig=k.slice(6);return go('vacancy')}
 if(k==='applyGig'||k==='undoGig'){
  const a=activity();
  if(k==='applyGig'){
   if(+b.dataset.at<=warsaw()){const note=$('gigNote').value;render();$('gigNote').value=note;return notice(local('Termin minął. Sprawdź nową datę.|Смена уже началась. Проверь новую дату.|Зміна вже почалась. Перевір нову дату.|Shift already started. Check the new date.'))}
   a.responses[activeGig]={start:+b.dataset.at,message:$('gigNote').value.trim()}
  }else delete a.responses[activeGig];
  if(writeLocal(ACTIVITY,a))render();
  return
 }
 if(k.startsWith('lead-')){focusLead=k.slice(5);return go('lead')}
 if(k==='demoBiz'){sampleBiz=true;render();return}
 if(k==='saveBiz'){
  const name=$('bizName').value.trim();
  if(!name){$('bizName').value='';$('bizName').reportValidity();return}
  const a=activity();a.biz={name,kind:+$('bizKind').value,staff:$('bizStaff').value};
  if(writeLocal(ACTIVITY,a)){sampleBiz=false;back();notice(local('Zapisano profil demo|Демопрофиль сохранён|Демопрофіль збережено|Demo profile saved'))}
  return
 }
 if(k==='inspectPhoto'){
  const j=leadsData().find(x=>x.id===focusLead);
  if(!j||!issueImage(j))return;
  const el=$('zoom');
  el.innerHTML=`<div class="zoomBox"><div class="zoomLine"><b>${esc(leadTitle(j))}</b>${lab('cancelZoom','close','close')}</div>
   <img alt="${esc(leadTitle(j))}" src="${esc(issueImage(j))}"></div>`;
  return el.showModal()
 }
 if(k==='placeBid')return bidDialog();
 if(k==='saveBid')return saveBid();
 if(k==='findNow')return findPros(b);
 if(k.startsWith('buyer-'))return showBuyer(k.slice(6));
 if(k.startsWith('choosePro-')||k==='changeVisit'){
  const j=findRecord();
  if(!j)return;
  visitSeen=visitVersion(j);visitOffer=k==='changeVisit'?j.booked:matchSet(j)[+k.slice(10)];daySlot=0;return go('timeslot')
 }
 if(k.startsWith('hour-')){
  daySlot=+k.slice(5);
  document.querySelectorAll('.hours button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelector('[data-a="confirmVisit"]').disabled=false;
  return
 }
 if(k==='cancelVisit')visitSeen=visitVersion(findRecord()||{});
 if(k==='cancelVisit')return dialog('stopVisit',`<p>${esc(findRecord()?.booked?.slot)}</p>${btn('doCancelVisit','stopVisit','','primary wide')}${btn('close','back','','outline wide')}`);
 if(k==='doCancelVisit')return storeVisit(true);
 if(k==='confirmVisit')return storeVisit();
 return false
}
// 0% demo. Inputs in whole PLN, amounts returned in grosz including the upfront payment in total.
function paymentSchedule(gross, upfront, months) {
  if (!Number.isSafeInteger(gross) || gross <= 0 || !Number.isSafeInteger(gross * 100) ||
      !Number.isSafeInteger(upfront) || upfront < 0 || upfront >= gross ||
      ![6, 12, 24].includes(months)) {
    throw new RangeError('Invalid installment terms');
  }
  const total = gross * 100;
  const principal = total - upfront * 100;
  const regular = Math.floor(principal / months);
  const last = principal - regular * (months - 1);
  return { principal, regular, last, total, months };
}

// Reputation in the demo follows the provider across requests for the same service.
Object.assign(texts,{
 ratings:'Opinie klientów|Отзывы клиентов|Відгуки клієнтів|Customer reviews',
 grade:'Oceń pracę|Оценить работу|Оцінити роботу|Rate the work',
 postGrade:'Zapisz w demo|Сохранить в демо|Зберегти в демо|Save in demo',
 roof:'Dach od podstaw|Крыша с нуля|Дах з нуля|New roof',
 bidsRoof:'Wstępne wyceny|Предварительные сметы|Попередні кошториси|Estimates',
 meetRoof:'Wizyta na pomiar|Выезд на замер|Виїзд на замір|Site survey',
 waitRoof:'Termin pomiaru|Замер на объекте|Замір на об’єкті|Survey booking',
 measureRoof:'Wyniki pomiaru|Итоги замера|Результати заміру|Survey results',
 teamRoof:'Ekipa i kosztorys|Бригада и смета|Бригада й кошторис|Crew and quote',
 storeRoof:'Sklepy partnerskie|Магазины-партнёры|Магазини-партнери|Partner stores',
 payRoof:'Płatność|Оплата материалов|Оплата матеріалів|Materials payment',
 checkRoof:'Sprawdź zamówienie|Проверить заказ|Перевірити замовлення|Check order',
 savedRoof:'Twój projekt|Мой проект|Мій проєкт|My project',
 chooseVisit:'Ustal pomiar|Согласовать замер|Узгодити замір|Arrange survey',
 rangeRoof:'Porównaj wyceny|Сравнить сметы|Порівняти кошториси|Compare estimates',
 getVisit:'Potwierdź termin w demo|Подтвердить замер в демо|Підтвердити замір у демо|Confirm demo visit',
 mockMeasure:'Symuluj pomiar|Смоделировать замер|Змоделювати замір|Simulate survey',
 toTeam:'Wybierz ekipę|Выбрать бригаду|Обрати бригаду|Select a crew',
 toStore:'Akceptuję prace · Sklepy|Согласовать и выбрать магазин|Погодити роботи й до магазину|Accept work quote and shop',
 basketRoof:'Do płatności|К оплате|До оплати|Payment options',
 roofBuy:'Zamów w demo|Оформить в демо|Оформити в демо|Place demo order',
 fullNow:'Od razu|Сразу|Одразу|In full', splitPay:'Raty 0%|Рассрочка 0%|Розстрочка 0%|0% instalments',
 goodsRoof:'Materiały|Материалы|Матеріали|Materials',
 freightRoof:'Dostawa|Доставка|Доставка|Delivery',
 costRoof:'Cały projekt|Весь проект|Увесь проєкт|Whole project',
 teamCost:'Robocizna|Работы|Роботи|Labour',
 paidGoods:'Sklep z dostawą|Магазин с доставкой|Магазин з доставкою|Store incl. delivery',
 ridges:'Dach dwuspadowy|Двускатная|Двосхилий|Gable roof',
 hips:'Dach czterospadowy|Четырёхскатная|Чотирисхилий|Hip roof',
 metalTile:'Blachodachówka|Металлочерепица|Металочерепиця|Metal tile',
 clayTile:'Dachówka ceramiczna|Керамическая черепица|Керамічна черепиця|Clay tile',
 newRoof:'Nowy projekt|Новый проект|Новий проєкт|New project',
 noRatings:'Brak ocen|Пока нет оценок|Поки немає оцінок|No ratings yet',
 resumeRoof:'Wróć do projektu|Вернуться к проекту|Повернутися до проєкту|Resume project'
});
const RoofMasters=[{name:'Tomasz K. · DachForma',rate:176,warranty:24},{name:'Julia M. · Belka',rate:194,warranty:12}];
const R=window.WorkRatings,roofOffer=i=>({name:RoofMasters[i].name,kind:'roofer',k:8,index:i});
function rated(o,j){
 const k=j?jobService(j):o.k;
 const idx=j?(o.kind==='sample'?offersByKind[k].findIndex(a=>a[0]===o.name):-1):o.index;
 const key=R.person(o.name,k,o.kind);
 return {key,...R.read(key,k,idx,lang)}
}
const reviewLink=(o,i,j)=>{
 const info=rated(o,j);
 return `<button class="starsLink" data-a="${j?'ratings':'roofRatings'}-${i}" aria-label="${esc(o.name)} · ${t('ratings')}">
 <span class="amber">★ ${info.mean||'–'}</span> ${info.count?local('Opinie|Отзывы|Відгуки|Reviews')+' ('+info.count+')':t('noRatings')}${ic('right')}</button>`
};
function showReviews(i,roof){
 const j=roof?null:findRecord(),o=roof?roofOffer(i):matchSet(j)[i],info=rated(o,j);
 const cards=info.comments.map(x=>{
  const name=x.name||local('Twoja opinia|Твой отзыв|Твій відгук|Your review');
  return `<article><strong><i aria-hidden="true">${esc(name[0])}</i>${esc(name)}</strong><span class="amber" role="img" aria-label="${x.stars} / 5">${'★'.repeat(x.stars)}${'☆'.repeat(5-x.stars)}</span><p>${esc(x.text)}</p></article>`
 });
 dialog('ratings',`<section class="reviewList"><h3>${esc(o.name)}</h3>
 ${info.count?`<div class="scoreBox"><b>★ ${info.mean}</b><span>${local('Opinie|Отзывы|Відгуки|Reviews')} (${info.count}) · ${t('example')}</span></div>
 ${cards.slice(0,2).join('')}
 ${cards.length>2?`<details><summary><span>${local('Pokaż więcej|Показать ещё|Показати ще|Show more')} (${cards.length-2})</span><span>${local('Zwiń|Свернуть|Згорнути|Show less')}</span></summary>${cards.slice(2).join('')}</details>`:''}`:`<p>${t('noRatings')}</p>`}
 ${btn(roof?'roofer-'+i:'choosePro-'+i,roof?'chooseVisit':'pickTime','','primary wide')}
 ${demoOnly()}</section>`)
}
let reviewing=null;
function gradeWork(roof){
 const j=roof?null:findRecord();
 if((roof?!project?.ordered:!hasVisit(j))||!hasProof(roof?project.id:j.id))return;
 const o=roof?roofOffer(project.foreman):j.booked;
 const {key,comments}=rated(o,j),job=roof?project.id:j.id;
 const own=comments.find(x=>x.job===job);
 reviewing={key,job,stars:own?.stars||0};
 dialog('grade',`<div class="connectForm"><strong>${esc(o.name)}</strong>
 <p>${local('Po wykonaniu prac w demo oceń jakość i terminowość.|Когда работа в демо выполнена, оцени качество и соблюдение сроков.|Після робіт у демо оціни якість та строки.|After the demo work is done, rate quality and timing.')}</p>
 <div class="rateRow">${[1,2,3,4,5].map(v=>`<button aria-label="${v} / 5" data-a="starPick-${v}" aria-pressed="${reviewing.stars===v}" class="${v<=reviewing.stars?'lit':''}">★</button>`).join('')}</div>
 <label>${local('Komentarz|Комментарий|Коментар|Comment')}<textarea id="opinion" rows="3" maxlength="350" required>${esc(own?.text||'')}</textarea></label>${demoOnly()}${btn('sendRating','postGrade','','primary wide')}</div>`)
}
function opinionActions(roof){
 if(!hasProof(roof?project.id:focusOrder))return '<p class="fine">'+local('Ocenisz po odbiorze prac.|Оценка доступна после приёмки работ.|Оцінити можна після приймання робіт.|Review available after accepting the work.')+'</p>';
 const j=roof?null:findRecord(),who=roof?roofOffer(project.foreman):j.booked;
 const info=rated(who,j),own=info.comments.find(c=>c.job===(roof?project.id:j.id));
 return `${own?`<div class="ratedByMe"><span class="amber">${'★'.repeat(own.stars)}</span><p>${esc(own.text)}</p></div>`:''}${btn(roof?'roofGrade':'grade','grade','edit','outline wide')}`
}


// Roof estimates use the building footprint only until an explicit demo survey.
texts.pickTime='Wybierz termin|Выбрать время|Обрати час|Choose a time';
const planKey='wh-roof-plans-v1';
const plans=()=>{const a=readLocal(planKey);return Array.isArray(a)?a.filter(p=>p&&/^D-\d+$/.test(p.id)):[]};
const freshRoof=()=>({funding:'bank',term:36,annual:10,cash:0,length:10,width:8,slope:35,eave:0.5,hip:0,clay:0,foreman:0,crew:3,district:0,frame:0,shop:0,delivery:1,months:12,deposit:0});
let project=freshRoof(),pendingTime=0;
const zNum=(v,dec=0)=>v.toLocaleString(['pl-PL','ru-RU','uk-UA','en-GB'][lang],{minimumFractionDigits:dec,maximumFractionDigits:dec});
const zl=(n)=>zNum(n,n%1?2:0)+' zł';
const band=(lo,hi)=>zNum(lo)+'–'+zl(hi);
const modeRoof=p=>t(p.hip?'hips':'ridges');
const frameLabels=()=>[local('Więźba z drewna|Деревянные стропила|Дерев’яні крокви|Timber frame'),local('Wiązary prefabrykowane|Готовые фермы|Готові ферми|Prefab trusses')];
const distName=p=>p.district?districts[p.district-1]:t('place');
const surf=()=>local('m²|м²|м²|m²');
const metres=()=>local('m|м|м|m');
const covering=p=>t(p.clay?'clayTile':'metalTile');
const square=n=>zNum(n,n%1?1:0)+' '+surf();
const prefix=(title,value)=>`<div class="billRow"><span>${title}</span><strong>${value}</strong></div>`;
const house=`<svg aria-hidden="true" viewBox="0 0 172 122" class="isoRoof">
 <g stroke="#78cef6" opacity=".32" fill="none"><path d="M5 82 100 32 170 66M8 95l90-50 70 36M5 105l88-48 72 35M18 113l80-44 58 31M13 58l118 54M28 51l119 54M44 44l119 54M60 37l112 50M74 30l94 43M30 96V40M87 117V65M144 85V29" stroke-dasharray="2 3"/></g>
 <path d="m13 88 75 31 74-37-70-30Z" fill="#071730" opacity=".46"/>
 <path d="M30 52 88 73v37L30 86Z" fill="#a5d3ee"/><path d="m88 73 56-29v37l-56 29Z" fill="#5688ae"/>
 <path d="M30 52 57 18 88 73Z" fill="#e1f2ff"/>
 <path d="m40 60 11 4v15l-11-4zm25 9 13 5v21L65 90Z" fill="#133259"/><path d="m101 74 13-7v17l-13 6zm25-13 11-6v17l-11 6Z" fill="#102747"/>
 <path d="M20 53 56 11l41 63-6 4-35-56-30 35Z" fill="#ffd09b"/>
 <path d="m56 11 61-9 39 43-59 29Z" fill="#ff8c50"/>
 <path d="m56 11 61-9 39 43-59 29Z" fill="#ed7749"/>
 <g stroke="#ab4436" stroke-width="1.6" opacity=".78"><path d="m65 10 41 59m-30-61 40 56M86 7l40 52M97 5l40 49M108 3l40 46M64 24l61-13M72 37l61-17M81 50l60-21M89 62l59-25"/></g>
 <path d="M57 12 118 3M20 53l36-41 41 62 58-29" stroke="#ffd798" stroke-linejoin="round" stroke-width="4" fill="none"/>
 <path d="M98 75v5l58-30v-5" fill="#263c58"/>
 <path d="m24 91 59 24m-58-28-3 8m62 16-3 9m13-6 57-29m-59 25 4 8m52-37 5 8" stroke="#83ddff" stroke-width="1.6" fill="none"/>
 </svg>`;
const roofLink=()=>`<button class="roofLink" data-a="roofStart">${house}<span><strong>${t('roof')}</strong><small>${local('Wycena · Pomiar · Raty|Смета · Замер · Рассрочка|Кошторис · Замір · Розстрочка|Estimate · Survey · Instalments')}</small></span>${ic('right')}</button>`;
const projectLink=p=>`<button class="job paper item roofMini" data-a="project-${p.id}">${house}<span class="grow"><strong>${t('roof')} · ${p.id}</strong><small>${p.ordered?t('savedRoof'):p.survey?t('teamRoof'):labelSlot(p.at)}</small></span>${ic('right')}</button>`;
const saveRoof=p=>writeLocal(planKey,[p,...plans().filter(x=>x.id!==p.id)]);
const projectStatus=p=>p.ordered?'savedRoof':p.survey?'teamRoof':'waitRoof';
const roofArea=p=>Math.ceil((p.length+2*p.eave)*(p.width+2*p.eave)/Math.cos(p.slope*Math.PI/180));
const baseWork=(p,i)=>RoofMasters[i].rate+p.hip*26+p.clay*20+(p.slope>40?12:0);
const crewFee=p=>baseWork(p,p.foreman)+(p.crew===5?18:0);
const work=p=>p.area*crewFee(p);
const crewDays=(p,count)=>Math.ceil(p.area*(1+.2*p.hip+.16*p.clay)/(count===3?12:17));
const roofScope=p=>`${zNum(p.length,p.length%1?1:0)} × ${zNum(p.width,p.width%1?1:0)} ${metres()} · ${modeRoof(p)} · ${p.slope}° · ${frameLabels()[p.frame]} · ${covering(p)}`;
const stepsRoof=['roof','bidsRoof','meetRoof','waitRoof','measureRoof','teamRoof','storeRoof','payRoof','checkRoof','savedRoof'];
function trail(){
 const idx=stepsRoof.indexOf(page);
 const pos=[0,1,2,2,3,4,5,6,7,7][idx];
 return `<div class="roofTrail"><span>${project.id||(project.exampleLoan?t('example'): 'WorkHub')} · ${t('demoSide')}</span><b>${pos+1} / 8</b></div><div class="roofTicks">${Array.from({length:8},(_,n)=>`<i class="${n<=pos?'on':''}"></i>`).join('')}</div>`
}
const phase=(title,txt,art=false)=>`<div class="phase ${art?'blueprint':''}">${art?house:''}<strong>${title}</strong><p>${txt}</p></div>`;
const roofInput=(f,label,min,max,step=1)=>`<label>${label}<input id="dim-${f}" type="number" inputmode="${step===1?'numeric':'decimal'}" required step="${step}" min="${min}" max="${max}" value="${project[f]}"></label>`;
const roofSelect=(f,label,opts)=>selectField('dim-'+f,label,opts.map(([v,n])=>option(v,n,project[f])).join(''));
function readRoof(){
 const form=document.querySelector('.roofInputs');
 if(!form.reportValidity())return false;
 for(const field of form.querySelectorAll('[id^=dim-]'))project[field.id.slice(4)]=Number(field.value);
 return true
}
function roof(){
 const resumable=plans()[0];
 return `${trail()}${resumable?projectLink(resumable):''}
 ${phase(local('Wymiary domu|Размеры дома|Розміри будинку|House dimensions'),local('Bez okapów. Podaj wymiary w metrach.|Укажи размеры стен без свесов, в метрах.|Вкажи розміри стін без звисів, у метрах.|Wall dimensions in metres, excluding eaves.'),true)}
 <form class="paper connectForm roofInputs">
 <div class="roofFields">${roofInput('length',local('Długość, m|Длина, м|Довжина, м|Length, m'),3,40,.1)}${roofInput('width',local('Szerokość, m|Ширина, м|Ширина, м|Width, m'),3,30,.1)}</div>
 ${roofSelect('hip',local('Kształt dachu|Форма крыши|Форма даху|Roof shape'),[[0,t('ridges')],[1,t('hips')]])}
 <div class="roofFields">${roofInput('slope',local('Nachylenie, °|Уклон, °|Нахил, °|Pitch, °'),20,50)}${roofInput('eave',local('Okap, m|Свес, м|Звис, м|Overhang, m'),0,1,.1)}</div>
 ${roofSelect('frame',local('Konstrukcja|Конструкция|Конструкція|Structure'),frameLabels().map((x,i)=>[i,x]))}
 ${roofSelect('clay',local('Pokrycie|Чем покрыть|Покриття|Roof covering'),[[0,t('metalTile')],[1,t('clayTile')]])}
 <p class="roofHint">${local('Z membraną, łatami i rynnami. Bez ocieplenia, okien i rozbiórki.|С мембраной, обрешёткой и водостоками. Без утепления, окон и демонтажа.|З мембраною, латами та ринвами. Без утеплення, вікон і демонтажу.|Includes membrane, battens and gutters. Excludes insulation, windows and removal.')}</p>
 ${btn('roofQuote','rangeRoof','loupe','primary wide')}</form>${btn('axPilot','roofPilot','freight','outline wide')}${btn('loanExample','sampleLoan','bankIcon','link wide')}`
}
function approx(p,i){
 const area=roofArea(p),labour=baseWork(p,i),unit=206+p.frame*36+p.clay*58+p.hip*18;
 const range=v=>[Math.floor(area*v*.85/100)*100,Math.ceil(area*v*1.2/100)*100];
 const [lo,hi]=range(labour),[min,max]=range(unit);
 return {upper:hi+max,fee:band(lo,hi),goods:band(min,max),all:band(lo+min,hi+max)}
}
function bidsRoof(){
 const p=project;
 return `${trail()}${phase('≈ '+square(roofArea(p)),roofScope(p))}
 <p class="roofExplain">${local('Przedziały orientacyjne bez dostawy. Dekarz potwierdzi ilości i zakres na miejscu.|Мастера оценили работы по твоим данным. Доставка отдельно. Объёмы и конструкцию нужно сверить на месте с проектом дома.|Діапазон без доставки. Майстер уточнить обсяг робіт на замірі.|Estimates exclude delivery. The roofer checks quantities and scope on site.')}</p>
 ${RoofMasters.map((o,i)=>{
  const a=approx(p,i);
  return `<section class="paper bidCard"><h3>${o.name}</h3>${reviewLink(roofOffer(i),i)}${gwBadge(o)}
  <div class="bigQuote">≈ ${a.all}</div>${prefix(t('teamCost'),a.fee)}${prefix(t('goodsRoof'),a.goods)}
  <details class="bidNote"><summary>${local('Uwagi dekarza|Комментарий мастера|Коментар майстра|Roofer’s note')}</summary><p>${i===0?local('Na miejscu zmierzę połacie i okapy. Przygotuj proszę projekt domu.|На месте измерю скаты и свесы. Подготовь, пожалуйста, проект дома.|На місці виміряю скати та звиси. Підготуй проєкт будинку.|I’ll measure the slopes and eaves on site. Please have the house plans ready.'):local('Sprawdzę dojście, rynny i miejsca przy kominie. Po pomiarze potwierdzę zakres z ekipą.|Проверю доступ к дому, водостоки и примыкания у дымохода. После замера уточню объём работ с бригадой.|Перевірю під’їзд, ринви й примикання димоходу. Після заміру узгоджу обсяг робіт із бригадою.|I’ll check access, gutters and chimney junctions, then confirm the scope with the crew.')}</p></details>
  ${btn('roofer-'+i,'chooseVisit','clockwork','primary wide')}</section>`
 }).join('')}${btn('back','back','','outline wide')}`
}


// Demo survey appointments: two business days, in Poland's local calendar.
function noSurveyDay(date){
 const d=new Date(date),year=d.getUTCFullYear(),key=d.toISOString().slice(5,10);
 if(!d.getUTCDay()||d.getUTCDay()===6||['01-01','01-06','05-01','05-03','08-15','11-01','11-11','12-24','12-25','12-26'].includes(key))return true;
 // Gregorian Easter (Meeus) for Easter Monday and Corpus Christi.
 const a=year%19,b=Math.floor(year/100),c=year%100,f=Math.floor((b+8)/25);
 const h=(19*a+b-Math.floor(b/4)-Math.floor((b-f+1)/3)+15)%30;
 const l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451);
 const n=h+l-7*m+114;
 const easter=Date.UTC(year,Math.floor(n/31)-1,n%31+1);
 return date===easter+dayMs||date===easter+60*dayMs
}
function surveySlots(){
 const today=mid(warsaw()),slots=[];
 for(let day=today+dayMs;slots.length<6;day+=dayMs){
  if(noSurveyDay(day))continue;
  for(const time of [9,11,14,16]){
   const at=day+time*3600000;
   if(at!==project.at)slots.push(at)
  }
 }
 return slots
}
function prefillRoof(description){
 const p=freshRoof(),s=description.toLowerCase();
 const dims=s.match(/(?:^|[^\d])(\d{1,2}(?:[.,]\d)?)\s*(?:м|m)?\s*(?:×|x|х|на|by|\*)\s*(\d{1,2}(?:[.,]\d)?)(?!\d)/u);
 if(dims){
  const [l,w]=dims.slice(1).map(x=>+x.replace(',','.'));
  if(l>=3&&l<=40&&w>=3&&w<=30){p.length=l;p.width=w}
 }
 if(/четыр[её]хскат|вальмов|чотирисхил|czterospad|hipped|hip roof/u.test(s))p.hip=1;
 if(/керам|ceramic|clay tile/u.test(s))p.clay=1;
 const slope=s.match(/(\d{2})\s*°/);
 if(slope&&+slope[1]>=20&&+slope[1]<=50)p.slope=+slope[1];
 return p
}
function roofChat(){
 return `<div class="conversation">${bubble(esc([task.body,task.details].filter(Boolean).join('\n')),true)}
 ${preview(task,true)}
 ${bubble(local('Do wstępnej wyceny potrzebuję wymiarów domu, kształtu dachu i pokrycia. Sprawdź dane w formularzu. Potem ustalisz pomiar z dekarzem.|Для предварительной сметы нужны размеры дома, форма крыши и покрытие. Проверь данные в форме, затем выбери мастера для замера.|Для попередньої оцінки потрібні розміри будинку, форма даху й покриття. Перевір дані та обери майстра для заміру.|For an estimate I need the house dimensions, roof shape and covering. Check the form, then arrange a site survey with a roofer.'))}
 ${housePrompt(task)}${roofLink()}${btn('roofRepair68','roofRepair68','tool','outline wide')}${btn('qxOpen1','axCost','axDoc','outline wide')}${btn('services','other','grid','link wide')}</div>`
}
function meetRoof(){
 const p=project,slots=surveySlots();
 return `${trail()}${phase(RoofMasters[p.foreman].name,roofScope(p))}
 <div class="paper bidCard connectForm">${roofSelect('district',t('district'),[[0,t('place')],...districts.map((n,i)=>[i+1,n])])}<p class="roofHint">${local('Godziny proponowane przez dekarza. Białystok, czas lokalny. Pomiar w demo jest bezpłatny.|Мастер предлагает время по Белостоку. В демо замер бесплатный.|Час майстра за Білостоком. У демо замір безкоштовний.|The roofer suggests these times in Białystok. Free demo survey.')}</p>
 ${[...new Set(slots.map(mid))].map(d=>`<h3>${dateFmt(d)}</h3><div class="hours">${slots.filter(n=>mid(n)===d).map(n=>`<button aria-pressed="false" data-a="surveyTime-${n}">${hourFmt(n)}</button>`).join('')}</div>`).join('')}
 <button type="button" class="primary wide" data-a="bookRoof" disabled>${t('getVisit')}</button></div>${demoOnly()}`
}
function waitRoof(){
 const p=project;
 return `${trail()}${phase(local('Pomiar umówiony|Замер согласован|Замір узгоджено|Survey scheduled'),labelSlot(p.at)+' · '+distName(p),true)}
 <section class="paper bidCard"><h3>${RoofMasters[p.foreman].name}</h3><p>${roofScope(p)}</p>
 <b>≈ ${approx(p,p.foreman).all}</b>
 <p class="roofHint">${local('Na miejscu sprawdzimy połacie, okapy, rynny i dojazd. Dopiero po pomiarze potwierdzisz kosztorys. Nie złożono zamówienia.|На месте мастер проверит размеры скатов, свесы, водостоки и подъезд. Покажи ему проект дома. Затем согласуешь смету. Заказ пока не оформлен.|На місці майстер перевірить скати, звиси, ринви й під’їзд. Кошторис узгодите потім. Замовлення ще немає.|The roofer checks roof planes, eaves, gutters and access on site before you accept the quote. Nothing ordered yet.')}</p>
 ${btn('simulateSurvey','mockMeasure','spark','primary wide')}
 ${btn('moveSurvey','newVisit','clockwork','outline wide')+btn('dropSurvey','stopVisit','','link wide')}</section>${demoOnly()}`
}
const coverUnits=p=>Math.ceil(p.area*(p.hip?115:110)/100);
function measureRoof(){
 const p=project;
 return `${trail()}${phase(RoofMasters[p.foreman].name,local('Przykładowy protokół pomiaru. Możesz zmienić wyniki.|Пример замера от мастера. Цифры можно изменить.|Приклад заміру майстра. Дані можна змінити.|Sample measurements from the roofer. Values are editable.'))}
 <form class="paper connectForm roofInputs">
 ${prefix(local('Plan|По плану|За планом|From plan'),'≈ '+square(roofArea(p)))}
 ${roofInput('area',local('Połacie po pomiarze, m²|Площадь скатов по замеру, м²|Площа скатів за заміром, м²|Measured slopes, m²'),5,3000)}
 ${roofInput('gutters',local('Rynny, m|Водостоки, м|Ринви, м|Gutters, m'),1,300)}
 <p class="roofHint">${local('Zapas na docinki pokrycia|Запас на подрезку покрытия|Запас на підрізання покриття|Covering allowance for cuts')} · ${p.hip?15:10}%. ${local('Robocizna tylko za zmierzoną powierzchnię.|Работу считаем по площади без запаса.|Роботи рахуємо за площею без запасу.|Labour uses measured area only.')}</p>
 <p class="roofHint bySurvey">${local('Dekarz przekazuje wyniki klientowi do akceptacji.|Мастер передаёт клиенту результаты замера на согласование.|Майстер передає клієнту результати заміру на погодження.|The roofer sends the measurements to the customer for review.')}</p>
 ${btn('approveMeasure','toTeam','people','primary wide')}</form>`
}
function teamRoof(){
 const p=project;
 return `${trail()}${phase(RoofMasters[p.foreman].name,square(p.area)+' · '+covering(p))}
 <p class="roofExplain">${local('Wybierz skład ekipy z brygadzistą. Cena obejmuje montaż od więźby po rynny, bez materiałów.|Бригадир входит в состав команды. Цена за монтаж от стропил до водостоков, без материалов.|Бригадир входить до складу. Ціна монтажу від крокв до ринв, без матеріалів.|Crew size includes the foreman. Labour covers framing through gutters, excluding supplies.')}</p>
 ${[3,5].map(n=>{
  const plan={...p,crew:n};
  return `<button class="paper roofChoice" data-a="crew-${n}" aria-pressed="${p.crew===n}"><span class="postTop"><strong>${n} ${lang===0&&n===3?'osoby':local('osób|чел.|осіб|people')}</strong><b>${zl(work(plan))}</b></span>
  <span>${square(p.area)} × ${zl(crewFee(plan))}/${surf()}</span>
  <span>≈ ${crewDays(p,n)} ${local('dni roboczych|раб. дн.|роб. дн.|working days')}</span></button>`
 }).join('')}
 ${btn('approveTeam','toStore','check','primary wide')}
 ${buttonLine('editSurvey',t('measureRoof'),'edit')}`
}
const shops=[{name:'Dom i Belka',ship:590,days:3},{name:'Dach Punkt',ship:240,days:5}];
const haulRoof=(p,i=p.shop)=>p.delivery>=2?freightQuotes(2,i?2:0,1)[p.delivery-2]:null;
const arName=p=>t(['arPickup','arStore','arTruck','arHDS'][p.delivery]);
const arDetail=(p,i=p.shop)=>{
 if(!p.delivery)return t('arOwn');
 if(p.delivery===1)return t('example')+' · '+t('arHDS')+'. '+t('arGround');
 if(p.delivery===3)return t('arGround');
 return (i!==p.shop||p.unload==null?local('Rozładunek poza ceną. Podaj koszt, żeby poznać sumę.|Разгрузка не входит в тариф. Укажите её стоимость для расчёта итога.|Розвантаження не входить у тариф. Вкажіть вартість для розрахунку суми.|Unloading excluded. Add its cost for a full total.'):p.unload?t('arSeparate')+' · '+zl(p.unload):t('arOwnGear'))+' '+t('arGround')
};
const haulNote=(p,i=p.shop)=>{
 const q=haulRoof(p,i);
 return `${q?`<p class="outlet">${q.name} · ${q.detail}<br>${depot(i)} → ul. Lipowa 14 · ${t('example')}</p>`:''}<p class="roofHint arDetail">${arDetail(p,i)}</p>${i===p.shop?arDates(p):''}`
};
function basket(p,index=p.shop){
 const rows=[
  [frameLabels()[p.frame]+local(' i łaty| и обрешётка| й лати| and battens'),p.area,surf(),(index?81:78)+p.frame*36],
  [local('Membrana i mocowania|Мембрана и крепёж|Мембрана й кріплення|Membrane and fixings'),p.area,surf(),index?19:21],
  [covering(p),coverUnits(p),surf(),(index?85:83)+(p.clay?55:0)],
  [local('Rynny i akcesoria|Водостоки и комплектующие|Ринви й комплектуючі|Gutters and fittings'),p.gutters,metres(),index?48:55]
 ];
 const goods=rows.reduce((v,[,qty,,unit])=>v+qty*unit,0);
 const delivery=haulRoof(p,index)?.price??(p.delivery?shops[index].ship:0);
 const unload=p.delivery===2&&index===p.shop&&Number.isInteger(p.unload)?p.unload:null;
 const gross=goods+delivery+(unload||0),legacy=p.ordered&&!p.split68&&p.funding==='store';
 const store=p.delivery<2||legacy?gross:goods;
 return {rows,goods,delivery,unload,gross,store}
}
const productList=(p,index=p.shop)=>`<details class="bill"><summary>${local('Koszyk|Корзина|Кошик|Cart')} · 4</summary>
 ${basket(p,index).rows.map(([name,qty,u,v])=>prefix(name+'<small>'+qty+' '+u+' × '+zl(v)+'</small>',zl(qty*v))).join('')}</details>`;
function storeRoof(){
 const p=project;
 return `${trail()}${phase(local('Lista od dekarza|Список от мастера|Список від майстра|Roofer’s list'),covering(p)+' · '+square(coverUnits(p))+' '+local('z zapasem|с запасом|із запасом|incl. allowance'))}
 ${btn('ar-existing','roofPilot','freight','outline wide')}<div class="hours deliveryPick">${[1,0,2,3].map(d=>`<button data-a="ship-${d}" aria-pressed="${p.delivery===d}">${t(['arPickup','arStore','arTruck','arHDS'][d])}</button>`).join('')}</div>
 ${shops.map((s,i)=>{
 const a=basket(p,i);
 return `<div class="paper bidCard"><h3>${s.name}</h3><details class="tapDetails"><summary>${local('Kontakt|Контакты|Контакти|Contact')}</summary>${contactBox(i,true)}</details>${haulNote(p,i)}
 <small>${local('Dostępność|Готовность|Готовність|Ready')} · ${s.days} ${local('dni roboczych|раб. дн.|роб. дн.|working days')}</small>
 ${productList(p,i)}${prefix(t('goodsRoof'),zl(a.goods))}${prefix(t('freightRoof'),zl(a.delivery))}${i===p.shop?arRow(p):''}
 <button class="primary wide" data-a="shop-${i}">${local('Wybierz|Выбрать|Обрати|Select')} · ${p.delivery===2&&a.unload==null?'≥ ':''}${zl(a.gross)} ${ic('right')}</button></div>`
 }).join('')}
 ${demoOnly()}`
}
// Demo with a fixed nominal annual percentage and no fees. PLN in, integer grosz out.
function bankSchedule(gross, upfront, months, annual) {
  if (!Number.isSafeInteger(gross) || !Number.isSafeInteger(gross * 100) ||
      !Number.isSafeInteger(upfront) || upfront < 0 || upfront >= gross ||
      ![12,24,36,48,60].includes(months) || !Number.isFinite(annual) || annual < 0 || annual > 18)
    throw new RangeError('Invalid financing terms');
  const principal = (gross - upfront) * 100;
  // Express the monthly rate as a / b to round exact half-grosz charges up.
  const [digits, exp = '0'] = String(annual).split('e');
  const a = BigInt(digits.replace('.', ''));
  const b = 1200n * 10n ** BigInt((digits.split('.')[1] || '').length - Number(exp));
  const round = (n,d) => Number((n + d / 2n) / d);
  const p = BigInt(principal), m = BigInt(months), growth = (a+b) ** m;
  let regular = a ? round(p*a*growth, b*(growth - b**m)) : round(p,m);
  // Tiny balances can run out before the last month. Retry one grosz lower.
  for (; regular > 0; regular--) {
    let balance = principal, total = 0;
    const rows = [];
    for (let number = 1; number <= months; number++) {
      const interest = round(BigInt(balance)*a,b);
      const amount = number === months ? balance + interest : regular;
      const paid = amount - interest;
      if (paid < 0 || !Number.isSafeInteger(total + amount)) throw new RangeError('Invalid repayment');
      if (number < months && paid >= balance) break;
      total += amount;
      balance -= paid;
      rows.push({number,amount,interest,principal:paid,balance});
    }
    if (rows.length === months)
      return {principal,regular,last:rows[months-1].amount,total,months,interest:total-principal,rows};
  }
  throw new RangeError('Invalid repayment');
}

// WorkHub loan simulation. No bank integration or personal data.
Object.assign(texts,{
 payRoof:'Płatność za projekt|Оплата проекта|Оплата проєкту|Project payment',
 bankPlan:'Bank · cały projekt|Банк · весь проект|Банк · весь проєкт|Bank · full project',
 sampleLoan:'Przykład kredytu na cały dach|Пример кредита на всю крышу|Приклад кредиту на весь дах|Example loan for the whole roof',
 bankFile:'Pobierz kosztorys i raty|Скачать смету и график|Завантажити кошторис і графік|Download quote and schedule',
 bankReview:'Symuluj decyzję banku|Смоделировать ответ банка|Змоделювати відповідь банку|Simulate bank response',
 ownCash:'Wkład własny|Свои средства|Власні кошти|Own funds',
 creditAmt:'Kwota kredytu|Сумма кредита|Сума кредиту|Loan amount',
 financingCost:'Odsetki|Проценты|Відсотки|Interest',
 bankTotal:'Do spłaty w banku|Возврат банку|Повернути банку|Total to repay',
 budgetTotal:'Koszt z odsetkami|Всего с процентами|Разом з відсотками|Cost incl. interest',
 lastDue:'Ostatnia rata|Последний платёж|Останній платіж|Final payment',
 annualRate:'Stała stopa roczna|Годовая ставка|Річна ставка|Annual rate',
 bankEdit:'Zmień warunki|Изменить расчёт|Змінити розрахунок|Adjust terms',
 bankTerms:'Harmonogram spłat|График платежей|Графік платежів|Repayment schedule',
 bankOutcome:'Decyzja banku · demo|Ответ банка · демо|Рішення банку · демо|Bank response · demo',
 bankPart:'Mniejsza kwota|Меньшая сумма|Менша сума|Lower amount', bankNo:'Odmowa|Отказ|Відмова|Declined',
 bankYes:'Pełna kwota|Вся сумма|Уся сума|Full amount',
 bankGap:'Brakująca kwota|Не хватает|Бракує|Shortfall',
 paidGoods:'Razem dla sklepu|Итого магазину|Разом магазину|Store total'
});
icons.bankIcon='M2 9 12 3l10 6H2Zm1 12h18M5 18h14M6 12v4m6-4v4m6-4v4';
const viaBank=p=>p.funding==='bank';
const arOutside=p=>p.delivery>=2&&basket(p).store!==basket(p).gross?
 prefix(t('arCarrier'),zl(basket(p).delivery))+arRow(p):'';
const bankGross=p=>basket(p).gross+work(p);
const loanOf=p=>bankSchedule(bankGross(p),p.cash,p.term,p.annual);
const bankMoney=g=>zNum(g/100,2)+' zł';
const bankRisk=()=>local('Przykład bez prowizji i ubezpieczenia. Stała stopa nominalna. Bank osobno sprawdza zdolność i podaje RRSO.|Пример с фиксированной ставкой, без комиссии и страховки. Банк отдельно проверяет платёжеспособность и указывает фактическую годовую ставку (RRSO).|Приклад з фіксованою ставкою без комісії та страхування. Банк окремо перевіряє платоспроможність і вказує RRSO.|Example with fixed nominal rate, no fees or insurance. The bank checks eligibility and quotes the APR separately.');
const bankFlow=p=>p?.delivery>=2?local('Po podpisaniu umowy środki trafiają do klienta. Płacisz sklepowi za materiały, przewoźnikowi za transport, ekipie po odbiorze. Osobny rozładunek rozliczasz z wykonawcą. Bank otrzymuje jedną ratę miesięcznie.|После подписания договора деньги получает клиент. Магазину платите за материалы, перевозчику за рейс, бригаде после приёмки. Отдельную разгрузку оплачиваете тому, кто её выполнит. Банку возвращаете один платёж в месяц.|Після підписання договору кошти отримує клієнт. Магазину платите за матеріали, перевізнику за рейс, бригаді після приймання. Окреме розвантаження оплачуєте виконавцю. Банку повертаєте один платіж на місяць.|After signing, you receive the funds. Pay the shop for materials, the carrier for transport and the crew after handover. Pay any separate unloading fee to its provider. Make one monthly payment to the bank.'):local('Po zawarciu umowy bank przelewa środki na konto klienta. Klient płaci sklepowi przy zakupie, a ekipie po odbiorze prac. Do banku wraca jedna rata miesięczna.|После подписания договора банк перечисляет деньги на счёт клиента. Клиент платит магазину при покупке, бригаде после приёмки работ. Банку возвращает один платёж в месяц.|Після підписання договору банк переказує гроші на рахунок клієнта. Клієнт платить магазину при купівлі, бригаді після приймання робіт. Банку повертає один платіж на місяць.|After signing, the bank pays the customer. The customer pays the shop at purchase and the crew after accepting the work. One monthly payment goes to the bank.');
const loanDemo=()=>local('Symulacja bez wniosku i przelewów. To nie oferta banku.|Демонстрация без заявки и переводов. Это не предложение банка.|Демонстрація без заявки й переказів. Це не пропозиція банку.|Simulation only. No loan offer, application or transfers.');
let loanBefore68;
function bankExample(){
 loanBefore68=project;
 project=bankChatDemoRoof();
 go('payRoof')
}
const modeSwitch=p=>`<div class="funding" role="group" aria-label="${t('payRoof')}">${[
 ['bankMode',local('Bank|Банк|Банк|Bank'),viaBank(p)],
 ['plan-12',local('Sklep 0%|Магазин 0%|Магазин 0%|Store 0%'),!viaBank(p)&&p.months>0],
 ['plan-0',t('fullNow'),!viaBank(p)&&!p.months]
].map(([id,name,on])=>`<button data-a="${id}" aria-pressed="${on}">${name}</button>`).join('')}</div>`;
const quoteLines=p=>`${prefix(t('goodsRoof'),zl(basket(p).goods))}${prefix(t('freightRoof'),zl(basket(p).delivery))}${arRow(p)}${prefix(t('teamCost'),zl(work(p)))}`;
const scheduleTitles=()=>[local('Nr|№|№|No.'),local('Rata|Платёж|Платіж|Payment'),t('financingCost'),local('Saldo|Остаток|Залишок|Balance')];
function bankFigures(p,full=false){
 const s=loanOf(p),same=s.regular===s.last;
 return `<div class="loanMain"><span>${same?s.months:s.months-1} ×</span> ${bankMoney(s.regular)} <small>/ ${monthLabel()}</small></div>
 ${same?'':prefix(t('lastDue'),bankMoney(s.last))}
 ${full?prefix(t('annualRate'),zNum(p.annual,p.annual%1?2:0)+'% · '+p.term+' '+monthLabel())+prefix(t('ownCash'),zl(p.cash)):''}
 ${prefix(t('creditAmt'),zl(s.principal/100))}
 ${prefix(t('financingCost'),bankMoney(s.interest))}
 ${p.cash?prefix(t('bankTotal'),bankMoney(s.total)):''}
 <div class="roofGrand">${prefix(t('budgetTotal'),bankMoney(s.total+p.cash*100))}</div>
 <details class="bill bankTable"><summary>${t('bankTerms')} · ${p.term} ${monthLabel()}</summary>
 <div tabindex="0"><table><thead><tr>${scheduleTitles().map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>
 ${s.rows.map(r=>`<tr><td>${r.number}</td>${[r.amount,r.interest,r.balance].map(n=>`<td>${zNum(n/100,2)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`
}
function bankView(p){
 return `${trail()}${modeSwitch(p)}
 <section class="phase loanHead"><strong>${ic('bankIcon')} ${t('bankPlan')}</strong>
 ${quoteLines(p)}<div>${prefix(t('costRoof'),zl(bankGross(p)))}</div></section>
 <div class="paper bidCard calcBank">
 <div class="loanInputs"><label>${t('ownCash')}, zł<input type="number" id="ownMoney" min="0" max="${bankGross(p)-1}" step="1" inputmode="numeric" required value="${p.cash}"></label>
 <label>${t('annualRate')}, %<input type="number" id="annualRate" min="0" max="18" step="0.01" inputmode="decimal" required value="${p.annual}"></label></div>
 <div class="loanMonths"><small>${monthLabel()}</small>${[12,24,36,48,60].map(n=>`<button data-a="months-${n}" aria-pressed="${n===p.term}">${n}</button>`).join('')}</div>
 <section id="bankFigures" aria-live="polite">${bankFigures(p)}</section>
 <p class="roofHint">${bankRisk()}</p>
 ${btn('bankCheck','bankReview','bankIcon','primary wide')}
 ${btn('bankFile','bankFile','save','link wide')}${btn('bankChat','bankChat','chat','outline wide')}</div>
 <div class="paper bidCard">${bankPath(p)}${beforeAfter(p)}</div>
 <p class="roofExplain">${loanDemo()}</p>`
}
function bankPath(p){
 return `<h3>${local('Jak płacisz?|Как проходят платежи|Як проходять платежі|How payments work')}</h3><p>${bankFlow(p)}</p>
 ${prefix(shops[p.shop].name,zl(basket(p).store))}${arOutside(p)}${haulNote(p)}${prefix(RoofMasters[p.foreman].name,zl(work(p)))}
 <p class="roofHint">${local('Kwota dla ekipy jest już w budżecie. Odłóż ją do odbioru prac.|Деньги на бригаду уже в бюджете. Отложи их до приёмки работ.|Суму на бригаду вже враховано. Відклади її до приймання робіт.|The crew is included. Keep its share for acceptance of the work.')}</p>`
}
let responseMode='';
function decisionDemo(p){
 const approved=responseMode==='bankYes',principal=bankGross(p)-p.cash;
 const exampleLimit=principal>60000?60000:Math.floor(principal*.8);
 const gap=principal-exampleLimit;
 const labels=['bankYes','bankPart','bankNo'];
 return `<section class="paper bidCard decision"><h3>${t('bankOutcome')}</h3>
 <p class="roofHint">${local('Wybierz scenariusz. Żadne dane nie trafią do banku.|Выбери сценарий. Данные в банк не передаются.|Обери сценарій. Дані до банку не передаються.|Choose an outcome. Nothing is sent to a bank.')}</p>
 <div class="funding">${labels.map(x=>`<button data-a="${x}" aria-pressed="${responseMode===x}">${t(x)}</button>`).join('')}</div>
 ${approved?`<p class="success">${ic('check')} ${t('creditAmt')} · ${zl(bankGross(p)-p.cash)}</p><p class="roofHint">${local('W demo zakładamy, że umowa została podpisana, a pieniądze wpłynęły na konto.|В этом сценарии считаем, что договор подписан и деньги поступили клиенту.|У цьому сценарії договір підписано, кошти отримано.|Assume the agreement is signed and the customer has received the funds.')}</p>`:responseMode==='bankPart'?`
 ${prefix(local('Przykładowy limit|Пример лимита|Приклад ліміту|Sample limit'),zl(exampleLimit))}
 ${prefix(t('bankGap'),zl(gap))}
 <p>${local('Zmień zakres lub wkład własny. Zamówienie wstrzymane.|Измени смету или свой взнос. Заказ приостановлен.|Зміни кошторис чи власний внесок. Замовлення призупинено.|Revise the project or your contribution. Order on hold.')}</p>`:responseMode==='bankNo'?`<p>${local('Nie zamawiamy materiałów ani prac. Wróć do kalkulacji.|Материалы и работы не заказаны. Можно вернуться к расчёту.|Матеріали та роботи не замовлено. Можна змінити розрахунок.|Materials and work are on hold. Return to your estimate.')}</p>`:''}
 ${approved?prefix(t('bankTotal'),bankMoney(loanOf(p).total))+prefix(t('ownCash'),zl(p.cash))+btn('roofBuy','roofBuy','check','primary wide'):''}${btn('back','bankEdit','back','outline wide')}</section>`
}
function bankCheckout(p,done){
 return `${trail()}${phase(done?local('Zapisano w demo|Заказ сохранён в демо|Замовлення збережено в демо|Demo order saved'):t('bankPlan'),roofScope(p)+' · '+square(p.area),true)}
 ${done?warrantyPanel(p,true):''}${btn('bankChat','bankChat','chat','outline wide')}${done?'':decisionDemo(p)}
 <div class="paper bidCard">${bankPath(p)}
 ${prefix(t('district'),distName(p))}${p.exampleLoan?'':prefix(t('meetRoof'),labelSlot(p.at))}
 ${prefix(local('Ekipa|Бригада|Бригада|Crew'),p.crew+' '+local('os.|чел.|осіб|people'))}
 ${productList(p)}${quoteLines(p)}${prefix(t('costRoof'),zl(bankGross(p)))}
 ${beforeAfter(p)}</div><div class="paper bidCard">${bankFigures(p,true)}
 <p class="roofHint">${bankRisk()} ${loanDemo()}</p>${btn('bankFile','bankFile','save','outline wide')}</div>
 ${done?opinionActions(true)+btn('roofStart','newRoof','plus','outline wide')+btn('jobs','mine','','link wide'):''}`
}


function saveBankSummary(p){
 const s=loanOf(p),b=basket(p),row=(title,value)=>title+' — '+value;
 const items=[
  'WorkHub · '+t('roof')+' · '+(p.id||t('example')),loanDemo(),roofScope(p),row(t('measureRoof'),square(p.area)),
  shops[p.shop].name,...b.rows.map(([n,q,u,v])=>row(n,q+' '+u+' × '+zl(v)+' = '+zl(q*v))),
  row(t('goodsRoof'),zl(b.goods)),row(t('freightRoof'),zl(b.delivery)),...(b.unload?[row(t('arUnload'),zl(b.unload))]:[]),...(p.arAt?[row(t('arOrder'),arSlot(p))]:[]),row(t('paidGoods'),zl(b.store)),arName(p),arDetail(p),
  row(RoofMasters[p.foreman].name+' · '+t('teamCost'),zl(work(p))),row(t('costRoof'),zl(bankGross(p))),
  '',bankFlow(p),bankRisk(),row(t('ownCash'),zl(p.cash)),row(t('creditAmt'),zl(bankGross(p)-p.cash)),
  row(t('annualRate'),p.annual+'%'),row(t('financingCost'),bankMoney(s.interest)),row(t('bankTotal'),bankMoney(s.total)),
  row(t('budgetTotal'),bankMoney(s.total+p.cash*100)),'',t('bankTerms')+' · PLN',scheduleTitles().join('\t'),
  ...s.rows.map(r=>[r.number,...[r.amount,r.interest,r.balance].map(x=>zNum(x/100,2))].join('\t'))
 ];
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['\ufeff'+items.join('\r\n')],{type:'text/plain;charset=utf-8'}));
 a.download='WorkHub-'+(p.id||'demo')+'-PLN-'+codes[lang]+'.txt';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function readLoan(report=false){
 const cash=$('ownMoney'),rate=$('annualRate');
 if(!cash)return true;
 const bad=[cash,rate].find(el=>!el.validity.valid);
 if(bad){
  $('bankFigures').textContent=bad===cash?t('ownCash')+' · 0–'+zl(+cash.max):t('annualRate')+' · 0–18%';
  if(report)bad.reportValidity();
  return false
 }
 project.cash=cash.valueAsNumber;project.annual=rate.valueAsNumber;
 $('bankFigures').innerHTML=bankFigures(project);
 return true
}
document.addEventListener('input',e=>{
 if(['annualRate','ownMoney'].includes(e.target.id))readLoan()
});
function bankAction(k){
 if(k==='loanExample')return bankExample();
 if(k==='bankMode'){
  // A project created before the bank option has only store terms.
  project={term:36,cash:0,annual:10,...project,funding:'bank'};
  return stayHere()
 }
 if(k.startsWith('months-')){
  if(!readLoan(true))return;
  project.term=Number(k.split('-')[1]);return stayHere()
 }
 if(k==='bankFile'){if(readLoan(true))saveBankSummary(project);return}
 if(k==='bankCheck'){
  if(!readLoan(true))return;
  responseMode='';return go('checkRoof')
 }
 if(['bankYes','bankPart','bankNo'].includes(k)){
  responseMode=k;return stayHere()
 }
 return false
}


const lenderNote=()=>`<p class="roofHint">${local('Przykład 0% bez opłat. Tylko zakup w sklepie. To nie oferta banku ani decyzja kredytowa.|Пример под 0% без комиссий только на покупку в магазине. Это расчёт для демо. Банк не рассматривал заявку.|Приклад під 0% без комісій лише на покупку в магазині. Схвалення банку немає.|Example only. 0% with no fees covers the store order only. No bank offer or credit approval.')}</p>`;
const payLabel=p=>p.months?t('splitPay'):t('fullNow');
const monthLabel=()=>local('mies.|мес.|міс.|mo.');
function scheduleDetails(p){
 const {store:gross}=basket(p);
 if(!p.months)return prefix(local('Do zapłaty w sklepie|Оплатить магазину|Сплатити магазину|Store payment'),zl(gross));
 const a=paymentSchedule(gross,p.deposit,p.months);
 const parts=a.last===a.regular?p.months:p.months-1;
 return `${prefix(local('Wpłata własna|Первый взнос|Перший внесок|Down payment'),zl(p.deposit))}
 ${prefix(local('Kwota na raty|В рассрочку|У розстрочку|Financed'),zl(a.principal/100))}
 <div class="monthly">${parts} × ${zl(a.regular/100)} <small>/ ${monthLabel()}</small></div>
 ${parts===p.months?'':prefix(local('Ostatnia rata|Последний платёж|Останній платіж|Final payment'),zl(a.last/100))}
 ${prefix(local('Odsetki i opłaty|Проценты и комиссии|Відсотки й комісії|Interest and fees'),'0 zł')}`
}
function beforeAfter(p){
 const a=approx(p,p.foreman);
 const diff=basket(p).goods+work(p)-a.upper;
 return `<details class="bill" ${diff>0?'open':''}><summary>${local('Amis porównuje koszty|Амис сравнивает сметы|Аміс порівнює кошториси|Amis compares costs')}</summary>
 ${prefix(local('Przed pomiarem|До замера|До заміру|Before survey'),a.all)}
 ${prefix(local('Po pomiarze|После замера|Після заміру|After survey'),zl(work(p)+basket(p).goods))}
 <p class="roofHint">${local('Bez dostawy.|Обе суммы без доставки.|Обидві суми без доставки.|Excluding delivery.')} ${diff>0?local('Powyżej wyceny o |Превышение верхней границы на |Понад верхню межу на |Over the estimate by ')+zl(diff):''}</p></details>`
}
const totalRoof=p=>`<div class="paper bidCard billTotal">
 ${prefix(t('goodsRoof'),zl(basket(p).goods))}${prefix(t('freightRoof'),zl(basket(p).delivery))}${arRow(p)}${prefix(t('teamCost'),zl(work(p)))}
 <div class="roofGrand">${prefix(t('costRoof'),zl(work(p)+basket(p).gross))}</div>${beforeAfter(p)}
 <p class="roofHint">${local('Za prace zapłacisz ekipie po odbiorze, osobno od sklepu.|Бригаде платишь отдельно после приёмки работ.|Бригаді платиш окремо після приймання робіт.|Pay the crew separately after accepting the work.')}</p></div>`;
function payRoof(){
 const p=project,{store:gross}=basket(p);
 if(viaBank(p))return bankView(p);
 return `${trail()}${modeSwitch(p)}${phase(shops[p.shop].name,zl(gross)+' · '+local('razem za zakup|за покупку|за покупку|store total'))}
 <section class="paper bidCard">
 ${p.months?`<div class="hours">${[6,12,24].map(m=>`<button data-a="term-${m}" aria-pressed="${p.months===m}">${m} ${monthLabel()}</button>`).join('')}</div>
 <label class="depositLabel">${local('Wpłata własna, zł|Первый взнос, zł|Перший внесок, zł|Down payment, zł')}<input id="advance" inputmode="numeric" type="number" step="1" min="0" max="${gross-1}" required value="${p.deposit}"></label>`:''}
 ${arOutside(p)}${haulNote(p)}<div id="payments" aria-live="polite">${scheduleDetails(p)}</div>${p.months?lenderNote():''}</section>
 ${totalRoof(p)}${btn('roofCheck','checkRoof','check','primary wide')}`
}


function checkoutRoof(done){
 const p=project;
 if(viaBank(p))return bankCheckout(p,done);
 return `${trail()}${phase(done?local('Zapisano w demo|Заказ сохранён в демо|Замовлення збережено в демо|Demo order saved'):t('roof'),roofScope(p),true)}${done?warrantyPanel(p,true):''}
 <section class="paper bidCard"><h3>${RoofMasters[p.foreman].name}</h3>
 ${prefix(t('district'),distName(p))}${p.exampleLoan?'':prefix(t('meetRoof'),labelSlot(p.at))}
 ${prefix(t('measureRoof'),square(p.area))}
 ${prefix(local('Ekipa|Бригада|Бригада|Crew'),p.crew+' '+local('os.|чел.|осіб|people'))}
 ${prefix(t('teamCost'),zl(work(p)))}
 <h3>${shops[p.shop].name}</h3><small>${p.delivery?t('freightRoof'):local('Odbiór|Самовывоз|Самовивіз|Pickup')} · ${payLabel(p)}</small>
 ${productList(p)}${haulNote(p)}${prefix(t('paidGoods'),zl(basket(p).store))}${arOutside(p)}
 ${scheduleDetails(p)}${p.months?lenderNote():''}</section>
 ${totalRoof(p)}
 <p class="roofExplain">${local('Symulacja. Nikt nie dostanie zamówienia, płatności ani wniosku do banku.|Магазин, бригада и банк не получают заявку. Деньги не списываются.|У демо заявка не надсилається магазину, бригаді чи банку. Гроші не списуються.|Simulation only. No order, payment, or loan application is sent.')}</p>
 ${done?opinionActions(true)+btn('roofStart','newRoof','plus','outline wide')+btn('jobs','mine','','link wide'):btn('roofBuy','roofBuy','check','primary wide')+btn('back','back','','outline wide')}`
}
const screensRoof={roof,bidsRoof,meetRoof,waitRoof,measureRoof,teamRoof,storeRoof,payRoof,checkRoof:()=>checkoutRoof(false),savedRoof:()=>checkoutRoof(true)};
function openRoofStage(view){
 stack=['home','jobs'];go(view);stack=['home','jobs']
}
function bookingChanged(changes,view){
 const updated={...project,...changes};
 if(saveRoof(updated)){project=updated;openRoofStage(view)}
}
function stayHere(){
 const top=document.querySelector('main').scrollTop;
 render();document.querySelector('main').scrollTop=top
}
function readAdvance(){
 const f=$('advance');
 if(!f)return true;
 if(!f.validity.valid){
  $('payments').textContent=local('Wybierz kwotę od 0 do |Укажи сумму от 0 до |Вкажи суму від 0 до |Enter an amount from 0 to ')+zl(Number(f.max));
  return false
 }
 project.deposit=f.valueAsNumber;
 $('payments').innerHTML=scheduleDetails(project);return true
}
document.addEventListener('input',e=>{
 if(e.target.id==='advance')readAdvance();
 if(((page==='roof'&&e.target.closest('.roofInputs'))||e.target.id==='dim-district')&&e.target.id.startsWith('dim-')&&e.target.validity.valid)project[e.target.id.slice(4)]=Number(e.target.value)
});
const roofIntent=txt=>/(?:^|\s)(?:dach(?:u|em|ów)?|крыш[ауие]|кровл[яию]|дах(?:у|ом)?|покрівл[яію]|roof(?:ing)?)(?=$|[\s.,!?])/iu.test(txt);
function projectAction(k,b){
 if(bankAction(k)!==false)return;
 const v=Number(k.split('-').at(-1));
 if(k.startsWith('roofRatings-'))return showReviews(v,true);
 if(k.startsWith('ratings-'))return showReviews(v,false);
 if(k==='grade'||k==='roofGrade')return gradeWork(k==='roofGrade');
 if(k.startsWith('starPick-')){
  reviewing.stars=v;
  document.querySelectorAll('.rateRow button').forEach((el,i)=>{el.classList.toggle('lit',i<v);el.setAttribute('aria-pressed',i===v-1)});return
 }
 if(k==='sendRating'){
  if(!reviewing||!hasProof(reviewing.job))return closePanel();
  if(!reviewing.stars)return notice(local('Wybierz ocenę|Выбери оценку|Вибери оцінку|Choose a rating'));
  const field=$('opinion');if(!field.value.trim()){field.value='';return field.reportValidity()||undefined}
  if(!R.put(reviewing.key,reviewing.job,reviewing.stars,field.value))return notice(t('saveLocalErr'));
  closePanel();stayHere();return notice(local('Zapisano opinię|Отзыв сохранён|Відгук збережено|Review saved'))
 }
 if(k==='roofStart'){
  project=page==='assist'?prefillRoof(task.body+' '+task.details):freshRoof();pendingTime=0;return page==='savedRoof'?openRoofStage('roof'):go('roof')
 }
 if(k.startsWith('project-')){
  const found=plans().find(x=>x.id===k.slice(8));
  if(found){project=found;openRoofStage(projectStatus(project))}
  return
 }
 if(k==='roofQuote'){
  if(readRoof())go('bidsRoof');
  return
 }
 if(k.startsWith('roofer-')||k==='moveSurvey'){
  if(k!=='moveSurvey')project.foreman=v;
  pendingTime=0;return go('meetRoof')
 }
 if(k.startsWith('surveyTime-')){
  pendingTime=v;
  document.querySelectorAll('.hours button').forEach(el=>el.setAttribute('aria-pressed',el===b));
  document.querySelector('[data-a=bookRoof]').disabled=false;return
 }
 if(k==='bookRoof'){
  if(!surveySlots().includes(pendingTime)){pendingTime=0;return render()}
  const serial=plans().reduce((n,x)=>Math.max(n,+x.id.slice(2)),0)+1;
  return bookingChanged({id:project.id||'D-'+String(serial).padStart(3,'0'),at:pendingTime},'waitRoof')
 }
 if(k==='dropSurvey')return dialog('stopVisit',`<p>${labelSlot(project.at)}</p>${btn('confirmDrop','stopVisit','','primary wide')}${btn('close','back','','outline wide')}`);
 if(k==='confirmDrop'){
  if(writeLocal(planKey,plans().filter(x=>x.id!==project.id))){project=freshRoof();go('jobs')}
  return
 }
 if(k==='simulateSurvey'||k==='editSurvey'){
  if(!project.area){
   project.area=roofArea(project)+3;
   project.gutters=Math.ceil(2*(project.length+2*project.eave)+(project.hip?2*(project.width+2*project.eave):0))
  }
  return go('measureRoof')
 }
 if(k==='approveMeasure'){
  if(readRoof()){arClear();bookingChanged({survey:true,deposit:0,cash:0},'teamRoof')}
  return
 }
 if(k.startsWith('crew-')){project.crew=v;return stayHere()}
 if(k==='approveTeam'){
  if(saveRoof(project))go('storeRoof');
  return
 }
 if(k.startsWith('ship-')){if(project.delivery!==v)arClear();project.delivery=v;return stayHere()}
 if(k.startsWith('shop-')){
  if(project.shop!==v)arClear();
  project.shop=v;if(project.delivery===2&&project.unload==null)return arStart(project);
  if(project.delivery)project.arAt=arWorkday(Math.max(warsaw(),project.at||0),shops[v].days+(project.delivery>=2?1:0));
  if(project.deposit>=basket(project).store)project.deposit=0;
  if(project.cash>=bankGross(project))project.cash=0;return go('payRoof')
 }
 if(k.startsWith('plan-')||k.startsWith('term-')){
  if(k.startsWith('term-')&&!readAdvance())return $('advance').reportValidity()||undefined;
  project.funding='store';
  project.months=k==='plan-12'?(project.storeTerm||12):v;
  if(project.months)project.storeTerm=project.months;return stayHere()
 }
 if(k==='roofCheck'){
  if(!readAdvance())return $('advance').reportValidity()||undefined;
  return go('checkRoof')
 }
 if(k==='roofBuy'){
  if(page!=='checkRoof'||(viaBank(project)&&responseMode!=='bankYes'))return;
  const next=plans().reduce((n,x)=>Math.max(n,+x.id.slice(2)),0)+1;
  return bookingChanged({id:project.id||'D-'+String(next).padStart(3,'0'),ordered:true,split68:true},'savedRoof')
 }
 return false
}
texts.cargo='Transport|Перевозки|Перевезення|Delivery';
icons.freight='M2 16V5h12v11H7m7-8h4l4 5v3h-2m-6 0h2M7 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0m13 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0';
const {cargo,openFreight,freightAction,freightJobs,freightCount,freightHistory,freightQuotes}=(()=>{
 const key='whFreight1',L=local,street=['ul. Produkcyjna 84','ul. Lipowa 14','ul. Hetmańska 90','ul. Kawaleryjska 40','ul. Wasilkowska 34'];
 const contact=i=>['Maja','Jan','Ola','Adam','Piotr'][i]+' · +48 ••• ••• 0'+(12+17*i);
 const km=({a,b})=>[[],[7],[5,4],[10,5,6],[9,3,7,8]][Math.max(a,b)][Math.min(a,b)];
 const routeFor=(t,a,b)=>({t,a:a===b?(b===1?2:0):a,b});
 const metric=s=>s.replace(' kg',' '+L('kg|кг|кг|kg')).replace(' t',' '+L('t|т|т|t')).replace(' km',' '+L('km|км|км|km'));
 const loads=['Bateria|Смеситель|Змішувач|Tap','Paleta|Палета|Палета|Pallet','Dach|Кровля|Покрівля|Roof'];
 const load=x=>L(loads[x.t])+' · '+metric(['3 kg','650 kg','4 t'][x.t]);
 const access=x=>L([
  'Paczka do drzwi|Коробка до двери|Коробка до дверей|Box to the door',
  'Płytki. Równe podłoże przy bramie.|Плитка. У ворот нужна ровная площадка.|Плитка. Потрібен рівний майданчик біля воріт.|Tiles. Flat ground required at the gate.',
  'Blacha 6 m. Potwierdź masę, wjazd i rozładunek z przewoźnikiem.|Листы 6 м. Согласуй вес, подъезд и разгрузку с перевозчиком.|Листи 6 м. Узгодь вагу, під’їзд і розвантаження з перевізником.|6 m sheets. Check weight, access and unloading with the carrier.'
 ][x.t]);
 const lines=[
  ['Ola · 10 kg','Kurier samochodowy|Автокурьер|Автокур’єр|Car courier',11,2,12],
  ['Marek · 20 kg','Ekspres|Экспресс|Експрес|Express',21,2,9],
  ['Piotr · 1 t','Rozładunek windą przy bramie|Разгрузка гидробортом у ворот|Розвантаження гідробортом біля воріт|Tail lift unloading at gate',80,5,12],
  ['Kamil · 2 t','Rozładunek przy bramie|Разгрузка у ворот|Розвантаження біля воріт|Unloading at gate',130,7,9],
  ['Jan · 6 t','Bez rozładunku. Przygotuj sprzęt i ekipę.|Без разгрузки. Подготовьте технику и людей для выгрузки.|Без розвантаження. Підготуйте техніку й людей для вивантаження.|No unloading. Arrange equipment and a crew.',290,12,11],
  ['Ewa · 8 t','Z rozładunkiem na ziemię przez kierowcę|С разгрузкой на землю силами водителя|З розвантаженням на землю силами водія|Driver unloads to ground level',440,16,9],
  ['','Własne auto|Своя машина|Власне авто|Own car',13,2,11],
  ['','Własny bus z windą i paleciakiem|Свой фургон с гидробортом и тележкой|Свій фургон з гідробортом і візком|Own van with tail lift & pallet jack',76,5,11]
 ];
 const fee=x=>lines[x.i][2]+km(x)*lines[x.i][3],gig=x=>x.i>=6;
 const via=x=>metric(lines[x.i][0])||t('gigs'),desc=x=>L(lines[x.i][1]);
 const route=x=>street[x.a]+' → '+street[x.b],slot=x=>showShift(x.at,{hours:[1,2,3][x.t]});
 function nextShipment(){
  let d=mid(warsaw())+dayMs;
  while(noSurveyDay(d))d+=dayMs;
  return d
 }
 const quote=(r,i)=>({...r,i,at:nextShipment()+lines[i][4]*3600000});
 function freightQuotes(t=2,a=0,b=1){
  return [2*t,2*t+1].map(i=>{
   const x=quote(routeFor(t,a,b),i);
   return {name:via(x),detail:desc(x),price:fee(x),slot:slot(x)}
  })
 }
 let form={t:0,a:0,b:1},pending=null;
 function openFreight(t=0,a=0,b=1){form=routeFor(t,a,b);go('cargo')}
 const records=()=>{
  const rows=readLocal(key).rows;
  return (Array.isArray(rows)?rows:[]).filter(x=>x&&[x.id,x.a,x.b,x.t,x.at,x.i].every(Number.isSafeInteger)&&street[x.a]&&street[x.b]&&x.a!==x.b&&loads[x.t]&&lines[x.i]&&x.t===(gig(x)?x.i-6:Math.floor(x.i/2))&&(x.id||x.at>warsaw())&&x.at>0&&x.at<8640000000000000)
 };
 const posts=()=>{
  const rows=records().filter(x=>gig(x)&&!x.off&&x.at>warsaw());
  if(!rows.some(x=>!x.id))rows.push({...quote({t:1,a:4,b:2},7),id:0});
  return rows
 };
 const state=x=>x.off?L('Anulowano|Отменено|Скасовано|Cancelled'):x.at<=warsaw()?L('Termin minął|Срок прошёл|Термін минув|Past date'):x.taken?L('Kurs przyjęty|Рейс принят|Рейс прийнято|Trip accepted'):gig(x)?x.id?L('Moja oferta|Моё объявление|Моя пропозиція|My listing'):'':L('Zarezerwowano|Забронировано|Заброньовано|Booked');
 const wrap=s=>s?'<div class="freightList">'+s+'</div>':'';
 const card=(x,driver)=>`<button class="paper post" data-a="freight-${driver?'job':'show'}-${x.id}">
 <span class="postTop"><strong>${ic('freight')} ${load(x)}</strong><b>${fee(x)} zł</b></span>
 <span>${route(x)}</span><span>${ic('clockwork')}${slot(x)}</span>
 <span>${driver?desc(x):via(x)}</span>${state(x)?`<span class="flag">${state(x)}</span>`:''}</button>`;
 function freightJobs(filter,q){
  const now=warsaw();
  return posts().filter(x=>(filter==='all'||filter==='mine'&&(x.taken||x.id)||filter==='weekend'&&[0,6].includes(new Date(x.at).getUTCDay())||filter==='soon'&&mid(x.at)<=mid(now)+dayMs)
   &&searchMatch(q,'Białystok transport kierowca груз перевозка грузоперевозки доставка водитель перевезення водій delivery driver cargo',t('cargo'),route(x),loads[x.t],load(x),lines[x.i][1],access(x))).map(x=>card(x,true)).join('')
 }
 const freightHistory=()=>wrap(records().map(x=>card(x,!x.id)).join(''));
 const act=(name,s,cl='primary')=>`<button class="${cl} wide" data-a="freight-${name}">${s}</button>`;
 const publish=()=>L('Dodaj jako pracę dorywczą|Разместить как подработку|Додати як підробіток|Post a side job');
 function offer(i){
  const x=quote(form,i);
  return `<button class="paper post" data-a="freight-pick-${i}">
  <span class="postTop"><strong>${via(x)}</strong><b>${fee(x)} zł</b></span>
  <span>${desc(x)}</span><span>${ic('clockwork')}${slot(x)}</span>
  <span class="offerAction">${gig(x)?publish():L('Wybierz|Выбрать|Обрати|Select')}${ic('go')}</span></button>`
 }
 const stop=(s,label)=>`<label><b>${s.toUpperCase()}</b><span>${select('freight'+s,street,form[s],L(label))}<small>${contact(form[s])}</small></span></label>`;
 function cargo(){
  const n=form.t,h=freightHistory();
  return `<div id="freightForm"><section class="marketTop">
  <strong>${city()}<span>≈ ${metric(km(form)+' km')}</span></strong>
  ${stop('a','Odbiór|Откуда|Звідки|Pickup')}${stop('b','Dostawa|Куда|Куди|Drop-off')}
  </section><div class="hours">${loads.map((s,i)=>`<button data-a="freight-load-${i}" aria-pressed="${n===i}">${L(s)}</button>`).join('')}</div>
  <div class="freightNote"><strong>${ic('freight')} ${load(form)}</strong> · ${access(form)}</div>
  <p class="roofExplain">${L('Przykładowe ceny za kurs|Пример цен за рейс|Приклад цін за рейс|Sample trip costs')} · ${dateFmt(nextShipment())}</p>
  <div class="offerStack" aria-live="polite">${offer(n*2)}${offer(n*2+1)}${n<2?offer(n+6):''}</div>
  ${h?'<h3>'+t('jobs')+'</h3>'+h:''}${demoOnly()}</div>`
 }
 function refresh(id){
  const section=$('freightForm');
  if(!section)return;
  section.outerHTML=cargo();
  (id?$(id):document.querySelector('#freightForm [aria-pressed=true]'))?.focus({preventScroll:true})
 }
 document.addEventListener('change',e=>{
  const id=e.target.id;
  if(!/^freight[ab]$/.test(id))return;
  const s=id.at(-1),other=s==='a'?'b':'a',v=+e.target.value;
  if(form[other]===v)form[other]=form[s];
  form[s]=v;refresh(id)
 });
 const cancel=()=>L('Anuluj zlecenie|Отменить заявку|Скасувати заявку|Cancel order');
 function sheet(x,driver=false){
  const fresh=x.id==null;
  let action='';
  if(fresh){
   pending=x;
   action=act('save',gig(x)?publish():L('Potwierdź przewóz|Подтвердить перевозку|Підтвердити перевезення|Confirm delivery'))
  }else if(!x.off&&x.at>warsaw()){
   if(driver)action=act('claim-'+x.id,x.taken?L('Zrezygnuj z kursu|Отказаться от рейса|Відмовитися від рейсу|Release trip'):L('Przyjmij jako kierowca|Принять как водитель|Прийняти як водій|Accept as driver'));
   else if(gig(x))action=act('list-'+x.id,L('Zobacz jako kierowca|Посмотреть как водитель|Переглянути як водій|View as driver')+' →');
   if(x.id&&!driver)action+=act('cancel-'+x.id,cancel(),'outline')
  }
  dialog('cargo',`<section class="freightSheet">
   <div class="postTop"><strong>${load(x)}</strong><b>${fee(x)} zł</b></div>
   <p>${via(x)} · ${desc(x)}</p>
   <div class="metaLine">${ic('clockwork')}${slot(x)}</div>
   <p>${t('place')} · ≈ ${metric(km(x)+' km')}</p>
   <small>${lines[x.i][2]} zł + ${lines[x.i][3]} zł × ${metric(km(x)+' km')}${gig(x)?' · '+payCaption():''}</small>
   <p>A · ${street[x.a]}<small>${contact(x.a)}</small></p>
   <p>B · ${street[x.b]}<small>${contact(x.b)}</small></p>
   <p>${access(x)}${x.t===2?' '+t('arGround'):''}</p>
   ${!fresh&&state(x)?`<div class="success">${state(x)}</div>`:''}
   ${action}${demoOnly()}</section>`)
 }
 function freightAction(k,b){
  if(!k.startsWith('freight'))return false;
  if(/^freight[012]$/.test(k))return openFreight(+k.at(-1));
  const [,mode,arg]=k.split('-'),id=Number(arg);
  if(mode==='load'){form.t=id;return refresh()}
  if(mode==='pick')return sheet(quote(form,id));
  if(mode==='list'){
   dataFilter='mine';queryText='';go('gigs');
   document.querySelector('[data-a="freight-job-'+id+'"]')?.scrollIntoView({block:'center'});return
  }
  const rows=records();
  let x=rows.find(r=>r.id===id);
  if(id===0&&!x){x=posts().find(r=>!r.id);rows.unshift(x)}
  if(mode==='show'||mode==='job'){if(x)sheet(x,mode==='job');return}
  if(mode==='save'&&pending){
   x={...pending,id:Date.now()};
   rows.unshift(x)
  }else if(mode==='claim'&&x&&!x.off&&x.at>warsaw()){
   x.taken=!x.taken;
   if(!x.id&&!x.taken)rows.splice(rows.indexOf(x),1)
  }else if(mode==='cancel'&&x&&id){x.off=true;x.taken=false}
  else return;
  if(!writeLocal(key,{rows}))return;
  pending=null;closePanel();render();
  if(mode==='save'||mode==='claim'&&x.taken)sheet(x,mode==='claim');
  else notice(mode==='claim'?L('Kurs zwolniony|Рейс снова доступен|Рейс знову доступний|Trip released'):state(x))
 }
 return {cargo,openFreight,freightJobs,freightCount:()=>posts().length,freightHistory,freightAction,freightQuotes}
})();

// Local demo. Store the accepted snapshot separately so later offers cannot change it.
Object.assign(texts,{
 warranties:'Gwarancje|Гарантии|Гарантії|Warranties',
 gwBegin:'Symuluj odbiór prac|Смоделировать приёмку|Змоделювати приймання|Simulate handover',
 gwPro:'Wykonawca|Исполнитель|Виконавець|Contractor',
 gwClient:'Odbiór przez klienta|Приёмка клиентом|Приймання клієнтом|Customer approval',
 gwTerm:'Gwarancja na prace|Гарантия на работу|Гарантія на роботу|Workmanship warranty',
 gwScope:'Zakres prac|Объём работ|Обсяг робіт|Work covered',
 gwNone:'Bez dodatkowej gwarancji|Без дополнительной гарантии|Без додаткової гарантії|No extra warranty',
 gwEnd:'Do|До|До|Until',
 gwDate:'Odbiór|Приёмка|Приймання|Accepted',
 gwSave:'Potwierdzam odbiór|Подтверждаю приёмку|Підтверджую приймання|Confirm handover',
 gwProof:'Protokół odbioru|Акт приёмки|Акт приймання|Completion record',
 gwDownload:'Pobierz protokół · TXT|Скачать акт · TXT|Завантажити акт · TXT|Download record · TXT',
 gwClaim:'Zgłoś usterkę|Сообщить о проблеме|Повідомити про проблему|Report an issue',
 gwSend:'Zapisz zgłoszenie|Записать обращение|Зберегти звернення|Log claim',
 gwOpen:'Zgłoszenie zapisane|Обращение записано|Звернення збережено|Claim logged',
 gwReply:'Symuluj odpowiedź|Смоделировать ответ|Змоделювати відповідь|Simulate reply',
 gwVisit:'Ustal termin oględzin|Нужен осмотр|Потрібен огляд|Inspection needed',
 gwClose:'Problem rozwiązany|Проблема решена|Проблему вирішено|Issue resolved',
 gwTap:'Wymiana baterii|Замена смесителя|Заміна змішувача|Tap replacement'
});
const gwKey='wh-handover-v1', gwTerms=[0,3,6,12,24],gwNow=()=>mid(warsaw());
const gwRecords=()=>readLocal(gwKey), hasProof=id=>!!gwRecords()[id];
let gwDraft;
function gwEnd(d){
 const a=new Date(d.start),y=a.getUTCFullYear(),m=a.getUTCMonth()+d.months;
 return Date.UTC(y,m,Math.min(a.getUTCDate(),new Date(Date.UTC(y,m+1,0)).getUTCDate()))
}
const gwName=d=>d.id==='DEMO-1'?t('gwTap'):d.roof?t('roof'):d.product||shortLabel(d);
const gwTerm=d=>d.months?d.months+' '+monthLabel():t('gwNone');
const gwExpired=d=>gwNow()>gwEnd(d);
const gwState=d=>d.claims.at(-1)?.status||(!d.months?'gwNone':gwExpired(d)?'gwExpired':'gwTerm');
texts.gwExpired='Wygasła|Срок истёк|Строк минув|Expired';
function gwScope(d){
 if(d.scope)return d.scope;
 if(d.roof)return local('Montaż i szczelność pokrycia|Монтаж и герметичность кровли|Монтаж і герметичність покрівлі|Roof installation and watertightness');
 if(d.tap)return local('Montaż baterii i szczelność połączeń|Установка смесителя и герметичность соединений|Монтаж змішувача та герметичність з’єднань|Tap installation and watertight connections');
 return d.product?local('Montaż|Установка|Монтаж|Installation')+' · '+d.product:gwName(d)
}
function warrantyPanel(j,isRoof=false){
 if(!j?.id||!(isRoof?j.ordered:hasVisit(j)))return '';
 const d=gwRecords()[j.id];
 if(d)return `<button class="paper gwCard" data-a="gwView-${j.id}">${ic('shield')}<span>${t('gwProof')}<small>${t(gwState(d))}${d.months?' · '+gwTerm(d):''}</small></span>${ic('right')}</button>`;
 return avLink(j)+(avLocked(j.id)?'':btn('gwBegin-'+j.id,'gwBegin','shield','outline wide'))
}
function warranties(){
 const a=gwRecords();
 if(!a['DEMO-1']){
  a['DEMO-1']={id:'DEMO-1',tap:true,name:'HydroFix',quote:'180 zł',months:6,start:gwNow()-15*dayMs,claims:[]};
  writeLocal(gwKey,a)
 }
 return demoOnly()+Object.values(a).sort((x,y)=>y.start-x.start).map(d=>`<button class="paper gwCard" data-a="gwView-${esc(d.id)}">${ic('shield')}<span>
 <small>${d.id==='DEMO-1'?t('example'):esc(d.id)} · ${esc(d.name)}</small>
 ${esc(gwName(d))}<small>${gwTerm(d)}${d.months?' · '+t('gwEnd')+' '+dateFmt(gwEnd(d),true):''}</small>
 ${d.claims.length||d.months&&gwExpired(d)?`<b>${t(gwState(d))}</b>`:''}</span>${ic('right')}</button>`).join('')+
 `<p class="fine">${local('Po wykonaniu prac otwórz zlecenie i potwierdź odbiór.|Когда работа готова, открой заказ и подтверди приёмку.|Коли роботу завершено, відкрий замовлення та підтвердь приймання.|Open a job to confirm completion once the work is done.')}</p>`+btn('jobs','mine','','outline wide')
}
function gwStart(id){
 const roof=id.startsWith('D-'),j=(roof?plans():related()).find(x=>x.id===id);
 if(!j||!(roof?j.ordered:hasVisit(j))||j.purchase&&!j.purchase.received)return;
 const b=roof?RoofMasters[j.foreman]:j.booked,p=j.purchase;
 return {id,roof,name:b.name,service:roof?null:jobService(j),sample:j.sample,tap:p?p.n<2:j.sample===0,
  start:Math.max(gwNow(),mid((roof?j.arAt?arWorkday(j.arAt,1):j.at:b.at)||0))+(roof?14*dayMs:0),
  promised:gwTerms.includes(+b.warranty)?+b.warranty:0,
  months:gwTerms.includes(+b.warranty)?+b.warranty:roof?24:6,claims:[],
  quote:roof?zl(work(j)):b.cost,product:p?.product,total:roof?basket(j).gross:p?.total,
  overall:roof?bankGross(j):p&&b.price!=null?Math.round((b.price+p.total)*100)/100:null}
}
const gwTitle=(d,short=false)=>`<div class="gwTitle"><small>${esc(d.id)}${short?'':' · '+esc(d.name)}</small><strong>${esc(gwName(d))}</strong></div>`;
function gwEdit(d){
 dialog('gwPro',`<section class="connectForm">${gwTitle(d)}
 <label>${t('gwTerm')}<span class="select"><select id="gwMonths">${gwTerms.filter(m=>m>=d.promised).map(months=>`<option value="${months}" ${d.months===months?'selected':''}>${gwTerm({months})}</option>`).join('')}</select>${ic('down')}</span></label>
 ${d.promised?'<small>'+local('Minimum z oferty|Минимум по заявке|Мінімум за пропозицією|Agreed minimum')+' · '+gwTerm({months:d.promised})+'</small>':''}
 <label>${t('gwScope')}<textarea id="gwScope" maxlength="250" rows="2" required>${esc(gwScope(d))}</textarea></label>
 ${demoOnly()}${btn('gwCheck','next','go','primary wide')}</section>`)
}
function gwRows(d){
 const rows=[[t('gwPro'),d.name],[t('gwDate'),dateFmt(d.start,true)]];
 if(d.quote)rows.push([local('Wycena prac|Оценка работ|Оцінка робіт|Labour quote'),d.quote]);
 if((d.product||d.roof)&&Number.isFinite(d.total))rows.push([t('collectPrice'),zl(d.total)]);
 if(Number.isFinite(d.overall))rows.push([t('costRoof'),zl(d.overall)]);
 rows.push([t('gwScope'),gwScope(d)],[t('gwTerm'),gwTerm(d)]);
 if(d.months)rows.push([t('gwEnd'),dateFmt(gwEnd(d),true)]);
 const meta=d.documents||axRecord(d.id);
 if(meta.ref)rows.push([t('hpProof'),meta.ref]);
 if(meta.serial)rows.push([t(d.roof?'aqLot':'aqSerial'),meta.serial]);
 if(meta.hold)rows.push([t('axProtection'),avPayment(d.id)]);
 return rows
}
const gwLimit=()=>local('Gwarancja wykonawcy dotyczy prac. Prawa do reklamacji towaru pozostają bez zmian.|Гарантия мастера касается работы. Права на претензии по товару сохраняются.|Гарантія майстра стосується роботи. Права щодо товару зберігаються.|Workmanship cover is separate from product rights.');
const gwReply=()=>local('Sprawdzę usterkę na miejscu. Czy pasuje jutro o 10? |Осмотрю на месте. Удобно завтра в 10 утра?|Огляну на місці. Зручно завтра о 10 ранку?|Can I inspect the issue tomorrow at 10 am?');
const gwAllowed=d=>d.months&&!gwExpired(d)&&(!d.claims.length||d.claims.at(-1).status==='gwClose');
function gwShow(d,review=false){
 const last=d.claims.at(-1);
 let action=review?btn('gwSave','gwSave','check','primary wide')+btn('gwEdit','edit','edit','link wide'):
  gwAllowed(d)?btn('gwClaim','gwClaim','chat','primary wide'):
  last?.status==='gwOpen'?btn('gwReply','gwReply','chat','primary wide'):
  last?.status==='gwVisit'?btn('gwClose','gwClose','check','primary wide'):'';
 const lead=review?local('Po potwierdzeniu nie można zmienić wizyty.|После приёмки изменить визит нельзя.|Після приймання змінити візит не можна.|Acceptance locks this booking.'):d.months&&gwExpired(d)?t('gwExpired'):'';
 dialog(review?'gwClient':'gwProof',`<div class="gwSummary">${gwTitle(d,true)}${gwRows(d).map(([k,v])=>prefix(esc(k),esc(v))).join('')}
 <p class="fine">${lead} ${d.months?gwLimit():''}</p>${demoOnly()}
 ${d.claims.map((c,i)=>`<article><strong>#${i+1} · ${t(c.status)}</strong><small>${dateFmt(c.date,true)}</small><p>${esc(c.note)}</p>
 ${c.status==='gwOpen'?'':`<b>${esc(d.name)} · demo</b><p>${gwReply()}</p>`}</article>`).join('')}
 ${avReceipt(d,review)}${action}${review?'':btn('gwDownload','gwDownload','save','outline wide')}</div>`)
}
function gwDownload(d){
 const text=['WorkHub · DEMO',t('gwProof')+' · '+d.id,gwName(d),...gwRows(d).map(row=>row.join(' — ')),d.months?gwLimit():'',...d.claims.map((c,i)=>['#'+(i+1),dateFmt(c.date,true),t(c.status),c.note].join(' · '))].join('\r\n');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));
 a.download='WorkHub-'+d.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function warrantyAction(k,b){
 if(k==='warranties')return go(k);
 if(!k.startsWith('gw'))return false;
 const a=gwRecords();
 if(k.startsWith('gwBegin-')||k.startsWith('gwView-')){
  const id=k.slice(k.indexOf('-')+1);
  gwDraft=a[id]||gwStart(id);
  if(gwDraft)a[id]?gwShow(gwDraft):gwEdit(gwDraft);
  return
 }
 const d=gwDraft;
 if(!d)return;
 if(k==='gwEdit')return gwEdit(d);
 if(k==='gwCheck'){
  const field=$('gwScope');
  field.value=field.value.trim();
  if(!field.reportValidity())return;
  d.months=Number($('gwMonths').value);
  if(!gwTerms.includes(d.months)||d.months<d.promised)return gwEdit(gwDraft=gwStart(d.id));
  if(field.value!==gwScope(d))d.scope=field.value;
  return gwShow(d,true)
 }
 if(k==='gwSave'){
  if(a[d.id])return gwShow(gwDraft=a[d.id]);
  if(avLocked(d.id))return avOpen(d.id);
  const source=gwStart(d.id);
  if(!source||source.overall!==d.overall||source.name!==d.name||source.quote!==d.quote||source.total!==d.total||source.start!==d.start||source.product!==d.product)return closePanel();
  if(!gwTerms.includes(d.months)||d.months<source.promised)return gwEdit(gwDraft=source);
  const {ref,serial,hold}=axRecord(d.id);
  d.documents={ref,serial,hold};a[d.id]=d
 }else{
  const proof=a[d.id];
  if(!proof)return closePanel();
  const c=proof.claims.at(-1);
  if(k==='gwDownload')return gwDownload(proof);
  if(k==='gwClaim'&&gwAllowed(proof))return dialog('gwClaim',`<section class="connectForm">${gwTitle(proof)}
  <label>${local('Co się stało?|Что случилось?|Що сталося?|What happened?')}<textarea id="gwNote" maxlength="320" rows="3" required></textarea></label>
  ${demoOnly()}${btn('gwSend','gwSend','send','primary wide')}${btn('gwView-'+d.id,'back','','link wide')}</section>`);
  if(k==='gwSend'&&gwAllowed(proof)){
   const note=$('gwNote');note.value=note.value.trim();
   if(!note.reportValidity())return;
   proof.claims.push({status:'gwOpen',date:Math.max(gwNow(),proof.start),note:note.value})
  }else if(k==='gwReply'&&c?.status==='gwOpen')c.status='gwVisit';
  else if(k==='gwClose'&&c?.status==='gwVisit')c.status='gwClose';
  else return gwShow(gwDraft=proof)
 }
 if(writeLocal(gwKey,a)){
  stayHere();gwShow(gwDraft=a[d.id]);
  if(k!=='gwSave')$('panel').scrollTop=$('panel').scrollHeight
 }
}


// Local financing FAQ. Messages only live in this view, without a network call or storage.
Object.assign(texts,{
 bankChat:'Czat z bankiem|Чат с банком|Чат із банком|Bank chat',
 bcWork:'A co z robocizną?|А работа бригады?|А робота бригади?|Is labour covered?',
 bcRecipient:'Kto dostaje środki?|Кому придут деньги?|Хто отримає гроші?|Who gets the money?',
 bcCost:'Ile wyniesie rata?|Сколько в месяц?|Скільки на місяць?|Monthly payment?',
 bcRefusal:'Co jeśli bank odmówi?|А если откажут?|А якщо відмовлять?|What if declined?',
 bcAsk:'Pytanie o kredyt…|Вопрос о кредите…|Питання про кредит…|Ask about financing…',
 bcHint:'Demo · Pytanie nie trafi do banku.|Демо · Сообщения не уходят в банк.|Демо · Повідомлення не надходять до банку.|Demo · No messages go to a bank.'
});
function bankChatDemoRoof(){
 return {...freshRoof(),length:12,hip:1,clay:1,area:146,gutters:44,survey:true,crew:5,exampleLoan:true}
}
const bcPrompts=['bcWork','bcRecipient','bcCost','bcRefusal'];
function bcRoof(){
 const current=['payRoof','checkRoof','savedRoof'].includes(stack.at(-1))&&viaBank(project)&&project.survey;
 return {
  p:current?project:bankChatDemoRoof(),
  label:current?local('Twój kosztorys dachu|Твоя смета на крышу|Твій кошторис даху|Your roof estimate'):local('Przykład dla dachu|Пример для крыши|Приклад для даху|Roof example')
 }
}
function bankChat(){
 const {p,label}=bcRoof();
 return `<section id="bcLog" class="conversation" role="log" aria-label="${t('bankChat')}" tabindex="0">
 <div class="their"><strong class="line by">${ic('bankIcon')}${local('Automatyczne odpowiedzi|Автоответы о кредите|Автовідповіді про кредит|Automated loan FAQs')}</strong>${local('Jak sfinansować remont? Wybierz pytanie lub napisz własne. Pomiń dane osobowe.|Как оплатить ремонт в кредит? Выбери вопрос или напиши свой. Не вводи личные данные.|Як оплатити ремонт у кредит? Вибери запитання або напиши своє. Не вказуй особисті дані.|How does renovation financing work? Pick a question or ask your own. Leave out personal details.')}</div>
 <div class="bcQuote"><div>${house}<span>${label}<strong>${zl(bankGross(p))}</strong></span></div><div>${quoteLines(p)}</div></div>
 </section>
 <div class="bcChoices">${bcPrompts.map(k=>btn(k,k)).join('')}</div>
 <form class="compose" id="bcForm" autocomplete="off">
 <input type="text" id="bcMessage" enterkeyhint="send" maxlength="280" aria-label="${t('bcAsk')}" placeholder="${t('bcAsk')}" aria-describedby="bcHint">
 <button type="button" class="go" data-a="bcSend" aria-label="${t('send')}">${ic('send')}</button>
 </form><small id="bcHint">${t('bcHint')}</small>`
}
function bcIntent(question){
 const s=question.toLowerCase().replaceAll('ё','е').replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(/odmow|odrzuc|mniejsz|za malo|brakuje|nie przyzna|не одобр|не схвал|отказ|откаж|отклони|меньш|частич|не хват|відмо|менш|не вистач|частков|declin|reject|deni|refus|shortfall|partial|less than|not enough/.test(s))return 'bcRefusal';
 if(/przelew|kto (dost|plac|zapl)|na (czyje )?konto|do kogo|kiedy (plac|zapl)|wyplat|кому|на (чей |чии )?(счет|рахунок)|кто (плат|получ)|хто (плат|отрим)|перечисл|перевед|переказ|деньг|грош|когда плат|коли плат|who (pays|gets|receives)|account|disburs|transfer|where.*money|when.*pay/.test(s))return 'bcRecipient';
 if(/rrso|\bapr\b|ubezpiec|prowiz|страх|комис|коміс|эффектив|реальн.*ставк|fees?|insurance/.test(s))return 'bcRisk';
 if(/wczesn|nadplat|досроч|дострок|early|prepay/.test(s))return 'bcEarly';
 if(/(obejm|wlicz|включ|вход|покр|cover|includ).*(prac|robociz|ekip|dostaw|material|работ|робот|бригад|достав|матер|labou?r|crew|work|deliver)/.test(s))return 'bcWork';
 if(/rata|raty|rate|miesi|odset|koszt|oprocent|wklad|termin|сколько|скільки|срок|строк|месяц|місяц|платеж|платіж|процент|відсот|ставк|переплат|стоим|вартіст|взнос|внесок|monthly|how much|instal+ment|interest|cost|deposit|payment|term|%/.test(s))return 'bcCost';
 if(/dokument|zdolno|wniosek|otrzymac|przyzna|заяв|документ|одобр|схвал|подат|eligib|documents|apply|approval|qualif/.test(s))return 'bcApply';
 if(/robot|prac|robociz|ekip|dostaw|material|remont|finansow|fachow|включ|вход|работ|услуг|послуг|робот|мастер|майстр|бригад|достав|матер|ремонт|рассроч|розстроч|проект|проєкт|покры|покри|labou?r|crew|work|deliver|cover|project|renovat/.test(s))return 'bcWork';
 return 'bcUnknown'
}
function bcFigures(){
 const {p,label}=bcRoof(),s=loanOf(p),same=s.regular===s.last;
 const rate=p.annual.toLocaleString(codes[lang],{maximumFractionDigits:2});
 return `<strong>${label}</strong><small>${t('creditAmt')} · ${bankMoney(s.principal)}</small><small>${t('annualRate')} ${rate}% · ${s.months} ${monthLabel()}</small>
 <div class="bcNumbers">${prefix((same?s.months:s.months-1)+' ×',bankMoney(s.regular))}${same?'':prefix(t('lastDue'),bankMoney(s.last))}${prefix(t('financingCost'),bankMoney(s.interest))}${prefix(t('bankTotal'),bankMoney(s.total))}</div><small>${local('Stała stopa, bez prowizji i ubezpieczenia.|Ставка фиксированная, без комиссии и страховки.|Ставка фіксована, без комісії та страхування.|Fixed rate, no fees or insurance.')}</small>`;
}
function bcAnswer(key){
 switch(key){
  case 'bcWork':return local('Tak. Po pomiarach można ująć w jednym kredycie robociznę, materiały i dostawę. O kwocie decyduje bank. Raty sklepowe obejmują tylko zakupy w sklepie.|Да. После замера в один кредит можно включить работу бригады, материалы и доставку. Сумму утверждает банк. Рассрочка магазина покрывает только покупку в магазине.|Так. Після замірів в один кредит можна включити роботу бригади, матеріали й доставку. Суму затверджує банк. Розстрочка магазину покриває лише покупку в ньому.|Yes. After the survey, one loan can cover labour, materials and delivery, subject to bank approval. Shop instalments cover the shop order only.');
  case 'bcRecipient':return bankFlow(bcRoof().p);
  case 'bcCost':return bcFigures();
  case 'bcRefusal':return local('Po odmowie zamówienie jest wstrzymane. Jeśli bank proponuje mniej, wróć do kosztorysu i zmień zakres prac lub wkład własny. Sklep i ekipa poczekają na potwierdzenie.|При отказе заказ приостанавливается. Если банк предложил меньше, можно пересмотреть объём работ или свой взнос. До подтверждения магазин и бригада не получают заказ.|У разі відмови замовлення призупиняється. Якщо банк пропонує менше, можна змінити обсяг робіт або власний внесок. До підтвердження магазин і бригада не отримають замовлення.|If declined, the order stays on hold. For a smaller loan, review the scope or your own contribution. The shop and crew get no order until confirmation.');
  case 'bcRisk':return bankRisk();
  case 'bcApply':return local('Najpierw uzgodnij kosztorys po pomiarach. Bank określa wymagane dokumenty i ocenia zdolność kredytową. Tutaj możesz tylko sprawdzić przykładowe decyzje.|Сначала согласуй смету после замера. Банк определяет список документов и проверяет платёжеспособность. Здесь можно только посмотреть примеры решений.|Спершу погодь кошторис після замірів. Банк визначає перелік документів і перевіряє платоспроможність. Тут можна лише переглянути приклади рішень.|Agree the estimate after the survey. The bank sets document requirements and checks eligibility. This demo only simulates possible decisions.');
  case 'bcEarly':return local('Kalkulator pokazuje zwykły harmonogram. Zapytaj bank o koszt wcześniejszej spłaty i nowy harmonogram przed podpisaniem umowy.|Калькулятор показывает обычный график. До подписания договора уточни у банка стоимость досрочного погашения и новый график.|Калькулятор показує звичайний графік. До підписання договору уточни в банку вартість дострокового погашення й новий графік.|This calculator shows scheduled payments. Ask the bank about early repayment costs and the revised schedule before signing.');
  default:return local('Nie mam takiej odpowiedzi w demo. Wybierz poniżej temat o ratach, pracy ekipy, wypłacie lub odmowie.|В демо нет ответа на этот вопрос. Выбери ниже тему о платежах, работе бригады, выдаче денег или отказе.|У демо немає відповіді на це запитання. Вибери нижче тему про платежі, роботу бригади, виплату або відмову.|This demo covers monthly payments, labour, disbursement and declined loans. Pick a question below.')
 }
}
function bankChatAction(k,b){
 if(k!=='bcSend'&&!bcPrompts.includes(k))return false;
 const field=$('bcMessage'),log=$('bcLog');
 if(!field||!log)return;
 const typed=k==='bcSend',message=typed?field.value.trim():t(k);
 if(!message){field.focus();return}
 const topic=typed?bcIntent(message):k;
 // User text is always literal. Only localised, pre-defined answers contain markup.
 const ask=document.createElement('div'),answer=document.createElement('div');
 ask.className='their mine';ask.textContent=message;
 answer.className='their';answer.dataset.topic=topic;answer.innerHTML=bcAnswer(topic);
 log.append(ask,answer);
 if(typed)field.value='';
 log.scrollTop=log.scrollHeight;
}
document.addEventListener('submit',e=>{
 if(e.target.id==='bcForm'){e.preventDefault();bankChatAction('bcSend',e.submitter)}
});


// Each role has an entry point to a working part of the local demo.
Object.assign(icons,{
 colonnade:'M2 9 12 3 22 9H2ZM5 12v6m4.6-6v6m4.8-6v6m4.6-6v6M3 21h18M12 6h.01',
 facade:'M4 11v10h16V11M2 8l2-5h16l2 5v1a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0V8Zm5 0 1-5m4 5V3m5 5-1-5M8 21v-6h4v6m3-6h2',
 helmet:'M3 16v-1q0-7 6-9m6 0q6 2 6 9v1M10 12 9 4q3-1 6 0l-1 8M2 16h20v3q-10 3-20 0Z'
});
Object.assign(texts,{
 shop:'Sklep budowlany|Строительный магазин|Будівельний магазин|Building supplies',
 tapBuy:'Wybierz w sklepie|Выбрать в магазине|Вибрати в магазині|Shop for parts',
 tapSave:'Zamów w demo|Заказать в демо|Замовити в демо|Order in demo',
 tapPickup:'Potwierdź odbiór|Подтвердить получение|Підтвердити отримання|Confirm receipt',
 partnerInfo:'WorkHub AI dla Ciebie|Возможности WorkHub ИИ|Можливості WorkHub ШІ|WorkHub AI for you',
 gwInfo:'Jeśli fachowiec oferuje gwarancję, jej okres widać w ofercie. Po odbiorze warunki i potwierdzenie prac zostają w zleceniu.|Если мастер даёт гарантию, её срок виден в предложении. После приёмки условия и подтверждение работы сохраняются в заказе.|Якщо майстер дає гарантію, її строк видно в пропозиції. Після приймання умови й підтвердження робіт зберігаються в замовленні.|If a professional offers a warranty, the quote shows its duration. The terms and proof of work stay with the job after acceptance.',
 gwTeaser:'Gwarancja fachowca zapisuje się w zleceniu, jeśli jej udzielił.|Если мастер даёт гарантию, она сохраняется в заказе.|Якщо майстер дає гарантію, вона зберігається в замовленні.|When a pro offers a warranty, it stays with the job.',
 guidePlus:'Jak to opisać?|Как это объяснить?|Як це описати?|Help me describe it',
 toDraft:'Ułóż opis|Составить описание|Скласти опис|Build a description',
 partBank:'Bank|Банк|Банк|Bank',partShop:'Sklep|Магазин|Магазин|Store',partFirm:'Firmy|Компании|Компанії|Companies',
 partRide:'Transport|Перевозка|Перевезення|Delivery',partPro:'Fachowcy|Мастера|Майстри|Pros',partGig:'Dorób|Подработка|Підробіток|Side jobs',partClient:'Klienci|Клиенты|Клієнти|Clients',
 showLoan:'Oblicz ratę|Рассчитать платёж|Розрахувати платіж|Calculate payment',
 introLine:'Pokaż Amisowi problem. Pomoże opisać pracę, znaleźć fachowca i porównać ceny z dostawą.|Покажи Амису проблему. Он поможет составить заявку, найти мастера и сравнить цены с доставкой.|Покажи Амісу проблему. Він допоможе описати роботу, знайти майстра й порівняти ціни з доставкою.|Show Amis the problem. Describe the job together, find a pro and compare prices with delivery.'
});
const roleInfo={
  "bank": [
    "Jeden kosztorys do sfinansowania całego remontu|Одна смета для финансирования всего проекта|Один кошторис для фінансування всього проєкту|One estimate to finance the whole project",
    "Po pomiarach bank decyduje, czy sfinansować materiały, dostawę i robociznę.|После замера банк решает, одобрить ли финансирование материалов, доставки и работы бригады.|Після замірів банк вирішує, чи фінансувати матеріали, доставку й роботу бригади.|After the site survey, the bank decides whether to finance materials, delivery and labour.",
    "W pilotażu bank może sprawdzić, jaki odsetek klientów po otrzymaniu kosztorysu składa wniosek.|В пилотном проекте банк сможет измерить, какая доля клиентов после получения сметы подаёт заявку.|Під час пілоту банк зможе оцінити, яка частка клієнтів після отримання кошторису подає заявку.|A pilot could measure what percentage of customers apply for financing after receiving an estimate."
  ],
  "shop": [
    "Od listy fachowca do gotowego zamówienia|От списка мастера до готового заказа|Від списку майстра до готового замовлення|From a tradesperson’s list to a packed order",
    "Dzięki liście sprawdzonej przez fachowca sklep wie, jakie produkty i w jakiej ilości przygotować.|По проверенному мастером списку магазин видит, какие товары нужны и в каком количестве.|За перевіреним майстром списком магазин бачить, які товари потрібні й у якій кількості.|A list checked by the tradesperson tells the shop exactly which items and quantities to prepare.",
    "Sklep może przygotować zamówienie do odbioru przez fachowca lub zaproponować dostawę na miejsce.|Магазин может собрать заказ к приезду мастера или предложить доставку на объект.|Магазин може зібрати замовлення до приїзду майстра або запропонувати доставку на об’єкт.|The shop can prepare the order for the tradesperson to collect or offer on-site delivery."
  ],
  "firm": [
    "Zlecenia dla jednej ekipy lub całej firmy|Заказы для одной бригады или целой компании|Замовлення для однієї бригади чи цілої компанії|Jobs for one crew or a whole company",
    "Po rejestracji firma może przeglądać zlecenia i wybierać te, które pasują do specjalizacji ekip.|После регистрации компания может просматривать заявки и выбирать заказы по специализации бригад.|Після реєстрації компанія може переглядати заявки й вибирати замовлення за фахом бригад.|Once registered, a company can review requests and match jobs to each crew’s skills.",
    "Zakres prac i lokalizacja pomagają zaplanować oględziny i wypełnić luki w grafiku ekip.|По адресу и объёму работ проще спланировать осмотр и занять свободные дни бригады.|За адресою й обсягом робіт простіше спланувати огляд і заповнити вільні дні бригади.|Job location and scope help teams plan site visits and fill gaps in their schedules."
  ],
  "pro": [
    "Wstępna wycena jeszcze przed wyjazdem|Предварительная оценка ещё до выезда|Попередня оцінка ще до виїзду|Give a first estimate before travelling",
    "Zdjęcie i opis pomagają ocenić zakres pracy oraz ustalić, co trzeba zmierzyć na miejscu.|Фото и описание помогают оценить объём работы и понять, что нужно замерить на месте.|Фото й опис допомагають оцінити обсяг роботи та зрозуміти, що треба виміряти на місці.|Photos and a description help you estimate the work and decide what to measure on site.",
    "Zapisz warunki gwarancji przy zleceniu, żeby przy kolejnym zgłoszeniu łatwo sprawdzić ustalenia.|Сохрани условия гарантии в заказе, чтобы при повторном обращении быстро проверить договорённости.|Збережи умови гарантії в замовленні, щоб у разі повторного звернення швидко перевірити домовленості.|Save warranty terms with the job so you can check them if the customer calls again."
  ],
  "driver": [
    "Dobierz ładunek do trasy i pojazdu|Выбирай грузы под маршрут и машину|Вибирай вантажі під маршрут і авто|Find loads that fit your route and vehicle",
    "Przed podaniem ceny sprawdź oba adresy, wagę ładunku i warunki załadunku.|Прежде чем назвать цену, проверь оба адреса, вес груза и условия погрузки.|Перш ніж назвати ціну, перевір обидві адреси, вагу вантажу й умови завантаження.|Check both addresses, the weight and loading arrangements before quoting a price.",
    "Porównaj stawkę za kurs z kosztami paliwa i czasem potrzebnym na rozładunek.|Сравни оплату за рейс с расходами на топливо и учти время на разгрузку.|Порівняй оплату за рейс із витратами на пальне та врахуй час на розвантаження.|Weigh the delivery fee against fuel costs and the time you’ll spend unloading."
  ],
  "gig": [
    "Dorób w wolne popołudnie lub weekend|Подработка на свободный вечер или выходной|Підробіток на вільний вечір чи вихідний|Earn extra on evenings or weekends",
    "Wybierz dzień i porównaj dzielnicę, godzinę rozpoczęcia oraz zarobek za całą zmianę.|Выбери день и сравни район, время начала и заработок за всю смену.|Вибери день і порівняй район, час початку й заробіток за всю зміну.|Pick a day and compare locations, start times and earnings for the whole shift.",
    "Przykład z demo — sobotnia przeprowadzka, 5 godzin po 44 zł, razem 220 zł brutto.|Пример из демо — субботний переезд, 5 часов по 44 zł, всего 220 zł до вычетов.|Приклад із демо — суботній переїзд, 5 годин по 44 zł, разом 220 zł до вирахувань.|In the demo, Saturday’s moving shift pays 220 zł gross for 5 hours at 44 zł."
  ],
  "client": [
    "Poznaj pełny koszt przed rozpoczęciem prac|Узнай полную стоимость до начала работ|Дізнайся повну вартість до початку робіт|See the full cost before work starts",
    "Sprawdź opinie o fachowcach i porównaj koszt materiałów z odbiorem własnym lub dostawą.|Посмотри отзывы о мастерах и сравни стоимость материалов с самовывозом и доставкой.|Переглянь відгуки про майстрів і порівняй вартість матеріалів із самовивозом і доставкою.|Read tradespeople’s reviews and compare the cost of materials with collection or delivery.",
    "Jeśli usterka wróci, w zleceniu znajdziesz potwierdzenie wykonania prac i gwarancję fachowca.|Если поломка повторится, в заказе найдёшь подтверждение работы и гарантию мастера.|Якщо несправність повториться, у замовленні знайдеш підтвердження виконання робіт і гарантію майстра.|If the problem returns, the job record holds proof of completion and the tradesperson’s warranty."
  ],
  "amis": [
    "Opisz problem własnymi słowami, bez fachowych nazw|Опиши проблему своими словами, без специальных терминов|Опиши проблему своїми словами, без спеціальних термінів|Describe the problem in your own words",
    "Napisz „kapie pod zlewem”. Amis pomoże doprecyzować szczegóły i ułożyć opis dla fachowca.|Напиши «капает под мойкой». Амис поможет уточнить детали и составить заявку для мастера.|Напиши «капає під мийкою». Аміс допоможе уточнити деталі й скласти заявку для майстра.|Type “there’s a leak under my sink”. Amis helps clarify the details and draft a request.",
    "W demo zdjęcia z galerii otwierają gotowe przykłady. Do własnego zdjęcia dodaj krótki opis.|В демо фото из галереи открывают готовые примеры. К своему снимку добавь короткое описание.|У демо фото з галереї відкривають готові приклади. До власного знімка додай короткий опис.|Gallery photos open prepared examples in the demo. Add a short description to your own photo."
  ]
}
;
const roleMap={
 bank:['partBank','colonnade','loanExample','showLoan','bankChat','bankChat'],
 shop:['partShop','facade','tapStore','tapBuy','cargo','cargo'],
 firm:['partFirm','tower','firms','firms','registerBiz','registerNow'],
 driver:['partRide','freight','cargo','cargo','gigs','gigs'],
 pro:['partPro','helmet','leads','leads','warranties','warranties'],
 gig:['partGig','casework','gigs','gigs','cargo','cargo'],
 client:['partClient','people','album','pick','warranties','warranties'],
 amis:['assist','spark','assist','assist','album','album']
};
let selectedSide='';
// Small illustrated signs for the four roles, using the existing Amis artwork.
const partnerCopy={
 bank:'Wnioski z wyceną|Заявки со сметой|Заявки з кошторисом|Costed loan requests',
 shop:'Klienci od fachowców|Клиенты от мастеров|Клієнти від майстрів|Pro referrals',
 firm:'Zlecenia dla ekip|Заказы для бригад|Замовлення для бригад|Jobs for crews',
 driver:'Ładunki na trasie|Грузы по пути|Вантажі за маршрутом|Loads on your route'
};
let artNo=0;
function roleArt(id){
 const palette=({pro:'bank',gig:'shop',client:'firm',amis:'driver'})[id]||id;
 const tag='art'+(++artNo),u='url(#'+tag,base=u+'b)',rim=u+'r)',coin=u+'g)';
 const colors={bank:['#bfe9ff','#3a92fd','#184181'],shop:['#a5ffdf','#15c5af','#006761'],firm:['#f5daff','#a880ff','#54299b'],driver:['#ffdc8a','#ff8227','#ad4114']}[palette];
 const cat=(x,y,w,flip=false)=>`<image x="${x}" y="${y}" width="${w}" height="${w}" href="amis-wave.webp" ${flip?'transform="translate('+(2*x+w)+' 0) scale(-1 1)"':''}/>`;
 const box=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
 const path=(d,f)=>`<path d="${d}" fill="${f}"/>`;
 const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const metal=(x,y)=>dot(x,y+1,12,'#aa5c0b')+dot(x,y,12,coin)+dot(x,y,9,'#da7d07')+dot(x,y,7.7,coin)+path('M'+x+' '+(y-6)+'l4 6 -4 6 -4 -6z','#b86b0d');
 const wheel=x=>dot(x,66,10,'#091731')+dot(x,66,6.4,rim)+dot(x,66,3.6,'#36425c');
 const [a,b,c]=colors;
 let body='';
 if(id==='bank')body=cat(27,1,61)+
   path('M4 37 33 20 62 37V43H4Z',base)+path('M3 36 33 18 64 36 62 39 33 23 5 39Z',rim)+dot(33,32,4,coin)+
   box(9,42,48,25,0,c)+[10,23,36,49].map(x=>box(x,43,7,23,1,rim)+box(x-1,42,9,4,1,'#c4e4ff')).join('')+
   box(5,64,56,5,2,rim)+box(2,69,62,5,2,base)+metal(67,60)+metal(81,65);
 if(id==='shop')body=box(10,20,69,53,5,base)+box(15,29,59,39,3,c)+box(19,35,19,33,2,rim)+box(21,37,15,24,1,'#276384')+dot(32,52,1.6,'white')+
   cat(31,19,49)+box(38,58,40,6,2,rim)+box(38,63,40,9,1,base)+
   [0,1,2,3,4,5,6].map(i=>path('M'+(13+i*9)+' 8h9l'+(i-2)+' 16q0 12 -10 7q-2 -2 -2 -7Z',i%2?rim:base)).join('')+
   box(12,6,65,5,2,'#bbfff0')+box(67,53,22,21,2,coin)+path('M72 55q1 -19 12 -6l1 6h-3q-2 -12 -7 -3v3Z','#ffdfa6');
 if(id==='firm')body=box(4,22,30,47,2,base)+box(7,18,24,4,1,rim)+
  [31,43,55].map(y=>[8,20].map(x=>box(x,y,8,7,1,y===43&&x===8?coin:c)).join('')).join('')+
  cat(14,7,63,true)+path('M29 22Q30 4 51 4Q71 5 73 24Z',coin)+box(47,1,8,18,3,coin)+box(26,19,51,6,3,coin)+
  path('M48 50 68 36 88 50V72H48Z',base)+path('M43 49 68 31 94 49 90 55 68 39 46 55Z',rim)+box(64,54,10,18,1,c)+box(52,53,8,8,1,coin)+box(77,53,7,8,1,coin)+box(3,70,88,4,2,c);
 if(id==='driver')body=box(3,19,47,39,5,base)+box(7,23,39,31,3,'#fff0c4')+box(21,23,11,15,1,'#faaf43')+box(11,46,13,4,2,'#d18029')+
   box(49,28,37,33,6,c)+cat(37,4,52,true)+path('M46 46H83L93 53V65H45Z',base)+box(3,56,49,9,2,base)+box(51,49,10,3,1,'#8d3618')+box(84,55,8,5,2,'#fffbb9')+box(1,62,94,5,2,rim)+wheel(21)+wheel(72);
 if(id==='pro')body=cat(8,5,64)+path('M21 23Q22 4 43 4T65 24Z',coin)+box(40,1,8,17,3,coin)+box(18,20,51,6,3,coin)+
  path('M50 68 76 42Q74 24 90 27L82 35 88 40 96 34Q97 51 82 50L58 75Q49 77 50 68Z',rim)+dot(56,70,2,'#222');
 if(id==='gig')body=cat(4,2,65)+box(44,36,31,22,7,rim)+box(48,40,23,12,2,c)+box(28,46,61,29,5,base)+box(28,46,61,15,5,a)+box(54,55,9,10,2,coin)+metal(22,63);
 if(id==='client')body=cat(34,3,62,true)+path('M8 42 34 17 59 41V72H8Z',base)+path('M2 41 34 10 66 41 61 48 34 23 7 48Z',rim)+box(25,47,16,25,1,c)+box(12,46,9,12,1,coin)+dot(37,59,1.6,'white')+box(4,70,59,5,2,rim);
 if(id==='amis')body=cat(10,1,76)+path('M79 35Q79 50 95 51Q80 52 79 68Q78 52 63 51Q78 50 79 35M12 7Q12 16 21 17Q13 17 12 27Q11 17 2 17Q12 16 12 7',coin);

 return `<svg aria-hidden="true" class="roleArt" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 80" fill="none" stroke="none"><defs>${[['b',a,b,c],['r','#fff','#def2ff','#7296ca'],['g','#fff5a4','#ffbf30','#ef780c']].map(([key,x,y,z])=>`<linearGradient id="${tag+key}" x2="30%" y2="100%"><stop stop-color="${x}"/><stop offset=".58" stop-color="${y}"/><stop offset="1" stop-color="${z}"/></linearGradient>`).join('')}</defs><ellipse fill="#031126" opacity=".3" cx="48" cy="72" rx="41" ry="5"/>${body}</svg>`
}
const partnerKeys=(all=false)=>`<div class="partnerKeys${all?' compactRoles':' illustratedRoles'}">${Object.entries(roleMap).slice(0,all?8:4).map(([id,[k,ico]])=>`<button data-a="benefit-${id}" aria-pressed="${selectedSide===id}"><i>${roleArt(id)}</i><span>${t(k)}</span>${all?'':`<small>${local(partnerCopy[id])}</small>`}</button>`).join('')}</div>`;

const proofStrip=()=>`<button class="proofStrip" data-a="warranties">${ic('shield')}<span>${t('gwTeaser')}</span>${ic('right')}</button>`;
function partnerBenefit(id){
 selectedSide=id;
 const [key,ico,action,label,alt,other]=roleMap[id];
 document.querySelectorAll('.partnerKeys button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a==='benefit-'+id));
 const [title,...benefits]=roleInfo[id].map(local);
 if(['client','pro','firm'].includes(id))benefits.push(t('gwInfo'));
 if(id==='amis')benefits.push(t('whPrice'),t('whProof'));
 if(id==='shop')benefits.push(local('Link do konkretnego modelu prowadzi klienta prosto do koszyka. Sklep może mierzyć sprzedaż z poleceń i liczbę zwrotów.|Ссылка от мастера ведёт клиента к нужной модели. Магазин может отслеживать продажи по рекомендациям и долю возвратов.|Посилання від майстра веде до потрібної моделі. Магазин може відстежувати продажі за порадами та частку повернень.|The pro’s link takes customers to the exact model. The shop can track referral sales and returns.'));
 if(id==='bank')benefits.splice(1,0,local('Bank dociera do osób planujących zakup, które znają już koszt remontu i potrzebną kwotę.|Банк выходит на клиентов в момент покупки, когда они уже знают стоимость ремонта и нужную сумму кредита.|Банк знаходить клієнтів у момент купівлі, коли вони вже знають вартість ремонту й потрібну суму кредиту.|The bank reaches customers at purchase time, when they know their budget and how much they need to borrow.'));
 dialog('partnerInfo',partnerKeys(true)+`<article class="valueBox"><small>${ic(ico)}${t(id==='shop'?'shop':key)}</small><h3>${title}</h3>
 ${benefits.map(b=>`<p>${ic('check')}<span>${b}</span></p>`).join('')}</article>${btn(action,label,'go','primary wide')}${id==='pro'?btn('proVoice','proVoice','pvMic','outline wide'):id==='client'?btn('myHome','myHome','homePass','outline wide'):id==='amis'?btn('whHow','whHow','about','outline wide'):''}${id==='shop'?btn('demoRecommendation','suggestGoods','send','outline wide'):''}${btn(alt,other,'','outline wide')}${demoOnly()}`)
}
function gwBadge(o){
 return gwTerms.includes(o?.warranty)?`<span class="coverBadge">${ic('shield')} ${o.warranty?t('gwTerm')+' · '+gwTerm({months:o.warranty}):t('gwNone')}</span>`:''
}
const gwExplain=()=>`<div class="proofBox">${ic('shield')}<span>${t('gwInfo')}</span></div>`;
const partnerLinks=()=>`<div class="group">${jump('warranties','warranties','shield')}${jump('tapStore','shop','facade')}${jump('demoRecommendation','suggestGoods','send')}${jump('cargo','cargo','freight')}${jump('bankChat','bankChat','colonnade')}</div>`;
const helpChoices=[
 [0,'Wymienić baterię|Заменить смеситель|Замінити змішувач|Replace a tap'],
 [7,'Położyć płytki|Уложить плитку|Покласти плитку|Lay tiles'],
 [7,'Ułożyć podłogę|Уложить пол|Покласти підлогу|Install flooring'],
 [1,'Złożyć mebel|Собрать мебель|Зібрати меблі|Assemble furniture'],
 [7,'Ocenić usterkę na miejscu|Определить причину на месте|Визначити причину на місці|Inspect the issue on site']
];
function guidePlus(){
 dialog('guidePlus',`<div class="connectForm">
 ${preview(task)}${selectField('helpNeed',local('Co chcesz zrobić?|Что нужно сделать?|Що потрібно зробити?|What needs doing?'),helpChoices.map(([,s],i)=>option(i,local(s),task.photo?4:0)).join(''))}
 <label>${local('Gdzie i ile? Np. kuchnia, 6 m²|Где и сколько? Например, кухня, 6 м²|Де й скільки? Наприклад, кухня, 6 м²|Where and how much? E.g. kitchen, 6 m²')}<input id="helpArea" maxlength="140" value="${esc(task.note)}"></label>
 ${selectField('helpGoods',t('goodsRoof'),['Proszę doradzić i wycenić materiały osobno.|Помогите подобрать материалы и посчитайте их отдельно.|Допоможіть вибрати матеріали й порахуйте їх окремо.|Please recommend and quote materials separately.','Mam już materiały.|Материалы уже есть.|Матеріали вже є.|I already have the materials.'].map((s,i)=>option(i,local(s),0)).join(''))}
 ${btn('toDraft','toDraft','spark','primary wide')}</div>`)
}
function makeDescription(){
 delete task.route;delete task.resultId;
 const [kind,s]=helpChoices[+$('helpNeed').value];
 task.kind=kind;task.body=[local(s),$('helpArea').value.trim()].filter(Boolean).join(' · ');
 task.details=$('helpGoods').selectedOptions[0].text;task.note='';delete task.text;delete task.sample;
 go('review')
}


const supply=[
 ['Bateria kuchenna|Кухонный смеситель|Кухонний змішувач|Kitchen tap','Luna K1',[249,239]],
 ['Bateria umywalkowa|Смеситель для раковины|Змішувач для умивальника|Basin tap','Vela S2',[179,209]],
 ['Zestaw uszczelek|Набор прокладок|Набір прокладок|Seal kit','U12',[15,12]],
 ['Syfon zlewu|Сифон для мойки|Сифон для мийки|Sink trap','S40',[45,49]]
];
const stockist=i=>['Aqua Punkt','Dom i Woda'][i],depot=i=>i?'ul. Hetmańska 90':'ul. Produkcyjna 84';
const destination=['ul. Lipowa 14','ul. Kawaleryjska 40','ul. Wasilkowska 34'];
const contactBox=(i,roof=false)=>`<div class="outlet">${depot(i)}, Białystok<br>${i?'Ola · +48 ••• ••• 046':'Maja · +48 ••• ••• 012'}<br>${(roof?['belka','dach']:['aqua','woda'])[i]}@workhub.example · ${t('example')}</div>`;
const goodsName=n=>local(supply[n][0])+' · '+supply[n][1];
const supplyTypes=()=>supply.map((x,n)=>goodsName(n));
let tapDraft;
const shipChoices=(i,to)=>{
 const quotes=freightQuotes(0,i?2:0,to);
 return [
 [local('Odbiór osobisty|Самовывоз|Самовивіз|Collect yourself'),0,local('Po potwierdzeniu sklepu|После подтверждения магазина|Після підтвердження магазину|Once the store confirms')],
 [local('Odbierze fachowiec|Заберёт мастер|Забере майстер|Pro pickup'),35,local('Razem z wizytą po uzgodnieniu|По согласованию, к визиту|За погодженням, до візиту|By agreement at the visit')],
 [local('Dostawa sklepu|Доставка магазина|Доставка магазину|Store delivery'),i?39:29,local('1–2 dni robocze|1–2 рабочих дня|1–2 робочі дні|1–2 working days')],
 ...quotes.map(q=>[q.detail+' · '+q.name.split(' · ')[0],q.price,q.slot])
 ]
};
const priceTap=({n,i,via,to})=>{
 const [mode,fee,when]=shipChoices(i,to)[via],price=supply[n][2][i];
 return {mode,fee,price,total:fee+price,when}
};
function tapOpen(j,n,i){
 if(j&&(hasProof(j.id)||j.purchase?.received))return;
 tapDraft={id:j?.id||'',n:j?preferredPart(j):0,i:0,via:0,to:1,...(j?.suggestion?{n:j.suggestion.n,i:j.suggestion.i}:{}),...j?.purchase,...(n==null?{}:{n,i})};
 go('shop')
}
const tapTarget=to=>destination[[1,3,4].indexOf(to)];
const labourSum=(o,goods)=>{
 if(!o)return '';
 const range=o.range||o.price!=null&&[o.price,o.price]||(/^(\d+)–(\d+) zł$/.exec(o.cost||'')?.slice(1).map(Number));
 if(!range)return '';
 const [lo,hi]=range;
 return `<div class="sumTap"><small>${local('Z robocizną|Вместе с работой|Разом з роботою|Including labour')} · ${esc(o.name)}</small><strong>${lo===hi?zl(hi+goods):band(lo+goods,hi+goods)}</strong></div>`
};
function shop(){
 const a=tapDraft,{id,n,i,via,to}=a,m=priceTap(a),j=related().find(r=>r.id===id);
 const ship=shipChoices(i,to),low=Math.min(...[0,1].map(k=>priceTap({...a,i:k}).total));
 return `<div class="tapHead">${n<4?'<img src="job-0.webp?v=62" alt="">':iconTile(5)}<div><small>Białystok · ${id||t('example')}</small><h2>${t('tapBuy')}</h2></div></div>
 <p class="fine">${n>=4?t('recHint'):local('Przed zakupem potwierdź z fachowcem rozmiar i model. Czasem wystarczy nowa uszczelka.|До покупки сверь размер и модель с мастером. Иногда достаточно заменить прокладку.|Перед купівлею звір розмір і модель з майстром. Іноді досить замінити прокладку.|Confirm the size and model with the pro first. You might only need a seal.')}</p>
 <div class="connectForm">${selectField('tapPart',t('goodsRoof'),itemChoices(j,n))}</div>
 <small class="specLine">${local(specs[n])}</small>
 <div class="duoTap">${[0,1].map(k=>{
 const x=priceTap({...a,i:k});
 return `<button data-a="outlet-${k}" aria-pressed="${k===i}"><b>${stockist(k)}</b><small>${depot(k)}</small><strong>${zl(x.total)}</strong><small>${zl(x.price)} + ${zl(x.fee)}</small><small>${x.total===low?local('Najtaniej|Выгоднее|Вигідніше|Lowest total'):'+'+zl(x.total-low)}</small></button>`
 }).join('')}</div>
 <details class="paper tapDetails"><summary>${local('Kontakt i odbiór|Контакты и выдача|Контакти й видача|Contact and collection')}</summary>${contactBox(i)}
 ${local('Przygotowanie|Сборка заказа|Збирання замовлення|Preparation')} · ${i?'45':'30'} min</details>
 <div class="connectForm">${selectField('tapTo',local('Adres dostawy w demo|Адрес доставки в демо|Адреса доставки в демо|Demo destination'),destination.map((x,k)=>option([1,3,4][k],x,to)).join(''))}</div>
 <section class="paper wayList">${ship.map(([name,fee,when],k)=>`<button data-a="deliver-${k}" aria-pressed="${via===k}"><span><b>${name}</b><small>${when}</small></span><strong>${zl(fee)}</strong></button>`).join('')}</section>
 <section class="paper bidCard">${prefix(goodsName(n),zl(m.price))}${prefix(m.mode,zl(m.fee))}
 <div class="sumTap"><small>${t('collectPrice')}</small><strong>${zl(m.total)}</strong></div>
 ${j&&hasVisit(j)?labourSum(j.booked,m.total):`<small>${local('Szacunek z montażem|Ориентир с установкой|Орієнтир із монтажем|Estimates with installation')}</small>${matchSet(j||{service:n<4?0:5}).map(o=>labourSum(o,m.total)).join('')}`}</section>
 <p class="fine">${id?'':local('Powstanie zlecenie montażu. Wybór fachowca w kolejnym kroku.|Создадим заявку на установку. Мастера выберешь на следующем шаге.|Створимо заявку на монтаж. Майстра обереш на наступному кроці.|An installation request will be created. Choose a pro next.')}</p>
 ${demoOnly()}${btn('savePart','tapSave','check','primary wide')}${btn('back','back','','link wide')}`
}
function tapSave(){
 const {n,i,via,to,id}=tapDraft, book=loadBook();
 let j=book.records.find(x=>x.id===id);
 if(id&&(!j||hasProof(id)||j.purchase?.received))return back();
 if(!j){
 j={id:nextShopID(book),category:n<4?0:3,type:'one',photos:[],sample:n===0||n===1?0:null,service:n<4?0:5,district:'',createdAt:Date.now(),fromShop:true};
 book.records.push(j)
 }
 const {fee,price,total,when,mode}=priceTap(tapDraft);
 j.purchase={product:goodsName(n),n,i,via,to,fee,price,total,mode,when,received:false};
 if(j.fromShop){
 j.address=t('place')+', '+tapTarget(to);
 j.description=local('Montaż|Установка|Встановлення|Installation')+' · '+goodsName(n)+'. '+t('gwTerm')+'?';
 }
 book.activeId=j.id;
 if(!writeLocal(RECORDS,book))return;
 focusOrder=j.id;
 if(!id||stack.at(-1)!=='matches'){stack=['home','jobs'];page='matches';return render()}
 back()
}
const delivered=p=>p.received?local('Odebrano|Получено|Отримано|Received'):local('Zarezerwowano|Зарезервировано|Зарезервовано|Reserved');
function purchaseBox(j,readonly=false){
 if(![0,5].includes(jobService(j)))return '';
 const x=j.purchase;
 if(!x)return readonly||hasProof(j.id)||j.suggestion?'':btn('askGoods','askGoods','chat','outline wide')+btn('shopJob','tapBuy','facade','outline wide');
 const {via,i,to,n,price,fee,total}=x,waiting=via===1&&!hasVisit(j);
 return `<div class="paper tapReceipt"><b>${goodsName(n)} · ${zl(total)}</b>
 <small>${stockist(i)} · ${delivered(x)}<br>${shipChoices(i,to)[via][0]} · ${zl(price)} + ${zl(fee)}</small>
 ${!readonly&&hasVisit(j)?labourSum(j.booked,total):''}
 <details><summary>${local('Odbiór i kontakt|Получение и связь|Отримання і зв’язок|Collection & contact')}</summary>${contactBox(i)}
 ${via?`<small>→ ${tapTarget(to)} · ${({1:'Jan · +48 ••• ••• 029',3:'Adam · +48 ••• ••• 063',4:'Piotr · +48 ••• ••• 080'})[to]}</small>`:''}
 <small>${esc(via===1&&hasVisit(j)?j.booked.name+' · '+j.booked.slot:x.when)}</small>
 <small>${local('Sklep kompletuje paczkę. Po potwierdzeniu gotowości można odebrać ją po numerze zlecenia.|Магазин соберёт заказ. После подтверждения готовности его можно забрать по номеру заявки.|Магазин збере замовлення. Після підтвердження готовності його можна забрати за номером заявки.|The shop packs the order. Collect it with the job number once ready.')}</small></details>
 ${readonly||x.received||hasProof(j.id)?'':`<div class="tapActions">${buttonLine('shopJob',local('Zmień|Изменить|Змінити|Change'),'edit')}${waiting?'':buttonLine('tapPickup',t('tapPickup'),'check')}</div>${waiting?`<small>${local('Najpierw wybierz fachowca i termin.|Сначала выбери мастера и дату визита.|Спершу обери майстра й дату візиту.|Choose a pro and time first.')}</small>`:''}`}</div>`
}
document.addEventListener('change',e=>{
 if(page!=='shop'||!['tapPart','tapTo'].includes(e.target.id))return;
 tapDraft[e.target.id==='tapPart'?'n':'to']=+e.target.value;stayHere()
});
function plusAction(k,b){
 if(k.startsWith('benefit-'))return partnerBenefit(k.slice(8));
 if(k==='benefits')return partnerBenefit(selectedSide||'client');
 if(k==='guidePlus')return guidePlus();
 if(k==='toDraft')return makeDescription();
 if(k==='bankChat'&&page==='payRoof'&&!readLoan(true))return;
 if(k==='bankChat'||k==='cargo')return go(k);
 if(k==='tapStore')return page==='thread'||page==='compare'?tapOpen(null,1,0):tapOpen();
 if(k==='shopJob')return tapOpen(findRecord());
 if(k.startsWith('outlet-')||k.startsWith('deliver-')){
  tapDraft[k.startsWith('outlet-')?'i':'via']=+k.split('-')[1];return stayHere()
 }
 if(k==='savePart')return tapSave();
 if(k==='tapPickup'){
  const book=loadBook(),j=book.records.find(x=>x.id===focusOrder);
  if(!j?.purchase||hasProof(j.id)||j.purchase.via===1&&!hasVisit(j))return;
  j.purchase.received=true;
  if(writeLocal(RECORDS,book))stayHere();
  return
 }
 return false
}


// Recommendations point to a public product and store. No job or personal data in these URLs.
Object.assign(texts,{
 suggestGoods:'Poleć produkt|Рекомендовать товар|Порадити товар|Recommend a product',
 askGoods:'Poproś o dobór|Попросить подобрать|Попросити підібрати|Ask a pro to choose',
 sendGoods:'Wyślij link klientowi|Отправить ссылку клиенту|Надіслати посилання клієнту|Send link to client',
 fromPro:'Polecenie fachowca|Рекомендация мастера|Порада майстра|Pro recommendation',
 adviseShop:'Sklep i zakup|Выбор и покупка|Вибір і купівля|Shop and compare',
 whyGoods:'Dlaczego ten produkt?|Почему эта модель?|Чому ця модель?|Why this product?',
 recHint:'Sprawdź wymiary przed zakupem. Link nie tworzy zamówienia.|Перед покупкой сверь размеры. Открытие ссылки ничего не заказывает.|Перед купівлею звір розміри. Відкриття посилання не створює замовлення.|Check the dimensions before buying. Opening a link does not place an order.',
 collectPrice:'Produkt i odbiór|Товар и получение|Товар і отримання|Item and collection'
});
supply.push(
 ['Wąż do pralki|Шланг для стиральной машины|Шланг для пральної машини|Washing machine hose','Flex W15',[59,55]],
 ['Filtr do okapu|Фильтр для вытяжки|Фільтр для витяжки|Hood filter','Carbon C20',[79,89]]
);
const specs=[
 'Wysoka wylewka, 1 otwór Ø35 mm, ⅜″|Высокий излив, 1 отверстие Ø35 мм, ⅜″|Високий вилив, 1 отвір Ø35 мм, ⅜″|High spout, 1 hole Ø35 mm, ⅜″',
 'Niska wylewka, 1 otwór Ø32 mm, ⅜″|Низкий излив, 1 отверстие Ø32 мм, ⅜″|Низький вилив, 1 отвір Ø32 мм, ⅜″|Low spout, 1 hole Ø32 mm, ⅜″',
 'Uszczelka Ø12 mm, 4 szt.|Прокладка Ø12 мм, 4 шт.|Прокладка Ø12 мм, 4 шт.|Ø12 mm seals, pack of 4',
 'Odpływ Ø40 mm|Выпуск Ø40 мм|Випуск Ø40 мм|Ø40 mm outlet',
 'Dopływ wody 1,5 m, ¾″|Подача воды, 1,5 м, ¾″|Подача води, 1,5 м, ¾″|Water inlet, 1.5 m, ¾″',
 'Wkład węglowy Ø20 cm|Угольный фильтр Ø20 см|Вугільний фільтр Ø20 см|Carbon insert Ø20 cm'
];
const canRecommend=j=>j&&!j.demo&&[0,5].includes(jobService(j))&&!hasProof(j.id)&&!j.purchase?.received;
const preferredPart=j=>jobService(j)===5?4:[3,7].includes(j.sample)?3:0;
const itemChoices=(j,n)=>supplyTypes().map((s,k)=>j&&(k>=4)!==(jobService(j)===5)?'':option(k,s,n)).join('');
const stockID=n=>supply[n][1].split(' ').at(-1);
const itemLink=(n,i)=>'?lang='+codes[lang]+'&screen=shop&sku='+stockID(n)+'&store='+i;
const productPreview=(n,i)=>`<div class="spec"><strong>${goodsName(n)}</strong><small>${local(specs[n])}</small><b>${stockist(i)} · ${zl(supply[n][2][i])}</b></div>`;
const chooseGoods=j=>canRecommend(j)?btn('recommend-'+j.id,'suggestGoods','facade','outline wide'):'';
function advice(j){
 if(!j||hasProof(j.id)||j.purchase?.received)return '';
 const rec=j.suggestion;
 if(!rec||!supply[rec.n])return '';
 const {n,i,name,note}=rec;
 return `<section class="paper recBox"><small>${ic('chat')}${t('fromPro')} · ${esc(name)} · ${j.id}</small>
 ${productPreview(n,i)}${note?`<p>${esc(note)}</p>`:''}
 ${j.purchase?.received?'':`<div class="buyLinks">${[i,1-i].map(store=>`<a href="${esc(itemLink(n,store))}" data-a="product-${j.id}-${store}">${stockist(store)} · ${zl(supply[n][2][store])} ${ic('go')}</a>`).join('')}</div>`}
 <small>${t('recHint')}</small></section>`
}
let recommending;
const nextShopID=book=>'WH-'+String(1+book.records.reduce((v,j)=>Math.max(v,+j.id.slice(3)||0),0)).padStart(3,'0');
function demoRecommendation(){
 const j={id:nextShopID(loadBook()),demoLink:true,category:0,service:0,sample:0,photos:[],type:'one',address:t('place'),district:'',createdAt:Date.now(),description:t('gwTap'),pro:{name:'Adam K.',price:175,warranty:6}};
 suggest(j)
}
function suggest(j){
 if(!canRecommend(j))return;
 const o=hasVisit(j)?j.booked:j.demoLink?j.pro:j[bidRole()];
 if(!o)return;
 const n=j.suggestion?.n??(j.demoLink?1:preferredPart(j)),i=j.suggestion?.i??(j.demoLink?1:0);
 recommending={id:j.id,name:o.name,demo:j.demoLink?j:null};
 dialog('suggestGoods',`<div class="connectForm"><b>${esc(o.name)} · ${j.id}</b>
 ${selectField('recPart',t('goodsRoof'),itemChoices(j,n))}
 ${selectField('recStore',t('shop'),[0,1].map(k=>option(k,stockist(k),i)).join(''))}
 <div id="recPreview">${productPreview(n,i)}</div>
 <label>${t('whyGoods')}<textarea rows="2" maxlength="200" id="recNote" style="min-height:6em">${esc(j.suggestion?.note||(j.demoLink?local('Niska wylewka pasuje do małej umywalki. Sprawdźmy średnicę otworu przed zakupem.|Низкий излив подойдёт для небольшой раковины. Перед покупкой проверим диаметр отверстия.|Низький вилив підійде для невеликої раковини. Перед купівлею перевіримо діаметр отвору.|A low spout suits a small basin. Let’s check the hole diameter before ordering.'):''))}</textarea></label>
 ${demoOnly()}${btn('sendGoods','sendGoods','send','primary wide')}</div>`)
}
document.addEventListener('change',e=>{
 if(e.target.id==='recPart')$('recNote').value='';
 if(['recStore','recPart'].includes(e.target.id))$('recPreview').innerHTML=productPreview(+$('recPart').value,+$('recStore').value)
});
function sendGoods(){
 const book=loadBook();
 let j=book.records.find(x=>x.id===recommending.id);
 if(recommending.demo){
  j={...recommending.demo,id:nextShopID(book)};
  delete j.demoLink;
  book.records.push(j);
  book.activeId=j.id
 }
 if(!canRecommend(j))return closePanel();
 j.suggestion={name:recommending.name,n:+$('recPart').value,i:+$('recStore').value,note:$('recNote').value.trim()};
 if(!writeLocal(RECORDS,book))return;
 closePanel();render();
 dialog('fromPro',advice(j)+btn('buyer-'+j.id,'viewAsClient','go','primary wide'))
}
function suggestAction(k){
 if(k==='demoRecommendation')return demoRecommendation();
 if(k.startsWith('recommend-'))return suggest(related().find(j=>j.id===k.slice(10)));
 if(k==='sendGoods')return sendGoods();
 if(k==='askGoods'){
  const book=loadBook(),j=book.records.find(x=>x.id===focusOrder);
  if(!canRecommend(j))return;
  const n=preferredPart(j),o=hasVisit(j)?j.booked:matchSet(j)[0];
  j.suggestion={n,i:0,name:o.name,note:local('To przykładowy model. Prześlij zdjęcie przyłącza i wymiary, zanim go zamówisz.|Это пример модели. Пришли фото подключения и размеры, чтобы проверить совместимость до покупки.|Це приклад моделі. Надішли фото з’єднання й розміри для перевірки сумісності до купівлі.|Here is a sample model. Please send a photo of the connection and measurements to check compatibility before buying.')};
  if(writeLocal(RECORDS,book)){render();dialog('fromPro',advice(j)+demoOnly())}
  return
 }
 if(k.startsWith('product-')){
  const [,id,i]=/^product-(WH-\d+)-([01])$/.exec(k)||[];
  const j=related().find(r=>r.id===id);
  if(!canRecommend(j)||!j.suggestion)return;
  focusOrder=id;return tapOpen(j,j.suggestion.n,+i)
 }
 return false
}


// Amis workspace. All transactions, fulfilment and approvals are browser-local demos.
Object.assign(texts,{
 tapCheck:'Kontrola zakupu|Проверка покупки|Перевірка покупки|Purchase check',
 axTap:'Bateria|Смеситель|Змішувач|Tap',
 axRoof:'Dach|Крыша|Дах|Roof',
 axQuotes:'Wyceny|Сметы|Кошториси|Quotes',
 axPro:'Fachowiec|Мастеру|Майстру|Pro tools',
 axCheck:'Sprawdź towar|Проверить товар|Перевірити товар|Check the item',
 roofPilot:'Transport na budowę|Доставка на объект|Доставка на об’єкт|Site delivery',
 inspectOrder:'Kontrola prac|Проверка работ|Перевірка робіт|Work check',
 axHelp:'Potrzebuję pomocy|Нужна помощь|Потрібна допомога|I need help',
 axSum:'Razem|Всего|Усього|Total',
 axProtection:'Rozliczenie|Расчёт за работу|Оплата роботи|Work payment',
 axStep:'Kolejny krok|Следующий шаг|Наступний крок|Next step',
 axPic:'Dodaj zdjęcie|Добавить фото|Додати фото|Add photo',
 axReceive:'Odbiór i gwarancja|Приёмка и гарантия|Приймання й гарантія|Sign-off and warranty',
 axCost:'Porównaj wyceny|Сравнить сметы|Порівняти кошториси|Compare quotes',
 axDiscuss:'Wyjaśnij różnicę|Уточнить расхождение|Уточнити розбіжність|Query the difference',
 axTools:'Narzędzia Amisa|Инструменты Амиса|Інструменти Аміса|Amis tools',
 axStart:'Sprawdź z Amisem|Проверить с Амисом|Перевірити з Амісом|Check with Amis',
 axRec:'Otwórz zalecenie|Открыть рекомендацию|Відкрити рекомендацію|View recommendation',
 axPause:'Do wyjaśnienia|Нужно уточнить|Треба уточнити|Needs review',
 axAnswer:'Odpowiedź w demo|Ответ в демо|Відповідь у демо|Demo reply',
 axConfirm:'Potwierdzam|Подтверждаю|Підтверджую|I confirm'
});
Object.assign(icons,{
 axDoc:'M5 3h9l5 5v13H5zM14 3v6h5M8 12h4m-4 4h2m3 1 1.5 1.5L17 15',
 axScan:'M3 8V4a1 1 0 0 1 1-1h4m8 0h4a1 1 0 0 1 1 1v4M3 16v4a1 1 0 0 0 1 1h4m8 0h4a1 1 0 0 0 1-1v-4M6 8v8m4-8v8m3-8v8m5-8v8',
 axHold:'M6 10H4v11h16V10H6zm1 0V7a5 5 0 0 1 10 0v3M12 14v3',
 axFlag:'M12 4 2 21h20L12 4zm0 6v4m0 3h.01'
});
const axFaucet=`<svg class="axFaucet" aria-hidden="true" viewBox="0 0 108 102"><defs><linearGradient id="axSteel" x2="1" y2=".05"><stop stop-color="#53698a"/><stop offset=".28" stop-color="#e5f9ff"/><stop offset=".44" stop-color="#aacce7"/><stop offset=".7" stop-color="#6d8aa6"/><stop offset="1" stop-color="#d5f5ff"/></linearGradient></defs>
 <ellipse cx="54" cy="90" rx="44" ry="6" fill="#020f20" opacity=".36"/><g stroke="#142d50" stroke-width="2"><rect x="62" y="48" width="23" height="41" rx="5" fill="url(#axSteel)"/><rect x="58" y="85" width="31" height="6" rx="2" fill="url(#axSteel)"/><path d="M20 49V37a27 27 0 0 1 54 0v16" stroke="#273755" stroke-width="16" fill="none"/><path d="M20 49V37a27 27 0 0 1 54 0v16" stroke="url(#axSteel)" stroke-width="13" fill="none"/><path d="M16 45v-8a30 30 0 0 1 59-8" stroke="#f2fdff" stroke-width="2.8" fill="none"/><rect x="11" y="43" width="18" height="9" rx="2" fill="url(#axSteel)"/><path d="M74 65h19v8H74z" fill="#a4bed8"/><rect x="90" y="46" width="7" height="29" rx="3" fill="#d7f5ff"/></g>
 <path d="M20 57c-3 7-9 12-9 17a9 9 0 0 0 18 0c0-5-6-10-9-17" fill="#48cbff"/><path d="M15 74q0 4 4 5" stroke="#dcfaff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
const axBtn=(k,txt,icon='',cls='outline')=>`<button class="${cls} wide" data-a="${k}">${icon?ic(icon):''}${txt}</button>`;
const axTip=(txt,warn=false)=>`<div class="axTip${warn?' axWarn':''}"><img src="amis-wave.webp" alt="Amis"><span>${txt}</span></div>`;
const axLaunch=()=>`<div class="axLaunch"><button data-a="axTry" class="axShort">${axFaucet}<span><strong>${t('axTap')}</strong><small>${local('Model i cena|Модель и цена|Модель і ціна|Model & price')}</small></span></button>
 <button data-a="roofStart" class="axShort">${house}<span><strong>${t('axRoof')}</strong><small>${local('Od pomiaru|От замера|Від заміру|From survey')}</small></span></button></div>`;
const axTools=()=>`<div class="axTools">${[['myHome','myHome','homePass'],['qxOpen0','axQuotes','axDoc'],['proVoice','axPro','pvMic']].map(([k,title,i])=>`<button data-a="${k}">${ic(i)}${t(title)}</button>`).join('')}</div>`;
const axJumps=()=>`<div class="group">${jump('axTry','tapCheck','axScan')}${jump('axPilot','roofPilot','freight')}${jump('myHome','myHome','homePass')}${jump('qxOpen0','axCost','axDoc')}${jump('proVoice','proVoice','pvMic')}</div>`;
const axMeta=()=>`<p class="axMeta">${ic('about')}${local('Demo lokalne. Bez przelewów i wysyłki.|Демо в браузере. Без переводов и отправки.|Демо у браузері. Без переказів і надсилання.|Local demo. No payments or messages sent.')}</p>`;
const axObj=id=>id?.startsWith('D-')?plans().find(j=>j.id===id):related().find(j=>j.id===id);
const axSaved='wh-review-2';
const axRecord=id=>readLocal(axSaved)[id]||{};
function axUpdate(id,patch){
 const set=readLocal(axSaved);
 set[id]={...set[id],...patch};
 return writeLocal(axSaved,set)
}
function axTime(msg){
 return new Date().toLocaleString(codes[lang],{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' · '+msg
}
function axLabel(k,txt,sub,icon='axDoc'){
 return `<button data-a="${k}" class="axLabel paper">${ic(icon)}<span><b>${txt}</b>${sub?`<small>${sub}</small>`:''}</span>${ic('right')}</button>`
}
const axGrid=(m,buttons)=>`<div class="axGrid">${buttons.map(([key,title])=>`<button data-a="${key}" aria-pressed="${m===key}">${title}</button>`).join('')}</div>`;
const axNote=(a,b)=>`<div class="axPair"><span>${a}</span><b>${b}</b></div>`;
const axMoney=(v)=>Math.round(100*v)/100;
const axLog=(s,txt)=>[...(s.log||[]).slice(-15),axTime(txt)];
const axHistory=(s)=>s.log?.length?`<details class="axTrail paper"><summary>${t('history')} · ${s.log.length}</summary>${s.log.map(m=>`<p>${esc(m)}</p>`).join('')}</details>`:'';
// Restrict user pictures to small, local previews. Automatic label detection depends on browser support.
function axPhoto(id,label,src){
 return `<label class="axPhoto" for="${id}">${src?`<img alt="" src="${esc(src)}">`:ic('camera')}${label}<input id="${id}" type="file" accept="image/*"></label>`
}
async function axReadPic(file,detect=false){
 if(!file||!file.type.startsWith('image/')||file.size>12*1024*1024)throw Error();
 const bmp=await createImageBitmap(file);
 let raw='';
 try{
  if(detect&&window.BarcodeDetector){
   try{raw=(await new BarcodeDetector().detect(bmp))[0]?.rawValue||''}catch{}
  }
  if(detect&&!raw&&window.TextDetector){
   try{raw=(await new TextDetector().detect(bmp)).map(x=>x.rawValue).join(' ')}catch{}
  }
  const ratio=Math.min(1,530/Math.max(bmp.width,bmp.height)),c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(bmp.width*ratio));c.height=Math.max(1,Math.round(bmp.height*ratio));
  c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
  return {image:c.toDataURL('image/jpeg',.71),raw:raw.slice(0,90)}
 }finally{bmp.close()}
}
const axHeader=(title,kicker,art)=>`<div class="axIntro"><div><small>${kicker}</small><h2>${title}</h2></div>${art}</div>`;
function axJobCost(j){
 const o=hasVisit(j)?j.booked:matchSet(j)[0],p=j.purchase;
 return {id:j.id,name:o.name,labour:o.price,parts:p?.price,delivery:p?.fee,scope:shortLabel(j)}
}
function axAction(k,b){
 if(['gwSave','at-receive','tapPickup'].includes(k)||k.startsWith('gwBegin-')){
  if(avPending.size)return notice(t('avWait'))
 }
 if(page==='inspectOrder'&&k!=='av-invoice'&&k!=='av-docs'&&$('veil').hidden){
  const dirty=e=>e&&e.value!==e.defaultValue;
  if(dirty($('avInvoice')))return avAction('invoice');
  if([...document.querySelectorAll('main input[id^=aq]')].some(e=>e.type!=='file'&&dirty(e)))return avAction('docs')
 }
 if(k.startsWith("gwBegin-")&&avLocked(k.slice(8)))return avOpen(k.slice(8));
 if(k==="tapPickup"&&findRecord()?.purchase?.pending)return atAction("existing");
 if(["changeVisit","cancelVisit","doCancelVisit"].includes(k)&&findRecord()&&(avLocked(findRecord().id)||axRecord(findRecord().id).hold))return avOpen(findRecord().id);
 if(k==='axTry')return axTryTap();
 if(k==='axPilot')return axPilot();
 if(k==='axCompareTap')return openQuotes(0,axJobCost(findRecord()));
 if(k==='axCompareRoof')return openQuotes(1,project);
 if(k.startsWith('at-'))return atAction(k.slice(3),b);
 if(k.startsWith('ar-'))return arAction(k.slice(3),b);
 if(k.startsWith('av-'))return avAction(k.slice(3),b);
 return false
}

texts.checkQuotes='Porównaj wyceny|Сравнить сметы|Порівняти кошториси|Compare quotes';
const {openQuotes,checkQuotes,quoteAction,quoteSummary}=(()=>{
 const L=local,groups=['labour','parts','extras','delivery','arrival','unloading'],contexts=new Map();
 let mode=0,ctx=null;
 const base=()=>L('Cena w ofercie|Цена в смете|Ціна в кошторисі|Quoted price');
 const scope=()=>L('Zakres prac|Объём работ|Обсяг робіт|Scope');
 const labels=()=>[t('teamCost'),mode?L('Materiały|Материалы|Матеріали|Materials'):t('part'),mode?L('Rynny i dodatki|Водостоки и крепёж|Ринви й кріплення|Gutters & fixings'):L('Wężyki|Подводка|Підводка|Hoses'),t('freightRoof'),L('Dojazd|Выезд|Виїзд|Call-out'),L('Rozładunek|Разгрузка|Розвантаження|Unloading')];
 const pay=()=>[t('unknown'),t('incl'),L('Dopłacam|Доплачиваю|Доплачую|I pay extra'),L('Płaci wykonawca|Платит мастер|Платить майстер|Pro pays'),L('Nie dotyczy|Не требуется|Не потрібно|Not needed')];
 const button=(id,label,style='outline wide')=>`<button type="button" data-a="qx${id}" class="${style}">${label}</button>`;
 const money=n=>n==null?'?':zl(n/100);
 const cents=n=>Number.isFinite(n)&&n>=0?Math.round(n*100):null;
 const blank=()=>({name:'',base:null,same:false,fees:groups.map(()=>[0,null])});
 const key=(type,o)=>'wh-check-v1-'+type+'-'+(!o?'main':'job-'+(o.id||'demo'));
 const example=()=>[
  {...blank(),name:mode?'Baltic Roof':'Jan',base:mode?6500000:16000,same:true,sample:true,fees:mode?[[1],[1],[0],[0],[1],[0]]:[[1],[2,15900],[0],[1],[0],[4]]},
  {...blank(),name:mode?'Dach Pro':'Aqua Plus',base:mode?7200000:35500,same:true,sample:true,fees:groups.map((_,i)=>[!mode&&i===5?4:1])}];
 function job(type,o){
  if(!o)return null;
  const roof=type&&o.area&&o.foreman!=null&&o.shop!=null;
  if(roof){
   const b=basket(o);
   o={name:whTitle()+' · '+(o.id||t('example')),total:work(o)+b.gross,labour:work(o),parts:b.goods,delivery:o.delivery?b.delivery:null,extras:0,unloading:o.delivery===3?0:o.unload??null,scope:o.area+' m² · '+covering(o)}
  }
  const fees=groups.map(k=>[cents(o[k])!=null?1:0,cents(o[k])]);
  if(!type)fees[5]=[4,null];
  const sum=o.total??(Number.isFinite(o.labour)?groups.reduce((a,k)=>a+(+o[k]||0),0):null);
  return {...blank(),name:o.name||whTitle(),base:cents(sum),fees,same:true,scope:o.scope||''}
 }
 const valid=q=>q&&typeof q.name==='string'&&(q.base==null||Number.isSafeInteger(q.base))&&Array.isArray(q.fees)&&q.fees.length===6&&q.fees.every(r=>Array.isArray(r)&&[0,1,2,3,4].includes(r[0])&&(r[1]==null||Number.isSafeInteger(r[1])));
 function data(type=mode,o=ctx){
  const d=readLocal(key(type,o)),first=job(type,o);
  const sig=first?JSON.stringify([o.id,first.base,first.fees,o.crew,o.area,o.shop,o.delivery,o.clay,o.foreman,first.name,first.scope]):'';
  if(Array.isArray(d.rows)&&d.rows.length>=2&&d.rows.length<=3&&d.rows.every(valid)){
   if(d.sig===sig)return d;
   if(first)return {rows:[first,...d.rows.slice(1).map(q=>({...q,same:false}))],scope:first.scope,sig,pick:-1}
  }
  return {rows:first?[first,blank()]:example(),scope:first?.scope||'',pick:-1,sig}
 }
 function openQuotes(type=0,o=null){mode=+!!type;ctx=o;go('checkQuotes')}
 const task=d=>d.scope||(mode?t('roof')+' · 180 m²':t('repair'));
 const title=(q,i)=>'ABC'[i]+' · '+(q.name||(q.base==null?t('add'):L('Oferta|Смета|Кошторис|Quote')));
 const gaps=q=>[...(!q.same?[scope()]:[]),...(q.base==null?[base()]:[]),...labels().filter((_,i)=>!q.fees[i][0]||q.fees[i][0]===2&&q.fees[i][1]==null)];
 const amount=q=>(q.base||0)+q.fees.reduce((a,[k,n])=>a+(k===2?n||0:0),0);
 const total=q=>q.base==null?'?':(gaps(q).length?'≥ ':'')+money(amount(q));
 function quoteSummary(type=0,o=null){
  const d=data(type,o),q=d.rows[d.pick];if(!q)return '';
  const token=key(type,o);contexts.set(token,[type,o]);
  return `<button class="outline wide" data-a="qxSaved" data-ref="${esc(token)}">${ic('check')}${esc(title(q,d.pick))} · ${money(amount(q))}</button>`
 }
 function commit(d,pick=-1){
  d.pick=pick;
  if(writeLocal(key(mode,ctx),d))go('checkQuotes')
 }
 function checkQuotes(){
  const d=data(),scores=d.rows.map(amount),lowest=Math.min(...scores),diff=Math.max(...scores)-lowest,ready=d.rows.every(q=>!gaps(q).length);
  const best=d.rows.filter(q=>amount(q)===lowest);
  const rank=ready?(diff?L('Najtaniej|Выгоднее|Вигідніше|Lowest')+' '+best.map(q=>'ABC'[d.rows.indexOf(q)]).join(' / ')+' · '+money(lowest):L('Ceny są równe|Цены одинаковые|Ціни однакові|Equal prices')):t('needs');
  const hint=ready?(diff?L('Różnica cen|Разница в цене|Різниця в ціні|Price spread')+' · '+money(diff):L('Sprawdź terminy i gwarancję.|Сравни сроки и гарантию.|Порівняй строки та гарантію.|Compare timelines and warranties.')):L('Braki to nie zero. ≥ oznacza minimum.|Пропуск не равен нулю. ≥ означает минимум.|Пропуск не дорівнює нулю. ≥ означає мінімум.|Unknown costs are not zero. ≥ means at least.');
  return `${ctx?'':'<div class="hours">'+['part','roof'].map((s,i)=>`<button data-a="qxOpen${i}" aria-pressed="${mode===i}">${t(s)}</button>`).join('')+'</div>'}
   <section class="marketTop"><strong>${star} ${rank}</strong><p>${hint}</p></section>
   ${d.pick>=0?`<div class="paper axTrail"><b>${esc(title(d.rows[d.pick],d.pick))} · ${money(amount(d.rows[d.pick]))}</b><p>${L('To wybór do porównania. Nie zmienia zamówienia.|Выбор сохранён для сравнения. Сам заказ остаётся без изменений.|Вибір збережено для порівняння. Замовлення залишається без змін.|Saved for comparison. The order stays unchanged.')}</p>${btn('back','back','back','outline wide')}</div>`:''}
   ${button('Scope',esc(task(d))+' '+ic('edit'),'qxScope link')}
   <div class="paper qxList">${d.rows.map((q,i)=>button('Edit'+i,`<span>${esc(title(q,i))}${d.pick===i?' '+ic('check'):''}</span><b>${total(q)}</b>${ic('edit')}`,'qxLine '+(ready&&amount(q)===lowest?'qxBest':''))).join('')}</div>
   ${button('Paste',ic('plus')+L('Wklej wycenę / TXT|Вставить смету / TXT|Вставити кошторис / TXT|Paste quote / TXT'),'primary wide')}
   ${d.rows.map((q,i)=>{
    const missing=gaps(q);
    return `<section class="paper bidCard qxCard">
     <div class="postTop"><strong>${esc(title(q,i))}</strong>${button('Edit'+i,t('edit'),'link')}</div>
     ${q.sample?'<small>'+t('example')+'</small>':''}
     ${prefix(base(),money(q.base))}
     ${labels().map((s,j)=>{
      const [k,n]=q.fees[j];
      return `<div class="billRow ${!k||k===2&&n==null?'qxGap':''}"><span>${s}</span><strong>${k===2?'+ '+money(n):pay()[k]+(k===1&&n?' · '+money(n):'')}</strong></div>`
     }).join('')}
     <div class="qxSum">${prefix(t('price'),total(q))}</div>
     ${missing.length?`<p class="qxWarn">${t('needs')} · ${missing.join(', ')}</p>${button('Ask'+i,ic('chat')+t('ask'))}`:''}
     ${i===0&&q.sample&&q.same&&missing.length?button('Demo',L('Pokaż odpowiedź · demo|Показать ответ · демо|Показати відповідь · демо|Show reply · demo'),'primary wide'):''}
     ${ready?d.pick===i?'<div class="success">'+ic('check')+L('Mój wybór|Мой выбор|Мій вибір|My choice')+'</div>':button('Choose'+i,L('Wybierz|Выбрать|Обрати|Select')+' '+('ABC'[i])):''}
    </section>`
   }).join('')}
   ${d.rows.length<3?button('Edit2',ic('plus')+t('add')):''}
   ${button('Reset',L('Wyczyść porównanie|Очистить сравнение|Очистити порівняння|Reset comparison'),'link wide')}${demoOnly()}`
 }

 const price=s=>{
  if(!/^\s*(?:\d{1,3}\s\d{3}|\d*)(?:[.,]\d{1,2})?\s*$/.test(s))return NaN;
  const v=s.trim().replace(/[\s\u00a0]/g,'').replace(',','.');
  if(!v)return null;
  return /^\d{1,6}(\.\d{1,2})?$/.test(v)?cents(+v):NaN
 };
 const words=[
  /robocizn|montaz|работ|робот|монтаж|labou?r|install/,
  /material|czesc|bateri|материал|матеріал|детал|запчаст|смесит|змішувач|parts?\b|\btap\b|faucet/,
  /rynn|wezyk|mocowan|водосток|крепеж|кріплен|ринв|подвод|підвод|шланг|gutters?|hoses?|fixings?/,
  /dostaw|transport|достав|перевоз|перевез|delivery|shipping/,
  /dojazd|wyjazd|выезд|виізд|виїзд|travel|arrival|call[- ]?out/,
  /rozlad|разгруз|розвантаж|unload/
 ];
 function parse(raw){
  const q=blank(),seen=new Set();
  for(let line of raw.split(/[\n;]+/)){
   const s=flatString(line.trim());
   if(!s)continue;
   const nums=s.match(/\d+(?:[ \u00a0\u202f]\d{3})*(?:[.,]\d+)?/g)||[];
   const n=nums.length===1?price(nums[0]):null;
   const unsafe=/опцион|примерн|ориентир|приблиз|близько|około|okolo|approx|estimate[d]? |~|\bvat\b|\b(?:od|do|from|to)\s*\d|(?:^|\s)(?:от|до|від|вiд)\s*\d|\d\s*(?:to|or|или|або|lub)\b|[?\u2212$€£%₴₽]|usd|eur|uah|руб|грн|netto|без ндс|без пдв|excl\.? vat|от [0-9]|from [0-9]|od [0-9]|[~≈]|[-–—/]\s*\d/.test(s)||Number.isNaN(n)||nums.length>1;
   if(/^(razem|suma|cena|ogolem|итого|всего|сума|разом|ціна|цена|всього|total|quote|price|grand total)(?=\s|:|$)/.test(s)){
    q.base=seen.has(-1)||unsafe?null:n;seen.add(-1);continue
   }
   const matches=words.map((r,i)=>r.test(s)?i:-1).filter(i=>i>=0);
   if(/кран|манипулятор|маніпулятор|dzwig|\\bhds\\b|\\bcrane\\b/.test(s)){
    const i=mode?5:1;
    if(!matches.includes(i))matches.push(i)
   }
   if(matches.length!==1)continue;
   const i=matches[0];
   let f=[0];
   const doubt=/(?:^|\s)(?:не|ні|nie|not|no)\s+(?:доплат|доплач|плат|включ|входит|входить|wlicz|plac|doplat|includ|extra)|без доплат|bez doplat|optional|possibly|возможно/.test(s);
   if(!unsafe&&!doubt&&!seen.has(i)){
    if(/nie dotyczy|не требу|не потріб|not needed|n\/a/.test(s))f=[4];
    else if(/wykonawca placi|placi wykonawca|платит мастер|мастер платит|платить маистер|маистер платить|pro pays/.test(s))f=[3];
    else if(/\+|doplat|dodatkowo|доплат|отдельн|окремо|extra|customer pays|klient placi|платит клиент|платить клієнт/.test(s))f=[2,n];
    else if(!/nie |не |not |excl/.test(s)&&/w cenie|wliczon|gratis|включ|в цене|у ціні|входит|входить|безкоштов|бесплат|includ|free/.test(s))f=[1,n]
   }
   q.fees[i]=f;seen.add(i)
  }
  return q
 }
 const format=()=>L('Razem 65000\\nRobocizna w cenie\\nDostawa +500|Итого 65000\\nРабота включена\\nДоставка +500|Разом 65000\\nРоботи включено\\nДоставка +500|Total 65000\\nLabour included\\nDelivery +500').replaceAll('\\n','\n');
 const verify=()=>L('Reguły lokalne. Sprawdź kwoty i braki.|Локальный разбор по правилам. Проверь суммы и пропуски.|Локальні правила. Перевір суми й пропуски.|Local rules. Check amounts and missing items.');
 function paste(d){
  const list=d.rows.map(title);
  if(list.length<3)list.push('C · '+t('add'));
  dialog('checkQuotes',`<section class="connectForm">
   ${selectField('qxTarget',L('Zastąp ofertę|Заменить смету|Замінити кошторис|Replace quote'),list.map((s,i)=>option(i,s,Math.max(0,d.rows.findIndex(q=>q.base==null)))).join(''))}
   <p class="roofExplain">${verify()} ${L('Bez danych osobowych. Jedna pozycja w wierszu.|Без личных данных. Одна позиция на строку.|Без особистих даних. Один пункт на рядок.|No personal data. One item per line.')}</p>
   <label>PLN · PL / RU / UK / EN<textarea id="qxRaw" rows="5" maxlength="8000" placeholder="${format()}"></textarea></label>
   <label class="qxFile">TXT · UTF-8 · ≤ 8 kB<input type="file" id="qxTxt" accept=".txt,text/plain"></label>
   ${button('Read',ic('spark')+t('read'),'primary wide')}${demoOnly()}</section>`)
 }
 function editQuote(d,i,parsed){
  const q=parsed||d.rows[i]||blank();
  dialog('checkQuotes',`<section class="connectForm qxEdit">
   ${parsed?'<div class="qxWarn">'+verify()+'</div>':''}
   <label>${'ABC'[i]} · ${t('pro')}<input id="qxName" maxlength="48" value="${esc(q.name)}"></label>
   <label>${base()} · PLN<input id="qxBase" inputmode="decimal" placeholder="?" value="${q.base==null?'':q.base/100}"></label>
   <p class="roofExplain">${L('Doliczaj tylko dopłaty spoza oferty.|Добавляй только расходы сверх сметы.|Додавай лише витрати понад кошторис.|Only add charges outside the quote.')}</p>
   ${labels().map((s,j)=>{
     const [k,n]=q.fees[j];
     return `<label>${s}${select('qxPay'+j,pay(),k,s)}
     <input id="qxFee${j}" ${k===2?'':'hidden'} inputmode="decimal" aria-label="${s} · PLN" placeholder="+ PLN" value="${k===2&&n!=null?n/100:''}"></label>`
   }).join('')}
   <p>${esc(task(d))}</p>
   <label class="qxSame"><input id="qxSame" type="checkbox" ${q.same?'checked':''}>${L('Ten sam zakres prac|Тот же объём работ|Той самий обсяг робіт|Same scope of work')}</label>
   ${button('Save'+i,t('save'),'primary wide')}${i===2&&d.rows[2]?button('Remove',L('Usuń C|Удалить C|Видалити C|Remove C'),'link wide'):''}
   ${demoOnly()}</section>`)
 }
 document.addEventListener('change',async e=>{
  const f=e.target;
  if(/^qxPay\d$/.test(f.id))$('qxFee'+f.id.at(-1)).hidden=f.value!=='2';
  if(f.id==='qxTxt'&&f.files.length){
   const file=f.files[0],box=$('qxRaw');
   try{
    if(!/\.txt$/i.test(file.name)||file.size>8000)throw 0;
    const s=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());
    if(s.includes('\0'))throw 0;
    if(box.isConnected)box.value=s
   }catch{notice('TXT · UTF-8 · ≤ 8 kB');f.value=''}
  }
 });
 function saveQuote(d,i){
  const q=blank();q.name=$('qxName').value.trim();q.same=$('qxSame').checked;
  const read=id=>{
   const f=$(id),n=price(f.value);
   if(Number.isNaN(n)){f.focus();notice(t('valid'))}
   return n
  };
  q.base=read('qxBase');if(Number.isNaN(q.base))return;
  for(let j=0;j<6;j++){
   const k=+$('qxPay'+j).value,n=k===2?read('qxFee'+j):null;
   if(Number.isNaN(n))return;
   q.fees[j]=[k,k===1&&d.rows[i]?.fees[j][0]===1?d.rows[i].fees[j][1]:n]
  }
  // An edited quote is a new draft. Old included subtotals no longer describe it.
  if(q.base!==d.rows[i]?.base||q.name!==d.rows[i]?.name||q.fees.some((r,k)=>r[0]!==d.rows[i]?.fees[k]?.[0]))
   q.fees=q.fees.map(([k,v])=>[k,k===1?null:v]);
  d.rows[i]=q;commit(d)
 }
 function askQuote(d,q){
  const note=L('Proszę potwierdzić zakres i całkowitą cenę. Które pozycje są w cenie, kto płaci za resztę i ile?|Подтвердите объём работ и итоговую сумму. Что входит в цену, кто оплачивает остальное и сколько?|Підтвердьте обсяг робіт і загальну суму. Що входить у ціну, хто оплачує решту і скільки?|Please confirm the scope and total price. What is included, who pays for the rest and how much?');
  dialog('ask',`<textarea id="suggest" rows="8" aria-label="${t('askH')}">${esc([task(d),q.base==null?'':base()+' · '+money(q.base),note,gaps(q).join(', ')].filter(Boolean).join('\n'))}</textarea>${btn('copy','copy','copy','primary wide')}${demoOnly()}`)
 }
 function quoteAction(k,b){
  if(!k.startsWith('qx'))return false;
  const i=+k.at(-1);
  if(/^qxOpen[01]$/.test(k))return openQuotes(i);
  if(k==='qxSaved')return openQuotes(...(contexts.get(b.dataset.ref)||[]));
  const d=data();
  if(k==='qxPaste')return paste(d);
  if(k==='qxRead'){
   const raw=$('qxRaw').value.trim();
   if(!raw){$('qxRaw').focus();return}
   return editQuote(d,+$('qxTarget').value,parse(raw))
  }
  if(k.startsWith('qxEdit'))return editQuote(d,i);
  if(k.startsWith('qxSave'))return saveQuote(d,i);
  if(k.startsWith('qxAsk'))return askQuote(d,d.rows[i]);
  if(k.startsWith('qxChoose')&&d.rows.every(q=>!gaps(q).length))return commit(d,i);
  if(k==='qxRemove'){d.rows.pop();return commit(d)}
  if(k==='qxDemo'){
   d.rows[0].fees=mode?[[1],[1],[2,680000],[2,120000],[1],[2,60000]]:[[1],[2,15900],[2,2000],[1],[2,4000],[4]];
   return commit(d)
  }
  if(k==='qxScope')return dialog('checkQuotes',`<label>${scope()}<textarea maxlength="110" id="qxTask" rows="2">${esc(task(d))}</textarea></label><p class="roofExplain">${t('steady')}</p>${button('Task',t('save'),'primary wide')}`);
  if(k==='qxTask'){
   const s=$('qxTask').value.trim();if(!s)return $('qxTask').focus();
   if(s!==task(d)){d.scope=s;d.rows.forEach(q=>q.same=false);commit(d)}else closePanel();return
  }
  if(k==='qxReset')return dialog('checkQuotes',`<p>${L('Usunąć zmiany i przywrócić przykład?|Удалить изменения и вернуться к примеру?|Видалити зміни й повернути приклад?|Discard edits and restore the example?')}</p>${button('Confirm',t('confirm'),'primary wide')}`);
  if(k==='qxConfirm'&&writeLocal(key(mode,ctx),{}))go('checkQuotes')
 }
 return {openQuotes,checkQuotes,quoteAction,quoteSummary}
})();


// One local home. Read existing job records without copying photos or changing signed terms.
icons.homePass='M3 10 12 3l9 7v11H3V10Zm5 5 3 3 5-6';
Object.assign(texts,{
 myHome:'Mój dom|Мой дом|Мій дім|My home',
 hpFile:'Paszport domu|Паспорт дома|Паспорт оселі|Home passport',
 hpArea:'Strefa|Раздел|Розділ|Area',
 hpWork:'Prace|Работа|Робота|Work',
 hpGoods:'Towar|Товар|Товар|Product',
 hpShop:'Sprzedawca|Продавец|Продавець|Seller',
 hpAdd:'Dodaj gwarancję towaru|Добавить гарантию товара|Додати гарантію товару|Add product warranty',
 hpConfirm:'Potwierdzam dane z dokumentu|Подтверждаю данные из документа|Підтверджую дані з документа|Confirm details from document',
 hpProof:'Nr paragonu lub faktury|Номер чека или счёта|Номер чека або рахунку|Receipt or invoice number',
 hpUntil:'Ważna do|Действует до|Діє до|Valid until',
 hpSoon:'Wygasa w ciągu 30 dni|Истекает в течение 30 дней|Спливає протягом 30 днів|Expires within 30 days',
 hpReminder:'Do kalendarza · ICS|В календарь · ICS|У календар · ICS|Add to calendar · ICS',
 hpAsk:'Zapytaj sprzedawcę|Обратиться к продавцу|Звернутися до продавця|Ask seller',
 hpMove:'Zapisz|Сохранить|Зберегти|Save',
 hpOrder:'Otwórz zlecenie|Открыть заказ|Відкрити замовлення|View job',
 hpWatch:'Sprawdź przed kolejną płatnością|Проверь перед повторной оплатой|Перевір перед повторною оплатою|Check before paying again',
 hpInfo:'Daty demo. Dane tylko w tej przeglądarce.|Даты условные. Данные только в этом браузере.|Дати умовні. Дані лише в цьому браузері.|Sample dates. Saved only in this browser.'
});
const hpAreas=['Wszystko|Все|Усі|All','Kuchnia|Кухня|Кухня|Kitchen','Łazienka|Ванная|Ванна|Bathroom','Dach|Крыша|Дах|Roof','AGD|Техника|Техніка|Appliances','Elektryka|Электрика|Електрика|Electrical','Inne|Прочее|Інше|Other'];
const hpKey='wh-house-v1',hpDay=n=>new Date(n).toISOString().slice(0,10);
let hpSelected=0,hpId='';
function hpList(){
 if(!hasProof('DEMO-1'))warranties();
 const proofs=gwRecords(),items=readLocal(hpKey),jobs=related(),roofs=plans(),demo='DEMO-2';
 if(!items[demo]){
  items[demo]={area:4,cover:{product:'AquaWash W1',store:'AGD Demo',contact:'agd@workhub.example',ref:'FV/DEMO/02',start:gwNow()-350*dayMs,months:12}};
  writeLocal(hpKey,items)
 }
 const docs=new Map([...jobs,...roofs].map(j=>[j.id,j]));
 return [...new Set([...docs.keys(),...Object.keys(proofs),...Object.keys(items)])].filter(id=>/^(?:WH|D|DEMO|P)-\d+$/.test(id)).map(id=>{
  const j=docs.get(id),d=proofs[id],roof=id.startsWith('D-'),p=j?.purchase,h=items[id]||{},g=h.cover;
  const sample=j?.sample??d?.sample,kind=roof?8:j?jobService(j):id===demo?5:d?.tap?0:d?.service;
  const area=h.area||(roof?3:kind===5?4:kind===3?5:kind===0&&p?.n!==1&&![6,7,8].includes(sample)?1:kind===0||[6,7,8].includes(sample)?2:6);
  const title=roof?t('roof'):p?goodsName(p.n):d?gwName(d):j?shortLabel(j):g?.product;
  const lines=[[d,'hpWork'],[g,'hpGoods']].filter(([a])=>a?.months);
  const due=lines.filter(([a])=>!gwExpired(a)).sort(([a],[b])=>gwEnd(a)-gwEnd(b));
  const soon=due.filter(([a])=>gwEnd(a)<=gwNow()+30*dayMs);
  return {id,j,d,p,g,roof,area,title,kind,sample,lines,due,soon,example:id.startsWith('DEMO')}
 }).filter(x=>x.title)
}
const hpIdLabel=x=>(x.example?t('example')+' · ':'')+x.id;
const hpWhen=a=>`${gwExpired(a)?t('gwExpired'):t('hpUntil')} ${dateFmt(gwEnd(a),true)}`;
const hpCard=(x,prompt=false)=>`<button type="button" data-a="hpOpen-${x.id}" class="paper hpCard${prompt?' hpPrompt':''}">
 ${ic(prompt?'shield':['homePass','svc0','svc0','homePass','svc5','svc3','grid'][x.area])}
 <span><small>${local(hpAreas[x.area])} · ${hpIdLabel(x)}</small><strong>${esc(x.title)}</strong>
 ${prompt?`<b>${t('hpWatch')}</b>`:''}
 ${x.soon.length&&!prompt?`<b>${t('hpSoon')}</b>`:''}
 ${x.lines.map(([a,k])=>`<small>${t(k)} · ${hpWhen(a)}</small>`).join('')}
 ${x.d&&!x.d.months?`<small>${t('gwNone')}</small>`:''}
 ${x.j&&!x.d?`<small>${x.roof?t(projectStatus(x.j)):activeState(x.j)}</small>`:''}</span>${ic('right')}</button>`;
function housePrompt(x=task){
 const desc=(x.body||'')+' '+(x.details||'');
 const k=roofIntent(desc)?8:x.kind;
 if(k==null)return '';
 const a=hpList().filter(y=>y.kind===k&&(y.d||y.g)&&y.id!==x.resultId);
 const tap=s=>/(kran|bater|кран|смесител|змішувач|tap\b|faucet)/iu.test(s);
 const item=a.find(y=>{
  const similar=y.d?.tap||tap(y.j?.description||'');
  if(x.sample!=null)return x.sample===y.sample||x.sample===0&&similar;
  return k===0?!!similar===tap(desc):![6,7].includes(k)&&!y.example
 });
 return item?hpCard(item,true):''
}
function myHome(){
 const a=hpList(),filtered=a.filter(x=>!hpSelected||x.area===hpSelected),soon=a.flatMap(x=>x.soon);
 return `<section class="paper hpIntro">${ic('homePass')}<div><strong>${t('hpFile')}</strong><small>${t('place')} · ${local('Wpisy|Записей|Записів|Entries')} · ${a.length}</small></div></section>
 <p class="fine">${t('hpInfo')}</p>
 ${soon.length?`<button class="hpNotice" data-a="hpSoon">${ic('clockwork')}<span>${t('hpSoon')} · ${soon.length}</span>${ic('right')}</button>`:''}
 <div class="hpFilters">${hpAreas.map((s,i)=>`<button data-a="hpArea-${i}" aria-pressed="${i===hpSelected}">${local(s)}</button>`).join('')}</div>
 ${filtered.map(x=>hpCard(x)).join('')||`<p class="fine">${local('Brak wpisów|Пока нет записей|Ще немає записів|No entries yet')}</p>`}
 ${btn('hpNew','hpAdd','plus','outline wide')}${btn('jobs','mine','','link wide')}`
}
const hpZone=area=>selectField('hpZone',t('hpArea'),hpAreas.map((v,i)=>i?option(i,local(v),area):'').join(''));
function hpView(x){
 hpId=x.id;
 const {d,g,p,j,roof,id}=x;
 const sell=g?.store||(p?stockist(p.i):roof&&j?.ordered?shops[j.shop].name:'');
 dialog('hpFile',`<section class="hpBody">
 <small>${hpIdLabel(x)} · ${local(hpAreas[x.area])}</small><h3>${esc(x.title)}</h3>
 <small>${t('hpInfo')}</small>
 ${d?`<article><strong>${t('gwTerm')}</strong>
 ${prefix(esc(d.name),esc(d.quote||''))}
 <p>${esc(gwScope(d))}</p>
 <b>${d.months?hpWhen(d):t('gwNone')}</b>
 ${gwAllowed(d)?btn('hpClaim','gwClaim','chat','outline wide'):''}${btn('gwView-'+id,'gwProof','shield','link wide')}${hpEvent(d,0)}</article>`:''}
 ${j?btn((roof?'project-':'buyer-')+id,'hpOrder','jobs',d?'link wide':'primary wide'):''}
 ${g||d||p?`<article><strong>${t('hpGoods')}</strong>
 ${sell?prefix(esc(sell),p?zl(p.price):''):''}
 ${g?`<p>${esc(g.product)}<br>${esc(g.contact)}</p>
 ${prefix(t('hpProof'),esc(g.ref))}
 <p>${dateFmt(g.start,true)} · ${gwTerm(g)}</p><b>${hpWhen(g)}</b>
 ${btn('hpAsk','hpAsk','chat','outline wide')}${hpEvent(g,1)}${btn('hpEdit','edit','edit','link wide')}`:
 !p||p.received?`<p>${local('Sprawdź termin w dokumencie gwarancyjnym.|Сверь срок с гарантийным талоном.|Перевір строк у гарантійному талоні.|Check the term on your warranty document.')}</p>${btn('hpEdit','hpAdd','plus','outline wide')}`:
 `<p>${local('Najpierw potwierdź odbiór towaru.|Сначала подтверди получение товара.|Спочатку підтвердь отримання товару.|Confirm receipt of the goods first.')}</p>`}</article>`:''}
 <details class="connectForm"><summary>${t('hpArea')} · ${t('edit')}</summary>${hpZone(x.area)}${btn('hpMove','hpMove','check','outline wide')}</details>
 ${btn('myHome','myHome','homePass','link wide')}</section>`)
}
function hpForm(x){
 const {g={},p,j,roof}=x,store=p?stockist(p.i):roof&&j?shops[j.shop].name:'';
 const contact=store?(roof?['belka','dach'][j.shop]:['aqua','woda'][p.i])+'@workhub.example':'';
 const input=(id,label,value='',attr='')=>`<label>${label}<input id="hp${id}" required maxlength="80" autocomplete="off" value="${esc(value)}" ${attr}></label>`;
 dialog('hpAdd',`<div class="connectForm" id="hpFields">
 <small>${t('hpInfo')} ${local('Użyj fikcyjnych danych.|Вводи вымышленные данные.|Вводь вигадані дані.|Use fictional data.')}</small>
 ${hpZone(x.area)}
 ${input('Product',t('hpGoods'),g.product||p?.product||(roof&&j?covering(j):x.d?.tap?supply[0][1]:''))}
 ${input('Store',t('hpShop'),g.store||store)}${input('Contact',local('Kontakt|Контакт|Контакт|Contact'),g.contact||contact)}
 ${input('Ref',t('hpProof'),g.ref||x.d?.documents?.ref||axRecord(x.id).ref)}
 ${input('Start',local('Początek gwarancji|Начало гарантии|Початок гарантії|Warranty starts'),hpDay(g.start??gwNow()),`type="date" min="1990-01-01" max="${hpDay(gwNow())}"`)}
 ${input('Months',local('Okres|Срок|Строк|Term')+' · '+monthLabel(),g.months,'type="number" min="1" max="360" step="1" inputmode="numeric"')}
 ${btn('hpSave','hpConfirm','check','primary wide')}</div>`)
}
const hpRemDate=a=>Math.max(gwNow(),gwEnd(a)-14*dayMs);
const hpEvent=(a,i)=>a.months&&!gwExpired(a)?`<button class="link wide" data-a="hpIcs-${i}">${ic('clockwork')} ${t('hpReminder')} · ${dateFmt(hpRemDate(a),true)}</button>`:'';
function hpCalendar(x,i){
 const item=i?x.g:x.d,n=item&&hpRemDate(item);
 if(!item||!item.months||gwExpired(item))return;
 const at=Math.max(n+9*36e5,warsaw()+300000),time=x=>hpDay(x).replaceAll('-','')+'T'+new Date(x).toISOString().slice(11,19).replaceAll(':','');
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//WorkHub//Demo//EN','BEGIN:VEVENT','UID:'+x.id+'-'+i+'@workhub.example',
 'DTSTAMP:'+new Date().toISOString().replace(/\.\d{3}/,'').replace(/[-:]/g,''),'DTSTART:'+time(at),'DTEND:'+time(at+900000),'SEQUENCE:'+Math.floor(Date.now()/1000),
 'SUMMARY:WorkHub demo · '+x.id+' · '+t(i?'hpGoods':'hpWork'),'DESCRIPTION:'+hpWhen(item),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:WorkHub demo','TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR',''];
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
 a.download='WorkHub-'+x.id+'-'+i+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function houseAction(k,b){
 if(k==='myHome'){hpSelected=0;return go(k)}
 if(!k.startsWith('hp'))return false;
 if(k.startsWith('hpArea-')){hpSelected=+k.slice(7);return stayHere()}
 if(k==='hpNew'){hpId='';return hpForm({area:hpSelected||1})}
 const list=hpList();
 if(k==='hpSoon')return dialog('hpSoon',list.filter(x=>x.soon.length).map(x=>hpCard(x)).join(''));
 if(k.startsWith('hpOpen-'))hpId=k.slice(7);
 const x=list.find(y=>y.id===hpId);
 if(k==='hpSave'||k==='hpMove'){
  const items=readLocal(hpKey),area=+$('hpZone').value;
  let cover=x?.g;
  if(k==='hpSave'){
   for(const el of $('hpFields').querySelectorAll('input')){
    el.value=el.value.trim();if(!el.reportValidity())return
   }
   cover={product:$('hpProduct').value,store:$('hpStore').value,ref:$('hpRef').value,contact:$('hpContact').value,start:$('hpStart').valueAsNumber,months:+$('hpMonths').value}
  }
  if(k==='hpSave'&&avDup(hpId,cover.ref)&&$('hpDuplicate')?.dataset.ref!==cover.ref){
   $('hpDuplicate')?.remove();
   $('hpFields').insertAdjacentHTML('beforeend','<div id="hpDuplicate">'+axTip(t('avRepeat')+' '+local('Potwierdź ponownie, jeśli numer jest poprawny.|Если номер верный, подтверди ещё раз.|Якщо номер правильний, підтвердь ще раз.|Confirm again if correct.'),true)+'</div>');
   $('hpDuplicate').dataset.ref=cover.ref;$('hpDuplicate').scrollIntoView({block:'nearest'});return
  }
  const id=hpId||'P-'+Date.now();
  items[id]={area,cover};
  if(writeLocal(hpKey,items)){
   if(hpSelected)hpSelected=area;
   stayHere();hpView(hpList().find(y=>y.id===id))
  }
  return
 }
 if(!x)return;
 if(k.startsWith('hpOpen-'))return hpView(x);
 if(k==='hpClaim'&&x.d){gwDraft=x.d;return warrantyAction('gwClaim',b)}
 if(k==='hpEdit'&&(!x.p||x.p.received))return hpForm(x);
 if(k.startsWith('hpIcs-'))return hpCalendar(x,+k.slice(-1));
 if(k==='hpAsk'){
  const g=x.g;
  dialog('hpAsk',`<div class="hpBody"><strong>${esc(g.store)}</strong><p>${esc(g.contact)}</p>
  ${demoOnly()}<label>${local('Wzór wiadomości|Черновик сообщения|Чернетка повідомлення|Draft message')}
  <textarea rows="6" id="hpMessage">${esc(g.product+' · '+g.ref+'\n'+local('Dzień dobry. Jak zgłosić usterkę i jakie dokumenty załączyć?|Здравствуйте! Как сообщить о неисправности и какие документы приложить?|Добрий день! Як повідомити про несправність та які документи додати?|Hello, how do I report a fault and which documents do you need?'))}</textarea></label>
  ${btn('hpOpen-'+x.id,'back','back','outline wide')}</div>`)
 }
}


// Contractor worksheet. Only the browser's opt-in speech service uses the microphone.
icons.pvMic='M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-4 0h8';
Object.assign(texts,{
 proVoice:'Amis dla fachowca|Амис для мастера|Аміс для майстра|Amis for pros',
 pvSpeak:'Dyktuj|Надиктовать|Диктувати|Dictate',
 pvStart:'Włącz mikrofon|Включить микрофон|Увімкнути мікрофон|Start microphone',
 pvStop:'Zatrzymaj|Остановить|Зупинити|Stop',
 pvFail:'Brak rozpoznawania mowy. Wpisz tekst.|Голосовой ввод недоступен. Введи текст.|Голосове введення недоступне. Введи текст.|Speech unavailable. Type instead.',
 pvSample:'3 baterie, 2 syfony, robocizna 420 zł, dostawa 30 zł, termin 2 dni, gwarancja 6 miesięcy.|3 смесителя, 2 сифона, работа 420 zł, доставка 30 zł, срок 2 дня, гарантия 6 месяцев.|3 змішувачі, 2 сифони, робота 420 zł, доставка 30 zł, строк 2 дні, гарантія 6 місяців.|3 mixer taps, 2 traps, labour 420 zł, delivery 30 zł, 2 days, warranty 6 months.',
 pvBuild:'Przygotuj wycenę|Составить смету|Скласти кошторис|Build estimate',
 pvClient:'Podgląd dla klienta|Как увидит клиент|Як побачить клієнт|Customer preview',
 pvBid:'Wypełnij ofertę|Заполнить отклик|Заповнити пропозицію|Fill in quote',
 pvDownload:'Pobierz szkic|Скачать черновик|Завантажити чернетку|Download draft',
 pvCopy:'Kopiuj|Копировать|Скопіювати|Copy',
 pvTime:'Termin|Срок|Строк|Timing',
 pvQty:'Szt.|Шт.|Шт.|Qty',
 pvUnit:'Za szt.|За шт.|За шт.|Unit price',
 pvOther:'Inny materiał|Другой материал|Інший матеріал|Other material',
 pvCheck:'Sprawdź ilości, ceny i termin. Ceny katalogowe są przykładowe.|Проверь количество, цены и срок. Цены из каталога примерные.|Перевір кількість, ціни й строк. Ціни каталогу орієнтовні.|Check quantities, prices and timing. Catalogue prices are examples.'
});
let pv={},pvRec;
const pvProducts=[0,3];
function pvParse(input){
 const nums=['jeden jedna один одна one','dwa dwie два две дві two','trzy три three','cztery четыре чотири four','piec пять п’ять five','szesc шесть шість six'];
 const s=input.toLowerCase().replace(/п[’ʼ']ять/g,'5').replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\p{L}+/gu,w=>{
  const i=nums.findIndex(n=>n.split(' ').includes(w));return i<0?w:String(i+1)
 }).replace(/(\d),(?=\d)/g,'$1.');
 const amount=key=>s.match(new RegExp('(?:'+key+')\\s*[:=–]?\\s*(-?\\d+(?:\\.\\d{1,2})?)'))?.[1]??'';
 const rows=['bateri|смесител|кран|змішувач|mixer|faucet|tap','syfon|сифон|trap|siphon'].map((key,i)=>{
  const m=s.match(new RegExp('(?:(\\d+)\\s*)?(?:'+key+')\\p{L}*(?: taps?)?(?:\\s*(?:по|po|at|@|za)\\s*(\\d+(?:\\.\\d{1,2})?))?','u'));
  return {q:m?m[1]||1:0,u:m?.[2]||supply[pvProducts[i]][2][0]}
 });
 const days=s.match(/\d+\s*(?:dni|dzien|дня|дні\p{L}*|днеи|день|доби|days?)/u)?.[0];
 const years=s.match(/(\d+)\s*(?:год|рок|рік|lat|rok|years?)/);
 const months=years?+years[1]*12:+(amount('gwarancja|гарантия|гарантія|warranty|guarantee')||s.match(/(\d+)\s*(?:мес|міс|mies|month)/)?.[1]||(/полгода|пів року|pol roku/.test(s)?6:0));
 return {rows,labour:amount('robocizna|praca|работа|работы|монтаж|робота|роботи|labou?r|work|installation'),
 shipping:amount('dostawa|доставка|delivery|shipping|transport'),months:gwTerms.includes(months)?months:-1,
 time:days||s.match(/jutro|завтра|tomorrow/)?.[0]||'',other:'',extra:0}
}
function pvStop(){
 const r=pvRec;pvRec=null;
 if(r){r.abort();if($('pvTalk'))$('pvTalk').innerHTML=ic('pvMic')+t('pvSpeak')}
}
function pvStart(){
 closePanel();
 const el=$('pvNote'),button=$('pvTalk');
 const fail=()=>{notice(t('pvFail'));el.focus()};
 try{
  const rec=pvRec=new (window.SpeechRecognition||window.webkitSpeechRecognition)();
  rec.lang=['pl-PL','ru-RU','uk-UA','en-GB'][lang];
  rec.onresult=e=>{
   if(rec===pvRec&&el.isConnected)el.value=[el.value===t('pvSample')?'':el.value,e.results[0][0].transcript].filter(Boolean).join(' ').slice(0,500)
  };
  rec.onerror=()=>{if(rec===pvRec&&el.isConnected)fail()};
  rec.onend=()=>{if(rec===pvRec){pvRec=null;button.innerHTML=ic('pvMic')+t('pvSpeak')}};
  rec.start();button.innerHTML=ic('pvMic')+t('pvStop')
 }catch{pvRec=null;fail()}
}
window.addEventListener('pagehide',pvStop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pvStop()});
new MutationObserver(()=>{if(pvRec&&!$('pvTalk'))pvStop()}).observe($('app'),{childList:true});
const pvRowName=i=>goodsName(pvProducts[i]);
const pvInput=(name,value,label,qty=false)=>`<input id="pv${name}" aria-label="${esc(label)}" type="number" inputmode="${qty?'numeric':'decimal'}" min="${name==='Work'?'.01':0}" max="${qty?999:999999}" step="${qty?1:'.01'}" required value="${esc(Number.isNaN(value)?'':value)}">`;
function proVoice(){
 const context=pv.lead?`<p class="specLine">${esc(pv.lead.id)} · ${esc(leadTitle(pv.lead))}</p>`:'';
 if(pv.step===2)return context+pvPreview();
 if(pv.step===1)return context+pvEditor();
 return `${context}<div class="marketTop"><strong class="line">${avatar}${t('pvBuild')}</strong>
 <p>${local('Podyktuj materiały, robociznę i termin lub wpisz je poniżej.|Продиктуй материалы, цену работы и срок или напиши их ниже.|Продиктуй матеріали, ціну роботи й строк або напиши їх нижче.|Dictate materials, labour and timing or type them below.')}</p>
 <button id="pvTalk" data-a="pvSpeak" class="outline wide">${ic('pvMic')}${t('pvSpeak')}</button></div>
 <div class="paper roofInputs"><div class="tapActions"><strong>${t('text')}</strong>${btn('pvSample','example','spark','link')}</div>
 <textarea id="pvNote" maxlength="500" rows="4" aria-label="${t('text')}" placeholder="${local('Ile sztuk? Jaka cena za pracę i dostawę?|Сколько штук? Сколько стоит работа и доставка?|Скільки штук? Яка вартість роботи й доставки?|How many items? How much for labour and delivery?')}">${esc(pv.note)}</textarea>
 ${btn('pvBuild','pvBuild','go','primary wide')}</div>
 <p class="fine">${local('Demo rozpoznaje baterie i syfony. Inny materiał dopisz w wycenie.|Демо распознаёт смесители и сифоны. Другой материал добавь в смете.|Демо розпізнає змішувачі й сифони. Інший матеріал додай у кошторисі.|The demo recognises taps and traps. Add another material in the estimate.')}</p>`
}
function pvEditor(){
 const d=pv.data;
 return `<small>${t('pvCheck')}</small><div class="paper roofInputs" id="pvForm">
 <div class="pvRow"><b>${t('goodsRoof')}</b><small>${t('pvQty')}</small><small>${t('pvUnit')} zł</small></div>
 ${d.rows.map((a,i)=>`<div class="pvRow"><span>${esc(pvRowName(i))}</span>${pvInput('Q'+i,a.q,t('pvQty')+' '+pvRowName(i),true)}${pvInput('U'+i,a.u,t('pvUnit')+' '+pvRowName(i))}</div>`).join('')}
 <div class="pvRow pvMore"><input id="pvOther" maxlength="40" aria-label="${t('pvOther')}" placeholder="${t('pvOther')}" value="${esc(d.other)}">${pvInput('Extra',d.extra,t('pvOther')+' zł')}</div>
 <div class="sumTap"><b>${t('goodsRoof')}</b><strong id="pvGoods"></strong></div>
 <small>${local('Wybierz ceny baterii i syfonów|Применить цены на смесители и сифоны|Застосувати ціни змішувачів і сифонів|Use shop prices for taps and traps')}</small>
 <div class="duoTap">${[0,1].map(i=>`<button data-a="pvShop${i}"><b>${stockist(i)}</b><span id="pvPrice${i}"></span></button>`).join('')}</div>
 <div class="pvPair"><label>${t('teamCost')}, zł${pvInput('Work',d.labour,t('teamCost'))}</label><label>${t('freightRoof')}, zł${pvInput('Ship',d.shipping,t('freightRoof'))}</label></div>
 <label>${t('text')}<input id="pvScope" maxlength="40" value="${esc(d.scope)}"></label>
 <label>${t('pvTime')}<input id="pvTime" maxlength="32" value="${esc(d.time)}" placeholder="${t('unknown')}"></label>
 ${selectField('pvWarranty',t('gwTerm'),(d.months<0?'<option value="" selected>'+t('unknown')+'</option>':'')+gwTerms.map(m=>option(m,gwTerm({months:m}),d.months)).join(''))}
 <div class="sumTap" aria-live="polite"><b>${t('price')}</b><strong id="pvTotal"></strong></div>
 ${btn('pvPreview','pvClient','go','primary wide')}</div>${btn('pvBack','text','back','link wide')}`
}
function pvRead(){
 const amount=n=>$('pv'+n).valueAsNumber;
 const rows=pvProducts.map((_,i)=>({q:amount('Q'+i),u:amount('U'+i)}));
 const d={rows,scope:$('pvScope').value.trim(),other:$('pvOther').value.trim(),extra:amount('Extra'),labour:amount('Work'),shipping:amount('Ship'),time:$('pvTime').value.trim(),months:$('pvWarranty').value===''?-1:+$('pvWarranty').value};
 $('pvWarranty').required=true;
 const cents=n=>Math.round(n*100);
 const goods=rows.reduce((v,a)=>v+a.q*cents(a.u),cents(d.extra));
 d.goods=goods/100;d.total=(goods+cents(d.labour)+cents(d.shipping))/100;
 $('pvOther').required=!!d.extra;
 $('pvExtra').min=d.other?'.01':'0';
 $('pvOther').setCustomValidity(d.extra&&!d.other?t('pvOther'):'');
 const ok=!$('pvForm').querySelector(':invalid');
 $('pvGoods').textContent=Number.isFinite(goods)&&goods>=0?zl(d.goods):'—';
 $('pvTotal').textContent=ok?zl(d.total):'—';
 for(const i of [0,1]){
  const el=$('pvPrice'+i),bill=rows.reduce((v,a,k)=>v+supply[pvProducts[k]][2][i]*a.q,0);
  el.textContent=Number.isFinite(bill)&&bill>0?zl(bill):'—';
  el.parentNode.disabled=!(bill>0);
  el.parentNode.setAttribute('aria-pressed',bill>0&&rows.every((a,k)=>!a.q||supply[pvProducts[k]][2][i]===a.u))
 }
 return d
}
document.addEventListener('input',e=>{if(e.target.closest('#pvForm'))pvRead()});
function pvParts(d){
 return [...(d.scope?[[t('text'),d.scope]]:[]),...d.rows.flatMap((a,i)=>a.q?[[pvRowName(i)+' · '+a.q+' × '+zl(a.u),zl(a.q*Math.round(a.u*100)/100)]]:[]),
 ...(d.extra?[[d.other,zl(d.extra)]]:[]),[t('goodsRoof'),zl(d.goods)],[t('teamCost'),zl(d.labour)],[t('freightRoof'),zl(d.shipping)],
 [t('price'),zl(d.total)],[t('pvTime'),d.time||t('unknown')],[t('gwTerm'),gwTerm(d)]]
}
const pvText=()=>['WorkHub · DEMO',pv.lead?leadTitle(pv.lead):t('proVoice'),...pvParts(pv.data).map(a=>a.join(' — '))].join('\n');
function pvPreview(){
 const d=pv.data;
 return `<div class="marketTop"><strong>${t('pvClient')}</strong><div class="pay">${zl(d.total)}</div></div>
 <div class="paper bidCard">${pvParts(d).map(([a,b])=>prefix(esc(a),esc(b))).join('')}</div>
 ${pv.lead?btn('pvBid','pvBid','go','primary wide'):''}
 ${btn('pvDownload','pvDownload','save',pv.lead?'outline wide':'primary wide')}
 <div class="tapActions">${btn('pvCopy','pvCopy','copy','link')}${btn('pvEdit','edit','edit','link')}</div>${demoOnly()}`
}
function proVoiceAction(k,b){
 if(k==='proVoice'){
  pv={lead:page==='lead'?leadsData().find(x=>x.id===focusLead):null};
  return go(k)
 }
 if(!k.startsWith('pv')||page!=='proVoice')return false;
 if(k==='pvSpeak'){
  if(pvRec){pvRec.stop();return}
  if(!(window.SpeechRecognition||window.webkitSpeechRecognition)){notice(t('pvFail'));$('pvNote').focus();return}
  return dialog('pvSpeak',`<p>${local('Przeglądarka może wysłać nagranie do usługi rozpoznawania mowy. Pomiń dane osobowe.|Браузер может отправить звук в сервис распознавания речи. Не называй личные данные.|Браузер може передати звук сервісу розпізнавання мовлення. Не називай особистих даних.|Your browser may send audio to a speech service. Leave out personal details.')}</p>${btn('pvStart','pvStart','pvMic','primary wide')}`)
 }
 if(k==='pvStart')return pvStart();
 pvStop();
 if(k==='pvSample'){$('pvNote').value=t(k);return}
 if(k==='pvBuild'){
  const note=$('pvNote').value.trim();
  if(pv.data&&pv.note===note){pv.step=1;render();pvRead();return}
  pv.note=note;
  if(!pv.note){$('pvNote').focus();return notice(t('empty'))}
  pv.data=pvParse(pv.note);
  pv.data.scope=(pv.lead?leadTitle(pv.lead):pv.data.rows.some(a=>+a.q)?local('Montaż armatury|Монтаж сантехники|Монтаж сантехніки|Plumbing installation'):pv.note).slice(0,40)
 }
 if(k.startsWith('pvShop')){
  pvProducts.forEach((n,i)=>$('pvU'+i).value=supply[n][2][+k.at(-1)]);pvRead();return
 }
 if(k==='pvBack')pv.data=pvRead();
 if(k==='pvPreview'){
  const d=pvRead(),bad=$('pvForm').querySelector(':invalid');
  if(bad){bad.reportValidity();return}
  if(d.extra&&!d.other){$('pvOther').focus();return notice(t('pvOther'))}
  pv.data=d
 }
 if(k==='pvDownload'){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+pvText()],{type:'text/plain;charset=utf-8'}));
  a.download='WorkHub-Amis.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
 }
 if(k==='pvCopy'){
  const text=pvText(),fallback=()=>{dialog('pvCopy',`<textarea readonly id="pvManual" rows="9">${esc(text)}</textarea>`);$('pvManual').select()};
  if(!navigator.clipboard)return fallback();
  navigator.clipboard.writeText(text).then(()=>notice(t('copied')),fallback);return
 }
 if(k==='pvBid'&&pv.lead){
  const d=pv.data;
  pv.step=0;back();bidDialog();
  if(!$('bidCost'))return;
  $('bidCost').value=d.labour;$('bidWarranty').value=d.months;
  const parts=pvParts(d).slice(-6);
  $('bidText').value=[...d.rows.map((a,i)=>a.q?a.q+' × '+supply[pvProducts[i]][1]:''),d.other,
   ...[parts[0],...parts.slice(2,5)].map(a=>a.join(' ')),d.scope].filter(Boolean).join(' · ').slice(0,240);
  const text=$('bidText'),field=$('bidCost');
  let last=text.value,amount=parts[3][1];
  field.addEventListener('input',()=>{
   if(!field.validity.valid||text.value!==last)return;
   const next=zl(Math.round((d.goods+d.shipping+field.valueAsNumber)*100)/100);
   last=text.value=last.replace(t('price')+' '+amount,t('price')+' '+next);
   amount=next
  });
  return
 }
 if(!['pvPreview','pvBuild','pvEdit','pvBack'].includes(k))return false;
 pv.step=k==='pvBack'?0:k==='pvPreview'?2:1;
 render();if(pv.step===1)pvRead()
}

Object.assign(texts,{
 atCode:'Kod modelu|Код модели|Код моделі|Model code',
 atDiff:'Inny model|Другая модель|Інша модель|Wrong model',
 atOk:'Zgodne|Совпало|Збіг|Match',
 atExtra:'Dopłata|Доплата|Доплата|Extra',
 atBox:'W paczce|В коробке|У коробці|In box',
 atCash:'Cena na paragonie|Цена в чеке|Ціна в чеку|Receipt price',
 atPaid:'Chcę tę cenę|Согласовать цену|Погодити ціну|Accept price',
 atPhoto:'Etykieta|Этикетка|Етикетка|Label',
 atSlip:'Paragon|Чек|Чек|Receipt',
 atSwap:'Poproś o wymianę|Запросить обмен|Запросити обмін|Request exchange',
 atRetry:'Sprawdź nową paczkę|Проверить замену|Перевірити заміну|Check replacement',
 atRead:'Wpisz kod i cenę z dokumentu.|Впиши код и цену с чека вручную.|Вкажи код і ціну з чека вручну.|Enter the code and price from the receipt.',
 atItem:'W zamówieniu|В заказе|У замовленні|Ordered',
 atArrive:'Odbiór i montaż|Доставка и монтаж|Доставка і монтаж|Delivery and fitting'
});
let at;
const avImg=v=>typeof v==='string'&&/^data:image\/jpeg;base64,[a-z0-9+/]+=*$/i.test(v)?v:'';
const atSame=(j,p)=>j?.purchase&&['n','i','to','via','price','total','fee'].every(k=>j.purchase[k]===p[k]);
const avPending=new Map();
texts.avWait='Trwa odczyt zdjęcia|Фото обрабатывается|Фото обробляється|Reading image';
texts.avRepeat='Powtórzone zdjęcie lub numer dokumentu. Sprawdź źródło.|Повтор фото или номера документа. Сверь с оригиналом.|Повтор фото чи номера документа. Звір з оригіналом.|Repeated photo or document number. Check the original.';
texts.avUndo='Wycofaj etapy i rezerwację|Сбросить этапы и снять резерв|Скинути етапи та зняти резерв|Reset steps and release hold';
const avRef=x=>String(x||'').trim().toUpperCase().replace(/\s/g,'');
const avDup=(id,r)=>r&&Object.entries({...readLocal(axSaved),...Object.fromEntries(Object.entries(readLocal(hpKey)).filter(([,x])=>x?.cover).map(([k,x])=>[k,x.cover]))}).some(([k,v])=>k!==id&&avRef(v?.ref)===avRef(r));
const avPics=s=>['label','slip','before','middle','after'].map(k=>avImg(s[k])).filter(Boolean);

const atIndex=code=>supply.findIndex((el,i)=>[stockID(i).toUpperCase(),el[1].toUpperCase()].includes(String(code).trim().toUpperCase()));
function axTryTap(){
 const n=1,day=arWorkday(warsaw(),1)+11*36e5;
 const j={id:'',category:0,service:0,sample:0,photos:[],type:'one',address:t('place'),district:'',createdAt:Date.now(),description:t('gwTap'),
 booked:{kind:'sample',name:'Adam K.',price:175,cost:zl(175),warranty:6,at:day,slot:labelSlot(day),state:'confirmed'},
 suggestion:{name:'Adam K.',n,i:0,note:local(specs[n])}};
 const p={n,via:1,to:1,i:0};
 j.purchase={...p,...priceTap(p),product:goodsName(n),received:false};
 at={j,log:[]};atFill('wrong');go('tapCheck')
}
function atFill(mode){
 const {j}=at,p=j.purchase,n=mode==='wrong'?(p.n===0?1:0):p.n;
 Object.assign(at,{mode,code:stockID(n),price:mode==='wrong'?supply[n][2][p.i]:p.price+(mode==='more'?30:0),reply:false,swap:false,label:'',slip:'',hint:''})
}
function atLink(j){
 const p=j.purchase;
 if(!p||p.received||hasProof(j.id)||p.via===1&&!hasVisit(j))return '';
 let s=axLabel('at-existing',t('axCheck'),local('Model, paragon i cena|Модель, чек и цена|Модель, чек і ціна|Model, receipt and price'),'axScan');
 if(hasVisit(j)){
  let day=mid(warsaw()),d=p.via===2?2:p.via===1?0:1;
  day=arWorkday(day,d);
  const risk=day>=mid(j.booked.at)&&p.via!==1;
  s+=axLabel('changeVisit',t('atArrive'),(risk?local('Sprawdź termin dostawy|Уточни срок доставки|Уточни строк доставки|Check delivery time'):p.via===1?local('Odbiera fachowiec|Заберёт мастер|Забере майстер|Pro pickup'):local('Odbiór ok.|Получение около|Отримання близько|Pickup around')+' '+dateFmt(day))+' · '+esc(j.booked.slot),risk?'axFlag':'clockwork')
 }
 return s
}
function atCard(i,k,price,alt=false){
 const n=i<0?'—':supply[i][1];
 return `<div class="axModel${alt?' axMismatch':''}"><small>${t(k)}</small><b>${n}</b><span>${i>=0?local(specs[i]).match(/Ø[\d.,]+ ?[a-zа-я]+/i)?.[0]||stockID(i):esc(at.code)}</span><strong>${zl(price)}</strong></div>`
}
function tapCheck(){
 const {j,code,price,mode,swap,reply}=at,p=j.purchase,n=atIndex(code),wrong=n!==p.n,d=axMoney(price-p.price),extra=d!==0,rec=j.suggestion,other=rec&&rec.n!==p.n;
 const msg=wrong?(n<0?t('atRead'):local('Kod nie zgadza się z zamówieniem. Wstrzymaj montaż.|Код не совпадает с заказом. Подожди с установкой.|Код не збігається із замовленням. Зачекай із монтажем.|The code differs from the order. Pause installation.')):extra?local('Model się zgadza. Różnica na paragonie|Модель та же. Разница по чеку|Модель та сама. Різниця у чеку|Model matches. Receipt difference')+' '+(d>0?'+':'')+zl(d)+'.':local('Kod i cena się zgadzają. Sprawdź stan towaru przed odbiorem.|Код и цена совпали. Проверь состояние товара перед приёмкой.|Код і ціна збігаються. Перевір стан товару перед прийманням.|Code and price match. Check the condition before accepting.');
 const ask=swap?axTip(t('axAnswer')+' · '+stockist(p.i)+' — '+local('Nowa paczka gotowa|Замена готова|Заміна готова|Replacement ready')+' · '+supply[p.n][1])+btn('at-match','atRetry','axScan','primary wide'):wrong?btn('at-swap','atSwap','chat','primary wide')+(n<0?'':reply?axTip(t('axAnswer')+' · '+local('Nie potwierdzam zamiany. Proszę o model z zamówienia.|Замену не подтверждаю. Попроси модель из заказа.|Заміну не підтверджую. Попроси модель із замовлення.|I can’t confirm this substitution. Request the original model.')):btn('at-query','axDiscuss','','link wide')):extra&&!reply?btn('at-query','axDiscuss','chat','primary wide'):`${extra?axTip(t('axAnswer')+' · '+local('Sklep potwierdził nową cenę. Praca bez zmian.|Магазин подтвердил новую цену. Работа без изменений.|Магазин підтвердив нову ціну. Робота без змін.|Shop confirmed a price change. Labour unchanged.')):''}${btn('at-receive',extra?'atPaid':'tapPickup','check','primary wide')}`;
 return axHeader(supply[p.n][1],(j.id||t('example'))+' · '+(rec&&!other?esc(rec.name):stockist(p.i)),p.n<2?axFaucet:ic('axScan'))+
 (!j.id?axGrid('at-'+mode,[['at-wrong',t('atDiff')],['at-match',t('atOk')],['at-more',t('atExtra')]]):'')+
 `<div class="axModels">${atCard(p.n,'atItem',p.price)}${atCard(n,'atBox',price,wrong||extra)}</div>`+
 (other?axTip(t('fromPro')+' · '+supply[rec.n][1]+' — '+local('Potwierdź zamianę z fachowcem.|Согласуй замену с мастером.|Погодь заміну з майстром.|Check the substitution with the pro.'),true):'')+
 (price>0?axTip(msg,wrong||extra):axTip(t('atRead'),true))+(wrong?'':`<div class="paper axBreak">${axNote(t('part'),zl(price))}${axNote(shipChoices(p.i,p.to)[p.via][0],zl(p.fee))}${Number.isFinite(j.booked?.price)?axNote(t('teamCost'),zl(j.booked.price)):''}${axNote(t(Number.isFinite(j.booked?.price)?'axSum':'collectPrice'),zl(price+p.fee+(j.booked?.price||0)))}</div>`)+
 (price>0?ask:'')+(!wrong&&extra&&price>0?axBtn('at-match',local('Odrzuć i poproś o korektę|Отклонить и запросить исправление|Відхилити й попросити виправити|Decline and ask to correct'),'','link'):'')+
 `<details class="paper axTrail" ${j.id&&mode==='input'||at.hint?'open':''}><summary>${t('atCode')} · ${t('atSlip')} · ${t('axPic')}</summary>
 <div class="axImages">${axPhoto('atLabel',t('atPhoto'),at.label)}${axPhoto('atSlip',t('atSlip'),at.slip)}</div>
 <p>${at.hint||t('atRead')}</p><section class="connectForm">
 <label>${t('atCode')}<input id="atCode" required maxlength="42" value="${esc(code)}"></label>
 <label>${t('atCash')} · zł<input id="atPrice" required type="number" inputmode="decimal" min="0.01" max="999999" step="0.01" value="${price||''}"></label>${btn('at-input','axCheck','axScan','outline wide')}</section></details>`+
 axHistory(at)+(j.id?'':btn('at-show','axRec','facade','outline wide'))+axMeta()
}
function atSync(draft){
 if(!at.j.id)return true;
 const book=loadBook(),j=book.records.find(x=>x.id===at.j.id);
 if(!j?.purchase||hasProof(j.id)||j.purchase.received||!atSame(j,at.j.purchase))return false;
 j.purchase.pending=!!(at.label||at.slip)||at.swap||atIndex(at.code)!==j.purchase.n||at.price!==j.purchase.price;
 j.purchase.review={code:at.code,price:at.price,swap:at.swap,label:at.label,slip:at.slip,log:at.log};
 if(draft){Object.assign(j.purchase.review,draft);j.purchase.pending=true}
 return writeLocal(RECORDS,book)
}
function atAction(k){
 if(k==='existing'){
  const j=findRecord();
  if(!j?.purchase||j.purchase.received)return;
  at={j,log:[]};atFill('input');const r=j.purchase.review;
  if(r)Object.assign(at,{code:String(r.code||''),price:Number(r.price)||0,swap:!!r.swap,label:avImg(r.label),slip:avImg(r.slip),log:Array.isArray(r.log)?r.log:[]});
  return go('tapCheck')
 }
 if(!at||page!=='tapCheck')return;
 if(k==='show')return dialog('fromPro',`<section class="connectForm"><b>Adam K. · ${t('example')}</b>${productPreview(1,0)}${productPreview(1,1)}${btn('close','back','back','outline wide')}${btn('demoRecommendation','suggestGoods','send','primary wide')}</section>`);
 const p=at.j.purchase;
 if(avPending.size)return notice(t('avWait'));
 if(['receive','query','swap'].includes(k)&&($('atCode').value!==at.code||+$('atPrice').value!==at.price||!$('atPrice').validity.valid))return atAction('input');
 if(k==='input'){
  const c=$('atCode'),v=$('atPrice');c.value=c.value.trim();
  if(!c.reportValidity()||!v.reportValidity())return;
  Object.assign(at,{mode:'manual',code:c.value,price:+v.value,swap:false,reply:false,hint:''});
  at.log=axLog(at,at.code+' · '+zl(at.price))
 }else if(k==='query'||k==='swap'){
  at[k==='swap'?'swap':'reply']=true;
  at.log=axLog(at,t(k==='swap'?'atSwap':'axDiscuss')+' · '+at.code+' · '+zl(at.price))
 }else if(k==='receive'){
  if(atIndex(at.code)!==p.n||at.price!==p.price&&!at.reply||at.swap)return;
  const book=loadBook(),j=at.j.id?book.records.find(x=>x.id===at.j.id):{...at.j,id:nextShopID(book)};
  if(!atSame(j,p)||j.purchase.received||hasProof(j.id)||j.purchase.via===1&&!hasVisit(j))return;
  const log=axLog(at,t(at.price===p.price?'tapPickup':'atPaid')+' · '+stockID(p.n)+' · '+zl(at.price));
  j.purchase={...p,price:at.price,total:axMoney(at.price+p.fee),received:true,pending:false};delete j.purchase.review;
  if(!at.j.id)book.records.push(j);
  book.activeId=j.id;
  const old=localStorage.getItem(axSaved);
  if(!axUpdate(j.id,{label:at.label,slip:at.slip,log,expected:p.price}))return;
  if(!writeLocal(RECORDS,book)){if(old==null)localStorage.removeItem(axSaved);else localStorage.setItem(axSaved,old);return}
  focusOrder=j.id;stack=['home','jobs'];page='matches';at=null;
  if(hasVisit(j))return avOpen(j.id);
  return render()
 }else if(['wrong','match','more'].includes(k)){
  if(at.swap||at.reply)at.log=axLog(at,t(at.swap?'atRetry':'atItem')+' · '+zl(p.price));
  atFill(k)
 }
 if(atSync())render()
}
document.addEventListener('change',async e=>{
 if(!['atSlip','atLabel'].includes(e.target.id)||!at||page!=='tapCheck')return;
 const prev=at,f=e.target.files[0];if(!f)return;
 const label=e.target.id==='atLabel',key=e.target.id;avPending.set(key,f);
 try{
  const {image,raw}=await axReadPic(f,true);
  if(prev!==at||page!=='tapCheck'||avPending.get(key)!==f)return;
  const n=raw?supply.findIndex((_,i)=>raw.toUpperCase().split(/[^A-Z0-9]+/).includes(stockID(i).toUpperCase())):-1;
  at[label?'label':'slip']=image;
  if(n>=0)$('atCode').value=stockID(n);
  at.code=n>=0?stockID(n):label?'':$('atCode').value;at.price=$('atPrice').validity.valid?+$('atPrice').value:at.price;
  const hasPrice=!label&&raw.match(/(?:razem|suma|итого|всего|разом|total)\D{0,6}(\d{1,5}[.,]\d\d)\b/i);
  if(hasPrice&&+hasPrice[1].replace(',','.')>0)at.price=+hasPrice[1].replace(',','.');
  if(!label&&!hasPrice)at.price=0;
  at.hint=at.slip&&at.label===at.slip?t('avRepeat'):n>=0||hasPrice?t('axCheck'):t('atRead');at.reply=false;at.swap=false;at.mode='manual';atSync();stayHere()
 }catch{notice(t('atRead'))}finally{if(avPending.get(key)===f)avPending.delete(key)}
});
// Retain a manual discrepancy even if the buyer backs out before tapping Check.
document.addEventListener('change',e=>{
 if(page!=='tapCheck'||!at?.j.id||!['atCode','atPrice'].includes(e.target.id))return;
 const code=$('atCode').value.trim(),price=+$('atPrice').value;
 if(code!==at.code||price!==at.price)atSync({code,price})
});


Object.assign(texts,{
 arUnload:'Rozładunek|Разгрузка|Розвантаження|Unloading',
 arTruck:'Bez rozładunku|Без разгрузки|Без розвантаження|No unloading',
 arHDS:'Z rozładunkiem|С разгрузкой|З розвантаженням|With unloading',
 arStore:'Dostawa sklepu|Доставка магазина|Доставка магазину|Store delivery',
 arGround:'Rozładunek na ziemię. Wniesienie na dach wymaga osobnej wyceny.|Выгрузка на землю. Подъём на крышу нужно согласовать и оценить отдельно.|Вивантаження на землю. Підйом на дах узгоджується й оцінюється окремо.|Ground-level unloading. Request a separate quote for lifting to the roof.',
 arOwn:'Sam organizujesz transport i rozładunek. Ich koszt jest poza wyceną.|Перевозку и разгрузку организуете сами. Их стоимость в смету не входит.|Перевезення та розвантаження організовуєте самостійно. Ці витрати не входять у кошторис.|Arrange pickup and unloading yourself. Neither cost is in this estimate.',
 arSeparate:'Osobno za rozładunek|Отдельно за разгрузку|Окремо за розвантаження|Separate unloading fee',
 arOwnGear:'Własny sprzęt · 0 zł|Своя техника · 0 zł|Своя техніка · 0 zł|Own equipment · 0 zł',
 arNeed:'Potrzebuję auta z rozładunkiem|Нужна машина с разгрузкой|Потрібне авто з розвантаженням|I need a truck with unloading',
 arCost:'Znam cenę rozładunku|Знаю цену разгрузки|Знаю ціну розвантаження|I know the unloading fee',
 arPickup:'Odbiór własny|Самовывоз|Самовивіз|Pickup',
 arCarrier:'Dla przewoźnika|Перевозчику|Перевізнику|Carrier',
 arNow:'Gotowość sklepu|Готовность магазина|Готовність магазину|Store ready',
 arCrew:'Start ekipy|Выход бригады|Вихід бригади|Crew starts',
 arOrder:'Plan dostawy|График поставки|Графік поставки|Delivery plan'
});
let arBefore=null,arMode='unknown',arAmount='';
// Weekday closures in Poland, including Easter Monday and Corpus Christi.
function arClosed(ms){
 const d=new Date(ms),y=d.getUTCFullYear();
 if([0,6].includes(d.getUTCDay())||[101,106,501,503,815,1101,1111,1224,1225,1226].includes(100*(d.getUTCMonth()+1)+d.getUTCDate()))return true;
 // Gregorian Easter, valid for planning years in 1900–2099.
 const a=y%19,h=(19*a+24)%30,i=h-Math.floor(h/28),j=(y+Math.floor(y/4)+i-13)%7;
 const easter=Date.UTC(y,2,28+i-j);
 return ms===easter+dayMs||ms===easter+60*dayMs
}
const arWorkday=(day,n)=>{
 let d=mid(day);
 while(n>0){d+=dayMs;if(!arClosed(d))n--}
 return d
};
const arSlot=p=>dateFmt(p.arAt)+(p.delivery===2?' · 11:00–14:00':p.delivery===3?' · 09:00–12:00':'');
const arDates=p=>p.arAt?axNote(t('freightRoof'),arSlot(p))+axNote(t('arCrew'),dateFmt(arWorkday(p.arAt,1))):'';
const arRow=p=>p.delivery===2&&p.unload?prefix(t('arUnload'),zl(p.unload)):'';
function arClear(){
 delete project.unload;delete project.arAt;project.deposit=0
}
function arStart(p){
 arBefore=project;
 project={...p};
 arMode=p.delivery===3?'need':p.delivery!==2||p.unload==null?'unknown':p.unload?'cost':'free';
 arAmount=p.unload||'';
 arRecalc();go('roofPilot')
}
function axPilot(){
 arStart({...freshRoof(),width:14,area:200,gutters:20,survey:true,exampleLoan:true})
}
function arRecalc(choice){
 const p=project,i=p.shop;
 const [platform,crane]=freightQuotes(2,i?2:0,1);
 const delta=crane.price-platform.price;
 const extra=arMode==='free'?0:arMode==='cost'&&/^\d{1,5}$/.test(arAmount)&&Number.isInteger(+arAmount)&&+arAmount>0&&+arAmount<=99999?+arAmount:null;
 const known=extra!=null,prefer=known&&extra<delta?2:3;
 p.delivery=choice||prefer;
 p.unload=p.delivery===2?extra:null;
 const ready=arWorkday(Math.max(warsaw(),p.at||0),shops[i].days);
 p.arAt=arWorkday(ready,1);
 const b=basket(p);
 return {platform,crane,delta,extra,known,prefer,ready,goods:b.goods,base:b.goods+work(p)}
}
function arResults(){
 const p=project,L=local;
 const {platform,crane,delta,extra,known,prefer,ready,goods,base}=arRecalc();
 const equal=extra===delta;
 const same=L('Ceny są równe. Porównaj godziny i dojazd.|Цены равны. Сравни время и подъезд к дому.|Ціни рівні. Порівняй час і під’їзд до будинку.|Prices match. Compare timing and site access.');
 const tie=L('Ta sama cena|Цена одинаковая|Однакова ціна|Same price');
 const need=arMode==='need';
 const separate=L('Rozładunek osobno|Разгрузка отдельно|Розвантаження окремо|Separate unloading');
 const included=L('Rozładunek w cenie|Разгрузка включена|Розвантаження в ціні|Unloading included');
 const hint=need?L('Wybierz auto z rozładunkiem. Kierowca zdejmie ładunek na ziemię.|Выберите машину с разгрузкой. Водитель выгрузит материалы на землю.|Оберіть авто з розвантаженням. Водій вивантажить матеріали на землю.|Choose unloading. The driver will place the goods on the ground.'):
 known?equal?same:(prefer===2?separate:included)+' · '+L('oszczędzasz |экономия |економія |save ')+zl(Math.abs(delta-extra)):
 arMode==='cost'?L('Wpisz całe złote od 1 do 99 999.|Введите целую сумму от 1 до 99 999 zł.|Введіть цілу суму від 1 до 99 999 zł.|Enter a whole amount from 1 to 99,999 zł.'):
 L('Sprawdź, czy ekipa ma sprzęt i ile kosztuje rozładunek. Bez tej ceny nie wskażę tańszej opcji.|Уточните у бригады, есть ли техника и сколько стоит разгрузка. Без этого сравнить цены нельзя.|Уточніть у бригади, чи є техніка та скільки коштує розвантаження. Без цього ціни не порівняти.|Ask the crew about equipment and unloading fees before comparing prices.');
 const card=(q,id)=>{
  const flat=id===2,n=flat?extra:0,price=q.price+(n||0);
  return `<section class="paper bidCard arOption ${known&&!equal&&prefer===id?'arWinner':''}">
   <div class="postTop"><strong>${flat?separate:included}</strong><b>${n==null?'≥ ':''}${zl(price)}</b></div>
   <p class="roofHint">${q.name} · ${flat?'11:00–14:00':'09:00–12:00'}</p>
   ${prefix(t('freightRoof'),zl(q.price))}${prefix(t('arUnload'),flat?(known?zl(n):t('unknown')):t('incl'))}
   <div class="arTotal">${prefix(t('costRoof'),n==null?'≥ '+zl(base+price):zl(base+price))}</div>
   ${n==null?axBtn('ar-cost',L('Podaj koszt rozładunku|Указать цену разгрузки|Вказати ціну розвантаження|Add unloading fee')):axBtn('ar-pay'+id,L('Wybierz i oblicz raty|Выбрать и рассчитать платёж|Обрати й розрахувати платіж|Select and calculate payment'),'right',(known||need)&&prefer===id&&!equal?'primary':'outline')}
  </section>`
 };
 return `${axTip(hint,!known&&!need)}
 <div class="arQuick">${[[separate,(known?'':'≥ ')+zl(platform.price+(extra||0)),2],[included,zl(crane.price),3]].map(([k,v,n])=>`<div class="${(known||need)&&prefer===n&&!equal?'isLower':''}"><small>${k}</small><b>${v}</b><small class="arParts">${n===2?zl(platform.price)+' + '+(known?zl(extra):'?'):L('Kierowca rozładuje|Разгрузит водитель|Розвантажить водій|Driver unloads')}</small></div>`).join('')}</div>
 <p class="roofExplain arGround">${t('arGround')}</p>
 ${need?'':`<p class="roofExplain">${L('Jeśli rozładunek kosztuje mniej niż |Если отдельная разгрузка дешевле |Якщо окреме розвантаження дешевше за |If separate unloading costs less than ')}${zl(delta)}${L(', wybierz auto bez tej usługi. Powyżej tej kwoty wybierz rozładunek w cenie.|, выгоднее заказать только перевозку. Если дороже, выбирайте машину с разгрузкой.|, вигідніше замовити лише перевезення. Якщо дорожче, оберіть авто з розвантаженням.|, book transport only. Above that, choose unloading included.')}</p>`}
 <section class="paper arCalendar">
 ${axNote(t('arNow'),dateFmt(ready))}${axNote(t('freightRoof'),dateFmt(p.arAt))}${axNote(t('arCrew'),dateFmt(arWorkday(p.arAt,1)))}
 <p class="roofHint">${L('Plan roboczy. Potwierdź terminy i wjazd z kierowcą i ekipą.|План на будни. Согласуй даты и подъезд с водителем и бригадой.|План на будні. Узгодь дати й під’їзд із водієм та бригадою.|Weekday estimate. Confirm dates and access with the driver and crew.')}</p></section>
 ${prefix(t('goodsRoof'),zl(goods))}${prefix(t('teamCost'),zl(work(p)))}
 ${need?card(crane,3):card(platform,2)+card(crane,3)}
 ${axBtn('axCompareRoof',t('axCost')+' · '+t(prefer===2?'arTruck':'arHDS'),'axDoc')}
 ${quoteSummary(1,p)}
 <p class="roofExplain">${L('Jeden kurs. Potwierdź masę ładunku i zasięg dźwigu.|Один рейс. Проверь вес груза и вылет стрелы крана.|Один рейс. Перевір вагу вантажу й виліт стріли крана.|One trip. Verify load weight and crane reach.')}</p>${axMeta()}`
}
function roofPilot(){
 const L=local,p=project;
 return `${axHeader(square(p.area),(p.exampleLoan?t('example'):p.id)+' · '+L('Po pomiarze|После замера|Після заміру|After survey'),house)}
 <div class="hours arShops">${shops.map((s,i)=>`<button data-a="ar-shop-${i}" aria-pressed="${i===p.shop}">${s.name}</button>`).join('')}</div>
 <p class="roofExplain">${depot(p.shop)} → ul. Lipowa 14 · ${t('example')}</p>
 <h3>${L('Możesz rozładować materiały na budowie?|Можете разгрузить материалы на участке?|Можете розвантажити матеріали на ділянці?|Can you unload the materials on site?')}</h3>
 <div class="hours arModes">${[['free',t('arOwnGear')],['need',t('arNeed')],['cost',t('arCost')],['unknown',L('Nie wiem|Не уверен|Не впевнений|Not sure')]].map(([s,name])=>`<button data-a="ar-${s}" aria-pressed="${s===arMode}">${name}</button>`).join('')}</div>
 ${arMode==='cost'?`<label class="arPrice">${t('arUnload')} · PLN (1–99 999)<input type="number" step="1" inputmode="numeric" id="arFee" min="1" max="99999" value="${esc(arAmount)}" required placeholder="250"></label>`:''}
 <div id="arResult" aria-live="polite">${arResults()}</div>`
}
document.addEventListener('input',e=>{
 if(e.target.id!=='arFee')return;
 arAmount=e.target.value;$('arResult').innerHTML=arResults()
});
function arAction(k){
 if(k==='existing')return arStart(project);
 if(k.startsWith('shop-')){
  if(+k.at(-1)!==project.shop){arMode='unknown';arAmount='';project.shop=+k.at(-1)}
 }else if(['free','need','cost','unknown'].includes(k))arMode=k;
 else if(['pay2','pay3'].includes(k)){
  const id=+k.at(-1);if(id===2&&!arRecalc().known)return;
  arRecalc(id);project.deposit=0;project.funding='bank';
  if(project.cash>=bankGross(project))project.cash=0;
  return go('payRoof')
 }else return false;
 stayHere();
 if(k==='cost')$('arFee')?.focus()
}


Object.assign(texts,{
  aqGoods:'Kontrola dostawy|Сверка поставки|Звірка поставки|Delivery check',
  aqCount:'Dostarczono|Получено|Отримано|Delivered',
  aqLot:'Numer partii|Номер партии|Номер партії|Batch number',
  aqSerial:'Numer seryjny lub kod modelu|Серийный номер или код модели|Серійний номер або код моделі|Serial number or model code',
  aqDetails:'Sprawdź pozycje|Сверить по строкам|Звірити за рядками|Check line items',
  aqPhoto:'W trakcie|В процессе|У процесі|In progress',
  aqFix:'Poproś o wyjaśnienie|Запросить пояснение|Запросити пояснення|Ask for details',
  aqDocs:'Dokumenty|Документы|Документи|Documents',
  aqMissing:'Do uzupełnienia|Стоит добавить|Варто додати|Missing',
  aqQuestion:'Pytanie do wykonawcy|Вопрос исполнителю|Питання виконавцю|Question for the pro'
});
function aqLines(j){
 const {workCost,total,materials,fare}=avCosts(j);
 if(!Number.isFinite(total))return [];
 return [[t('teamCost'),workCost],[t('goodsRoof'),materials],[t('freightRoof'),fare]].filter(x=>x[1]!=null)
}
function aqInvoice(j){
 const rows=aqLines(j),s=axRecord(j.id);
 dialog('aqDetails',`<section class="connectForm"><small>${j.id} · ${t('atItem')} → ${t('avDue')}</small>
 ${rows.map(([k,v],i)=>`<label>${k} · ${zl(v)}<input id="aqCost${i}" type="number" min="0" step="0.01" required max="9999999" inputmode="decimal" value="${esc(s.lines?.[i]??v)}"></label>`).join('')}
 ${btn('av-lines','avCheck','axScan','primary wide')}${axMeta()}</section>`)
}
function aqSave(j){
 const rows=aqLines(j),lines=[],diff=[];
 for(const [i,[k,v]] of rows.entries()){
  const el=$('aqCost'+i);
  if(!el.reportValidity())return;
  lines.push(+el.value);
  if(+el.value!==v)diff.push(k+' · '+zl(v)+' → '+zl(+el.value))
 }
 const note=diff.join(' / ');
 closePanel();avPatch({lines,rowAlert:note,asked:false},note||t('aqDetails')+' ✓');render()
}
function aqInspect(j,s,done){
 const roof=j.id.startsWith('D-');
 const model=j.purchase?supply[j.purchase.n][1]:'';
 if(!roof&&!model)return '';
 const rows=roof?basket(j).rows:[];
 const doc=s.ref||s.serial;
 return `<details class="paper axTrail" ${s.shortage?'open':''}><summary>${t(roof?'aqGoods':'aqDocs')} ${doc&&!s.shortage?'✓':''}</summary>
 ${done?`<p>${esc(s.serial||model)} · ${esc(s.ref||'—')}</p>`:`<section class="connectForm">
 <label>${t(roof?'aqLot':'aqSerial')}<input id="aqSerial" type="text" maxlength="70" value="${esc(s.serial||model)}"></label>
 <label>${t('hpProof')}<input id="aqRef" maxlength="70" value="${esc(s.ref||'')}"></label>
 ${rows.map(([k,v,u],i)=>`<label>${k} · ${v} ${u}<small>${t('aqCount')} (${u})</small><input id="aqQty${i}" type="number" min="0" max="99999" required step="0.01" inputmode="decimal" value="${esc(s.qty?.[i]??v)}"></label>`).join('')}
 ${btn('av-docs','hpMove','save','outline wide')}</section>`}
 ${s.shortage?axTip(esc(s.shortage),true):''}</details>`
}
function aqSaveDocs(j){
 const ref=$('aqRef').value.trim(),serial=$('aqSerial').value.trim(),qty=[],diff=[];
 if(j.id.startsWith('D-'))for(const [i,[k,v,u]] of basket(j).rows.entries()){
  const el=$('aqQty'+i);
  if(!el.reportValidity())return;
  qty.push(+el.value);
  if(+el.value!==v)diff.push(k+' · '+v+' → '+el.value+' '+u)
 }
 if(j.purchase&&serial&&atIndex(serial)>=0&&atIndex(serial)!==j.purchase.n)diff.push(t('atDiff'));
 const shortage=diff.join(' / ');
 avPatch({ref,serial,qty,shortage,asked:false},[t('aqDocs'),serial,ref,shortage||qty.map(x=>x+'').join(' · ')].filter(Boolean).join(' · '));
 render()
}
function aqDocsTip(d){
 if(!axObj(d.id)||!d.product&&!d.roof)return '';
 const s=axRecord(d.id);
 const needs=[!s.ref&&!s.slip?t('hpProof'):'',!s.serial?t(d.roof?'aqLot':'aqSerial'):''].filter(Boolean);
 return needs.length?`<p class="fine">${t('aqMissing')} · ${needs.join(' · ')}</p>${btn('av-open-'+d.id,'aqDocs','axDoc','link wide')}`:''
}
function aqDispute(s){
 if(!s.shortage&&!s.rowAlert)return '';
 return axTip(t('aqQuestion')+' · '+local('Dlaczego wartości różnią się od zamówienia? Proszę o sprawdzenie przed odbiorem.|Почему данные расходятся с заказом? Прошу проверить до приёмки.|Чому дані відрізняються від замовлення? Прошу перевірити до приймання.|Why do these items differ from our order? Please check before handover.')+' '+esc([s.rowAlert,s.shortage].filter(Boolean).join(' / ')),true)+
 (s.rowAlert?btn('av-edit','aqDetails','axDoc','outline wide'):'')+
 (s.asked?axTip(t('axAnswer')+' · '+local('Sprawdzę z dostawcą. Wprowadź poprawione dane po weryfikacji.|Проверю с поставщиком. После сверки внеси исправленные данные.|Перевірю з постачальником. Після звірки внеси виправлені дані.|I’ll check with the supplier. Enter corrected figures after verification.')):btn('av-ask','aqFix','chat','outline wide'))
}

Object.assign(texts,{
 avHold:'Zarezerwuj kwotę · demo|Зарезервировать · демо|Зарезервувати · демо|Reserve funds · demo',
 avHeld:'Rezerwa do odbioru · demo|Резерв до приёмки · демо|Резерв до приймання · демо|Held until acceptance · demo',
 avPaid:'Prace rozliczone · demo|Работа оплачена · демо|Робота оплачена · демо|Labour released · demo',
 avIssue:'Zgłoś problem|Сообщить о проблеме|Повідомити про проблему|Report a problem',
 avSolved:'Sprawdzone i poprawione|Проверил, исправлено|Перевірено, виправлено|Checked and fixed',
 avProof:'Zdjęcia i historia|Фото и история|Фото й історія|Photos and history',
 avDue:'Kwota na fakturze|Сумма в счёте|Сума в рахунку|Invoiced total',
 avCheck:'Sprawdź kwotę|Сверить сумму|Звірити суму|Check invoice',
 avSteps:'Odbiór etapami|Приёмка по этапам|Приймання за етапами|Staged sign-off',
 avReady:'Prace gotowe|Работы проверены|Роботи перевірені|Work checked',
 avBefore:'Przed|До|До|Before',
 avAfter:'Po|После|Після|After',
 avDemo:'Nikt nie pobiera pieniędzy. W demo tylko robocizna czeka na odbiór klienta.|Деньги не списываются. В демо только оплата работы ждёт подтверждения клиента.|Гроші не списуються. У демо тільки оплата роботи чекає підтвердження клієнта.|No money moves. Only labour is held until customer acceptance in this demo.',
 avUnpaid:'Anuluj rezerwę|Снять резерв|Зняти резерв|Cancel hold'
});
let avID='';
const avPayment=id=>t(hasProof(id)?'avPaid':'avHeld');
function avState(id){
 const s=axRecord(id),j=axObj(id);
 if(!j||hasProof(id)||!gwStart(id))return s;
 if(s.lines){
  const rows=aqLines(j);
  if(s.lines.length!==rows.length||rows.some(([,v],i)=>s.lines[i]!==v))s.rowAlert=s.rowAlert||t('aqDetails')
 }
 if(j.id.startsWith('D-')&&s.qty){
  const rows=basket(j).rows;
  if(rows.length!==s.qty.length||rows.some(([,v],i)=>s.qty[i]!==v))s.shortage=s.shortage||t('aqCount')
 }else if(j.purchase&&s.serial&&atIndex(s.serial)>=0&&atIndex(s.serial)!==j.purchase.n)s.shortage=t('atDiff');
 if(Number.isFinite(s.invoice))s.difference=axMoney(s.invoice-avCosts(j).total);
 return s
}
const avLocked=id=>{
 const s=avState(id);
 return !hasProof(id)&&!!(s.shortage||s.rowAlert||s.issue||s.difference||(s.hold||s.step||s.active)&&s.step!==3)
};
const avLink=j=>axLabel('av-open-'+j.id,t('inspectOrder'),t(avLocked(j.id)?'axPause':'avSteps')+' · '+t('avProof'),'axDoc');
function avReceipt(d,review){
 const x=axRecord(d.id);
 return (review?aqDocsTip(d):'')+(x.hold&&review?axTip(t('avDemo')):'')+(review?'':(axObj(d.id)?btn('av-open-'+d.id,'avProof','axDoc','outline wide'):'')+btn('hpOpen-'+d.id,'hpFile','homePass','outline wide'))
}
function avOpen(id){
 const j=axObj(id);
 if(!j||!gwStart(id)||j.purchase&&!j.purchase.received)return;
 avID=id;go('inspectOrder')
}
function avList(j){
 const roof=j.id.startsWith('D-');
 return (roof?[
 'Dostawa i ilości z kosztorysu|Поставка по смете и количество|Поставка за кошторисом і кількість|Materials and quantities delivered',
 'Konstrukcja i membrana przed zakryciem|Каркас и мембрана до укладки|Каркас і мембрана до укладання|Frame and membrane before covering',
 'Pokrycie, obróbki i rynny|Покрытие, примыкания и водостоки|Покриття, примикання та ринви|Covering, flashing and gutters'
 ]:jobService(j)===0?[
 'Model, komplet i stan|Модель, комплект и состояние|Модель, комплект і стан|Model, parts and condition',
 'Mocowanie i przyłącza|Крепление и подводка|Кріплення й підводка|Fittings and connections',
 'Próba szczelności z fachowcem|Проверка на протечки с мастером|Перевірка протікання з майстром|Leak test with pro'
 ]:['Zakres prac|Объём работ|Обсяг робіт|Scope','Wykonanie|Выполнение|Виконання|Work','Wynik|Результат|Результат|Result']).map(x=>local(x))
}
function avCosts(j){
 const d=gwStart(j.id),p=j.purchase,b=d.roof?basket(j):null,workCost=d.roof?work(j):j.booked.price;
 return {d,workCost,total:d.overall??(p?null:workCost),materials:b?.goods??p?.price,fare:b?b.gross-b.goods:p?.fee}
}
function inspectOrder(){
 const j=axObj(avID);
 if(!j||!gwStart(avID))return btn('jobs','mine','','outline wide');
 const {d,workCost,total,materials,fare}=avCosts(j),s=avState(avID),done=hasProof(avID),n=done?3:s.step||0,issue=s.issue,stop=s.shortage||s.rowAlert||issue||s.difference;
 const stages=avList(j),cashKnown=Number.isFinite(workCost),known=Number.isFinite(total);
 const sum=known?zl(total):t('axPause');
 const hold=cashKnown?`<div class="axHold">${ic('axHold')}<span><b>${s.hold?avPayment(avID):t('axProtection')}</b><small>${esc(d.name)} · ${zl(workCost)}</small></span></div>${s.hold||!done?'<p class="fine">'+t('avDemo')+'</p>':''}${done||stop?'':btn('av-hold',s.hold?'avUnpaid':'avHold','',s.hold?'link wide':'outline wide')}`:'';
 const warning=issue||s.difference?axTip(esc(issue||local('Różnica na fakturze|Разница в счёте|Різниця в рахунку|Invoice difference')+' · '+zl(s.difference))+'. '+local('Odbiór wstrzymany.|Приёмка приостановлена.|Приймання призупинено.|Acceptance paused.'),true)+axTip(t('axAnswer')+' · '+(issue?local('Sprawdzę i poprawię. Potwierdź po kontroli.|Проверю и исправлю. Подтверди после осмотра.|Перевірю й виправлю. Підтвердь після огляду.|I’ll check and fix this. Confirm after inspection.'):local('Sprawdzę fakturę. Wpisz kwotę po korekcie.|Проверю счёт. Введи сумму после исправления.|Перевірю рахунок. Введи суму після виправлення.|I’ll check the invoice. Enter the corrected amount.')))+(issue?btn('av-resolve','avSolved','check','outline wide'):''):'';
 const steps=`<section class="paper axSteps"><h3>${t('avSteps')} <b>${n}/3</b></h3>${stages.map((label,i)=>`<button data-a="av-step${i}" ${done||stop||i>n?'disabled':''} class="${i===n?'axNow':i<n?'axDone':''}"><i>${i<n?ic('check'):i+1}</i><span>${label}</span>${i===n?ic('right'):''}</button>`).join('')}</section>`;
 const bill=`<details class="paper axTrail" ${s.difference?'open':''}><summary>${t('axSum')} · ${sum}</summary>${axNote(t('teamCost'),cashKnown?zl(workCost):esc(d.quote||t('axPause')))}${materials!=null?axNote(t(d.roof?'goodsRoof':'part'),zl(materials))+axNote(t('freightRoof'),zl(fare)):''}
 ${known&&!done?btn('av-edit','aqDetails','axDoc','outline wide'):''}
 ${known&&!done?`<section class="connectForm"><label>${t('avDue')} · zł<input id="avInvoice" type="number" min="0.01" max="99999999" required step="0.01" inputmode="decimal" value="${axMoney(total+(s.difference||0))}"></label>${btn('av-invoice','avCheck','axDoc','outline wide')}</section>`:''}</details>`;
 const pics=avPics(s),repeat=new Set(pics).size<pics.length||avDup(avID,s.ref);
 const evidence=(repeat?axTip(t('avRepeat'),true):'')+`<div class="axImages">${['avBefore','aqPhoto','avAfter','atPhoto','atSlip'].map((name,i)=>{
  const src=avImg(s[['before','middle','after','label','slip'][i]]);
  return done||i>2?(src?`<a href="${esc(src)}" class="axPhoto" download="${avID}-${name}.jpg"><img alt="" src="${esc(src)}">${t(name)} ↓</a>`:''):axPhoto(name,t(name),src)
 }).join('')}</div>`;
 const accept=done?btn('gwView-'+avID,'gwProof','shield','primary wide')+btn('hpOpen-'+avID,'hpFile','homePass','outline wide'):!stop&&n===3?btn('gwBegin-'+avID,'axReceive','shield','primary wide'):'';
 return axHeader(d.roof?square(j.area):j.purchase?.n<2?t('gwTap'):esc(shortLabel(j)),avID+' · '+sum,d.roof?house:j.purchase?.n<2?axFaucet:ic('axDoc'))+
 warning+aqDispute(s)+steps+accept+(!done&&!stop&&(s.active||s.hold)?btn('av-unlock','avUndo','','link wide'):'')+bill+aqInspect(j,s,done)+(hold?'<div class="paper axPay">'+hold+'</div>':'')+(done?'':'<h3 class="axCaption">'+t('axPic')+'</h3>')+evidence+
 (!done&&!stop?btn('av-issue','avIssue','axFlag','outline wide'):'')+axHistory(s)+axMeta()
}
function avPatch(patch,msg){
 const s=axRecord(avID);
 if(axUpdate(avID,{...patch,log:axLog(s,msg)}))stayHere()
}
function avAction(k){
 if(k.startsWith('open-'))return avOpen(k.slice(5));
 const j=axObj(avID);
 if(!j||!gwStart(avID)||hasProof(avID)||page!=='inspectOrder')return;
 if(avPending.size)return notice(t('avWait'));
 const s=avState(avID);
 if(k==='edit')return aqInvoice(j);
 if(k==='lines')return aqSave(j);
 if(k==='docs')return aqSaveDocs(j);
 if(k==='ask')return avPatch({asked:true},t('aqQuestion')+' · '+[s.shortage,s.rowAlert].filter(Boolean).join(' / '));
 if(k==='invoice'){
  const field=$('avInvoice');if(!field.reportValidity())return;
  const difference=axMoney(+field.value-avCosts(j).total);
  avPatch({difference,invoice:+field.value},t('avDue')+' · '+zl(+field.value));render();return
 }
 if(k==='resolve'){avPatch({issue:'',step:Math.min(2,s.step||0),active:true},t('avSolved'));return}
 if(s.shortage||s.rowAlert||s.issue||s.difference)return;
 if(k==='unlock')return dialog('avUndo',btn('av-clear','avUndo','back','outline wide')+btn('close','back','','link wide'));
 if(k==='clear'){closePanel();return avPatch({step:0,active:false,hold:false},t('avUndo'))}
 if(k==='issue')return dialog('avIssue',`<section class="connectForm"><label>${t('avIssue')}<textarea id="avComment" required maxlength="320" rows="3"></textarea></label>${axMeta()}${btn('av-flag','axPause','axFlag','primary wide')}</section>`);
 if(k==='flag'){
  const el=$('avComment');el.value=el.value.trim();if(!el.reportValidity())return;
  const issue=el.value;closePanel();avPatch({issue},issue);render();return
 }
 if(k==='hold')return avPatch({hold:!s.hold},t(s.hold?'avUnpaid':'avHeld'));
 if(k.startsWith('step')){
  const i=+k.slice(4),n=s.step||0;
  if(i<=n)avPatch({step:i<n?i:i+1,active:true},(i<n?'↶ ':'✓ ')+avList(j)[i])
 }
}
document.addEventListener('change',async e=>{
 const id=e.target.id;
 if(!['avBefore','avAfter','aqPhoto'].includes(id)||!avID||page!=='inspectOrder')return;
 const f=e.target.files[0],key=avID;if(!f)return;avPending.set(id,f);
 try{
  const {image}=await axReadPic(f);
  if(page==='inspectOrder'&&key===avID&&avPending.get(id)===f&&!hasProof(key))avPatch({[id==='aqPhoto'?'middle':id==='avBefore'?'before':'after']:image},t(id))
 }catch{notice(t('badFile'))}finally{if(avPending.get(id)===f)avPending.delete(id)}
});


const connected={tapCheck,inspectOrder,roofPilot,checkQuotes,myHome,proVoice,cargo,warranties,bankChat,shop,...screensRoof,firms:leadsFeed,leads:leadsFeed,gigs,vacancy,lead,matches,timeslot,registerBiz};
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||!$('board')||e.source!==$('board').contentWindow||!['firms','gigs','leads','roof'].includes(e.data?.workHubRoute))return;
 if(e.data.workHubRoute==='roof')project=freshRoof();
 openPortal(e.data.workHubRoute)
});


function home(){
 return `<section class="hero">
 <div class="orbit"></div><span class="dust"></span>
 <button class="heroMe" data-a="assist"><span class="hey">${star} ${t('hello')}</span><h1>${t('help')}</h1>
 <img class="wave" src="amis-wave.webp" alt="Amis"></button>
 <div class="chatTap">${lab('photo','photo','camera','camera')}<button class="placeholder" data-a="write">${t('write')}</button>${lab('assist','assist','go','go')}</div></section>
 <p class="whPitch">${t('whLine')}</p>${whInfoLink()}${axLaunch()}${axTools()}${portals()}<div class="quickPartners"><button class="roleOpen" data-a="benefits">${local('Korzyści dla partnerów|Плюсы для партнёров|Переваги для партнерів|Benefits for partners')}${ic('right')}</button>${partnerKeys()}${proofStrip()}</div>${sub('services','services')}${services(false)}
 ${sub('mine','jobs')}${plans().length?projectLink(plans()[0]):''}${related().length?clientRow(related()[0]):list.length?draftTile(list[0]):''}${card()}
 <div class="group more">${jump('axPilot','roofPilot','freight')}${jump('loanExample','sampleLoan','bankIcon')}${jump('leads','leads','loupe')}${jump('boardPro','proPanel','pro')}${jump('album','album','album')}${jump('benefits','benefits','people')}</div>`
}
function jobs(){return `${btn('create','newJob','plus','primary wide')}${btn('leads','leads','loupe','outline wide')}${axTools()}${gwExplain()}${partnerLinks()}${plans().map(projectLink).join('')}${freightHistory()}${related().map(clientRow).join('')}${list.map(draftTile).join('')}${sub('prevJob')}${card()}<div class="group">${jump('new','new','two')}${jump('log','history','history')}${jump('boardClient','market','grid')}</div><p class="fine">${t('storage')}</p>`}


const bubble=(text,me=false)=>`<div class="bubble ${me?'mine':''}">${me?'':avatar}<div>${text}</div></div>`;
const preview=(x,remove=false)=>x.photo?`<div class="preview"><img src="${x.photo}" alt="">${remove?lab('removePhoto','removePhoto','close'):''}</div>`:'';
const chip=(key,title)=>`<button class="chip" data-a="${key}">${t(title||key)}</button>`;
Object.assign(texts,{
 roofRepair68:'Zgłoś naprawę dachu|Заявка на ремонт крыши|Заявка на ремонт даху|Request a roof repair',
 keepTask68:'Utwórz zwykłe zlecenie|Создать обычную заявку|Створити звичайну заявку|Create a regular job'
});
function appendNote68(v){
 const s=v.trim();if(!s)return;
 task.details=[task.details,s].filter(Boolean).join('\n');
 if(task.text!=null)task.text=[task.text,s].filter(Boolean).join('\n')
}
function intent68(txt){
 const s=flatString(txt);
 if(/(?:подработ|подзаработ|підробіт|підзароб|ищу работу|шукаю роботу|szukam pracy|dorobic|praca dorywcza|looking for work|side job|side gig)/.test(s))return 'gigs';
 if(/(?:разгруз|розвантаж|перевез|перевоз|манипулятор|маніпулятор|подъ[её]мн|автокран|rozlad|przewoz|przewiez|dzwig|transport|crane|unload|haulage|truck|\bhds\b)/.test(s))return 'cargo';
 return ''
}
function routeHint68(){
 const cargo=task.route==='cargo';
 return `<div class="conversation">${bubble(esc([task.body,task.details].filter(Boolean).join('\n')),true)}${preview(task,true)}
 ${bubble(cargo?local('Co przewozisz? Porównaj ceny dostawy i sprawdź, kto rozładuje towar.|Что нужно перевезти? Сравни цены доставки и проверь, кто разгрузит товар.|Що потрібно перевезти? Порівняй ціни доставки й перевір, хто розвантажить товар.|What needs moving? Compare delivery quotes and check who unloads the truck.'):local('Zobacz stawkę, termin i miejsce, zanim się zgłosisz.|До отклика проверь оплату, дату и место работы.|До відгуку перевір оплату, дату й місце роботи.|Check the rate, date and location before applying.'))}
 ${cargo?axBtn('heavy68',local('Materiały budowlane|Стройматериалы|Будматеріали|Building supplies'),'freight','primary')+axBtn('light68',local('Mała paczka|Небольшая посылка|Невелика посилка|Small parcel'),'freight'):btn('gigs','gigs','casework','primary wide')}
 ${roofIntent(task.body)?roofLink():''}${btn('keepTask68','keepTask68','','link wide')}</div>`
}


function assist(){
 if(task.route)return routeHint68();
 if(!task.explicit&&task.kind===7&&roofIntent(task.body+' '+task.details))return roofChat();
 const known=task.kind!=null;
 return `<div class="conversation">
 ${!known?`<div class="intro">${avatar}<h2>${t('hello')}</h2><p>${t('tip')}</p></div>`:''}
 ${known?housePrompt(task):axTools()}${!known?bubble(t('intro')):task.body?bubble(esc(task.body),true):''}
 ${preview(task,true)}${task.photo?`<div class="fine">${t(task.sample!=null?'prepared':task.body||task.details?'photosafe':'noImageAI')}</div>`:''}
 ${known?`<button class="kind paper" data-a="services">${iconTile(task.kind)}<span class="grow"><small>${t('other')}</small>${task.sample!=null&&examples[task.sample][0]===task.kind?picTitle(task.sample):brief(task.kind)}</span>${ic('down')}</button>
 ${bubble(task.sample!=null&&examples[task.sample][0]===task.kind&&examples[task.sample][3]?local(examples[task.sample][3]):Guide.prompt(task.kind,lang))}
 ${task.details?bubble(esc(task.details),true):''}
 <div class="suggestions quickDate">${['today','tomorrow','weekend'].map(k=>`<button class="chip" data-a="${k}" aria-pressed="${task.when===k}">${t(k)}</button>`).join('')}</div>
 ${task.body||task.details?btn('review','review','jobs','primary wide'):''}`:`<div class="suggestions">${chip('guidePlus')}${chip('leak','issue')}${chip('axTry','tapCheck')}${chip('axPilot','roofPilot')}${chip('roofStart','roof')}${chip('album')}${chip('services')}${chip('new','check')}</div>`}
 </div>`
}
function composer(){
 const inChat=page==='thread';
 return `<form id="compose">
 <div class="compose">${inChat?lab('ask','ask','spark','camera'):lab('photo','photo','camera','camera')}
 <textarea id="chatfield" rows="1" maxlength="650" enterkeyhint="send" aria-label="${t(inChat?'say':'write')}" placeholder="${t(inChat?'say':task.kind!==null?'aDetail':'write')}">${esc(inChat?reply:task.note)}</textarea>
 <button type="submit" class="go" aria-label="${t('send')}">${ic('send')}</button></div>
 <small>${t(inChat?'local':'photosafe')}</small></form>`
}
function send(){
 if(page==='thread'){
   if(!reply.trim())return $('chatfield').focus();
   talk.push(reply.trim());reply='';render();bottom();return
 }
 const text=task.note.trim();if(!text){notice(t('empty'));return $('chatfield').focus()}
 if(task.kind===null){
  task.route=intent68(text);
  task.kind=task.route||roofIntent(text)?7:Guide.detect(text);task.body=text
 }
 else {appendNote68(text)}
 task.note='';render();bottom()
}
function compile(){return [task.body,task.details,task.note,task.when?t(task.when):'',t('reqline')].map(x=>x.trim()).filter(Boolean).join('\n')}
function review(){
 const x=page==='details'?cursor:task;
 return `<div class="paper content reviewPanel"><span class="line by">${star} ${t('fromAmis')}</span><div class="checkIntro">${preview(x)}<div><h2>${shortLabel({service:x.kind,sample:x.sample})}</h2>${city()}</div></div>
 ${page==='details'?`<p class="lines">${esc(x.text)}</p>`:`<label>${t('text')}<textarea rows="4" id="description" maxlength="2400">${esc(x.text??compile())}</textarea></label>`}
 ${jobOptions(x)}
 <p class="fine">${t('quickPost')}</p>
 ${btn('findNow','findNow','loupe','primary wide')}
 ${page==='details'?btn('bridge','market','grid','outline wide')+btn('copyJob','copyJob','copy','outline wide')+btn('editJob','editJob','edit','outline wide'):btn('saveJob','saveJob','save','outline wide')}</div>
 ${page==='details'?btn('deleteJob','del','','link wide'):btn('other','other','grid','link wide')}`
}
const proName=()=>['Marek K.','Adam W.','Piotr S.'][topic];
const proface=()=>`<span class="face initials">${proName()[0]}${proName().at(-2)}</span>`;
function inbox(){
 return `${related().filter(j=>j.suggestion&&!hasProof(j.id)&&!j.purchase?.received).map(j=>advice(j)+btn('buyer-'+j.id,'openFull','go','link wide')).join('')}<div class="group plain">${jump('bankChat','bankChat','colonnade')}
 <button class="job" data-a="assist">${avatar}<span class="grow"><strong>${t('assist')}</strong><small>${t('inboxTip')}</small></span>${ic('right')}</button>
 <button class="job" data-a="thread">${proface()}<span class="grow"><strong>${proName()}</strong><small>${shortTitle()}</small></span>${!seen?'<i class="count">1</i>':ic('right')}</button></div><p class="fine">${t('sim')}</p>`
}
function thread(){
 return `<div class="conversation">
 <button data-a="compare" class="job paper compact"><span class="thumb">${topic===0?'<img src="job-0.webp?v=62" alt="">':iconTile(topic)}</span><span class="grow"><strong>${shortTitle()}</strong><small>${t('example')} · ${t('place')}</small></span>${ic('right')}</button>
 ${topic===0?btn('demoRecommendation','suggestGoods','send','outline wide')+btn('tapStore','tapBuy','facade','outline wide'):''}<div class="their">${esc(first().raw)}</div>
 <div class="mine their">${t('askCost')}</div>
 <div class="their">${esc(last().raw)}</div>
 <button class="advice" data-a="compare"><span class="line by">${star} ${t('assist')} ${delta()?`<b>${diff()}</b>`:''}</span>${caption()}<strong>${t('check')} ${ic('right')}</strong></button>
 ${talk.map(s=>`<div class="mine their">${esc(s)}</div>`).join('')}
 ${talk.length?'':`<div class="suggestions">${chip('ask')}${chip('confirm','papers')}</div>`}</div>`
}
const language=()=>`<label class="locale">${ic('globe')} ${t('lang')}${select('lang',titles,lang,t('lang'))}</label>`;
function profile(){
 return `${userIntro()}${axTools()}${portals()}${partnerLinks()}
 <div class="group">${language()}${jump('about','about','about')}${jump('album','album','album')}${jump('axPilot','roofPilot','freight')}${jump('loanExample','sampleLoan','bankIcon')}${jump('leads','leads','loupe')}${jump('boardPro','proPanel','pro')}${jump('boardClient','market','grid')}</div>
 <div class="group">${jump('new','new','two')}${jump('info','info','help')}</div><p class="fine">${t('marketHint')} ${t('storage')}</p>`
}
function quote(){
 return `<div class="switch">${steps.map(k=>`<button data-a="${k}" aria-pressed="${page===k}">${t(k==='confirm'?'papers':k)}${k==='confirm'?' '+current().ok.filter(Boolean).length+'/2':''}</button>`).join('')}</div>
 ${page==='log'?history():page==='confirm'?approvals():`${result()}<div class="group">${topic===0?jump('tapStore','tapBuy','facade'):''}${jump('ask','askH','chat')}${jump('thread','qdemo','inbox')}</div><section class="paper left"> <h2>${t('pairs')}</h2>${message(first(),0)}${message(last(),1)}</section>${btn('new','new','plus','outline wide')}`}
 <p class="fine">${t('sim')} ${t('net')}</p>`
}
const topRight=()=>`${lab('about','about','about','mobileInfo')}${lab('themes','chooseLook','paint','round paintBtn')}<label class="short">${select('lang',['PL','RU','UA','EN'],lang,t('lang'))}</label>${lab('notify','notify','bell',seen?'round':'round unread')}`;
function head(){
 if(page==='home')return `<header><div class="brand"><img src="workhub-192.png" alt="">Work<span>Hub</span> <b class="aiTag">${t("whAI")}</b></div>${topRight()}</header>`;
 const key=steps.includes(page)?shortTitle():({details:t('savedJob'),jobs:t('mine'),board:t('market'),thread:proName(),inbox:t('msg')})[page]||t(page);
 const extra=page==='board'?`<button class="round special" data-a="new" aria-label="${t('check')}">${avatar}</button>`:page==='assist'?lab('resetTask','startOver','plus'):steps.includes(page)?lab('info','info','help'):page==='jobs'?lab('new','add','two'):page==='thread'?lab('compare','check','jobs'):'<span class="round"></span>';
 return `<header class="bar">${lab('back','back','back')}<span class="label">${page==='thread'?proface():page==='assist'?avatar:''}<span>${key}${page==='thread'?`<small>${t('qdemo')}</small>`:''}</span></span>${extra}</header>`
}
function tabs(){
 const active=steps.includes(page)||stepsRoof.includes(page)||['details','timeslot','matches','cargo','shop','warranties','inspectOrder','roofPilot','tapCheck','myHome','checkQuotes','proVoice'].includes(page)?'jobs':['thread','bankChat'].includes(page)?'inbox':['review','services'].includes(page)?'assist':page;
 return `<nav>${tabkeys.map(k=>`<button data-a="${k}" aria-pressed="${active===k}"><span class="navIcon ${k==='inbox'&&!seen?'unread':''}">${k==='assist'?avatar:ic(k)}</span>${t(k)}</button>`).join('')}</nav>`
}
function render(){
 paintStory();
 document.documentElement.lang=codes[lang];document.title=whTitle()+' · '+t('place');$('zoom').setAttribute('aria-label',t('larger'));
 const body={...connected,home,jobs,assist,inbox,profile,details:review,review,thread,services:()=>`<h2>${t('selectQ')}</h2>${roofLink()}${services(true)}<div class="group">${jump('boardClient','market','grid')}${jump('axPilot','roofPilot','freight')}${jump('loanExample','sampleLoan','bankIcon')}${jump('leads','leads','loupe')}${jump('boardPro','proPanel','pro')}${jump('album','album','album')}${jump('benefits','benefits','people')}</div>`,board:()=>`<iframe id="board" title="${t('market')}"></iframe>`};
 const chat=page==='thread'||page==='assist';
 $('app').innerHTML=`${head()}<main class="${page}">${(body[page]||quote)()}</main>${chat?composer():page==='board'?'':tabs()}`;
 if(page==='board'){window.openBoard($('board'),lang,marketRole,bridge,t('boardSend'));bridge=null}
}
const bottom=()=>{const main=document.querySelector('main');main.scrollTop=main.scrollHeight};
function go(p){$('toast').hidden=true;
 if(!$('veil').hidden)closePanel();
 if(p==='thread'||steps.includes(p))seen=true;
 if(p==='home')stack=[];
 else if(p!==page){
   if(tabkeys.includes(p)&&!['assist'].includes(p))stack=['home'];
   else if(stack.at(-1)===p)stack.pop();
   else if(!steps.includes(p)||!steps.includes(page))stack.push(page)
 }
 page=p;render();
 if(p==='thread'&&talk.length)bottom()
}
function back(){$('toast').hidden=true;

 if(!$('veil').hidden)return closePanel();
 if(page==='proVoice'&&pv.step)return proVoiceAction(pv.step===2?'pvEdit':'pvBack');
 if(page==='payRoof'&&project.exampleLoan&&stack.at(-1)==='roof'){project=loanBefore68||freshRoof();loanBefore68=null}
 if(page==='roofPilot'&&arBefore){project=arBefore;arBefore=null}
 page=stack.pop()||'home';render()
}
let timer;
function notice(s){const z=$('toast');z.textContent=s;z.hidden=false;clearTimeout(timer);timer=setTimeout(()=>z.hidden=true,3000)}
function closePanel(){viewed=null;galleryOpen=false;markPhoto();$('veil').hidden=true;$('app').inert=false;$('panel').innerHTML='';returnTo?.focus?.({preventScroll:true})}
function dialog(title,body){
 if(!['album','startOver'].includes(title)){viewed=null;galleryOpen=false;markPhoto()}
 $('toast').hidden=true;
 if($('veil').hidden)returnTo=document.activeElement;
 $('panel').innerHTML=`<div class="line dlghead"><h2 id="question">${t(title)}</h2>${lab('close','close','close')}</div>${body}`;
 $('app').inert=true;$('veil').hidden=false;$('panel').scrollTop=0;$('panel').querySelector('button').focus({preventScroll:true})
}
function top(){document.querySelector('main').scrollTop=0}

function ask(){
 dialog('ask',`<div class="line">${t('langQ')}${switchLang('askLang',0)}</div><textarea id="suggest" rows="4" aria-label="${t('askH')}">${t(data()[2]==='why'?'ask1':'ask'+(topic+1),0)}</textarea>${btn('copy','copy','copy','primary wide')}`)
}
const forminput=(id,x)=>`<textarea id="${id}" rows="3" maxlength="650">${esc(x)}</textarea>`;
function newCase(){
 dialog('add',`<p class="smalltxt">${t('reset')}</p><div class="sampleRow">${cases.map((c,i)=>btn('do'+i,c[0],'','outline')).join('')}</div><hr><h3>${t('new')}</h3><p>${t('input')}</p><label>${t('topic')}${select('job',cases.map(x=>t(x[0])),topic,t('topic'))}</label><label>${t('was')}${forminput('top','')}</label><label>${t('now')}${forminput('second','')}</label>${btn('enter','read','spark','primary wide')}`)
}
let draft=null,index=0;
const field=(id,n,label)=>`<label>${label} (zł)<input inputmode="decimal" autocomplete="off" id="${id}" maxlength="10" placeholder="—" value="${n==null?'':String(n).replace('.',',')}"></label>`;
function fields(){
 $('fields').innerHTML=`<label>${t(topic===2?'paycut':'payer')}${select('paid',['unknown','inclby','extra'].map(x=>t(x)),['unknown','pro','client'].indexOf(draft.payer),t('payer'))}</label>
 <div class="amounts">${field('amount',draft.amount,t('line'))}<div id="extraBox" ${draft.payer!=='client'?'hidden':''}>${field('extra',draft.extra,t('cost'))}</div></div>
 <small>${t('skip')}</small><p class="smalltxt">${t('manualHint')}</p>${btn('save','save','check','primary wide')}`
}
function edit(i){
 index=i;draft={...(i?last():first())};dialog(i?'now':'was',`<p>${t('input')}</p><label>${t('raw')}${forminput('quote',draft.raw)}</label>${btn('read','read','spark','outline wide')}<hr><div id="fields"></div>`);fields()
}
function analyse(){
 let raw=$('quote').value.trim();if(!raw){$('quote').focus();notice(t('needtext'));return}
 draft=draft.raw===raw?{...read(raw),extra:draft.extra}:read(raw);$('fields').hidden=false;fields();$('fields').scrollIntoView({block:'nearest'})
}
function number(id){
 const v=$(id).value.trim().replace(',','.');
 if(!v)return null;
 if(!/^\d{1,6}(\.\d{1,2})?$/.test(v)||Number(v)>999999){notice(t('valid'));$(id).focus();return NaN}
 return Number(v)
}
function save(){
 if($('quote').value.trim()!==draft.raw){analyse();return}
 const amount=number('amount'),payer=['unknown','pro','client'][+$('paid').value],extra=payer==='client'?number('extra'):null;
 if(Number.isNaN(amount)||Number.isNaN(extra))return;
 const initial=read(draft.raw);let x={...draft,amount,payer,extra,manual:amount!==initial.amount||payer!==initial.payer};
 closePanel();changed(index?first():x,index?x:last())
}
function download(){
 const dataText=['WorkHub  /  '+t(data()[0]),t('simulation'),t('net'),''];
 versions.forEach((v,i)=>{
 dataText.push(t('v')+' '+(i+2),...[v.a,v.b].flatMap((x,j)=>[t(j?'now':'was'),x.raw,t('line')+' · '+cash(x.amount),t(data()[1])+' · '+t(tag(x))+(x.payer==='client'?' · '+cash(x.extra):''),t('price')+' · '+cash(full(x))+(x.manual?' · '+t('exception'):''),'']),...['role','pro'].map((k,j)=>t(k)+' · '+t(v.ok[j]?'accepted':'progress')),'---------------')
 });
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+dataText.join('\r\n')],{type:'text/plain;charset=utf-8'}));a.download='WorkHub-'+(versions.length+1)+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}

document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='compose')send()});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(!$('veil').hidden||page!=='home')back();return}
 if(e.key==='Enter'&&e.target.id==='chatfield'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send()}
});
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='chatfield'){if(page==='thread')reply=el.value;else task.note=el.value;el.style.height='auto';el.style.height=Math.min(100,el.scrollHeight)+'px'}
 if(el.id==='description')task.text=el.value;
 if(el.id==='jobBudget'||el.id==='area')readFields()
});
$('photo').addEventListener('change',e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 if(f.size>12*1024*1024||!f.type.startsWith('image/'))return notice(t('badFile'));
 const targetTask=task,url=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{
  if(task!==targetTask){URL.revokeObjectURL(url);return}
  const clean=task.sample!=null&&!task.note&&!task.text&&!task.details&&task.body===local(examples[task.sample][2]);
  discard();if(clean)task=fresh();delete task.sample;task.file=f;task.photo=url;go('assist');bottom()};
 im.onerror=()=>{URL.revokeObjectURL(url);notice(t('badFile'))};im.src=url;
});
function discard(){if(task.photo&&!list.some(x=>x.photo===task.photo))URL.revokeObjectURL(task.photo)}
function reset(){discard();task=fresh();stack=['home'];page='assist';render()}
function alertView(){seen=true;render();dialog('notify',`<div class="group">${jump('compare',delta()===null?'needs':delta()?'diff':'same','spark','',shortTitle()+' · '+diff())}${jump('thread','inbox','inbox','',proName())}</div>`)}
document.addEventListener('click',async e=>{
 if(e.target===$('veil'))return closePanel();
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const key=b.dataset.a;
 if(page==='review'&&$('area'))readFields();
 if(key==='back')return back();
 if(b.closest('nav')||['home','inbox','profile','services','jobs','thread','assist'].includes(key)||steps.includes(key))return go(key);
 if(key==='write'){go('assist');$('chatfield').focus();return}
 if(key.startsWith('product-')){
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault()
 }
 if(axAction(key,b)!==false||quoteAction(key,b)!==false||houseAction(key,b)!==false||proVoiceAction(key,b)!==false)return;
 if(suggestAction(key)!==false||plusAction(key,b)!==false||warrantyAction(key,b)!==false||freightAction(key,b)!==false||bankChatAction(key,b)!==false)return;
 if(projectAction(key,b)!==false)return;
 if(connectAction(key,b)!==false)return;
 if(sideAction(key)!==false)return;
 if(key==='removePhoto'){discard();task.photo='';delete task.file;delete task.sample;return render()}
 if(['today','tomorrow','weekend'].includes(key)){const old=task.when;
 task.when=old===key?'':key;
 if(task.text!=null)task.text=task.text.split('\n').filter(s=>!old||s!==t(old)).concat(task.when?[t(task.when)]:[]).join('\n');
 render();return bottom()}
 if(key==='bridge')return dialog('useDraft',`<p>${t('boardNote')}</p>${btn('transfer','next','go','primary wide')}`);
 if(key==='transfer'){marketRole='client';bridge=cursor;return go('board')}
 if(key==='leak'){task.note=t('issue');return send()}
 if(key==='notify')return alertView();
 if(key==='boardClient'||key==='boardPro'){
    marketRole=key==='boardPro'?'pro':'client';return go('board')
 }
 if(key==='resetTask'||key==='create'){
   if(task.body||task.photo||task.details||task.note)dialog('startOver',`<p>${['Bieżący opis i zdjęcie zostaną zastąpione.','Текущее описание и фото будут сброшены.','Поточний опис і фото буде скинуто.','This will clear the current description and photo.'][lang]}</p>${btn('clear','startOver','plus','primary wide')}`);
   else reset();return
 }
 if(key==='clear'){closePanel();return reset()}
 if(key==='other')return go('services');
 if(/^svc\d$/.test(key)){
   delete task.route;task.explicit=true;task.kind=+key.slice(-1);if(task.sample!=null&&examples[task.sample][0]!==task.kind)delete task.sample;if(page==='services')page=stack.pop()||'home';
   if(page==='review')return render();return go('assist')
 }
 if(key==='review'){
    if(task.note.trim()){appendNote68(task.note);task.note=''}
    return go('review')
 }
 if(key==='saveJob'){
   if(!window.document.getElementById('jobBudget').reportValidity())return;
   readFields();
   const text=$('description').value.trim();if(!text){notice(t('empty'));return $('description').focus()}
   const old=list.find(x=>x.id===task.id);
   if(old&&old.photo!==task.photo&&old.photo)URL.revokeObjectURL(old.photo);
   list=[{...task,text,id:task.id||Date.now()},...list.filter(x=>x.id!==task.id)];
   task=fresh();go('jobs');return notice(t('saved'))
 }
 if(/^draft\d+$/.test(key)){cursor=list.find(x=>x.id===+key.slice(5));return go('details')}
 if(key==='editJob'){task={...cursor};stack=['home','jobs'];page='review';return render()}
 if(key==='deleteJob')return dialog('del',`<p>${brief(cursor.kind)}</p>${btn('remove','del','','primary wide')}`);
 if(key==='remove'){
   closePanel();list=list.filter(x=>x!==cursor);if(cursor.photo)URL.revokeObjectURL(cursor.photo);if(task.id===cursor.id)task=fresh();cursor=null;return go('jobs')
 }
 if(key==='copyJob'){
   try{await navigator.clipboard.writeText(brief(cursor.kind)+' · '+t('place')+'\n'+cursor.text);notice(t('copied'))}
   catch{dialog('copyJob',`<textarea id="cp" rows="6">${esc(cursor.text)}</textarea>${t('manually')}`);$('cp').select()}return
 }

 if(key==='close')closePanel();
 else if(key==='info')dialog('info',`<p>${t('how')}</p><h3>Amis AI</h3><p>${t('method')}</p><h3>${t('privacy')}</h3><p>${t('data')}</p><p class="smalltxt">${t('simulation')}</p>`);
 else if(key==='new')newCase();
 else if(key==='enter'){
 const a=$('top').value.trim(),z=$('second').value.trim();if(!a||!z){notice(t('needtext'));$(a?'second':'top').focus();return}
 const kind=+$('job').value;closePanel();start(kind,read(a,kind),read(z,kind),false);top()
 }
 else if(key.startsWith('sample')){
 const i=+key.slice(-1);dialog('swap',`<p>${t('reset')}</p>${btn('do'+i,cases[i][0],'','primary wide')}`)}
 else if(/^do\d$/.test(key)){closePanel();preset(+key.slice(-1));top()}

 else if(key.startsWith('edit'))edit(+key.slice(-1));
 else if(key==='read')analyse();
 else if(key==='save')save();
 else if(key==='ask')ask();
 else if(key==='copy'){let ok=false;try{await navigator.clipboard.writeText($('suggest').value);ok=true}catch{$('suggest').select();try{ok=document.execCommand('copy')}catch{}}b.textContent=t(ok?'copied':'manually')}
 else if(key==='fill')edit(full(last())===null?1:0);
 else if(key.startsWith('consent')&&state()!=='needs'){let i=+key.slice(-1);current().ok[i]=!current().ok[i];render()}
 else if(key==='export')download()
});
document.addEventListener('change',e=>{
 const k=e.target.id,i=Number(e.target.value);
 if(k==='area')readFields();
 if(k==='lang'){lang=i;if(task.sample!=null)task.body=local(examples[task.sample][2]);render();try{const u=new URL(location.href);u.searchParams.set('lang',codes[lang]);historyApi.replaceState(null,'',u);localStorage.setItem('whLocale',codes[lang])}catch{}}
 if(k==='askLang')$('suggest').value=t('ask'+(topic+1),i);
 if(k==='paid')$('extraBox').hidden=i!==2
});
document.addEventListener('input',e=>{if(e.target.id==='quote')$('fields').hidden=e.target.value.trim()!==draft.raw});
const historyApi=window.history;
try{if(!q.has('lang')&&codes.includes(localStorage.getItem('whLocale')))lang=codes.indexOf(localStorage.getItem('whLocale'))}catch{}
function clock(){let d=new Date();$('time').textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0')}
clock();setInterval(clock,15000);
preset(['1','2'].includes(q.get('job'))?+q.get('job'):0);
stack=[];page='home';render();
const requested=q.get('screen');
const jumpTo={gig:'gigs',jobsBoard:'gigs',companies:'firms',business:'firms',firm:'firms',pro:'leads'}[requested]||requested;
if(jumpTo==='tapCheck')axTryTap();
else if(jumpTo==='roofPilot')axPilot();
else if(jumpTo==='checkQuotes')openQuotes(q.get('type')==='roof'?1:0);
else if(['myHome','proVoice'].includes(jumpTo))go(jumpTo);
else if(jumpTo==='recommend')demoRecommendation();
else if(jumpTo==='shop'){
 const n=supply.findIndex((s,i)=>stockID(i)===q.get('sku'));
 tapOpen(null,n<0?0:n,q.get('store')==='1'?1:0)
}
else if(['cargo','warranties','bankChat'].includes(jumpTo))go(jumpTo);
else if(Object.hasOwn(roleMap,jumpTo)&&jumpTo!=='pro')partnerBenefit(jumpTo);
else if(jumpTo==='finance')bankExample();
else if(jumpTo==='roofReviews'){
 go('roof');
 if(readRoof()){
  go('bidsRoof');
  showReviews(q.get('crew')==='1'?1:0,true)
 }
}
else if(jumpTo==='roof')go('roof');
else if(['gigs','firms','leads'].includes(jumpTo))openPortal(jumpTo);
else if([...tabkeys,...steps,'services','thread'].includes(requested))go(requested);
else if(q.has('job'))go('compare');
if(location.hash==='#how')whHow();
if(requested==='how')whHow();
if(requested==='benefits')partnerBenefit(Object.hasOwn(roleMap,q.get('role'))?q.get('role'):'client');
if(requested==='gallery')allPhotos();
if(requested==='themes')lookMenu();
if(q.has('photo')&&/^(?:[0-9]|1[01])$/.test(q.get('photo')))detail(+q.get('photo'));
const preload=examples.map((_,i)=>{const img=new Image();img.src=jobPic(i);return img});
})();
