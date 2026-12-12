
if(!window.__cyPlayerData){(()=>{
const sh=$('pastelHost').shadowRoot,head=sh.querySelector('header'),nav=sh.querySelector('nav'),main=sh.querySelector('main'),pref=sh.querySelector('#cyPreferences'),menu=pref.querySelector('.cy-preferences-menu');
const tr=(a,b)=>cyLocalized(a,b,CyEngine.getLanguage());
const icon=(path)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const paths={map:'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3z M9 2v17 M15 5v17',sprite:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',music:'M9 18V5l12-3v13 M9 9l12-3 M9 18c0 3-7 4-7 1s7-5 7-1 M21 15c0 3-7 4-7 1s7-5 7-1',story:'M12 5C8 2 4 2 2 4v15c4-2 7-2 10 1 3-3 6-3 10-1V4c-2-2-6-2-10 1v15',spells:'M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18'};
const groups=[...nav.querySelectorAll(':scope > .group')],file=groups[0],history=groups[2],play=sh.querySelector('#play'),space=head.querySelector('.cy-header-space');
const global=document.createElement('div');global.className='cy-global-tools';head.insertBefore(global,space);
const fileMenu=document.createElement('details');fileMenu.id='cyFileMenu';const fileSummary=document.createElement('summary');fileMenu.append(fileSummary);const fileItems=document.createElement('div');fileItems.className='cy-file-items';fileMenu.append(fileItems);global.append(fileMenu);
for(const el of [file.querySelector('[title="New"]'),file.querySelector('#cySaveAs')]){fileItems.append(el);el.addEventListener('click',()=>fileMenu.open=false)}
for(const t of ['Open','Save','Export'])global.append(file.querySelector(`[title="${t}"]`));global.append(play,history);file.remove();
const tabs=document.createElement('div');tabs.className='cy-folder-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Workspaces');
const mapBtn=document.createElement('button');mapBtn.id='cyMapTab';mapBtn.type='button';
const specs=[[mapBtn,'map','Map','Χάρτης'],[sh.querySelector('#pastelSpriteCreator'),'sprite','Sprite Creator','Δημιουργία γραφικών'],[sh.querySelector('#pastelMusicScore'),'music','MusicScore','Μουσική'],[sh.querySelector('#cyPastelStory'),'story','Story','Ιστορία'],[sh.querySelector('#spellsTop'),'spells','Spells','Ξόρκια']];
for(const [b,id] of specs){b.classList.add('cy-folder-tab');b.dataset.workspace=id;b.setAttribute('role','tab');tabs.append(b)}
nav.prepend(tabs);
const mapTools=document.createElement('div');mapTools.className='cy-map-tools';for(const el of [...nav.children])if(el!==tabs)mapTools.append(el);nav.append(mapTools);
head.classList.add('cy-application-bar');nav.classList.add('cy-workspace-nav');main.classList.add('cy-folder-page');
const title=document.createElement('div');title.className='cy-drawer-title';const caption=document.createElement('strong');const close=document.createElement('button');close.type='button';close.className='cy-drawer-close';close.textContent='×';close.onclick=()=>{pref.open=false;pref.querySelector('summary').focus()};title.append(caption,close);menu.prepend(title);
sh.addEventListener('click',e=>{if(!e.composedPath().includes(fileMenu))fileMenu.open=false});fileMenu.addEventListener('keydown',e=>{if(e.key==='Escape'){fileMenu.open=false;fileSummary.focus()}});
const spell=$('pastelSpellSheet');
function active(){const active=spell&&!spell.hidden&&getComputedStyle(spell).display!=='none'?'spells':'map';for(const [b,id] of specs)b.setAttribute('aria-selected',String(id===active));}
mapBtn.onclick=()=>{if(spell&&!spell.hidden)$('pastelSpellClose').click();active()};
// Keep existing handlers on each workspace button; only their location and presentation change.
function labels(){fileSummary.textContent=tr('File ▾','Αρχείο ▾');caption.textContent=tr('Preferences','Ρυθμίσεις');close.setAttribute('aria-label',tr('Close Preferences','Κλείσιμο ρυθμίσεων'));tabs.setAttribute('aria-label',tr('Workspaces','Εργαστήρια'));for(const [b,id,en,el] of specs){const label=tr(en,el);b.innerHTML=icon(paths[id])+' '+label;b.title=label;}active()}
const old=CyEngine.setLanguage;CyEngine.setLanguage=function(...a){const r=old.apply(this,a);labels();return r};
// Legacy sync can relabel text nodes; the existing icons and buttons remain intact.
if(spell)new MutationObserver(active).observe(spell,{attributes:true,attributeFilter:['hidden','style','class','data-mode']});
const css=document.createElement('style');css.id='cyFolderTabsCSS';css.textContent=`
:host .shell{grid-template-rows:auto auto minmax(0,1fr)!important;}
header.cy-application-bar{height:auto!important;min-height:48px!important;padding:5px 12px!important;gap:8px!important;flex-wrap:wrap!important;position:relative;z-index:5;overflow:visible!important;background:#fffafb!important}
header.cy-application-bar .cy-location,header.cy-application-bar .cy-project-name,header.cy-application-bar>span[aria-hidden=true]{display:none!important}
header.cy-application-bar .cy-brand{width:128px!important;height:33px!important}
header.cy-application-bar .cy-header-space{flex:1 1 0!important}
.cy-global-tools{display:flex;align-items:center;gap:5px;flex-wrap:wrap;min-width:0}
.cy-global-tools>.group{display:flex;gap:4px;padding-left:7px;border-left:1px solid #e4d8e9}
.cy-global-tools button{gap:5px!important;border-radius:10px!important;box-shadow:none!important;font-size:12px!important;background:#fffafb;color:#49306b;min-height:31px!important}
.cy-global-tools button svg{width:17px!important;height:17px!important;flex:none}
.cy-global-tools #play{background:#43a97a!important;color:white!important;font-weight:750!important;border-color:transparent!important;min-width:76px!important}.cy-global-tools #play[style*="background"]{background:#b83145!important}
#cyFileMenu,#cyPreferences{padding:0!important;border:0!important;margin:0!important}#cyFileMenu summary{margin:0!important}#cyFileMenu{position:relative;color:#49306b;font:650 12px system-ui}
#cyFileMenu summary{cursor:pointer;list-style:none;padding:6px 12px;border:1px solid #d8c8e5;border-radius:10px;background:#fffafb;white-space:nowrap;line-height:18px}
#cyFileMenu summary::-webkit-details-marker{display:none}
.cy-file-items{position:absolute;top:calc(100% + 5px);left:0;min-width:165px;z-index:1200;display:grid;gap:5px;padding:8px;border:1px solid #d8c8e5;background:#fffafb;border-radius:12px;box-shadow:0 6px 20px #49306b22}
#cyFileMenu:not([open]) .cy-file-items{display:none}
.cy-file-items button{justify-content:flex-start!important;width:100%;white-space:nowrap}
nav.cy-workspace-nav{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;padding:0!important;margin:0!important;border:0!important;box-shadow:none!important;background:#f0e5f7!important;overflow:visible!important}
.cy-folder-tabs{display:flex;align-items:flex-end;justify-content:flex-start;padding:8px 18px 0;gap:0;isolation:isolate;border-bottom:2px solid #7950bc;background:linear-gradient(180deg,#f3eafa,#e3d3f0);height:52px;min-width:0;box-sizing:border-box}
.cy-folder-tabs .cy-folder-tab{position:relative;isolation:isolate;display:flex!important;justify-content:center;align-items:center;gap:8px!important;flex:1 1 0;min-width:0!important;max-width:none;white-space:nowrap!important;padding:0 16px!important;margin:0 0 -2px!important;height:39px!important;min-height:39px!important;color:#49306b!important;background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important;outline-offset:-4px;line-height:1;font-size:15px!important;font-weight:750!important;z-index:1;transition:height .14s ease}
.cy-folder-tabs .cy-folder-tab:before,.cy-folder-tabs .cy-folder-tab:after{content:'';position:absolute;z-index:-1;top:0;bottom:2px;width:calc(50% + 3px);background:linear-gradient(180deg,#f1e9fa,#e2d4f1);border-top:1px solid #bba8d5;box-sizing:border-box;pointer-events:none}
.cy-folder-tabs .cy-folder-tab:before{left:1px;transform:skewX(-19deg);transform-origin:bottom left;border-left:1px solid #bba8d5;border-radius:14px 0 0 0}
.cy-folder-tabs .cy-folder-tab:after{right:1px;transform:skewX(19deg);transform-origin:bottom right;border-right:1px solid #bba8d5;border-radius:0 14px 0 0}
.cy-folder-tabs .cy-folder-tab:hover:before,.cy-folder-tabs .cy-folder-tab:hover:after{background:#f5eef9}
.cy-folder-tabs .cy-folder-tab[aria-selected=true]{z-index:3;height:45px!important;min-height:45px!important}
.cy-folder-tabs .cy-folder-tab[aria-selected=true]:before,.cy-folder-tabs .cy-folder-tab[aria-selected=true]:after{background:#fbf5f4;border-top:2px solid #7950bc;bottom:0}
.cy-folder-tabs .cy-folder-tab[aria-selected=true]:before{border-left:2px solid #7950bc}
.cy-folder-tabs .cy-folder-tab[aria-selected=true]:after{border-right:2px solid #7950bc}
.cy-folder-tabs .cy-folder-tab svg{width:22px!important;height:22px!important;flex:none;pointer-events:none}
.cy-folder-tabs .cy-folder-tab:focus-visible{outline:2px solid #7950bc!important}
.cy-map-tools{display:flex;align-items:center;gap:5px;padding:4px 12px;background:#fbf5f4;min-height:35px;box-sizing:border-box;border-bottom:1px solid #e4d8e9}
.cy-map-tools .group{border:0!important;padding:0!important;gap:2px!important}
.cy-map-tools button{min-height:27px!important;height:27px!important;padding:3px 8px!important;box-shadow:none!important;font-size:12px!important}
.cy-map-tools button svg{width:17px!important;height:17px!important}
.cy-map-tools #zoom{margin-left:0!important}
#cyPreferences[open] .cy-preferences-menu{position:fixed!important;top:49px!important;right:8px!important;bottom:8px!important;width:min(310px,calc(100vw - 16px))!important;max-height:none!important;height:auto!important;align-content:start!important;gap:17px!important;padding:18px!important;z-index:1500!important;border-radius:16px!important;box-shadow:0 6px 28px #49306b33!important}
.cy-drawer-title{display:flex;align-items:center;justify-content:space-between;font-size:18px;color:#49306b;border-bottom:1px solid #e4d8e9;padding-bottom:10px}
#cyPreferences .cy-drawer-close{border:0!important;background:transparent!important;box-shadow:none!important;width:30px!important;padding:0!important;font-size:23px!important}
@media(max-width:1100px){header.cy-application-bar{gap:5px!important;padding:4px 8px!important}header.cy-application-bar .cy-brand{width:110px!important}.cy-global-tools{gap:3px}.cy-global-tools button{padding:4px 7px!important;font-size:11px!important}.cy-folder-tabs{height:46px;padding:5px 12px 0}.cy-folder-tabs .cy-folder-tab{font-size:13px!important;height:35px!important;min-height:35px!important;padding:0 10px!important;gap:5px!important}.cy-folder-tabs .cy-folder-tab[aria-selected=true]{height:40px!important;min-height:40px!important}.cy-folder-tabs .cy-folder-tab svg{width:18px!important;height:18px!important}}
@media(max-width:740px){.cy-folder-tabs{overflow-x:auto;overflow-y:hidden;justify-content:flex-start}.cy-folder-tabs .cy-folder-tab{flex:0 0 auto;min-width:112px!important}.cy-map-tools{flex-wrap:wrap}}
@media(prefers-reduced-motion:reduce){.cy-folder-tabs .cy-folder-tab{transition:none!important}}
`;sh.append(css);labels();
// Apply current scheme to the new styles through the existing theme system.
pref.querySelector('[data-scheme][aria-pressed=true]')?.click();pref.open=false;
})();}

