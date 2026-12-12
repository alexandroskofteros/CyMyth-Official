
/* Full-screen play is an editor presentation mode, not a second simulation. */
if(!window.__cyPlayerData){(()=>{
 const host=$('pastelHost'),sh=host.shadowRoot,play=sh.getElementById('play');
 const L=(en,el,tr)=>({el,tr}[CyEngine.getLanguage()]||en);
 const menu=sh.getElementById('cyPlayOptions'),popup=menu.querySelector('.cy-pop3'),summary=menu.querySelector('summary');
 const button=document.createElement('button');button.id='cyPlayFullscreen';button.type='button';popup.insertBefore(button,popup.querySelector('[data-action3=test]'));
 const blueprint=sh.getElementById('cyBlueprintLandscape').cloneNode(true);blueprint.id='cyPresentationBlueprint';blueprint.hidden=true;document.body.append(blueprint);
 const blueprintCSS=document.createElement('style');blueprintCSS.textContent=sh.getElementById('cyBlueprintLandscapeCSS').textContent.replaceAll('cyBlueprintLandscape','cyPresentationBlueprint').replaceAll('cyCloudDrift','cyPresentationCloudDrift');document.head.append(blueprintCSS);
 const paper=getComputedStyle(sh.getElementById('map'));for(const key of ['backgroundColor','backgroundImage','backgroundSize','backgroundPosition','backgroundRepeat'])blueprint.style[key]=paper[key];

 const shade=document.createElement('div');shade.id='cyPresentationBackdrop';shade.hidden=true;shade.setAttribute('aria-hidden','true');document.body.append(shade);
 const exit=document.createElement('button');exit.id='cyPresentationExit';exit.type='button';exit.hidden=true;document.body.append(exit);
 const hint=document.createElement('div');hint.id='cyPresentationHint';hint.hidden=true;hint.setAttribute('role','status');document.body.append(hint);
 const css=document.createElement('style');css.id='cyFullScreenPlayCSS';css.textContent=`
 #cyPresentationBackdrop[hidden],#cyPresentationExit[hidden],#cyPresentationHint[hidden],#cyPresentationBlueprint[hidden]{display:none!important}
 html body.cy-game-presentation{overflow:hidden!important;background:#080d17!important}
 body.cy-game-presentation #pastelHost{visibility:hidden!important;pointer-events:none!important}
 body.cy-game-presentation #cyPresentationBackdrop{position:fixed;inset:0;background:#080d17;z-index:2147482999;touch-action:none}
 body.cy-game-presentation #cyPresentationBlueprint{position:fixed;inset:auto;left:50%;top:50%;transform:translate(-50%,-50%);width:var(--cy-presentation-width);height:var(--cy-presentation-height);z-index:2147483000;pointer-events:none}
 html body.cy-game-presentation #stage.cy-presentation-canvas{position:fixed!important;z-index:2147483001!important;display:block!important;visibility:visible!important;pointer-events:auto!important;left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;transform:translate(-50%,-50%)!important;width:var(--cy-presentation-width)!important;height:var(--cy-presentation-height)!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;outline:none!important;box-shadow:none!important;background:transparent!important;image-rendering:pixelated!important;object-fit:fill!important;touch-action:none!important}
 body.cy-game-presentation #cyPresentationExit{position:fixed!important;top:10px!important;right:10px!important;z-index:2147483003!important;min-width:42px!important;min-height:42px!important;border:1px solid #ffffff80!important;border-radius:12px!important;background:#101827dc!important;color:white!important;font:600 16px system-ui!important;opacity:0;transition:opacity .15s;cursor:pointer}
 body.cy-game-presentation #cyPresentationExit:is(:hover,:focus-visible),body.cy-game-presentation #cyPresentationExit[data-reveal=true]{opacity:1}
 body.cy-game-presentation #cyPresentationHint{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483002;max-width:90vw;padding:9px 16px;border-radius:999px;background:#101827dc;color:#fff;text-align:center;font:600 14px system-ui;pointer-events:none}
 body.cy-game-presentation :is(#cyLifecycle,#storyPlayer)::backdrop{background:#080d17d9!important;backdrop-filter:none!important}
 @media(prefers-reduced-motion:reduce){#cyPresentationExit{transition:none!important}}
 `;document.head.append(css);
 let active=false,launching=false,owned=false,nativeSeen=false,serial=0,previousInert=false,previousTab=null,lastSize='',timer=0,revealTimer=0,wasPlaying=false;
 const nativeElement=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
 const life=()=>$('cyLifecycle');
 const hasGame=()=>!!(runtime||storyRun||life()?.open);
 function labels(){const text=L('Play Full Screen','Παιχνίδι σε πλήρη οθόνη','Tam ekranda oyna');button.textContent=text;button.title=text;button.setAttribute('aria-label',text);exit.textContent='⤢';exit.title=L('Exit full-screen game (Esc)','Έξοδος από την πλήρη οθόνη (Esc)','Tam ekran oyundan çık (Esc)');exit.setAttribute('aria-label',exit.title);}
 function resize(){if(!active)return;const w=canvas.width,h=canvas.height;if(!w||!h)return;const vw=window.innerWidth,vh=window.innerHeight,key=[vw,vh,w,h].join(':');if(key===lastSize)return;lastSize=key;const scale=Math.min(vw/w,vh/h);canvas.style.setProperty('--cy-presentation-width',Math.floor(w*scale)+'px');canvas.style.setProperty('--cy-presentation-height',Math.floor(h*scale)+'px');blueprint.style.setProperty('--cy-presentation-width',Math.floor(w*scale)+'px');blueprint.style.setProperty('--cy-presentation-height',Math.floor(h*scale)+'px');}
 function syncBlueprint(){const p=runtime||project;blueprint.hidden=!active||!p||!!(p.backgroundArt||p.backgroundColour);}
 function showHint(fallback=false){hint.textContent=fallback?L('Game-only view · Esc to return (browser fullscreen unavailable)','Μόνο παιχνίδι · Esc για επιστροφή (μη διαθέσιμη πλήρης οθόνη)','Yalnızca oyun · Esc ile dön (tam ekran kullanılamıyor)'):L('Esc to return to the editor','Esc για επιστροφή στον επεξεργαστή','Editöre dönmek için Esc');hint.hidden=false;clearTimeout(timer);timer=setTimeout(()=>hint.hidden=true,2400);}
 function leave(stop=true){if(!active)return;const exitNative=owned&&!!nativeElement();active=false;launching=false;owned=false;nativeSeen=false;serial++;button.disabled=false;clearTimeout(timer);clearTimeout(revealTimer);hint.hidden=shade.hidden=exit.hidden=blueprint.hidden=true;exit.removeAttribute('data-reveal');document.body.classList.remove('cy-game-presentation');canvas.classList.remove('cy-presentation-canvas');canvas.style.removeProperty('--cy-presentation-width');canvas.style.removeProperty('--cy-presentation-height');if(previousTab===null)canvas.removeAttribute('tabindex');else canvas.setAttribute('tabindex',previousTab);host.inert=previousInert;clearInput();if(stop&&hasGame())$('stop').onclick();if(exitNative){try{const fn=document.exitFullscreen||document.webkitExitFullscreen||document.webkitCancelFullScreen;Promise.resolve(fn?.call(document)).catch(()=>{});}catch(e){}}lastSize='';wasPlaying=false;fit();requestAnimationFrame(()=>{fit();summary.focus({preventScroll:true});});}
 async function enter(){if(active||launching)return;launching=true;active=true;const ticket=++serial;button.disabled=true;previousInert=host.inert;previousTab=canvas.getAttribute('tabindex');owned=!nativeElement();nativeSeen=!!nativeElement();const requested=owned;let promise=null;
  if(requested){try{const fn=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen||document.documentElement.webkitRequestFullScreen;if(fn)promise=Promise.resolve(fn.call(document.documentElement));}catch(e){promise=Promise.reject(e);}}
  // Attach a rejection handler immediately, even while the normal Play workflow changes workspace.
  const nativeResult=promise?promise.then(()=>true,()=>false):Promise.resolve(!requested);
  document.body.classList.add('cy-game-presentation');shade.hidden=exit.hidden=false;canvas.classList.add('cy-presentation-canvas');canvas.setAttribute('tabindex','-1');lastSize='';resize();syncBlueprint();clearInput();
  try{if(!hasGame())await play.onclick.call(play);if(life()?.open&&life().dataset.phase==='title'){const start=life().querySelector('button[data-primary=true]');if(start)start.click();}if(ticket!==serial)return;if(!hasGame()){leave(false);return;}host.inert=true;wasPlaying=!!runtime;launching=false;const ok=await nativeResult;if(ticket!==serial)return;if(!ok){owned=false;showHint(true);}else{nativeSeen=!!nativeElement()||nativeSeen;showHint(false);}if(runtime&&!storyRun&&!life()?.open)canvas.focus({preventScroll:true});}catch(e){if(ticket===serial){leave(true);status(L('Full-screen play could not start.','Δεν ήταν δυνατή η έναρξη πλήρους οθόνης.','Tam ekran oyun başlatılamadı.'));}}
 }
 button.onclick=()=>{menu.open=false;if(typeof popup.hidePopover==='function'&&popup.matches(':popover-open'))popup.hidePopover();return enter();};exit.onclick=()=>leave(true);
 for(const name of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(name,()=>{if(!active)return;if(nativeElement()){nativeSeen=true;resize();}else if(nativeSeen)leave(true);});
 window.addEventListener('keydown',e=>{if(active&&e.key==='Escape'&&!e.shiftKey){e.preventDefault();e.stopImmediatePropagation();leave(true);}},true);
 window.addEventListener('resize',resize);
 exit.addEventListener('pointerenter',()=>{if(!active)return;exit.dataset.reveal='true';clearTimeout(revealTimer);revealTimer=setTimeout(()=>exit.removeAttribute('data-reveal'),1800);});
 // The native fullscreen exit affordance, Esc, or the corner button leave presentation. No editor controls during gameplay.
 const oldRender=render;render=function(...args){const result=oldRender.apply(this,args);if(active){resize();syncBlueprint();if(!launching&&!hasGame())leave(false);else if(runtime&&!wasPlaying){wasPlaying=true;if(!storyRun&&!life()?.open)canvas.focus({preventScroll:true});}else if(!runtime)wasPlaying=false;}return result;};
 const oldLang=CyEngine.setLanguage;CyEngine.setLanguage=function(...args){const result=oldLang.apply(this,args);labels();return result;};labels();
 Object.defineProperty(CyEngine,'presentation',{get:()=>({active,native:!!nativeElement(),owned})});
})()}
