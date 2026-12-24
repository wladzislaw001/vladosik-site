/* Scoped presentation layer for the original WorkHub scenarios in a same-origin iframe. */
(function () {
 'use strict';
 const source = new URL('./classic.html?v=69',document.currentScript?.src || document.baseURI);
 const faces = [
   ['latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'],
   ['latin-ext','U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'],
   ['cyrillic','U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'],
   ['cyrillic-ext','U+0460-052F,U+1C80-1C8A,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F']
 ].map(([file,range])=>'@font-face{font-family:"Onest Variable";font-style:normal;font-display:swap;font-weight:100 900;src:url("./onest-'+file+'-wght-normal.woff2") format("woff2");unicode-range:'+range+'}').join('\n');
 const skin = faces + `
:root{--brand:#254ee8;--accent:#254ee8;--ink:#172444;--muted:#52617a;--bg:#f5f7fb;font-size:15px;color-scheme:light;
 --panel:white;--edge:#dee5f1;--field:white;--field-edge:#dee5f1;--label:#475674;--tabs:#eef2fb;--tab-text:#50607e;--on-brand:white;--track:#e8edfb;--scroll:#c6d2e8;--ghost-edge:#cdd8f8;--chosen:#eaf0ff;--choice-ink:#1c40c4;--total:#1a45cf}
:root[data-theme=gravity],:root[data-theme=jade]{color-scheme:dark;
 --ink:#f5f8ff;--label:#d6e1f2;--on-brand:#071121;--accent:var(--brand);--choice-ink:var(--ink);--total:var(--brand);--tabs:var(--panel);--tab-text:var(--muted);--track:var(--edge);--scroll:var(--field-edge);--ghost-edge:var(--field-edge)}
:root[data-theme=gravity]{
 --bg:#081224;--panel:#111f35;--field:#0d1a2e;--edge:#293d58;--field-edge:#5b779d;--muted:#adbfda;--brand:#86baff;--chosen:#1b385f}
:root[data-theme=jade]{
 --bg:#071c1b;--panel:#102e2c;--field:#0b2523;--edge:#25514e;--field-edge:#508a7b;--muted:#adcec6;--brand:#65edba;--chosen:#15483d;--label:#d7f2e8;--on-brand:#06201c}
html,body{width:100%;height:100%;margin:0;padding:0;overflow:hidden;overscroll-behavior:none;background:var(--bg);scroll-behavior:auto!important}
body,button,input,select,textarea,.phone,#demo *{font-family:"Onest Variable",system-ui,sans-serif;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{line-height:1.4}
body>:not(.plan),.plan>:not(#demo),#demo>:not(.phone),#demo .notch,#demo .cat-signature,body::before,body::after,.plan::before,.plan::after,#demo::before,#demo::after,#demo .phone::before,#demo .phone::after,#demo [hidden]{display:none!important}
body>.plan,#demo,#demo .phone{display:block;position:relative;inset:auto;overflow:hidden;transform:none;filter:none;opacity:1;visibility:visible;min-width:0;min-height:0;max-width:none;max-height:none;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;background:var(--bg);box-shadow:none;backdrop-filter:none}
#demo .phone{display:grid;grid-template-columns:minmax(0,1fr) auto auto;grid-template-rows:auto auto 3px minmax(0,1fr);align-items:center;color:var(--ink);background:var(--field)}
#demo .tabs,#demo .history-open,#demo .progress-label,#demo .progress-track,#demo .inbox-open,#demo .screen,#demo .inbox-panel{position:relative;inset:auto;border:0;min-width:0;min-height:0;box-shadow:none}
#demo .tabs{grid-area:1/1/2/-1;display:flex;gap:3px;margin:6px 12px 2px;padding:4px;border-radius:17px;background:var(--tabs)}
#demo button{cursor:pointer;min-width:0;white-space:normal;line-height:1.25;overflow-wrap:anywhere;max-width:100%}
#demo .tabs button{flex:1 1 0;min-height:37px;padding:5px 2px;border:none;font-weight:650;font-size:13px;letter-spacing:-.2px;border-radius:14px;background:transparent;color:var(--tab-text)}
#demo .tabs button.active{color:var(--on-brand);background:var(--brand);box-shadow:0 2px 6px #254ee825}
#demo .progress-label{grid-area:2/1;line-height:1.25;letter-spacing:0;padding:6px 3px 6px 16px;color:var(--muted);font-size:12px;font-weight:550}
#demo .history-open{grid-area:2/3;font-size:12px;font-weight:650;color:var(--brand);text-decoration:none;border-radius:14px;margin:0 10px 0 0;padding:8px 5px;min-height:40px}
#demo .inbox-open{grid-area:2/2;display:grid;place-items:center;width:36px;height:36px;border-radius:14px;background:transparent}
#demo .inbox-open>span:first-child{display:none}
#demo .inbox-open::before{content:"";width:18px;height:18px;--bell:url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23254ee8" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"%3E%3Cpath d="M5 10a7 7 0 0114 0v3l2 4H3l2-4zM10 20q2 3 4 0"/%3E%3C/svg%3E');background:var(--brand);-webkit-mask:var(--bell) center/contain no-repeat;mask:var(--bell) center/contain no-repeat}
#demo .inbox-count{top:0;right:0}
#demo .progress-track{grid-area:3/1/4/-1;background:var(--track)}
#demo #progress-fill{background:var(--brand);border-radius:0 4px 4px 0}
#demo #screen,#demo .inbox-panel{grid-area:4/1/5/-1;align-self:stretch;max-height:none;height:100%;width:100%;margin:0;border-radius:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior-y:contain;touch-action:pan-y pinch-zoom;scrollbar-width:thin;scrollbar-color:var(--scroll) transparent;overflow-wrap:anywhere;scroll-padding:16px 0 78px;color:var(--ink);background:var(--bg);padding:15px 14px 0}
#demo .inbox-panel{z-index:5;padding-bottom:20px}
#demo .view{animation:none}
#demo .phone h4{margin:2px 0 14px;font-size:20px;line-height:1.19;letter-spacing:-.7px;font-weight:700;color:var(--ink)}
#demo .phone .muted{color:var(--muted)}
#demo .list{gap:8px}
#demo .item,#demo .card,#demo .input,#demo .bubble,#demo .appointment{border-radius:14px;border:1px solid var(--edge);background:var(--panel);color:var(--ink);box-shadow:0 1px 3px #17244405;font-size:14px;line-height:1.4;min-width:0}
#demo .card,#demo .item{padding:13px}
#demo .cat{font-weight:580;align-items:center;text-align:left;gap:6px;min-height:48px}
#demo .cat span:last-child{color:var(--brand);font-size:18px;font-weight:650;line-height:1}
#demo .item[aria-pressed=true]{background:var(--chosen);border-color:var(--brand);color:var(--choice-ink);box-shadow:inset 0 0 0 .5px var(--brand)}
#demo .extra-pick span{color:var(--muted);font-size:13px}
#demo .form label{display:block;font-weight:570;font-size:13px;color:var(--label);line-height:1.35}
#demo .form .input{padding:10px 12px;min-height:42px;max-width:100%;margin:5px 0 12px;line-height:1.32;font-size:16px}
#demo .input-area{height:84px}
#demo .form button+label{margin-top:12px}
#demo .price{color:var(--total);font-weight:680}
#demo .card>.row{flex-wrap:wrap;gap:6px}
#demo .card>.row>span{min-width:0}
#demo .card>.row strong+span,#demo .muted{font-size:13px}
#demo .btn,#demo .btn.ghost.primary{background:var(--brand);border:1px solid var(--brand);color:var(--on-brand);border-radius:14px;font-size:14px;font-weight:630;line-height:1.24;padding:10px 12px;min-height:41px}
#demo .btn.ghost:not(.primary){background:var(--panel);color:var(--brand);border-color:var(--ghost-edge)}
#demo .btn.danger{background:#aa3028;border-color:#aa3028;color:#fff}
#demo .btn:disabled{opacity:.48;cursor:default}
#demo .phone .bottom{position:sticky;bottom:0;background:var(--bg);border-top:1px solid var(--edge);padding:10px 0 12px;display:flex;gap:8px;margin:12px 0 0;z-index:2}
#demo .bottom .btn{flex:1 1 0;min-height:44px}
#demo .bottom.col{position:static;flex-wrap:wrap}
#demo .bottom.col .btn{flex:1 1 45%}
#demo .bottom.col button:first-child{flex-basis:100%}
#demo .form label.product{display:grid}
#demo .form :focus-visible,#demo button:focus-visible{outline:2px solid var(--brand);outline-offset:1px}
#demo .input[contenteditable=true]{cursor:text}
#demo .phone input{accent-color:var(--brand)}
#demo .chat-transcript{max-height:26vh}
#demo .screen>*:last-child:not(.view):not(.bottom){margin-bottom:14px}
/* Keep the standalone marketplace’s chosen palette out of the embedded version. */
:root:not([data-theme=light]) #demo .phone{background:var(--bg)}
:root:not([data-theme=light]) #demo :is(.input,select,option){color:var(--ink);background:var(--field);border-color:var(--field-edge);caret-color:var(--brand)}
:root:not([data-theme=light]) #demo ::placeholder{color:var(--muted);opacity:1}
:root:not([data-theme=light]) #demo .input:focus-visible{outline:2px solid var(--brand);outline-offset:1px}
:root:not([data-theme=light]) #demo :is(.linked-request,.appointment){border-left:3px solid var(--brand)!important}
:root:not([data-theme=light]) #demo :is(.history-status,.repair-total,.product strong,.message-bubble strong){color:var(--brand)}
:root:not([data-theme=light]) #demo :is(.inbox-item i,.inbox-count){background:var(--brand);color:var(--on-brand)}
:root:not([data-theme=light]) #demo .message-bubble{background:var(--panel);color:var(--ink)}
:root:not([data-theme=light]) #demo :is(.message-bubble.mine,.bubble.me){background:var(--chosen)}
:root:not([data-theme=light]) #demo :is(.product,.thumbs img){border-color:var(--edge)}
:root:not([data-theme=light]) #demo .timeline .dot:not(.done,.active){background:var(--panel);border-color:var(--muted)}
:root:not([data-theme=light]) #demo .tabs button.active{box-shadow:0 2px 7px #0003}
:root:not([data-theme=light]) #demo .btn:disabled{opacity:.68}
:root:not([data-theme=light]) #demo .history-item:hover{filter:brightness(1.12)}
@media(max-height:520px){#demo .tabs{margin-top:2px}#demo #screen{padding-top:10px}#demo .phone h4{font-size:19px;margin-bottom:10px}#demo .cat{min-height:44px;padding-block:10px}}
@media(max-width:345px){#demo .tabs button{font-size:12px}#demo .phone .btn{font-size:13px;padding-inline:9px}#demo .history-open{font-size:11px}}
`;
 // A single parent observer tracks the active iframe across view changes.
 // Keep the iframe and its in-progress forms alive when switching themes.
 function syncTheme(d){
   const demo=d?.getElementById('demo');
   if(!demo)return;
   const theme=document.documentElement.dataset.theme;
   d.documentElement.dataset.theme=demo.dataset.theme=
     theme==='light'||theme==='jade'?theme:'gravity';
 }
 new MutationObserver(()=>syncTheme(document.getElementById('board')?.contentDocument))
   .observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 // Adapt the demo defaults only. Existing customer descriptions and notes remain untouched.
 function localExamples(screen){
   const ru=screen.ownerDocument.documentElement.lang==='ru';
   const city=ru?'Белосток':'Białystok';
   for(const el of screen.querySelectorAll('[data-offer-category]>.row:first-child>strong')){
     if(el.textContent.endsWith(' • Kraków'))el.textContent=el.textContent.replace(/Kraków$/,city);
   }
   for(const el of screen.querySelectorAll('.linked-request small')){
     if(/^(Kraków|Краков) · /.test(el.textContent))el.textContent=el.textContent.replace(/^(Kraków|Краков)/,city);
   }
   for(const el of screen.querySelectorAll('#c_addr,#p_city')){
     if(/^(Kraków, ul\. Przykładowa 1|Kraków, Example St 1|Краков, ул\. Примерная 1|Краков|Krakow|Kraków)$/.test(el.textContent))el.textContent=el.textContent.replace(/^(Kraków|Krakow|Краков)/,city);
   }
   for(const el of screen.querySelectorAll(':scope > .card > p')){
     if(/^(Kraków, (Podgórze|Krowodrza)|Краков, район (Подгуже|Кроводжа)) · /.test(el.textContent))el.textContent=el.textContent.replace(/^.+? · /,city+' · ');
   }
 }
 window.openBoard=function(frame,lang,role,job,sendLabel){
   const code=['pl','ru','pl','en'][lang]||'pl';
   const url=new URL(source.href);
   url.searchParams.set('lang',code);
   url.hash='demo';
   frame.style.visibility='hidden';
   if(!frame.title)frame.title=code==='ru'?'Заявки WorkHub':code==='en'?'WorkHub orders':'Zlecenia WorkHub';
   frame.onload=()=>{
     const d=frame.contentDocument;
     if(d?.URL==='about:blank')return;
     const screen=d?.getElementById('screen'),demo=d?.getElementById('demo');
     const tab=demo?.querySelectorAll('[data-role-tab]')[role==='pro'?1:0];
     if(!screen||!tab){
       // Browsers with opaque local-file origins cannot read the sibling document.
       const link=document.createElement('a');
       link.href=url.href;link.target='_blank';link.rel='noopener';
       link.textContent=code==='ru'?'Открыть заявки WorkHub':code==='en'?'Open WorkHub orders':'Otwórz zlecenia WorkHub';
       frame.replaceWith(link);return;
     }
     const style=d.createElement('style');
     style.textContent=skin;d.head.append(style);
     syncTheme(d);
     // Clicking a native tab cancels the standalone cat intro and preserves its own event bindings.
     tab.click();
     if(['gig','firms','stores'].includes(role))d.querySelector('[data-demo-route="'+role+'"]')?.click();
     if(role==='bank'){
       d.getElementById('pilot-start')?.click();
       screen.querySelector('.installment-card')?.scrollIntoView({block:'start'});
     }
     if(job?.saved&&role==='client'){
       demo.querySelector('.history-open')?.click();
       Array.from(screen.querySelectorAll('[data-request-id]')).find(el=>el.dataset.requestId===job.saved)?.click()
     }else if(job&&role==='client'){
       // Open a fresh draft via the existing flow. Only an explicit tap will generate demo offers.
       demo.querySelector('.history-open')?.click();
       screen.querySelector('[data-new-request]')?.click();
       const option=[0,2,4,1,6,3,7,7][job.kind]??7;
       screen.querySelectorAll('.cat')[option]?.click();
       d.getElementById('c_next1')?.click();
       const field=d.getElementById('c_desc'),file=d.getElementById('c_file');
       if(field)field.value=job.text;
       if(job.district)d.getElementById('c_addr').textContent='Białystok, '+job.district;
       if(job.budget)d.getElementById('c_budget').textContent=job.budget;
       if(job.file&&file&&window.DataTransfer){
         try{
           const files=new DataTransfer();
           files.items.add(job.file);file.files=files.files;
           file.dispatchEvent(new Event('change',{bubbles:true}));
         }catch{}
       }
     }
     function nameSend(){
       const send=d.getElementById('c_next2');
       if(send&&sendLabel&&send.textContent!==sendLabel)send.textContent=sendLabel;
     }
     nameSend();
     localExamples(screen);
     new MutationObserver(()=>{localExamples(screen);nameSend()}).observe(screen,{childList:true});
     frame.contentWindow.scrollTo(0,0);
     frame.style.visibility='visible';
   };
   frame.src=url.href;
 };
})();
