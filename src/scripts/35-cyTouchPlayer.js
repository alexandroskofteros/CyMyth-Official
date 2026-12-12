
/* v0.9.9j.3: optional, source-aware touchscreen input for published games. */
if(window.__cyPlayerData){(()=>{
 const root=$('cyPlayer'),bar=$('cyPlayerBar'),cover=$('cyPlayerCover'),workspace=$('workspace');
 const L=(en,el,tr)=>({el,tr}[CyEngine.getLanguage()]||en);
 const touchDevice=matchMedia('(any-pointer: coarse)');let mode=['on','off','auto'].includes(window.__cyPlayerData.touch)?window.__cyPlayerData.touch:'auto';let player='1',visible=false,run=null;
 const active=new Map(),buttons=[];
 const make=(tag,parent,id,cls)=>{const e=document.createElement(tag);if(id)e.id=id;if(cls)e.className=cls;parent.append(e);return e;};
 const toggle=make('button',bar.lastElementChild,'cyTouchToggle');toggle.type='button';
 const pad=make('section',root,'cyTouchPad');pad.hidden=true;pad.setAttribute('role','group');
 const directions=make('div',pad,null,'cy-touch-directions'),actions=make('div',pad,null,'cy-touch-actions');
 const specs=[['up','↑','Up','Πάνω','Yukarı'],['left','←','Left','Αριστερά','Sol'],['down','↓','Down','Κάτω','Aşağı'],['right','→','Right','Δεξιά','Sağ'],['a','A','Action A','Ενέργεια Α','A eylemi'],['b','B','Action B','Ενέργεια Β','B eylemi'],['start','Start','Start','Έναρξη','Başlat'],['select','Select','Select','Επιλογή','Seç']];
 function redraw(){for(const b of buttons)b.classList.toggle('cy-touch-held',[...active.values()].some(x=>x.button===b));}
 function release(id){const x=active.get(id);if(!x)return;active.delete(id);cyPlayerKeyUp(x.code,'touch:'+id);redraw();}
 function releaseAll(){for(const id of [...active.keys()])release(id);}
 function resetTouch(){active.clear();redraw();}
 const previousClear=clearInput;clearInput=function(){previousClear();resetTouch();};
 function available(){return !!runtime&&!storyRun&&!sceneTransition&&!window.__cyLifecyclePaused&&!gameState(runtime).result&&cover.hidden&&!$('cyLifecycle')?.open;}
 for(const [action,glyph,en,el,tr] of specs){const b=make('button', ['up','left','down','right'].includes(action)?directions:actions,null,'cy-touch-key');b.type='button';b.dataset.action=action;b.textContent=glyph;b.dataset.en=en;b.dataset.el=el;b.dataset.tr=tr;buttons.push(b);
  b.addEventListener('pointerdown',e=>{if(e.button!==0||!visible||!available())return;e.preventDefault();if(active.has(e.pointerId))release(e.pointerId);const code=bindings[player][action];if(!cyPlayerKeyDown(code,'touch:'+e.pointerId))return;active.set(e.pointerId,{code,button:b});try{b.setPointerCapture(e.pointerId)}catch(_){}redraw();});
  for(const name of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(name,e=>{if(active.has(e.pointerId)){e.preventDefault();release(e.pointerId);}});
  b.addEventListener('contextmenu',e=>e.preventDefault());
 }
 // Alternate controller for games that use player-two keys; not simultaneous two-touch-player mode.
 const choose=make('button',actions,'cyTouchPlayerSelect');choose.type='button';choose.onclick=()=>{releaseAll();player=player==='1'?'2':'1';labels();};
 function desired(){return mode==='on'||mode==='auto'&&(touchDevice.matches||navigator.maxTouchPoints>0);}
 function labels(){const enabled=desired();toggle.textContent=enabled?L('Touch on','Αφή ενεργή','Dokunmatik açık'):L('Touch off','Αφή ανενεργή','Dokunmatik kapalı');toggle.setAttribute('aria-pressed',String(enabled));toggle.title=L('Toggle touch controls','Χειριστήρια αφής','Dokunmatik kontroller');pad.setAttribute('aria-label',L('Touch game controls','Χειριστήρια παιχνιδιού αφής','Dokunmatik oyun kontrolleri'));choose.textContent=L('P'+player,'Π'+player,'O'+player);choose.setAttribute('aria-label',L('Controller '+player+'; switch player','Χειριστήριο '+player+'· αλλαγή παίκτη','Kontrolcü '+player+'; oyuncu değiştir'));for(const b of buttons){const name=L(b.dataset.en,b.dataset.el,b.dataset.tr);b.setAttribute('aria-label',name);b.title=name+' · '+bindings[player][b.dataset.action];if(['start','select'].includes(b.dataset.action))b.textContent=name;}}
 toggle.onclick=()=>{mode=desired()?'off':'on';labels();sync();};
 const css=make('style',document.head,'cyTouchStyles');css.textContent=`
 body.cy-player{--cy-player-top:52px;--cy-player-bottom:30px;--cy-pad-height:0px;--cy-pad-side:0px;height:100vh!important;height:100dvh!important;overscroll-behavior:none}
 body.cy-player #cyPlayerBar{height:auto;min-height:52px;box-sizing:border-box;flex-wrap:wrap;justify-content:center;gap:4px;padding:6px max(8px,env(safe-area-inset-right)) 6px max(8px,env(safe-area-inset-left));padding-top:max(6px,env(safe-area-inset-top));}
 #cyPlayerBar strong{flex:1;min-width:80px;text-align:left}#cyPlayerBar>div{flex:0 1 auto;min-width:0;flex-wrap:wrap;justify-content:center}
 body.cy-player #layout,html:fullscreen body.cy-player #layout{top:var(--cy-player-top)!important;bottom:calc(var(--cy-player-bottom) + var(--cy-pad-height))!important;left:var(--cy-pad-side)!important;right:var(--cy-pad-side)!important}
 body.cy-player #layout{min-width:0!important;min-height:0!important;width:auto!important;height:auto!important;box-sizing:border-box!important}body.cy-player #layout #workspace{min-width:0!important;min-height:0!important;width:auto!important;height:auto!important;max-width:100%!important;max-height:100%!important;box-sizing:border-box!important;overflow:hidden!important}
 #cyPlayerCover,html:fullscreen #cyPlayerCover{top:var(--cy-player-top);bottom:var(--cy-player-bottom);box-sizing:border-box;overflow:auto;}
 #cyPlayerCredit{height:auto;min-height:30px;box-sizing:border-box;padding-bottom:max(7px,env(safe-area-inset-bottom));line-height:16px;}
 html:fullscreen #cyPlayerCredit,html:-webkit-full-screen #cyPlayerCredit{display:none}
 #cyTouchPad{position:absolute;left:0;right:0;bottom:var(--cy-player-bottom);display:flex;align-items:center;justify-content:space-between;gap:8px;box-sizing:border-box;padding:5px max(8px,env(safe-area-inset-right)) 5px max(8px,env(safe-area-inset-left));pointer-events:none;user-select:none;-webkit-user-select:none;touch-action:none;}
 #cyTouchPad[hidden]{display:none!important}.cy-touch-directions,.cy-touch-actions{display:grid;gap:4px;pointer-events:none;}
 .cy-touch-directions{grid-template-columns:repeat(3,clamp(38px,12vw,56px));grid-template-rows:repeat(2,clamp(38px,12vw,56px))}.cy-touch-directions [data-action=up]{grid-column:2}.cy-touch-directions [data-action=left]{grid-column:1;grid-row:2}.cy-touch-directions [data-action=down]{grid-column:2;grid-row:2}.cy-touch-directions [data-action=right]{grid-column:3;grid-row:2}
 .cy-touch-actions{grid-template-columns:repeat(2,minmax(45px,1fr));grid-template-rows:repeat(2,clamp(38px,12vw,56px));max-width:48%;align-items:stretch}
 #cyPlayer #cyTouchPad button{min-width:0;min-height:0;padding:4px!important;pointer-events:auto;touch-action:none;font-size:18px;border-radius:16px!important;background:#283a58!important;line-height:1.05;white-space:nowrap;box-sizing:border-box;margin:0;}
 #cyPlayer #cyTouchPad button[data-action=a],#cyPlayer #cyTouchPad button[data-action=b]{background:#6843ad!important}#cyPlayer #cyTouchPad button[data-action=start],#cyPlayer #cyTouchPad button[data-action=select],#cyPlayer #cyTouchPlayerSelect{font-size:10px;overflow-wrap:anywhere;white-space:normal;}
 #cyPlayer #cyTouchPad button.cy-touch-held{background:#d4a9ff!important;color:#22103a!important;box-shadow:0 0 0 2px #e6d3ff inset!important}
 #cyTouchPlayerSelect{grid-column:1/-1;min-height:25px!important;}
 @media(max-width:620px){body.cy-player #cyPlayerBar{min-height:0;flex-direction:column;align-items:center}#cyPlayerBar strong{min-width:0;max-width:100%;text-align:center;flex:none}#cyPlayerBar>div{width:100%;gap:3px}#cyPlayer button{font-size:11px;padding:5px 7px!important}}
 @media(orientation:landscape) and (max-height:540px) and (min-width:600px){#cyTouchPad{top:var(--cy-player-top);bottom:var(--cy-player-bottom);align-items:center}.cy-touch-directions{grid-template-columns:repeat(3,42px);grid-template-rows:repeat(2,42px)}.cy-touch-actions{width:110px;grid-template-rows:repeat(2,42px)}body.cy-player.cy-touch-visible{--cy-pad-side:142px}.cy-touch-actions #cyTouchPlayerSelect{min-height:24px!important}}
 `;
 function layout(){const full=!!(document.fullscreenElement||document.webkitFullscreenElement);const side=matchMedia('(orientation:landscape) and (max-height:540px) and (min-width:600px)').matches;const style=document.body.style;style.setProperty('--cy-player-top',bar.offsetHeight+'px');style.setProperty('--cy-player-bottom',(full?0:$('cyPlayerCredit').offsetHeight)+'px');style.setProperty('--cy-pad-height',visible&&!side?pad.offsetHeight+'px':'0px');fit();}
 function sync(){const next=desired()&&available();if(run!==runtime){releaseAll();run=runtime;}if(next!==visible){if(!next)releaseAll();visible=next;pad.hidden=!visible;document.body.classList.toggle('cy-touch-visible',visible);layout();}}
 // Runtime render already reflects pause, result, scene change and narrative state.
 const priorRender=render;render=function(){priorRender();sync();};
 addEventListener('pointerup',e=>release(e.pointerId));addEventListener('pointercancel',e=>release(e.pointerId));addEventListener('blur',()=>clearInput());document.addEventListener('visibilitychange',()=>clearInput());
 addEventListener('resize',()=>{releaseAll();layout();});for(const name of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(name,()=>{releaseAll();layout();});
 if(touchDevice.addEventListener)touchDevice.addEventListener('change',()=>{labels();sync();});else touchDevice.addListener?.(()=>{labels();sync();});
 if(window.ResizeObserver){const ro=new ResizeObserver(layout);ro.observe(bar);ro.observe($('cyPlayerCredit'));ro.observe(pad);}
 new MutationObserver(()=>{labels();layout();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 labels();sync();layout();
})()}

