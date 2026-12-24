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
 about:'O WorkHub|О WorkHub|Про WorkHub|About WorkHub',
 benefits:'Komu pomaga WorkHub?|Кому полезен WorkHub?|Кому корисний WorkHub?|Who benefits from WorkHub?',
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
 'Bank może zaproponować raty na materiały, gdy znana jest już cena koszyka. W pilotażu koszt pracy jest rozliczany osobno.|Банк может предложить рассрочку на материалы, когда уже известна цена корзины. Работу в пилотном сценарии оплачивают отдельно.|Банк може запропонувати розстрочку на матеріали, коли вже відома ціна кошика. Робота в пілотному сценарії оплачується окремо.|The bank can offer instalments once the list of materials is priced. In the pilot, labour is billed separately.',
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
function userIntro(){
 return `<section class="userIntro"><img alt="" src="amis-studio.webp"><div><h2>WorkHub</h2>${city()}<small>${t('demoSide')}</small></div></section>
 <section class="settingsLooks"><h2>${ic('paint')} ${t('themeTitle')}</h2>${lookChoices()}</section>`
}


function paintStory(){
 if(storyLang===lang)return;
 storyLang=lang;
 $('introSide').innerHTML=`<div class="storyBrand">
 <a class="mast" aria-label="${t('siteHome')}" href="../?lang=${codes[lang]==='uk'?'pl':codes[lang]}"><img src="amiscat-seal.png" alt="">AMISCat<sup>™</sup></a>
 <strong class="mark">WorkHub</strong>${city()}
 <button data-a="about" class="demoLabel">${ic('about')}${t('demoSide')}</button>
 <button data-a="themes" class="paletteBtn">${ic('paint')}${t('themeTitle')}</button>
 </div>
 <div class="headline"><div class="architect"><img src="amis-studio.webp" alt="Amis" fetchpriority="high"></div>
 <h1>${t('titleA')}<br><em>${t('titleB')}</em><i aria-hidden="true">/</i></h1>
 <p>${t('introLine')}</p></div>
 <section class="photosSide">
 <div class="storyLine"><h2>${t('pick')}</h2><button data-a="album" class="allLink">${t('every')} (12) ${ic('right')}</button></div>
 <div id="strip" aria-live="polite"></div>
 <div class="carouselBar">${launch("firms")}${lab('prevGroup','previous','back','nudge')}${[0,1,2].map(i=>`<button aria-label="${t('album')} · ${i*4+1}–${i*4+4}" data-a="page${i}" class="dotPage"></button>`).join('')}${lab('nextGroup','nextPic','right','nudge')}${launch('gigs')}</div>
 </section>
 <section class="peopleSide">
 <div class="storyLine"><h2>${t('benefits')}</h2><button class="allLink" data-a="benefits">${t('viewRoles')} ${ic('right')}</button></div>
 <div class="rolesList">${groups.map(([k,line,icon],i)=>`<button data-a="role${i}" class="audRow a${i}"><span class="ico">${ic(icon)}</span><strong>${t(k)}</strong><span class="benefitLine">${t(line)}</span>${ic('right')}</button>`).join('')}</div></section>`;
 strip()
}
function roleSheet(group=-1,about=false){
 const entries=audiences.filter(([n])=>group<0||group===n);
 dialog(about?'about':group<0?'benefits':groups[group][0],
 (about?`<p>${t('tagline')}</p>${jump('album','album','album')}`:'')+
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
    let saved={...task,kind:task.kind??Guide.detect(task.note),text:task.text||compile(),id:Date.now()};
    if(!saved.body&&!saved.details)saved.body=saved.note||t('photo');
    list.unshift(saved)
  }
  discard();
  if(mode!=='attachPic')task={...fresh(),kind:examples[n][0],body:local(examples[n][2]),sample:n};
  else delete task.sample;
  task.photo=src;task.file=file;go('assist');
  if(mode==='attachPic')bottom()
 }catch{notice(t('noPhoto'))}finally{fetching=false}
}
function sideAction(key){
 if(key==='themes')return lookMenu();
 if(key.startsWith('skin-'))return switchLook(key.slice(5));
 if(key==='about')return roleSheet(-1,true);
 if(key==='benefits')return roleSheet();
 if(/^role\d$/.test(key))return roleSheet(+key.slice(-1));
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
const launch=(key)=>`<button type="button" class="portal ${key}" data-a="${key}">${ic(key==='firms'?'tower':'casework')}<span>${t(key)}</span>${key==='gigs'?`<b>${demoGigs.length}</b>`:''}</button>`;
const portals=()=>`<div class="portals">${launch('firms')}${launch('gigs')}</div>`;
const shortLabel=(job)=>Number.isInteger(job.sample)&&examples[job.sample]?picTitle(job.sample):brief(job.service??[0,3,1,5,2,4,4,7][job.category]);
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
function gigRows(){
 const now=warsaw(),replies=activity().responses;
 const rows=demoGigs.map(v=>[v,replies[v.id]?.start||shiftDate(v,now)]).filter(([v,n])=>
  (dataFilter==='all'||(dataFilter==='mine'&&replies[v.id])||(dataFilter==='weekend'&&[0,6].includes(new Date(n).getUTCDay()))||(dataFilter==='soon'&&n>=now&&mid(n)<=mid(now)+dayMs))&&searchMatch(queryText,v.place,v.title,v.text,v.need)).sort((a,b)=>a[1]-b[1]);
 return rows.map(([v,n])=>`<button class="paper post" data-a="shift-${v.id}">
 <span class="postTop"><strong>${local(v.title)}</strong><b>${totalPay(v)}</b></span>
 <span>${ic('pin')}${v.place} · ${v.rate} zł/h</span><span>${ic('clockwork')}${showShift(n,v)}</span>
 ${replies[v.id]?`<span class="flag">${ic('check')} ${replied()}</span>`:''}</button>`).join('')||emptyList()
}
function gigs(){
 return `<div class="marketTop greenTop"><strong>${city()}<span>${demoGigs.length} ${local('ofert|предложений|пропозицій|shifts')}</span></strong>
 <p>${local('Oferty demo. Wynagrodzenie brutto za zmianę.|Демовакансии. Оплата за смену до вычетов.|Демовакансії. Оплата за зміну до вирахувань.|Demo jobs. Rates are gross for each shift.')}</p></div>
 ${searchBox(queryText,local('Praca lub dzielnica|Работа или район|Робота або район|Job or district'))}
 ${filters([['all',local('Wszystkie|Все|Усі|All')],['soon',local('Do jutra|До завтра|До завтра|By tomorrow')],['weekend',local('Weekend|Выходные|Вихідні|Weekend')],['mine',local('Moje|Мои|Мої|Mine')]],dataFilter)}
 <div id="postList" aria-live="polite">${gigRows()}</div>${demoOnly()}`
}
function vacancy(){
 const v=demoGigs.find(x=>x.id===activeGig),r=activity().responses[v.id],n=r?.start||shiftDate(v,warsaw());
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
const bidStatus=j=>hasVisit(j)?(j.booked.kind===bidRole()?t('visitOk'):local('Zajęte|Исполнитель выбран|Виконавця обрано|Assigned')):local('Oferta złożona|Цена предложена|Ціну запропоновано|Quoted');
const detailCity=j=>esc(j.address||t('place'));
const leadTitle=j=>j.heading||shortLabel(j);
const jobService=j=>j.service??[0,3,1,5,2,4,4,7][j.category];
const addrShort=j=>esc(j.district||j.address?.split(',')[0]||t('place'));
function leadRows(){
 const biz=activity().biz;
 let rows=leadsData().filter(j=>
  (realOpen(j)||ownBid(j))&&
  (leadFilter==='all'||leadFilter==='mine'&&ownBid(j)||leadFilter==='fresh'&&realOpen(j)&&!ownBid(j)||leadFilter==='fit'&&(!biz||biz.kind<0||jobService(j)===biz.kind))&&searchMatch(leadQuery,leadTitle(j),brief(jobService(j)),j.description,j.address,j.id));
 return rows.map(j=>{
  const bid=ownBid(j);
  return `<button class="paper post leadItem" data-a="lead-${j.id}">
   <span class="thumb">${avatarJob(j)}</span><span class="grow"><strong>${esc(leadTitle(j))}</strong>
   <small>${addrShort(j)} · ${esc(j.id)}</small>
   <span class="leadCost">${bid?bidStatus(j)+' · '+esc(bid.price)+' zł':j.budget?esc(j.budget)+' zł':local('Do wyceny|Нужна смета|Потрібен кошторис|Quote needed')}</span></span>${ic('right')}</button>`
 }).join('')||emptyList()
}
function leadsFeed(){
 asCompany=page==='firms';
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
 if(!j)return emptyList();
 const bid=ownBid(j),biz=activity().biz;
 let response=bid?`<div class="success">${ic('check')}${bidStatus(j)} · ${esc(bid.price)} zł</div><p>${esc(bid.name)} ${bid.note?' · '+esc(bid.note):''}</p>${hasVisit(j)&&j.booked.kind===bidRole()?`<p>${esc(j.booked.slot)}</p>`:''}`:'';
 const action=!realOpen(j)?'':asCompany&&!biz?btn('registerBiz','registerNow','tower','primary wide'):buttonLine('placeBid',bid?newBid():t('quoteNow'),bid?'edit':'casework').replace('class="link"','class="primary wide"');
 return `<div class="paper opportunity">
 <div class="marketTop"><span class="postTop"><strong>${esc(leadTitle(j))}</strong><span>${esc(j.id)}</span></span>
 <p>${detailCity(j)}</p>${j.budget?`<div class="leadCost">${local('Budżet|Бюджет|Бюджет|Budget')} · ${esc(j.budget)} zł</div>`:''}</div>
 <div class="outlineBody">${response}
 <div class="briefBody">${issueImage(j)?`<button class="thumb expandIssue" data-a="inspectPhoto" aria-label="${t('larger')}">${avatarJob(j)}${ic('expand')}</button>`:`<span class="thumb">${avatarJob(j)}</span>`}<p>${esc(j.description)}</p></div>
 ${action}${!j.demo?btn('buyer-'+j.id,'viewAsClient','','outline wide'):''}
 ${demoOnly()}</div></div>`
}
function bidDialog(){
 const j=leadsData().find(x=>x.id===focusLead),b=ownBid(j),biz=activity().biz;
 if(!realOpen(j))return;
 if(asCompany&&!biz)return go('registerBiz');
 dialog('quoteNow',`<div class="connectForm"><b>${esc(leadTitle(j))} · ${j.id}</b>
 ${asCompany?`<p>${esc(biz.name)}</p>`:`<label>${local('Imię w demo|Имя в демо|Ім’я в демо|Demo name')}<input id="workerName" required maxlength="42" value="${esc(b?.name||'Adam K.')}"></label>`}
 <label>${local('Pełna cena (zł)|Полная стоимость (zł)|Повна вартість (zł)|Total price (zł)')}<input id="bidCost" inputmode="decimal" type="number" step="0.01" min="0.01" max="9999999" required value="${esc(b?.price??'')}"></label>
 <label>${local('Ekipa, termin i zakres prac|Бригада, сроки и состав работ|Бригада, терміни й склад робіт|Crew, timing and scope')}<textarea id="bidText" maxlength="240" rows="2">${esc(b?.note||'')}</textarea></label>
 ${demoOnly()}${btn('saveBid','quoteNow','check','primary wide')}</div>`)
}
function saveBid(){
 const input=$('bidCost'),name=asCompany?activity().biz?.name:$('workerName').value.trim();
 if(!name){if(!asCompany)$('workerName').focus();return notice(t('empty'))}
 if(!input.reportValidity()||!Number.isFinite(input.valueAsNumber))return;
 const bid={name,price:input.valueAsNumber,note:$('bidText').value.trim()};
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
 .concat(offersByKind[k].map(([name,lo,hi])=>({kind:'sample',name,cost:lo+'–'+hi+([2,4].includes(k)?' zł/h':' zł')})))
};
const findRecord=()=>related().find(x=>x.id===focusOrder);
const activeState=j=>hasVisit(j)?t('visitOk'):j.booked?.state==='cancelled'?t('withdrawn'):j.pro||j.firm?local('Nowa wycena|Есть смета|Є кошторис|Quote received'):t('matches');
function clientRow(j){
 return `<button class="job paper item" data-a="buyer-${j.id}"><span class="thumb">${avatarJob(j)}</span>
 <span class="grow"><strong>${esc(shortLabel(j))}</strong><small>${j.id} · ${activeState(j)}</small></span>${ic('right')}</button>`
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
  const same=x.resultId&&data.records.find(j=>j.id===x.resultId&&j.description===desc&&j.service===service&&j.district===(x.district||'')&&j.budget===(x.budget||''));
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
  section=`<section class="paper outlineBody appointment"><div class="success">${ic('check')}${t('visitOk')}</div><h2>${esc(j.booked.name)}</h2>
  <p>${esc(j.booked.slot)} · ${detailCity(j)}</p>
  ${j.booked.cost?`<p>${esc(j.booked.cost)}</p>`:''}
  ${btn('changeVisit','newVisit','clockwork','outline wide')}${btn('cancelVisit','stopVisit','','link wide')}${opinionActions(false)}</section>`
 }else{
  section=`${j.booked?`<p>${t('withdrawn')}</p>`:''}
  <div class="offerStack">${matchSet(j).map((o,i)=>`<div class="proCard paper"><button class="post" data-a="choosePro-${i}">
  <span class="postTop"><strong>${esc(o.name)}</strong><b>${esc(o.cost)}</b></span>
  ${o.note?`<span class="quoteNote">${esc(o.note)}</span>`:''}
  <span class="offerAction">${o.kind==='firm'?local('Firma|Компания|Компанія|Company'):o.kind==='sample'?t('example'):t('pro')} · ${local('Wybierz termin|Выбрать время|Обрати час|Choose a time')} ${ic('right')}</span></button>${reviewLink(o,i,j)}</div>`).join('')}</div>
  <p class="fine">${local('Przykładowe stawki za pracę. Ustal koszt materiałów i dojazdu przed wizytą.|В примерах указана стоимость работы. Уточни цену материалов и выезда до визита.|У прикладах вказано ціну роботи. Уточни вартість матеріалів і виїзду до візиту.|Sample prices cover labour. Check materials and travel costs before a visit.')}</p>`
 }
 return `<details class="paper orderSummary"><summary><span class="thumb">${avatarJob(j)}</span><span class="grow"><strong>${esc(shortLabel(j))}</strong><small>${j.id} · ${detailCity(j)}</small></span>${ic('down')}</summary>
 <p>${esc(j.description)}</p>${j.budget?`<b>${esc(j.budget)} zł</b>`:''}</details>
 ${demoOnly()}${section}
 ${btn('fullOrder','openFull','inbox','outline wide')}
 ${btn('jobs','mine','','link wide')}`
}
function futureSlots(j){
 const now=warsaw(),today=mid(now),slots=[];
 for(let i=j.when==='tomorrow'?1:0;i<=9;i++){
  const date=today+i*dayMs;
  if(j.when==='weekend'&&![0,6].includes(new Date(date).getUTCDay()))continue;
  for(const hr of [10,12,14.5,18]){
   const at=date+hr*3600000;
   if(at>now+30*60000&&(!hasVisit(j)||j.booked.slot!==labelSlot(at)&&j.booked.at!==at))slots.push(at);
  }
  if(slots.length>=7)break
 }
 return slots;
}
function timeslot(){
 const j=findRecord();
 if(!j||!visitOffer)return btn('jobs','jobs','','outline wide');
 const slots=futureSlots(j),days=[...new Set(slots.map(mid))];
 return `<section class="paper outlineBody"><div class="postTop"><strong>${esc(visitOffer.name)}</strong><b>${esc(visitOffer.cost||'')}</b></div>
 <p>${esc(shortLabel(j))} · ${detailCity(j)}</p>
 <small>${local('Czas w Polsce|Время по Польше|Час у Польщі|Polish time')}</small>
 ${days.map(d=>`<h3>${dateFmt(d)}</h3><div class="hours">${slots.filter(n=>mid(n)===d).map(n=>`<button aria-pressed="false" data-a="hour-${n}">${hourFmt(n)}</button>`).join('')}</div>`).join('')}
 <button data-a="confirmVisit" disabled class="primary wide">${t('scheduleNow')}</button>
 ${demoOnly()}</section>`
}
function storeVisit(cancel=false){
 const data=loadBook(),j=data.records.find(x=>x.id===focusOrder);
 if(!j)return;
 const old=hasVisit(j)?j.booked:null;
 if(cancel){
  if(!old)return;
  j.booked.state='cancelled';delete j.selected
 }else{
  if(!visitOffer||!daySlot||!futureSlots(j).includes(daySlot)){
   daySlot=0;render();notice(local('Wybierz inną godzinę|Выбери другое время|Обери інший час|Choose another time'));return
  }
  const {kind,name,cost}=visitOffer;
  j.selected={kind,name};
  j.booked={kind,name,cost,at:daySlot,slot:labelSlot(daySlot),state:old?'rescheduled':'confirmed'}
 }
 for(const recipient of ['client',j.booked.kind])if(recipient!=='sample')data.inbox.push({requestId:j.id,recipient,label:cancel?16:old?15:14,name:j.booked.name,slot:j.booked.slot,previousSlot:old?.slot||'',read:false});
 data.activeId=j.id;
 if(!writeLocal(RECORDS,data))return;
 if(cancel){closePanel();render()}else back()
}


function openPortal(id){
 if(id==='firms'||id==='leads'){asCompany=id==='firms';leadQuery='';leadFilter='all'}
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
 pane.innerHTML=page==='gigs'?gigRows():leadRows()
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
   if(+b.dataset.at<=warsaw()){render();return}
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
  if(writeLocal(ACTIVITY,a)){sampleBiz=false;leadFilter='all';back();notice(local('Zapisano profil demo|Демопрофиль сохранён|Демопрофіль збережено|Demo profile saved'))}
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
  visitOffer=k==='changeVisit'?j.booked:matchSet(j)[+k.slice(10)];daySlot=0;return go('timeslot')
 }
 if(k.startsWith('hour-')){
  daySlot=+k.slice(5);
  document.querySelectorAll('.hours button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  document.querySelector('[data-a="confirmVisit"]').disabled=false;
  return
 }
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
const RoofMasters=[{name:'Tomasz K. · DachForma',rate:176},{name:'Julia M. · Belka',rate:194}];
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
 dialog('ratings',`<section class="reviewList"><h3>${esc(o.name)}</h3>
 ${info.count?`<div class="scoreBox"><b>★ ${info.mean}</b><span>${local('Oceny|Оценок|Оцінок|Ratings')} · ${info.count}</span></div>
 <small>${local('Najnowsze opinie · demo|Последние отзывы · демо|Останні відгуки · демо|Recent reviews · demo')}</small>
 ${info.comments.map(x=>`<article><strong>${esc(x.name||local('Twoja opinia|Твой отзыв|Твій відгук|Your review'))}</strong><span class="amber">${'★'.repeat(x.stars)}${'☆'.repeat(5-x.stars)}</span><p>${esc(x.text)}</p></article>`).join('')}`:`<p>${t('noRatings')}</p>`}
 ${btn(roof?'roofer-'+i:'choosePro-'+i,roof?'chooseVisit':'pickTime','','primary wide')}
 ${demoOnly()}</section>`)
}
let reviewing=null;
function gradeWork(roof){
 const j=roof?null:findRecord();
 if(roof?!project?.ordered:!hasVisit(j))return;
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
 ${btn('roofQuote','rangeRoof','loupe','primary wide')}</form>${btn('loanExample','sampleLoan','bankIcon','link wide')}`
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
  return `<section class="paper bidCard"><h3>${o.name}</h3>${reviewLink(roofOffer(i),i)}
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
 ${roofLink()}${btn('services','other','grid','link wide')}</div>`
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
function basket(p,index=p.shop){
 const rows=[
  [frameLabels()[p.frame]+local(' i łaty| и обрешётка| й лати| and battens'),p.area,surf(),(index?81:78)+p.frame*36],
  [local('Membrana i mocowania|Мембрана и крепёж|Мембрана й кріплення|Membrane and fixings'),p.area,surf(),index?19:21],
  [covering(p),coverUnits(p),surf(),(index?85:83)+(p.clay?55:0)],
  [local('Rynny i akcesoria|Водостоки и комплектующие|Ринви й комплектуючі|Gutters and fittings'),p.gutters,metres(),index?48:55]
 ];
 const goods=rows.reduce((v,[,qty,,unit])=>v+qty*unit,0);
 const delivery=p.delivery?shops[index].ship:0;
 return {rows,goods,delivery,gross:goods+delivery}
}
const productList=(p,index=p.shop)=>`<details class="bill"><summary>${local('Koszyk|Корзина|Кошик|Cart')} · 4</summary>
 ${basket(p,index).rows.map(([name,qty,u,v])=>prefix(name+'<small>'+qty+' '+u+' × '+zl(v)+'</small>',zl(qty*v))).join('')}</details>`;
function storeRoof(){
 const p=project;
 return `${trail()}${phase(local('Lista od dekarza|Список от мастера|Список від майстра|Roofer’s list'),covering(p)+' · '+square(coverUnits(p))+' '+local('z zapasem|с запасом|із запасом|incl. allowance'))}
 <div class="hours deliveryPick">${[1,0].map(d=>`<button data-a="ship-${d}" aria-pressed="${p.delivery===d}">${d?t('freightRoof'):local('Odbiór|Самовывоз|Самовивіз|Pickup')}</button>`).join('')}</div>
 ${shops.map((s,i)=>{
 const a=basket(p,i);
 return `<div class="paper bidCard"><h3>${s.name}</h3>
 <small>${local('Dostępność|Готовность|Готовність|Ready')} · ${s.days} ${local('dni roboczych|раб. дн.|роб. дн.|working days')}</small>
 ${productList(p,i)}${prefix(t('goodsRoof'),zl(a.goods))}${prefix(t('freightRoof'),zl(a.delivery))}
 <button class="primary wide" data-a="shop-${i}">${local('Wybierz|Выбрать|Обрати|Select')} · ${zl(a.gross)} ${ic('right')}</button></div>`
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
const bankGross=p=>basket(p).gross+work(p);
const loanOf=p=>bankSchedule(bankGross(p),p.cash,p.term,p.annual);
const bankMoney=g=>zNum(g/100,2)+' zł';
const bankRisk=()=>local('Przykład bez prowizji i ubezpieczenia. Stała stopa nominalna. Bank osobno sprawdza zdolność i podaje RRSO.|Пример с фиксированной ставкой, без комиссии и страховки. Банк отдельно проверяет платёжеспособность и указывает фактическую годовую ставку (RRSO).|Приклад з фіксованою ставкою без комісії та страхування. Банк окремо перевіряє платоспроможність і вказує RRSO.|Example with fixed nominal rate, no fees or insurance. The bank checks eligibility and quotes the APR separately.');
const bankFlow=()=>local('Po zawarciu umowy bank przelewa środki na konto klienta. Klient płaci sklepowi przy zakupie, a ekipie po odbiorze prac. Do banku wraca jedna rata miesięczna.|После подписания договора банк перечисляет деньги на счёт клиента. Клиент платит магазину при покупке, бригаде после приёмки работ. Банку возвращает один платёж в месяц.|Після підписання договору банк переказує гроші на рахунок клієнта. Клієнт платить магазину при купівлі, бригаді після приймання робіт. Банку повертає один платіж на місяць.|After signing, the bank pays the customer. The customer pays the shop at purchase and the crew after accepting the work. One monthly payment goes to the bank.');
const loanDemo=()=>local('Symulacja bez wniosku i przelewów. To nie oferta banku.|Демонстрация без заявки и переводов. Это не предложение банка.|Демонстрація без заявки й переказів. Це не пропозиція банку.|Simulation only. No loan offer, application or transfers.');
function bankExample(){
 project={...freshRoof(),length:12,hip:1,clay:1,area:146,gutters:44,survey:true,crew:5,exampleLoan:true};
 go('payRoof')
}
const modeSwitch=p=>`<div class="funding" role="group" aria-label="${t('payRoof')}">${[
 ['bankMode',local('Bank|Банк|Банк|Bank'),viaBank(p)],
 ['plan-12',local('Sklep 0%|Магазин 0%|Магазин 0%|Store 0%'),!viaBank(p)&&p.months>0],
 ['plan-0',t('fullNow'),!viaBank(p)&&!p.months]
].map(([id,name,on])=>`<button data-a="${id}" aria-pressed="${on}">${name}</button>`).join('')}</div>`;
const quoteLines=p=>`${prefix(t('goodsRoof'),zl(basket(p).goods))}${prefix(t('freightRoof'),zl(basket(p).delivery))}${prefix(t('teamCost'),zl(work(p)))}`;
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
 ${btn('bankFile','bankFile','save','link wide')}</div>
 <div class="paper bidCard">${bankPath(p)}${beforeAfter(p)}</div>
 <p class="roofExplain">${loanDemo()}</p>`
}
function bankPath(p){
 return `<h3>${local('Jak płacisz?|Как проходят платежи|Як проходять платежі|How payments work')}</h3><p>${bankFlow()}</p>
 ${prefix(shops[p.shop].name,zl(basket(p).gross))}${prefix(RoofMasters[p.foreman].name,zl(work(p)))}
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
 ${done?'':decisionDemo(p)}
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
  row(t('goodsRoof'),zl(b.goods)),row(t('freightRoof'),zl(b.delivery)),row(t('paidGoods'),zl(b.gross)),
  row(RoofMasters[p.foreman].name+' · '+t('teamCost'),zl(work(p))),row(t('costRoof'),zl(bankGross(p))),
  '',bankFlow(),bankRisk(),row(t('ownCash'),zl(p.cash)),row(t('creditAmt'),zl(bankGross(p)-p.cash)),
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
 const {gross}=basket(p);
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
 ${prefix(t('goodsRoof'),zl(basket(p).goods))}${prefix(t('freightRoof'),zl(basket(p).delivery))}${prefix(t('teamCost'),zl(work(p)))}
 <div class="roofGrand">${prefix(t('costRoof'),zl(work(p)+basket(p).gross))}</div>${beforeAfter(p)}
 <p class="roofHint">${local('Za prace zapłacisz ekipie po odbiorze, osobno od sklepu.|Бригаде платишь отдельно после приёмки работ.|Бригаді платиш окремо після приймання робіт.|Pay the crew separately after accepting the work.')}</p></div>`;
function payRoof(){
 const p=project,{gross}=basket(p);
 if(viaBank(p))return bankView(p);
 return `${trail()}${modeSwitch(p)}${phase(shops[p.shop].name,zl(gross)+' · '+local('razem za zakup|за покупку|за покупку|store total'))}
 <section class="paper bidCard">
 ${p.months?`<div class="hours">${[6,12,24].map(m=>`<button data-a="term-${m}" aria-pressed="${p.months===m}">${m} ${monthLabel()}</button>`).join('')}</div>
 <label class="depositLabel">${local('Wpłata własna, zł|Первый взнос, zł|Перший внесок, zł|Down payment, zł')}<input id="advance" inputmode="numeric" type="number" step="1" min="0" max="${gross-1}" required value="${p.deposit}"></label>`:''}
 <div id="payments" aria-live="polite">${scheduleDetails(p)}</div>${p.months?lenderNote():''}</section>
 ${totalRoof(p)}${btn('roofCheck','checkRoof','check','primary wide')}`
}


function checkoutRoof(done){
 const p=project;
 if(viaBank(p))return bankCheckout(p,done);
 return `${trail()}${phase(done?local('Zapisano w demo|Заказ сохранён в демо|Замовлення збережено в демо|Demo order saved'):t('roof'),roofScope(p),true)}
 <section class="paper bidCard"><h3>${RoofMasters[p.foreman].name}</h3>
 ${prefix(t('district'),distName(p))}${p.exampleLoan?'':prefix(t('meetRoof'),labelSlot(p.at))}
 ${prefix(t('measureRoof'),square(p.area))}
 ${prefix(local('Ekipa|Бригада|Бригада|Crew'),p.crew+' '+local('os.|чел.|осіб|people'))}
 ${prefix(t('teamCost'),zl(work(p)))}
 <h3>${shops[p.shop].name}</h3><small>${p.delivery?t('freightRoof'):local('Odbiór|Самовывоз|Самовивіз|Pickup')} · ${payLabel(p)}</small>
 ${productList(p)}${prefix(t('paidGoods'),zl(basket(p).gross))}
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
  if(readRoof())bookingChanged({survey:true,deposit:0,cash:0},'teamRoof');
  return
 }
 if(k.startsWith('crew-')){project.crew=v;return stayHere()}
 if(k==='approveTeam'){
  if(saveRoof(project))go('storeRoof');
  return
 }
 if(k.startsWith('ship-')){project.delivery=v;project.deposit=0;return stayHere()}
 if(k.startsWith('shop-')){
  if(project.shop!==v)project.deposit=0;
  project.shop=v;if(project.cash>=bankGross(project))project.cash=0;return go('payRoof')
 }
 if(k.startsWith('plan-')||k.startsWith('term-')){
  if(k.startsWith('term-')&&!readAdvance())return $('advance').reportValidity()||undefined;
  project.funding='store';project.months=v;return stayHere()
 }
 if(k==='roofCheck'){
  if(!readAdvance())return $('advance').reportValidity()||undefined;
  return go('checkRoof')
 }
 if(k==='roofBuy'){
  if(page!=='checkRoof'||(viaBank(project)&&responseMode!=='bankYes'))return;
  const next=plans().reduce((n,x)=>Math.max(n,+x.id.slice(2)),0)+1;
  return bookingChanged({id:project.id||'D-'+String(next).padStart(3,'0'),ordered:true},'savedRoof')
 }
 return false
}
const connected={...screensRoof,firms:leadsFeed,leads:leadsFeed,gigs,vacancy,lead,matches,timeslot,registerBiz};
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
 ${portals()}${roofLink()}${sub('services','services')}${services(false)}
 ${sub('mine','jobs')}${plans().length?projectLink(plans()[0]):''}${related().length?clientRow(related()[0]):list.length?draftTile(list[0]):''}${card()}
 <div class="group more">${jump('loanExample','sampleLoan','bankIcon')}${jump('leads','leads','loupe')}${jump('boardPro','proPanel','pro')}${jump('album','album','album')}${jump('benefits','benefits','people')}</div>`
}
function jobs(){return `${btn('create','newJob','plus','primary wide')}${btn('leads','leads','loupe','outline wide')}${plans().map(projectLink).join('')}${related().map(clientRow).join('')}${list.map(draftTile).join('')}${sub('prevJob')}${card()}<div class="group">${jump('new','new','two')}${jump('log','history','history')}${jump('boardClient','market','grid')}</div><p class="fine">${t('storage')}</p>`}


const bubble=(text,me=false)=>`<div class="bubble ${me?'mine':''}">${me?'':avatar}<div>${text}</div></div>`;
const preview=(x,remove=false)=>x.photo?`<div class="preview"><img src="${x.photo}" alt="">${remove?lab('removePhoto','removePhoto','close'):''}</div>`:'';
const chip=(key,title)=>`<button class="chip" data-a="${key}">${t(title||key)}</button>`;
function assist(){
 if(task.kind===7&&roofIntent(task.body+' '+task.details))return roofChat();
 const known=task.kind!=null;
 return `<div class="conversation">
 ${!known?`<div class="intro">${avatar}<h2>${t('hello')}</h2><p>${t('tip')}</p></div>`:''}
 ${!known?bubble(t('intro')):task.body?bubble(esc(task.body),true):''}
 ${preview(task,true)}${task.photo?`<div class="fine">${t(task.sample!=null?'prepared':task.body||task.details?'photosafe':'noImageAI')}</div>`:''}
 ${known?`<button class="kind paper" data-a="services">${iconTile(task.kind)}<span class="grow"><small>${t('other')}</small>${task.sample!=null&&examples[task.sample][0]===task.kind?picTitle(task.sample):brief(task.kind)}</span>${ic('down')}</button>
 ${bubble(task.sample!=null&&examples[task.sample][0]===task.kind&&examples[task.sample][3]?local(examples[task.sample][3]):Guide.prompt(task.kind,lang))}
 ${task.details?bubble(esc(task.details),true):''}
 <div class="suggestions quickDate">${['today','tomorrow','weekend'].map(k=>`<button class="chip" data-a="${k}" aria-pressed="${task.when===k}">${t(k)}</button>`).join('')}</div>
 ${task.body||task.details?btn('review','review','jobs','primary wide'):''}`:`<div class="suggestions">${chip('leak','issue')}${chip('roofStart','roof')}${chip('album')}${chip('services')}${chip('new','check')}</div>`}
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
 if(task.kind===null){task.kind=roofIntent(text)?7:Guide.detect(text);task.body=text}
 else {task.details=[task.details,text].filter(Boolean).join('\n')}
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
 return `<div class="group plain">
 <button class="job" data-a="assist">${avatar}<span class="grow"><strong>${t('assist')}</strong><small>${t('inboxTip')}</small></span>${ic('right')}</button>
 <button class="job" data-a="thread">${proface()}<span class="grow"><strong>${proName()}</strong><small>${shortTitle()}</small></span>${!seen?'<i class="count">1</i>':ic('right')}</button></div><p class="fine">${t('sim')}</p>`
}
function thread(){
 return `<div class="conversation">
 <button data-a="compare" class="job paper compact"><span class="thumb">${topic===0?'<img src="job-0.webp?v=62" alt="">':iconTile(topic)}</span><span class="grow"><strong>${shortTitle()}</strong><small>${t('example')} · ${t('place')}</small></span>${ic('right')}</button>
 <div class="their">${esc(first().raw)}</div>
 <div class="mine their">${t('askCost')}</div>
 <div class="their">${esc(last().raw)}</div>
 <button class="advice" data-a="compare"><span class="line by">${star} ${t('assist')} ${delta()?`<b>${diff()}</b>`:''}</span>${caption()}<strong>${t('check')} ${ic('right')}</strong></button>
 ${talk.map(s=>`<div class="mine their">${esc(s)}</div>`).join('')}
 ${talk.length?'':`<div class="suggestions">${chip('ask')}${chip('confirm','papers')}</div>`}</div>`
}
const language=()=>`<label class="locale">${ic('globe')} ${t('lang')}${select('lang',titles,lang,t('lang'))}</label>`;
function profile(){
 return `${userIntro()}${portals()}
 <div class="group">${language()}${jump('about','about','about')}${jump('album','album','album')}${jump('loanExample','sampleLoan','bankIcon')}${jump('leads','leads','loupe')}${jump('boardPro','proPanel','pro')}${jump('boardClient','market','grid')}</div>
 <div class="group">${jump('new','new','two')}${jump('info','info','help')}</div><p class="fine">${t('marketHint')} ${t('storage')}</p>`
}
function quote(){
 return `<div class="switch">${steps.map(k=>`<button data-a="${k}" aria-pressed="${page===k}">${t(k==='confirm'?'papers':k)}${k==='confirm'?' '+current().ok.filter(Boolean).length+'/2':''}</button>`).join('')}</div>
 ${page==='log'?history():page==='confirm'?approvals():`${result()}<div class="group">${jump('ask','askH','chat')}${jump('thread','qdemo','inbox')}</div><section class="paper left"> <h2>${t('pairs')}</h2>${message(first(),0)}${message(last(),1)}</section>${btn('new','new','plus','outline wide')}`}
 <p class="fine">${t('sim')} ${t('net')}</p>`
}
const topRight=()=>`${lab('about','about','about','mobileInfo')}${lab('themes','chooseLook','paint','round paintBtn')}<label class="short">${select('lang',['PL','RU','UA','EN'],lang,t('lang'))}</label>${lab('notify','notify','bell',seen?'round':'round unread')}`;
function head(){
 if(page==='home')return `<header><div class="brand"><img src="workhub-192.png" alt="">Work<span>Hub</span></div>${topRight()}</header>`;
 const key=steps.includes(page)?shortTitle():({details:t('savedJob'),jobs:t('mine'),board:t('market'),thread:proName(),inbox:t('msg')})[page]||t(page);
 const extra=page==='board'?`<button class="round special" data-a="new" aria-label="${t('check')}">${avatar}</button>`:page==='assist'?lab('resetTask','startOver','plus'):steps.includes(page)?lab('info','info','help'):page==='jobs'?lab('new','add','two'):page==='thread'?lab('compare','check','jobs'):'<span class="round"></span>';
 return `<header class="bar">${lab('back','back','back')}<span class="label">${page==='thread'?proface():page==='assist'?avatar:''}<span>${key}${page==='thread'?`<small>${t('qdemo')}</small>`:''}</span></span>${extra}</header>`
}
function tabs(){
 const active=steps.includes(page)||stepsRoof.includes(page)||['details','timeslot','matches'].includes(page)?'jobs':page==='thread'?'inbox':['review','services'].includes(page)?'assist':page;
 return `<nav>${tabkeys.map(k=>`<button data-a="${k}" aria-pressed="${active===k}"><span class="navIcon ${k==='inbox'&&!seen?'unread':''}">${k==='assist'?avatar:ic(k)}</span>${t(k)}</button>`).join('')}</nav>`
}
function render(){
 paintStory();
 document.documentElement.lang=codes[lang];document.title='WorkHub · '+t('assist')+' · '+t('place');
 const body={...connected,home,jobs,assist,inbox,profile,details:review,review,thread,services:()=>`<h2>${t('selectQ')}</h2>${roofLink()}${services(true)}<div class="group">${jump('boardClient','market','grid')}${jump('loanExample','sampleLoan','bankIcon')}${jump('leads','leads','loupe')}${jump('boardPro','proPanel','pro')}${jump('album','album','album')}${jump('benefits','benefits','people')}</div>`,board:()=>`<iframe id="board" title="${t('market')}"></iframe>`};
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
 if(page==='payRoof'&&project.exampleLoan&&stack.at(-1)==='roof')project=freshRoof();
 if(!$('veil').hidden)return closePanel();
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
 if(el.id==='description')task.text=el.value
});
$('photo').addEventListener('change',e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 if(f.size>12*1024*1024||!f.type.startsWith('image/'))return notice(t('badFile'));
 const url=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{discard();delete task.sample;task.file=f;task.photo=url;go('assist');bottom()};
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
 if(projectAction(key,b)!==false)return;
 if(connectAction(key,b)!==false)return;
 if(sideAction(key)!==false)return;
 if(key==='removePhoto'){discard();task.photo='';delete task.file;delete task.sample;return render()}
 if(['today','tomorrow','weekend'].includes(key)){task.when=task.when===key?'':key;delete task.text;render();return bottom()}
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
   task.kind=+key.slice(-1);if(task.sample!=null&&examples[task.sample][0]!==task.kind)delete task.sample;if(page==='services')page=stack.pop()||'home';
   if(page==='review')return render();return go('assist')
 }
 if(key==='review'){
    if(task.note.trim()){task.details=[task.details,task.note].filter(Boolean).join('\n');task.note='';delete task.text}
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
if(jumpTo==='finance')bankExample();
else if(jumpTo==='roof')go('roof');
else if(['gigs','firms','leads'].includes(jumpTo))openPortal(jumpTo);
else if([...tabkeys,...steps,'services','thread'].includes(requested))go(requested);
else if(q.has('job'))go('compare');
if(location.hash==='#how'||requested==='benefits')roleSheet(-1,true);
if(requested==='gallery')allPhotos();
if(requested==='themes')lookMenu();
if(q.has('photo')&&/^(?:[0-9]|1[01])$/.test(q.get('photo')))detail(+q.get('photo'));
const preload=examples.map((_,i)=>{const img=new Image();img.src=jobPic(i);return img});
})();
