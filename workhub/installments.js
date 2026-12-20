// The demo catalog stores amounts in PLN. Use a fixed illustrative rate.
const demoRates={PLN:1,USD:0.25};
let demoCurrency='PLN';
try {
  if(localStorage.getItem('workhub-currency')==='USD') demoCurrency='USD';
} catch {}

function demoAmount(pln, currency=demoCurrency) {
  return Number((pln*demoRates[currency]).toFixed(2));
}

function demoPrice(pln, locale) {
  return new Intl.NumberFormat(locale,{style:'currency',currency:demoCurrency,currencyDisplay:'symbol'}).format(demoAmount(pln));
}

function demoPriceMarkup(pln) {
  return '<span data-demo-pln="'+Number(pln)+'">'+demoPrice(pln,document.documentElement.lang)+'</span>';
}

function demoPriceRangeMarkup(value) {
  return value.replace(/(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?\s*zł/g,(_,low,high)=>{
    const price=amount=>demoPriceMarkup(Number(amount.replace(',','.')));
    return high?price(low)+' – '+price(high):price(low);
  });
}

const installmentCopy = {
  pl: {
    title:'Zakupy na raty dla klientów',
    intro:'Po otrzymaniu oferty sklepu znasz cenę materiałów i możesz wybrać płatność w ratach. Po akceptacji bank opłaca zamówienie w sklepie, a Ty spłacasz raty do banku. Demo pokazuje proponowany przebieg pilotażu.',
    demo:'Rozpocznij przykład w telefonie', sample:'Wymiana baterii i osprzętu przy zlewie',
    notice:'Symulacja. Bez prawdziwego wniosku, płatności i danych bankowych.',
    sections:[
      ['Sprzedawca i dokument sprzedaży','Sklep potwierdza zamówienie, ustala dostawę lub odbiór i wystawia paragon lub fakturę. WorkHub łączy zgłoszenie, listę materiałów i ofertę sklepu.'],
      ['Przepływ środków','Po pozytywnej decyzji i zawarciu umowy bank przekazuje finansowaną kwotę bezpośrednio na rachunek sklepu. Klient spłaca raty do banku.'],
      ['Jeden sklep w zamówieniu','Zamówienie ratalne obejmuje towary jednego sklepu. Oferty można porównać, a zakupy u innych sprzedawców składa się osobno.'],
      ['Usługa u klienta','Wykonawca może pracować u klienta. Termin, zakres i cena usługi są uzgadniane i rozliczane oddzielnie. Pilotaż obejmuje wyłącznie materiały.'],
      ['Anulowanie, zwroty i reklamacje','Sklep obsługuje sprawy dotyczące towarów, a wykonawca odpowiada za usługę. Powiadomienia banku i rozliczenia przy pełnych lub częściowych zwrotach wymagają uzgodnienia.'],
      ['Współpraca i pomiar pilotażu','Proponujemy pilotaż z jednym sklepem w Polsce. Chcemy omówić współfinansowanie pierwszej wersji aplikacji, wsparcie integracji i wspólną promocję. Bank może dotrzeć do klientów z konkretnym koszykiem i znaną ceną. Mierniki to wnioski, liczba i wartość sfinansowanych zamówień oraz odsetek zakupów po pokazaniu rat.']
    ],
    titlePhone:'Raty na materiały', stages:['Oferta sklepu','Wniosek w banku','Decyzja i umowa','Sklep otrzymuje środki','Finansowanie niedostępne'],
    details:['Zamówienie w jednym sklepie. Usługa wykonawcy jest rozliczana osobno.','W rzeczywistym procesie klient przechodzi do banku. Dane do wniosku wpisuje u banku.','Przykład pozytywnej decyzji. Przeczytaj i potwierdź przykładową umowę, aby zobaczyć dalszy etap.','Bank przekazuje środki sklepowi. Sklep wystawia paragon lub fakturę. Klient spłaca raty do banku.','Jeśli bank nie udzieli finansowania, klient może wrócić do oferty sklepu i wybrać inną metodę płatności.'],
    next:['Pokaż wniosek','Przykład pozytywnej decyzji','Pokaż wypłatę do sklepu'], decline:'Przykład odmowy', again:'Powtórz symulację'
  },
  ru: {
    title:'Рассрочка для покупателей',
    intro:'Когда магазин пришлёт предложение, ты увидишь полную цену материалов и сможешь выбрать рассрочку. При одобрении банк оплатит заказ магазину, а ты будешь платить взносы банку. В демо можно пройти этот сценарий на примере.',
    demo:'Открыть пример в телефоне', sample:'Замена смесителя и креплений у мойки',
    notice:'Симуляция. Без реальной заявки, платежей и банковских данных.',
    sections:[
      ['Продавец и документы','Магазин подтверждает заказ, согласует доставку или самовывоз и выдаёт чек или счёт. WorkHub связывает заявку, список материалов и предложение магазина.'],
      ['Куда идут деньги','После одобрения и заключения договора банк переводит сумму финансирования прямо на счёт магазина. Клиент платит взносы банку.'],
      ['Один магазин в заказе','В рассрочку оформляются товары одного магазина. Предложения можно сравнить, а покупки у других продавцов оформляются отдельно.'],
      ['Работа у клиента','Мастер может выполнить работу у клиента. Объём, срок и оплата услуги согласуются отдельно. Рассрочка в пилоте действует на материалы.'],
      ['Отмены, возвраты и претензии','Магазин отвечает за товары, исполнитель — за услугу. Уведомления банка и перерасчёт при полном или частичном возврате нужно согласовать до запуска.'],
      ['Сотрудничество и результаты','Предлагаем пилот с одним магазином в Польше. Предлагаем обсудить софинансирование первой версии, поддержку интеграции и совместное продвижение. Банк выходит к клиенту с уже собранной корзиной и известной ценой. Метрики — заявки, количество и сумма профинансированных заказов и доля покупок после показа рассрочки.']
    ],
    titlePhone:'Рассрочка на материалы', stages:['Предложение магазина','Заявка в банк','Решение и договор','Магазин получил деньги','Финансирование недоступно'],
    details:['Товары из одного магазина. Работа мастера оплачивается отдельно.','При реальном оформлении клиент перейдёт в банк и заполнит данные там.','Пример одобрения. Подтверди демонстрационный договор, чтобы увидеть следующий этап.','Банк перечисляет деньги магазину. Магазин выдаёт чек или счёт, клиент выплачивает взносы банку.','При отказе клиент может вернуться к предложению магазина и выбрать другой способ оплаты.'],
    next:['Показать заявку','Показать одобрение','Показать перевод магазину'], decline:'Показать отказ', again:'Повторить симуляцию'
  },
  en: {
    title:'Installment payments for shoppers',
    intro:'Once the retailer sends a quote, you can see the full materials price and choose installments. If approved, the bank pays the retailer, and you repay the bank over time. Try this proposed pilot flow in the demo.',
    demo:'Open the example on the phone', sample:'Replace a sink tap and fittings',
    notice:'Simulation only. No real application, payment or banking data.',
    sections:[
      ['Seller and receipt','The retailer confirms the order, arranges delivery or pickup, and issues the receipt or invoice. WorkHub links the request, materials and quote.'],
      ['Funds flow','After approval and a signed agreement, the bank pays the financed amount directly to the retailer. The customer repays the bank.'],
      ['One retailer per order','The financed order covers goods from one retailer. Customers can compare quotes and place separate orders elsewhere.'],
      ['On-site service','The contractor can work at the customer’s home. Scope, timing and payment are agreed separately. The pilot finances materials only.'],
      ['Cancellations, returns and claims','The retailer handles goods and the contractor handles service claims. Bank notifications and settlement for full or partial returns need agreement.'],
      ['Pilot collaboration and metrics','We propose one retailer in Poland. We would discuss co-funding the first release, integration support and joint promotion. The bank can reach customers with a ready basket and known price. Metrics include applications, financed orders and their value, and conversion after showing installments.']
    ],
    titlePhone:'Installments for materials', stages:['Retailer quote','Bank application','Decision and agreement','Retailer receives funds','Financing unavailable'],
    details:['One retailer per order. Contractor labor is billed separately.','In the proposed flow, the customer supplies application data directly to the bank.','Example approval. Confirm the simulated agreement to continue.','The bank pays the retailer, who issues the receipt or invoice. The customer repays the bank.','The customer can return to the retailer quote and choose a different payment method.'],
    next:['Show application','Show approval','Show payout to retailer'], decline:'Show decline', again:'Restart simulation'
  }
};

function nextInstallmentStage(stage, action) {
  if (action==='reset') return 0;
  if (action==='decline' && stage===1) return 4;
  if (action==='next' && stage>=0 && stage<3) return stage+1;
  return stage;
}

function installmentCard(copy, total, status) {
  const stage=Number.isInteger(status) && status>=0 && status<=4 ? status : 0;
  const amount=demoPriceMarkup(total);
  return `<section class="card linked-quote installment-card" aria-label="${copy.titlePhone}">
    <h4>${copy.titlePhone} · ${amount}</h4>
    <p class="muted small">${copy.notice}</p>
    <strong>${copy.stages[stage]}</strong><p>${copy.details[stage]}</p>
    ${stage<3?`<button type="button" class="btn tiny primary" data-installment="next">${copy.next[stage]}</button>`:''}
    ${stage===1?`<button type="button" class="btn tiny ghost" data-installment="decline">${copy.decline}</button>`:''}
    ${stage>=2?`<button type="button" class="btn tiny ghost" data-installment="reset">${copy.again}</button>`:''}
  </section>`;
}

const catalogProducts = [
  [['Bateria umywalkowa','Смеситель для раковины','Basin tap',149,179],['Syfon','Сифон','Waste trap',39]],
  [['Gniazdo podwójne','Двойная розетка','Double socket',29],['Lampka LED','Светильник LED','LED light',79,99]],
  [['Klamka drzwiowa','Дверная ручка','Door handle',69,89],['Zestaw kołków','Комплект дюбелей','Wall plug kit',15]],
  [['Wąż dopływowy','Заливной шланг','Inlet hose',32],['Filtr do okapu','Фильтр для вытяжки','Extractor filter',49,59]],
  [['Żyłka do podkaszarki','Леска для триммера','Trimmer line',24],['Rękawice ogrodowe','Садовые перчатки','Gardening gloves',19,25]],
  [['Worki ogrodowe','Мешки для сада','Garden waste bags',22],['Grabie','Грабли','Rake',45,55]],
  [['Zestaw ściereczek','Набор салфеток','Cleaning cloth set',18],['Mop z wiadrem','Швабра с ведром','Mop and bucket',89,109]],
  [['Taśma montażowa','Монтажная лента','Mounting tape',26],['Zestaw wkrętów','Набор шурупов','Screw assortment',29,35]]
];

// Title, category filter, cart, payment labels and demo notice in UI order.
const catalogCopy = {
  pl:['Katalog partnera','Wszystkie kategorie','Koszyk produktów','Przykładowe ceny i promocje','Sposób płatności','Jednorazowo','Raty bankowe','Kredyt bankowy','Wariant kredytu na produkty','Usługa wykonawcy jest rozliczana osobno.'],
  ru:['Каталог партнёра','Все категории','Корзина товаров','Примерные цены и акции','Способ оплаты','Единовременно','Рассрочка банка','Банковский кредит','Вариант кредита на товары','Работа мастера оплачивается отдельно.'],
  en:['Partner catalogue','All categories','Product basket','Example prices and promotions','Payment method','Pay in full','Bank installments','Bank loan','Product loan option','Contractor labor is paid separately.']
};

const repairKitCopy = {
  pl:{title:'Zestaw do naprawy',materials:'Materiały',labor:'Robocizna',total:'Szacunkowo razem',unknown:'Do uzgodnienia',hour:'W przykładzie przyjęto 1 godzinę pracy.',pending:'Materiały czekają na potwierdzenie wykonawcy.',confirmed:'Wykonawca potwierdził materiały (demo).',confirm:'Potwierdź materiały',openPro:'Przejdź do wykonawcy',returnClient:'Wróć do klienta',empty:'Wybierz materiały, aby potwierdzić zestaw.'},
  ru:{title:'Комплект для ремонта',materials:'Материалы',labor:'Работа',total:'Ориентировочная сумма',unknown:'По согласованию',hour:'В примере учтён 1 час работы.',pending:'Материалы ожидают подтверждения мастером.',confirmed:'Мастер подтвердил материалы (демо).',confirm:'Подтвердить материалы',openPro:'Перейти к мастеру',returnClient:'Вернуться к клиенту',empty:'Выберите материалы, чтобы подтвердить комплект.'},
  en:{title:'Repair kit',materials:'Materials',labor:'Labor',total:'Estimated total',unknown:'To be agreed',hour:'Estimate includes one hour of labor.',pending:'Materials are awaiting contractor confirmation.',confirmed:'Contractor confirmed the materials (demo).',confirm:'Confirm materials',openPro:'Open contractor view',returnClient:'Return to customer',empty:'Select materials to confirm the kit.'}
};

function repairProducts(lang) {
  const nameIndex={pl:0,ru:1,en:2}[lang];
  const products=catalogProducts.flatMap((group,category)=>group.map((product,index)=>({
    id:category*2+index,category,name:product[nameIndex],price:product[3],regular:product[4]
  })));
  return products;
}

function repairSelection(request, products) {
  return new Set(Array.isArray(request.catalogSelection)
    ? request.catalogSelection
    : products.filter(item=>item.category===request.category).map(item=>item.id));
}

function repairConfirmationKey(request, selected) {
  return JSON.stringify(['contractor',request.selected.kind,request.selected.name,[...selected].sort((a,b)=>a-b)]);
}

function mountContractorRepairKit(panel, request, lang, save, returnToClient) {
  const kit=repairKitCopy[lang];
  const products=repairProducts(lang);
  const selected=repairSelection(request,products);
  const items=products.filter(product=>selected.has(product.id));
  const key=repairConfirmationKey(request,selected);
  const confirmed=request.catalogConfirmation===key;
  panel.innerHTML=`<h4 tabindex="-1">${kit.title}</h4>
    <ul class="repair-item-list">${items.map(item=>`<li><span>${item.name}</span><strong>${demoPriceMarkup(item.price)}</strong></li>`).join('')}</ul>
    <p class="repair-confirm" role="status">${items.length?(confirmed?kit.confirmed:kit.pending):kit.empty}</p>
    <div class="repair-actions">
      <button type="button" class="btn primary" data-kit-confirm ${!items.length||confirmed?'disabled':''}>${kit.confirm}</button>
      <button type="button" class="btn ghost" data-kit-return>${kit.returnClient}</button>
    </div>`;
  const confirm=panel.querySelector('[data-kit-confirm]');
  const returnButton=panel.querySelector('[data-kit-return]');
  confirm.onclick=()=>{
    request.catalogSelection=[...selected];
    request.catalogConfirmation=key;
    save();
    panel.querySelector('[role=status]').textContent=kit.confirmed;
    confirm.disabled=true;
    returnButton.focus();
  };
  returnButton.onclick=returnToClient;
}

function mountPartnerCatalog(panel, request, lang, categories, {laborPrices,hourly,save,openContractor}) {
  const copy=catalogCopy[lang];
  const kit=repairKitCopy[lang];
  const products=repairProducts(lang);
  const selected=repairSelection(request,products);
  let payment=0, stage=0;
  panel.innerHTML=`<h4 tabindex="-1">${kit.title}</h4><p class="muted small">${copy[3]}</p>
    <select class="field" aria-label="${copy[1]}"><option value="all">${copy[1]}</option>
    ${categories.map((name,index)=>`<option value="${index}">${name}</option>`).join('')}</select>
    <div class="catalog-products"></div>
    <dl class="repair-summary" aria-live="polite">
      <dt>${kit.materials}</dt><dd><output></output></dd>
      <dt>${kit.labor}</dt><dd class="repair-labor"></dd>
      <dt>${kit.total}</dt><dd class="repair-total"></dd>
    </dl>
    ${hourly?`<p class="muted small">${kit.hour}</p>`:''}
    <p class="repair-confirm" role="status"></p>
    <button type="button" class="btn ghost repair-open-contractor">${kit.openPro}</button>
    <p class="muted small">${copy[9]}</p><div class="catalog-payment"></div>`;
  const filter=panel.querySelector('select');
  filter.value=String(request.category);
  const rows=panel.querySelector('.catalog-products');
  const paymentPanel=panel.querySelector('.catalog-payment');
  const output=panel.querySelector('output');
  const confirmation=panel.querySelector('.repair-confirm');
  const openButton=panel.querySelector('.repair-open-contractor');
  function laborAmount(amount){
    return laborPrices.length?laborPrices.map(price=>demoPriceMarkup(price+amount)).join(' – '):kit.unknown;
  }

  function showProducts(){
    rows.innerHTML=products.filter(item=>filter.value==='all'||item.category===Number(filter.value))
      .map(item=>`<label class="card catalog-product"><input type="checkbox" value="${item.id}" ${selected.has(item.id)?'checked':''}>
      <span>${item.name}<br><strong>${demoPriceMarkup(item.price)}</strong>${item.regular?` <s class="muted">${demoPriceMarkup(item.regular)}</s>`:''}</span></label>`).join('');
  }

  function total(){
    return products.reduce((sum,item)=>sum+(selected.has(item.id)?item.price:0),0);
  }

  function showFinance(){
    const copyForPayment={...installmentCopy[lang],titlePhone:payment===2?copy[8]:installmentCopy[lang].titlePhone};
    paymentPanel.querySelector('.catalog-bank').innerHTML=payment?installmentCard(copyForPayment,total(),stage):'';
  }

  function showPayment(){
    const amount=total();
    output.innerHTML=demoPriceMarkup(amount);
    panel.querySelector('.repair-labor').innerHTML=laborAmount(0);
    panel.querySelector('.repair-total').innerHTML=laborAmount(amount);
    const confirmed=amount>0&&request.catalogConfirmation===repairConfirmationKey(request,selected);
    confirmation.textContent=confirmed?kit.confirmed:amount?kit.pending:kit.empty;
    openButton.hidden=!amount||confirmed;
    paymentPanel.innerHTML=confirmed?`<label class="catalog-method">${copy[4]}<select class="field">
       ${copy.slice(5,8).map((label,index)=>`<option value="${index}">${label}</option>`).join('')}
       </select></label><div class="catalog-bank"></div>`:'';
    if(confirmed){
      paymentPanel.querySelector('select').value=String(payment);
      showFinance();
    }
  }

  openButton.onclick=openContractor;
  filter.onchange=showProducts;
  rows.onchange=event=>{
    const input=event.target;
    const id=Number(input.value);
    if(input.checked)selected.add(id);
    else selected.delete(id);
    request.catalogSelection=[...selected];
    delete request.catalogConfirmation;
    payment=0;
    stage=0;
    save();
    showPayment();
  };
  paymentPanel.onchange=event=>{
    payment=Number(event.target.value);
    stage=0;
    showFinance();
  };
  paymentPanel.onclick=event=>{
    const button=event.target.closest('[data-installment]');
    if(!button)return;
    stage=nextInstallmentStage(stage,button.dataset.installment);
    showFinance();
    paymentPanel.querySelector('.catalog-bank button')?.focus();
  };
  showProducts();
  showPayment();
}
