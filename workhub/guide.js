/* WorkHub • Amis. Local suggestions for the request form. No remote calls. */
(function () {
  'use strict';
  const titles = [
    ['Hydraulika','Сантехника','Сантехніка','Plumbing'],
    ['Montaż mebli','Сборка мебели','Складання меблів','Furniture assembly'],
    ['Prace w ogrodzie','Работы в саду','Роботи в саду','Garden care'],
    ['Elektryka','Электрика','Електрика','Electrical work'],
    ['Sprzątanie','Уборка','Прибирання','Cleaning'],
    ['Naprawa AGD','Ремонт бытовой техники','Ремонт побутової техніки','Appliance repair'],
    ['Malowanie','Покраска','Фарбування','Painting'],
    ['Inna usługa','Другая услуга','Інша послуга','Other service']
  ];
  const asks = [
    ['Gdzie cieknie lub co trzeba wymienić? Kiedy potrzebujesz hydraulika?', 'Где течёт или что нужно заменить? Когда нужен сантехник?', 'Де протікає або що треба замінити? Коли потрібен сантехнік?', 'Where is the leak or what needs replacing? When do you need a plumber?'],
    ['Co trzeba złożyć lub zamocować? Podaj wymiary i dogodny termin.', 'Что нужно собрать или закрепить? Укажи размеры и удобный день.', 'Що треба зібрати або закріпити? Вкажи розміри та зручний день.', 'What needs assembling or mounting? Add dimensions and a convenient date.'],
    ['Jaka jest powierzchnia ogrodu i czy trzeba wywieźć odpady zielone?', 'Какая площадь участка и нужно ли вывезти траву или ветки?', 'Яка площа ділянки та чи треба вивезти траву або гілки?', 'How large is the garden, and should the cuttings be taken away?'],
    ['Co ma sprawdzić elektryk? W razie bezpośredniego zagrożenia dzwoń pod 112.', 'Что нужно проверить электрику? При непосредственной угрозе звони 112.', 'Що має перевірити електрик? У разі безпосередньої загрози телефонуй 112.', 'What should an electrician inspect? In an emergency, call 112.'],
    ['Ile metrów ma mieszkanie i co należy posprzątać?', 'Какова площадь и что нужно убрать?', 'Яка площа та що потрібно прибрати?', 'How large is the space and what needs cleaning?'],
    ['Jakie to urządzenie i co się z nim dzieje? Jeśli znasz model, dopisz go.', 'Что за техника и в чём проблема? Если знаешь модель, укажи её.', 'Що за техніка і яка проблема? Якщо знаєш модель, вкажи її.', 'Which appliance is it and what is wrong? Add the model if you know it.'],
    ['Co i na jakiej powierzchni trzeba pomalować? Kto kupi farbę?', 'Что красим, какая площадь и кто купит краску?', 'Що фарбуємо, яка площа і хто купить фарбу?', 'What needs painting, how large is it and who will buy the paint?'],
    ['Co trzeba zrobić? Opisz jedno zadanie i podaj dogodny termin.', 'Чем помочь? Опиши одну задачу и укажи удобный срок.', 'Чим допомогти? Опиши одне завдання й укажи зручний час.', 'How can I help? Describe one task and give a convenient date.']
  ];
  // A specific activity (painting or cleaning) takes precedence over its object.
  const groups = [
    /^(hydraul|kran|bateri[aei]|umywal|zlew|syfon|rur[ayze]|rur$|wanna|odp[lł]yw|toalet|splucz|prysznic|wodoci|сантех|кран|смесител|змішувач|раковин|умиваль|труб|сифон|унітаз|унитаз|водопров|ванн|водопостач|засор|засміч|душов|plumb|bathtub|faucet|tap[s]?$|sink|toilet|pipe|drain|shower)/,
    /^(mebl|szaf|komod|polk|regal|lozk|montaz|zmont|zlozy|skladan|powies|меб[еіл]|шкаф|шаф|комод|полк|поли[цч]|стелла|ліжк|кроват|собра|зібра|сборк|складан|монтаж|wardrobe|desk$|table$|cabinet|furniture|shelf|shelv|dresser|assembl|ikea$)/,
    /^(ogrod|traw|koszen|skos|kosi[cml]|zywoplot|przycin|przycie|chwast|galezi|drzew|сад(?:[ауіеы]$|ов|ів|івни|$)|дерев[аоу]$|газон|трав|коше|покос|скос|косит|косін|стрижк|гіл[ко]|ветк|garden|lawn|grass|hedge|mow|weed)/,
    /^(elektr|gniazd|prad$|bezpiecznik|oswietl|wylaczni|wlaczni|zyrandol|lamp|электр|електр|розет|проводк|светил|освітлен|выключат|вимика|люстр|ламп|щиток|автомат[ыа]?$|electri|outlet|socket|wiring|breaker|chandelier)/,
    /^(sprzat|posprzat|wysprzat|myci|umy[cj]|odkurzan|czyszcz|wyczys|уборк|убра[тл]|прибиран|прибрат|помы|вими[тю]|миття|мыть|чистк|почист|мыт[ьё]|clean|housekeep|vacuuming)/,
    /^(agd$|pral[kc]|lodow|zmywar|piekarn|odkurzacz|suszark|kuchenk|mikrofal|стирал|пральн|пралк|холодил|посудом|духов|мікрохв|микроволн|пылесос|пилосос|appliance|washer|dishwash|fridge|refrigerat|oven|dryer|microwav)/,
    /^(malowa|pomal|odmal|malar|farb|покрас|покраск|красить|маляр|фарбув|пофарб|перефарб|перекра|paint|repaint)/
  ];
  function detect(raw){
    if (typeof raw!=='string' || !raw || raw.length>3000) return 7;
    const s=raw.toLowerCase().normalize('NFC').replace(/ł/g,'l').replace(/[ąćęńóśżź]/g,t=>t.normalize('NFD')[0])
      .replace(/['’ʼ]/g,'').replace(/[^a-zа-яёіїєґ]+/gu,' ').trim();
    if(!s) return 7;
    const words=s.split(' ');
    if(words.some(x=>/^(iskrz|iskier|искр[ия]|іскр[ия]|замыкан|замикан|проводка|spark|zwarci)/.test(x))) return 3;
    if(/(?:^| )(?:washing machine|wash machine|бытов[а-я]+ техник[а-я]*|побутов[а-яії]+ технік[а-яії]*|стир(?:ать|ает)|nie pierze)(?: |$)/.test(s)) return 5;
    if(/(?:^| )(?:nie ma pradu|brak swiatla|нет света|немає світла|нет электричества|power cut|fuse box|lights? switch|no power)(?: |$)/.test(s))return 3;
    if(/(?:^| )(?:окна|окно|вікна|вікно|windows?) (?:wash|помыть|мыть|помити)(?: |$)|(?:wash|помити|помыть) (?:the )?(?:вікна|окна|windows?)(?: |$)/.test(s))return 4;
    const hits=groups.map(rx=>words.some(x=>rx.test(x)));
    if(hits[4]&&hits[6])return 7;
    if(hits[6])return 6;
    if(hits[4]&&!hits[2])return 4;
    if(hits[3])return 3;
    if(hits[5])return 5;
    if(hits[0]&&hits[2])return 7;
    if(hits[0])return 0;
    if(hits[2])return 2;
    if(hits[1])return 1;
    if(words.some(x=>/^(ciekn|przeciek|wyciek|kapie$|протеч|теч[её]|течь$|протіка|підтік|капа[еє]|leak|dripp)/.test(x)))return 0;
    return 7;
  }
  const pick=(rows,i,l)=>rows[Number.isInteger(i)&&i>=0&&i<=7?i:7][Number.isInteger(l)&&l>=0&&l<=3?l:0];
  window.Guide=Object.freeze({detect,prompt:(i,l)=>pick(asks,i,l),brief:(i,l)=>pick(titles,i,l)});
})();
