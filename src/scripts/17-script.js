
if(!window.__cyPlayerData){(()=>{
const host=$('pastelHost'),sh=host.shadowRoot,head=sh.querySelector('header'),tabs=sh.querySelector('.cy-folder-tabs'),nav=sh.querySelector('nav'),main=sh.querySelector('main'),mapTools=sh.querySelector('.cy-map-tools'),pref=sh.querySelector('#cyPreferences');
const pages={teach:$('cyTeachPage'),gametalk:$('cyGameTalkPage'),sprite:$('spriteWorkshop'),music:$('musicScore'),story:$('storyEditor'),spells:$('pastelSpellSheet'),background:$('backgroundWorkshop')};
const buttons=[...tabs.querySelectorAll('.cy-folder-tab')],getBtn=id=>buttons.find(b=>b.dataset.workspace===id);
// Story is an editor page, not a blocking modal. Other dialogs retain their native modal behavior.
pages.story.showModal=function(){if(!this.open)this.show()};
function opened(id){const p=pages[id];return p.tagName==='DIALOG'?p.open:!p.hidden}
function currentPage(){return ['teach','gametalk','story','music','sprite','background','spells'].find(opened)||'map'}
const hues={pastel:275,ocean:207,forest:152,sand:32};
const offsets={map:0,sprite:-55,music:36,story:83,spells:-23,background:-55,gametalk:115,teach:170};
function paint(){const scheme=document.body.dataset.cyColorScheme||'pastel',base=hues[scheme]??275;
 const palette=id=>{let h=(base+offsets[id]+360)%360;return {page:`hsl(${h} 39% 96%)`,surface:`hsl(${h} 35% 98%)`,panel:`hsl(${h} 33% 92%)`,tab:`hsl(${h} 41% 86%)`,edge:`hsl(${h} 28% 72%)`,accent:`hsl(${h} 43% 43%)`,ink:`hsl(${h} 35% 27%)`}};
 for(const b of buttons){const p=palette(b.dataset.workspace);for(const [k,v] of Object.entries(p))b.style.setProperty('--tab-'+k,v)}
 const active=currentPage();for(const [k,v] of Object.entries(palette(active)))document.body.style.setProperty('--cy-page-'+k,v);
}
function geometry(){const y=Math.ceil(tabs.getBoundingClientRect().bottom);document.body.style.setProperty('--cy-workspace-top',y+'px');}
function sync(){const id=currentPage(),full=['sprite','music','story','background','gametalk','teach'].includes(id);document.body.dataset.cyWorkspace=id;document.body.classList.toggle('cy-persistent-page',full);host.dataset.workspace=id;main.inert=full;mapTools.inert=full;for(const b of buttons)b.setAttribute('aria-selected',String(b.dataset.workspace===(id==='background'?'map':id)));geometry();paint();}
let switching=false;
async function leave(id){if(id==='teach'){$('cyTeachPage').hidden=true;return true;}if(id==='gametalk'){$('cyGameTalkPage').hidden=true;return true;}if(id==='background')return await bgClose();if(id==='sprite'){$('spriteWorkshop').querySelector('.cy-close').click();}if(id==='music'){$('msClose').click();}if(id==='story'){$('storyClose').click();}if(id==='spells'){$('pastelSpellClose').click();}return true;}
for(const b of buttons){const prior=b.onclick;b.onclick=async function(e){if(switching||!edit())return;const wanted=b.dataset.workspace,from=currentPage();if(from===wanted)return;switching=true;try{if(!await leave(from))return;sync();if(wanted!=='map')await prior?.call(b,e);else {viewMap();refresh();}sync();requestAnimationFrame(()=>{if(wanted==='sprite')swRender();if(wanted==='music'&&pages.music.open)msDraw();fit();render()});}finally{switching=false;sync()}};}
// Global project operations still use their original handlers; switch to Map before playing or replacing/exporting a project.
for(const b of sh.querySelectorAll('.cy-global-tools button')){if(!['New','Open','Export','undo','redo','Undo','Redo'].includes(b.title)&&b.id!=='play')continue;const prior=b.onclick;if(typeof prior!=='function')continue;b.onclick=async function(e){if(switching)return;const from=currentPage();if(from!=='map'){switching=true;try{if(!await leave(from))return;sync()}finally{switching=false}}return prior.call(b,e)}}
// Sync after legacy actions, including contextual artwork editing and panel close buttons.
// A native top-layer popover keeps Preferences above the split/floating Spells surface.
const drawer=pref.querySelector('.cy-preferences-menu');
function drawerLayer(){if(!drawer.showPopover)return;if(pref.open&&currentPage()==='spells'){if(!drawer.hasAttribute('popover'))drawer.setAttribute('popover','manual');if(!drawer.matches(':popover-open'))try{drawer.showPopover()}catch(e){drawer.removeAttribute('popover')}}else if(drawer.hasAttribute('popover')){if(drawer.matches(':popover-open'))drawer.hidePopover();drawer.removeAttribute('popover')}}
new MutationObserver(drawerLayer).observe(pref,{attributes:true,attributeFilter:['open']});
const watcher=new MutationObserver(()=>{sync();drawerLayer()});for(const p of Object.values(pages))watcher.observe(p,{attributes:true,attributeFilter:['hidden','open']});watcher.observe(document.body,{attributes:true,attributeFilter:['data-cy-color-scheme']});
// Earlier navigation code also updates aria-selected for Spells; reconcile after it has run.
new MutationObserver(()=>{const id=currentPage()==='background'?'map':currentPage();for(const b of buttons){const v=String(b.dataset.workspace===id);if(b.getAttribute('aria-selected')!==v)b.setAttribute('aria-selected',v)}}).observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
new ResizeObserver(()=>{geometry();if(currentPage()==='sprite')requestAnimationFrame(swRender)}).observe(nav);window.addEventListener('resize',geometry);
// Escape mirrors the old close control without turning the editor into a modal.
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||e.defaultPrevented||pref.open||document.querySelector('dialog:modal'))return;const from=currentPage();if(['music','story','sprite','background','gametalk','teach'].includes(from)){e.preventDefault();leave(from).then(sync)}},true);
const icons=new Map(buttons.map(b=>[b,b.querySelector('svg')?.cloneNode(true)]));
function restoreIcons(){for(const b of buttons){if(!b.querySelector('svg')&&icons.get(b))b.prepend(icons.get(b).cloneNode(true),document.createTextNode(' '))}}
new MutationObserver(restoreIcons).observe(tabs,{childList:true,subtree:true});restoreIcons();
const css=document.createElement('style');css.id='cyPersistentTabsCSS';css.textContent=`
body.pastel-integrated.cy-persistent-page #pastelHost{visibility:visible!important;pointer-events:none!important;z-index:140!important;background:transparent!important}
body.pastel-integrated.cy-persistent-page #stage.pastel-live-canvas{visibility:hidden!important;pointer-events:none!important}
body.pastel-integrated.cy-persistent-page :is(#spriteWorkshop:not([hidden]),#musicScore[open],#storyEditor[open],#backgroundWorkshop:not([hidden])){position:fixed!important;inset:var(--cy-workspace-top,100px) 0 0!important;margin:0!important;width:100%!important;height:auto!important;max-height:none!important;max-width:none!important;min-height:0!important;box-sizing:border-box!important;z-index:120!important;background:var(--cy-page-page)!important;color:var(--cy-page-ink)!important;padding:10px 12px!important;border:0!important;border-radius:0!important;box-shadow:none!important}
body.pastel-integrated.cy-persistent-page :is(#spriteWorkshop,#musicScore,#storyEditor,#backgroundWorkshop) .cy-unified-header{display:none!important}
body.pastel-integrated.cy-persistent-page #spriteWorkshop{--sw-surface:var(--cy-page-surface)!important;--sw-work:var(--cy-page-panel)!important;--sw-border:var(--cy-page-edge)!important;--sw-ink:var(--cy-page-ink)!important;--sw-muted:var(--cy-page-ink)!important;--sw-hover:var(--cy-page-tab)!important;--sw-input:var(--cy-page-surface)!important}
body.pastel-integrated.cy-persistent-page #spriteWorkshop .swcanvas{background:var(--cy-page-panel)!important}
body.pastel-integrated.cy-persistent-page #spriteWorkshop .swbody{min-height:180px!important;gap:8px!important}
body.pastel-integrated.cy-persistent-page #spriteWorkshop .swfoot{flex-shrink:0!important}
body.pastel-integrated.cy-persistent-page #musicScore .cyMusicTabs,body.pastel-integrated.cy-persistent-page #musicScore .cyTrimFooter,body.pastel-integrated.cy-persistent-page #musicScore #cyInstrumentBar{background:var(--cy-page-panel)!important}
body.pastel-integrated.cy-persistent-page #musicScore #msStaves .ms-track{background:var(--cy-page-surface)!important;border-color:var(--cy-page-edge)!important}
body.pastel-integrated.cy-persistent-page #musicScore #msTrimPanel{background:var(--cy-page-surface)!important;min-height:0!important}
body.pastel-integrated.cy-persistent-page #storyEditor .story-form{max-height:calc(100dvh - var(--cy-workspace-top) - 85px)!important}
body.pastel-integrated.cy-persistent-page #storyEditor .story-grid{max-width:none!important}
body.pastel-integrated.cy-persistent-page #backgroundWorkshop .swpanel{background:var(--cy-page-surface)!important;border-color:var(--cy-page-edge)!important}
body.pastel-integrated[data-cy-workspace=spells] #pastelSpellSheet{background:var(--cy-page-page)!important;border-color:var(--cy-page-edge)!important;max-height:calc(100dvh - var(--cy-workspace-top))!important}
body.pastel-integrated[data-cy-workspace=spells] #pastelSpellSheet[data-mode=full]{inset:var(--cy-workspace-top) 8px 8px!important;width:auto!important;height:auto!important}
body.pastel-integrated[data-cy-workspace=spells] #pastelSpellSheet #spellsPanel .block-board{background:var(--cy-page-panel)!important}
@media(max-height:700px){body.pastel-integrated.cy-persistent-page #musicScore .ms-track svg{height:82px!important;min-height:82px!important}body.pastel-integrated.cy-persistent-page #musicScore .ms-track{padding:4px 8px!important}body.pastel-integrated.cy-persistent-page #spriteWorkshop .swbody{min-height:160px!important}}
`;document.head.append(css);
const sc=document.createElement('style');sc.id='cyPersistentTabsShadowCSS';sc.textContent=`
:host(:is([data-workspace=sprite],[data-workspace=music],[data-workspace=story],[data-workspace=background],[data-workspace=gametalk],[data-workspace=teach])) .shell{background:transparent!important}
:host([data-workspace=sprite]) header,:host([data-workspace=music]) header,:host([data-workspace=story]) header,:host([data-workspace=teach]) header,:host([data-workspace=teach]) nav,:host([data-workspace=gametalk]) header,:host([data-workspace=gametalk]) nav,:host([data-workspace=background]) header,:host([data-workspace=sprite]) nav,:host([data-workspace=music]) nav,:host([data-workspace=story]) nav,:host([data-workspace=background]) nav{pointer-events:auto!important}
:host(:is([data-workspace=sprite],[data-workspace=music],[data-workspace=story],[data-workspace=background],[data-workspace=gametalk],[data-workspace=teach])) :is(main,.cy-map-tools){visibility:hidden!important;pointer-events:none!important}
:host(:is([data-workspace=sprite],[data-workspace=music],[data-workspace=story],[data-workspace=background],[data-workspace=gametalk],[data-workspace=teach])) .cy-map-tools{display:none!important}
#cyPreferences .cy-preferences-menu[popover]{margin:0!important;left:auto!important;overflow:auto!important}
.cy-folder-tabs{border-bottom-color:var(--cy-page-accent)!important}
.cy-folder-tabs .cy-folder-tab{color:var(--tab-ink)!important}
.cy-folder-tabs .cy-folder-tab:before,.cy-folder-tabs .cy-folder-tab:after{background:linear-gradient(180deg,var(--tab-panel),var(--tab-tab))!important;border-color:var(--tab-edge)!important}
.cy-folder-tabs .cy-folder-tab:hover:before,.cy-folder-tabs .cy-folder-tab:hover:after{background:var(--tab-surface)!important}
.cy-folder-tabs .cy-folder-tab[aria-selected=true]:before,.cy-folder-tabs .cy-folder-tab[aria-selected=true]:after{background:var(--cy-page-page)!important;border-color:var(--cy-page-accent)!important}
.cy-map-tools{background:var(--cy-page-page)!important}
:host([data-workspace=map]),:host([data-workspace=spells]){background:var(--cy-page-page)!important}
:host([data-workspace=spells]) main{background:var(--cy-page-page)!important}
/* Equal-width notebook tabs: independent of the width of the window. */
.cy-folder-tabs {
  --cy-folder-width: 180px;
  justify-content: flex-start !important;
  gap: 0 !important;
  overflow: visible;
}
.cy-folder-tabs .cy-folder-tab {
  box-sizing: border-box !important;
  flex: 0 0 var(--cy-folder-width) !important;
  width: var(--cy-folder-width) !important;
  min-width: var(--cy-folder-width) !important;
  max-width: var(--cy-folder-width) !important;
  font-size: 13px !important;
  padding: 0 12px !important;
  gap: 6px !important;
}
.cy-folder-tabs .cy-folder-tab svg {
  width: 18px !important;
  height: 18px !important;
}
@media (max-width: 1100px) {
  .cy-folder-tabs { --cy-folder-width: 172px; }
  .cy-folder-tabs .cy-folder-tab { font-size: 12px !important; padding: 0 9px !important; gap: 5px !important; }
}
@media (max-width: 1100px) {
  .cy-folder-tabs { overflow-x: auto !important; overflow-y: hidden !important; scrollbar-width: thin; }
}
/* The longer Greek label needs a little more room inside the sloped edges. */
.cy-folder-tabs .cy-folder-tab[data-workspace=sprite]:not([title="Sprite Creator"]) { font-size: 11px !important; }
@media (max-width: 1100px) {
  nav.cy-workspace-nav { min-width: 0 !important; }
  .cy-folder-tabs { width: 100vw; max-width: 100vw; height: 54px; }
}

`;sh.append(sc);sync();
})()}

