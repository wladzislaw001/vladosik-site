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
 <span class="thumb">${topic===0?'<img src="bateria.jpg" alt="">':iconTile(topic)}</span><span class="grow"><strong>${shortTitle()}</strong><small><i class="dot ${state()}"></i>${t(state())}<span class='cityTail'> · ${t('place')}</span></small></span>${ic('right')}</button>
 <button data-a="compare" class="risk">${star}<span>${whatsNew()}</span>${d&&state()!=='both'?`<b class="${d<0?'green':''}">${diff()}</b>`:''}${ic('right')}</button></section>`
}
const draftTile=x=>`<button class="job paper item" data-a="draft${x.id}"><span class="thumb">${x.photo?`<img src="${x.photo}" alt="">`:iconTile(x.kind)}</span><span class="grow"><strong>${brief(x.kind)}</strong><small>${t('savedJob')} · ${esc(x.body||x.details)}</small></span>${ic('right')}</button>`;
function home(){
 return `<section class="hero">
 <div class="orbit"></div><span class="dust"></span>
 <button class="heroMe" data-a="assist"><span class="hey">${star} ${t('hello')}</span><h1>${t('help')}</h1>
 <img class="wave" src="amis-wave.webp" alt="Amis"></button>
 <div class="chatTap">${lab('photo','photo','camera','camera')}<button class="placeholder" data-a="write">${t('write')}</button>${lab('assist','assist','go','go')}</div></section>
 ${sub('services','services')}${services(false)}
 ${sub('mine','jobs')}${list.length?draftTile(list[0]):''}${card()}
 <div class="group more">${jump('boardPro','proPanel','pro')}</div>`
}
function jobs(){return `${btn('create','newJob','plus','primary wide')}${list.map(draftTile).join('')}${sub('prevJob')}${card()}<div class="group">${jump('new','new','two')}${jump('log','history','history')}${jump('boardClient','market','grid')}</div><p class="fine">${t('storage')}</p>`}


const bubble=(text,me=false)=>`<div class="bubble ${me?'mine':''}">${me?'':avatar}<div>${text}</div></div>`;
const preview=(x,remove=false)=>x.photo?`<div class="preview"><img src="${x.photo}" alt="">${remove?lab('removePhoto','removePhoto','close'):''}</div>`:'';
const chip=(key,title)=>`<button class="chip" data-a="${key}">${t(title||key)}</button>`;
function assist(){
 const known=task.kind!=null;
 return `<div class="conversation">
 ${!known?`<div class="intro">${avatar}<h2>${t('hello')}</h2><p>${t('tip')}</p></div>`:''}
 ${!known?bubble(t('intro')):task.body?bubble(esc(task.body),true):''}
 ${preview(task,true)}${task.photo?`<div class="fine">${t(task.body||task.details?'photosafe':'noImageAI')}</div>`:''}
 ${known?`<button class="kind paper" data-a="services">${iconTile(task.kind)}<span class="grow"><small>${t('other')}</small>${brief(task.kind)}</span>${ic('down')}</button>
 ${bubble(Guide.prompt(task.kind,lang))}
 ${task.details?bubble(esc(task.details),true):''}
 ${!task.when?`<div class="suggestions quickDate">${['today','tomorrow','weekend'].map(k=>chip(k)).join('')}</div>`:bubble(t(task.when),true)}
 ${task.body||task.details?btn('review','review','jobs','primary wide'):''}`:`<div class="suggestions">${chip('leak','issue')}${chip('services')}${chip('new','check')}</div>`}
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
 const text=task.note.trim();delete task.text;if(!text){notice(t('empty'));return $('chatfield').focus()}
 if(task.kind===null){task.kind=Guide.detect(text);task.body=text}
 else {task.details=[task.details,text].filter(Boolean).join('\n')}
 task.note='';render();bottom()
}
function compile(){return [task.body,task.details,task.note,task.when?t(task.when):'',t('reqline')].map(x=>x.trim()).filter(Boolean).join('\n')}
function review(){
 const x=page==='details'?cursor:task;
 return `<div class="paper content"><span class="line by">${star} ${t('fromAmis')}</span><h2>${brief(x.kind)}</h2>${city()}${preview(x)}
 ${page==='details'?`<p class="lines">${esc(x.text)}</p>`:`<label>${t('text')}<textarea rows="6" id="description" maxlength="2400">${esc(x.text??compile())}</textarea></label>`}
 <p class="fine">${t('local')} · ${t('storage')}</p>
 ${page==='details'?btn('bridge','useDraft','go','primary wide')+btn('copyJob','copyJob','copy','outline wide')+btn('editJob','editJob','edit','outline wide'):btn('saveJob','saveJob','check','primary wide')}</div>
 ${page==='details'?btn('deleteJob','del','','link wide'):btn('other','other','grid','link wide')}`
}
const proName=()=>['Marek K.','Adam W.','Piotr S.'][topic];
const proface=()=>`<span class="face initials">${proName()[0]}${proName().at(-2)}</span>`;
function inbox(){
 return `<div class="group plain">
 <button class="job" data-a="assist">${avatar}<span class="grow"><strong>${t('assist')}</strong><small>${t('inboxTip')}</small></span>${ic('right')}</button>
 <button class="job" data-a="thread">${proface()}<span class="grow"><strong>${proName()}</strong><small>${shortTitle()}</small></span>${!seen?'<i class="count">1</i>':ic('right')}</button></div><p class="fine">${t('sim')}</p>`
}
function thread(){
 return `<div class="conversation">
 <button data-a="compare" class="job paper compact"><span class="thumb">${topic===0?'<img src="bateria.jpg" alt="">':iconTile(topic)}</span><span class="grow"><strong>${shortTitle()}</strong><small>${t('example')} · ${t('place')}</small></span>${ic('right')}</button>
 <div class="their">${esc(first().raw)}</div>
 <div class="mine their">${t('askCost')}</div>
 <div class="their">${esc(last().raw)}</div>
 <button class="advice" data-a="compare"><span class="line by">${star} ${t('assist')} ${delta()?`<b>${diff()}</b>`:''}</span>${caption()}<strong>${t('check')} ${ic('right')}</strong></button>
 ${talk.map(s=>`<div class="mine their">${esc(s)}</div>`).join('')}
 ${talk.length?'':`<div class="suggestions">${chip('ask')}${chip('confirm','papers')}</div>`}</div>`
}
const language=()=>`<label class="locale">${ic('globe')} ${t('lang')}${select('lang',titles,lang,t('lang'))}</label>`;
function profile(){
 return `<section class="intro">${avatar}<h2>WorkHub</h2>${city()} · ${t('demo')}</section>
 <div class="group">${language()}${jump('boardPro','proPanel','pro')}${jump('boardClient','market','grid')}</div>
 <div class="group">${jump('new','new','two')}${jump('info','info','help')}</div><p class="fine">${t('marketHint')} ${t('storage')}</p>`
}
function quote(){
 return `<div class="switch">${steps.map(k=>`<button data-a="${k}" aria-pressed="${page===k}">${t(k==='confirm'?'papers':k)}${k==='confirm'?' '+current().ok.filter(Boolean).length+'/2':''}</button>`).join('')}</div>
 ${page==='log'?history():page==='confirm'?approvals():`${result()}<div class="group">${jump('ask','askH','chat')}${jump('thread','qdemo','inbox')}</div><section class="paper left"> <h2>${t('pairs')}</h2>${message(first(),0)}${message(last(),1)}</section>${btn('new','new','plus','outline wide')}`}
 <p class="fine">${t('sim')} ${t('net')}</p>`
}
const topRight=()=>`<label class="short">${select('lang',['PL','RU','UA','EN'],lang,t('lang'))}</label>${lab('notify','notify','bell',seen?'round':'round unread')}`;
function head(){
 if(page==='home')return `<header><div class="brand"><img src="workhub-192.png" alt="">Work<span>Hub</span></div>${topRight()}</header>`;
 const key=steps.includes(page)?shortTitle():({details:t('savedJob'),jobs:t('mine'),board:t('market'),thread:proName(),inbox:t('msg')})[page]||t(page);
 const extra=page==='board'?`<button class="round special" data-a="new" aria-label="${t('check')}">${avatar}</button>`:page==='assist'?lab('resetTask','startOver','plus'):steps.includes(page)?lab('info','info','help'):page==='jobs'?lab('new','add','two'):page==='thread'?lab('compare','check','jobs'):'<span class="round"></span>';
 return `<header class="bar">${lab('back','back','back')}<span class="label">${page==='thread'?proface():page==='assist'?avatar:''}<span>${key}${page==='thread'?`<small>${t('qdemo')}</small>`:''}</span></span>${extra}</header>`
}
function tabs(){
 const active=steps.includes(page)||page==='details'?'jobs':page==='thread'?'inbox':['review','services'].includes(page)?'assist':page;
 return `<nav>${tabkeys.map(k=>`<button data-a="${k}" aria-pressed="${active===k}"><span class="navIcon ${k==='inbox'&&!seen?'unread':''}">${k==='assist'?avatar:ic(k)}</span>${t(k)}</button>`).join('')}</nav>`
}
function render(){
 document.documentElement.lang=codes[lang];document.title='WorkHub · '+t('assist')+' · '+t('place');
 const body={home,jobs,assist,inbox,profile,details:review,review,thread,services:()=>`<h2>${t('selectQ')}</h2>${services(true)}<div class="group">${jump('boardClient','market','grid')}${jump('boardPro','proPanel','pro')}</div>`,board:()=>`<iframe id="board" title="${t('market')}"></iframe>`};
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
 page=stack.pop()||'home';render()
}
let timer;
function notice(s){const z=$('toast');z.textContent=s;z.hidden=false;clearTimeout(timer);timer=setTimeout(()=>z.hidden=true,3000)}
function closePanel(){$('veil').hidden=true;$('app').inert=false;$('panel').innerHTML='';returnTo?.focus?.({preventScroll:true})}
function dialog(title,body){$('toast').hidden=true;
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
 if(el.id==='description')task.text=el.value
});
$('photo').addEventListener('change',e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 if(f.size>12*1024*1024||!f.type.startsWith('image/'))return notice(t('badFile'));
 const url=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{discard();task.file=f;task.photo=url;go('assist');bottom()};
 im.onerror=()=>{URL.revokeObjectURL(url);notice(t('badFile'))};im.src=url;
});
function discard(){if(task.photo&&!list.some(x=>x.photo===task.photo))URL.revokeObjectURL(task.photo)}
function reset(){discard();task=fresh();stack=['home'];page='assist';render()}
function alertView(){seen=true;render();dialog('notify',`<div class="group">${jump('compare',delta()===null?'needs':delta()?'diff':'same','spark','',shortTitle()+' · '+diff())}${jump('thread','inbox','inbox','',proName())}</div>`)}
document.addEventListener('click',async e=>{
 if(e.target===$('veil'))return closePanel();
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const key=b.dataset.a;
 if(key==='back')return back();
 if(b.closest('nav')||['home','inbox','profile','services','jobs','thread','assist'].includes(key)||steps.includes(key))return go(key);
 if(key==='write'){go('assist');$('chatfield').focus();return}
 if(key==='photo')return $('photo').click();
 if(key==='removePhoto'){discard();task.photo='';delete task.file;return render()}
 if(['today','tomorrow','weekend'].includes(key)){task.when=key;delete task.text;render();return bottom()}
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
   task.kind=+key.slice(-1);if(page==='services')page=stack.pop()||'home';
   if(page==='review')return render();return go('assist')
 }
 if(key==='review'){
    if(task.note.trim()){task.details=[task.details,task.note].filter(Boolean).join('\n');task.note='';delete task.text}
    return go('review')
 }
 if(key==='saveJob'){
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
 if(k==='lang'){lang=i;render();try{const u=new URL(location.href);u.searchParams.set('lang',codes[lang]);historyApi.replaceState(null,'',u);localStorage.setItem('whLocale',codes[lang])}catch{}}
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
if([...tabkeys,...steps,'services','thread'].includes(requested))go(requested);
else if(q.has('job'))go('compare');
if(location.hash==='#how')dialog('info','<p>'+t('tip')+'</p><p>'+t('how')+'</p><p>'+t('data')+'</p>');
})();
