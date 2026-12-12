
/* v0.9.9i.2: shared icon vocabulary, single Library navigation, progressive inspector, contextual actions. */
if(!window.__cyPlayerData){(()=>{
const host=$('pastelHost'),sh=host.shadowRoot,q=id=>sh.getElementById(id),tr=(a,b)=>cyLocalized(a,b,CyEngine.getLanguage());
const paths={library:'M4 5h4v15H4z M10 3h4v17h-4z M16 6l3-1 4 14-3 1z',pouch:'M5 8h14l2 13H3z M8 8V6a4 4 0 0 1 8 0v2',code:'M8 5l-6 7 6 7m8-14 6 7-6 7M14 3l-4 18',wand:'M4 20L17 7l3 3L7 23z M14 3v4M12 5h4M21 2v4M19 4h4',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',person:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M4 21v-2a8 8 0 0 1 16 0v2',box:'M3 7l9-4 9 4v10l-9 4-9-4z M3 7l9 4 9-4M12 11v10',pencil:'M4 20l5-1L21 7l-4-4L5 15z M14 6l4 4',copy:'M8 8h13v13H8z M16 8V3H3v13h5',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',resize:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6M3 3l6 6M21 21l-6-6',image:'M3 3h18v18H3z M3 16l5-5 5 5 3-3 5 5M16 7h1',settings:'M4 6h16M4 12h16M4 18h16M8 3v6m8 0v6m-6 0v6',monitor:'M3 4h18v13H3z M12 17v4M7 21h10 M10 8l5 3-5 3z'};
function icon(name){const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('viewBox','0 0 24 24');e.setAttribute('fill','none');e.setAttribute('stroke','currentColor');e.setAttribute('stroke-width','1.75');e.setAttribute('stroke-linecap','round');e.setAttribute('stroke-linejoin','round');e.setAttribute('aria-hidden','true');e.classList.add('cy-ux-icon');const p=document.createElementNS(e.namespaceURI,'path');p.setAttribute('d',paths[name]);e.append(p);return e;}
function decorate(b,name,label,only=false){if(!b)return;const sig=name+'|'+label+'|'+only;if(b.dataset.uxSig!==sig||!b.querySelector('.cy-ux-icon')){b.dataset.uxSig=sig;b.replaceChildren(icon(name));if(!only){const t=document.createElement('span');t.textContent=label;b.append(t)}}b.title=label;b.setAttribute('aria-label',label)}
const style=document.createElement('style');style.textContent=`
#quickTabs{display:none!important}
#pouch .cy-bh-switch{display:grid!important;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:4px;padding:8px 9px 5px!important;flex:none}
#pouch .cy-bh-switch button[hidden]{display:none!important}
#pouch .cy-bh-switch button{display:flex;flex-direction:column;gap:3px;align-items:center;justify-content:center;min-height:43px;padding:5px 2px!important;line-height:1.12;white-space:normal!important;overflow-wrap:anywhere;box-shadow:none!important;border-radius:10px!important;font-size:clamp(10px,1vw,12px)!important}
#pouch .cy-bh-switch button[aria-pressed=true]{box-shadow:inset 0 -2px 0 var(--cy-page-accent)!important}
.cy-ux-icon{width:17px;height:17px;flex:none;vertical-align:middle;display:inline-block}
#pouch>.content:not(.cy-bh-panel):not(#contextSpells){padding-top:2px!important}
#pouch #quickHint{font-size:11px;margin:2px 0 6px!important;line-height:1.25}
#pouch .tabs{gap:4px!important;margin-bottom:6px!important}
#pouch .tabs button{display:flex;flex-direction:column;gap:2px;align-items:center;justify-content:center;min-width:0;padding:4px 1px!important;font-size:clamp(10px,.83vw,12px)!important;white-space:nowrap!important;box-shadow:none!important}
#pouch .tabs .cy-ux-icon{width:13px;height:13px}
#pouch .search{margin:0 0 7px!important;min-width:0;gap:5px!important}
#pouch .search input{min-width:0;flex:1;width:0!important}
#pouch .search #pastelPouchEdit{width:30px!important;height:28px;min-width:30px;margin:0!important;padding:4px!important;display:grid;place-items:center;box-shadow:none!important}
#pouch .search #pastelPouchEdit:disabled{opacity:.42}
#pouch #assets{min-width:0}
#pouch #library{display:flex;align-items:center;justify-content:center;gap:6px}
#props>.content{padding:9px 12px!important}
#props .identity{padding:0 0 8px!important;margin-bottom:5px!important;gap:8px!important}
#props .identity canvas{width:44px!important;height:44px!important;object-fit:contain}
#props .identity #selectedName{font-size:14px!important;overflow-wrap:anywhere}
#props .identity .tag{font-size:10px!important}
#props details{padding:5px 0!important;margin:0!important}
#props summary{font-size:12px!important;margin:0 0 3px!important}
#props .setting{min-height:23px!important;margin:0!important;font-size:12px!important}
#props .pair{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px!important;margin:3px 0!important}
#props .pair input{min-width:0!important;flex:1;width:0!important;padding:4px!important;font-size:12px!important}
#props .pair label{display:flex!important;align-items:center;min-width:0;gap:3px!important;font-size:12px!important}
#props #pastelMotion,#props #pastelAnimation{margin-top:5px!important}
#props #spellOpen,#props #pastelEditArtwork,#props [data-action]{min-height:28px;padding:5px 4px!important;font-size:11px!important}
#props #pastelEditArtwork{margin:3px 0!important}
#props #cyPropActions{margin-top:4px!important}
#props #spellOpen{margin:4px 0!important}
@media(max-width:1100px){#pouch .tabs button{font-size:9px!important}#props>.content{padding:6px 9px!important}#props .identity canvas{width:36px!important;height:36px!important}#props .identity{padding-bottom:5px!important}#props .setting{min-height:20px!important}#props details{padding:3px 0!important} .scenes :is(#premiumBackdropButton,#pastelSceneSettingsButton,#cyGameScreensButton){min-width:34px!important;padding:7px!important;display:grid;place-items:center}.scenes :is(#premiumBackdropButton,#pastelSceneSettingsButton,#cyGameScreensButton) span{display:none!important}}

#props #spellOpen,#props #pastelEditArtwork,#props [data-action]{display:flex;align-items:center;justify-content:center;gap:5px;line-height:1.2;white-space:normal!important}
#props #pastelEditArtwork[hidden]{display:none!important}
#props #cyPropActions{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:5px;margin:6px 0 0!important}
#props #cyPropActions button{grid-column:auto!important;min-width:0!important;width:100%!important;min-height:34px!important;margin:0!important;padding:5px!important;display:flex;align-items:center;justify-content:center}
#props #cyPropActions button[hidden]{display:none!important}
#props #cyPropActions button span{display:none!important}
#props #cyPropActions .cy-ux-icon{width:19px!important;height:19px!important;flex:none}
#props[data-empty=true]>.content>:not(.identity):not(#cyNoSelectionHint){display:none!important}
#cyNoSelectionHint{margin:12px 0;color:var(--cy-page-ink);font-size:12px;line-height:1.5}
#cyNoSelectionHint[hidden]{display:none!important}
`;
sh.append(style);
const props=q('props'),propContent=props.querySelector('.content'),actionRow=props.querySelector('[data-action=duplicate]').parentElement;actionRow.id='cyPropActions';
// Put routine actions before the collapsed advanced controls, preserving all live form nodes and handlers.
propContent.querySelector('.identity').after(q('spellOpen'));actionRow.prepend(q('pastelEditArtwork'));propContent.append(actionRow,q('pastelMotion'),q('pastelAnimation'));
const noSelection=document.createElement('p');noSelection.id='cyNoSelectionHint';propContent.querySelector('.identity').after(noSelection);
const pouchEdit=q('pastelPouchEdit');q('pouch').querySelector('.search').append(pouchEdit);
const toolbar=document.createElement('div');toolbar.id='cySpriteQuickActions';toolbar.setAttribute('role','toolbar');toolbar.hidden=true;document.body.append(toolbar);const outline=document.createElement('div');outline.id='cySelectedSpriteOutline';outline.hidden=true;outline.setAttribute('aria-hidden','true');document.body.append(outline);
const toolCSS=document.createElement('style');toolCSS.textContent=`#cySelectedSpriteOutline{position:fixed;pointer-events:none;z-index:92;border:1.5px solid white;outline:1px solid #264b6170;border-radius:3px;box-sizing:border-box}#cySelectedSpriteOutline[hidden]{display:none!important}#cySpriteQuickActions{position:fixed;z-index:93;display:flex;gap:2px;padding:3px;border:1px solid var(--qa-edge);border-radius:11px;background:var(--qa-bg);color:var(--qa-ink);box-shadow:0 3px 12px #17263833;pointer-events:auto;font:11px system-ui;isolation:isolate}#cySpriteQuickActions[hidden]{display:none!important}#cySpriteQuickActions button{background:transparent!important;color:var(--qa-ink)!important;border:0!important;border-radius:7px!important;padding:5px 7px!important;min-width:32px;display:grid;place-items:center;gap:2px;font:600 10px/1.1 system-ui!important;cursor:pointer;box-shadow:none!important}#cySpriteQuickActions button:hover,#cySpriteQuickActions button:focus-visible{background:var(--qa-soft)!important;outline:1px solid var(--qa-edge)}#cySpriteQuickActions button:disabled{opacity:.4}#cySpriteQuickActions svg{width:17px;height:17px}#cySpriteQuickActions button[data-quick=delete]{color:#a5364b!important}`;document.head.append(toolCSS);
function program(){if(!current()||!edit())return;const mode=host.dataset.programmingMode;if(mode==='behaviours'){q('pouch').classList.remove('hiddenpanel');q('pouch').querySelector('.collapse').textContent='−';q('cyCodeTab').click();status(tr('Choose a behaviour for this sprite.','Επίλεξε συμπεριφορά για αυτό το γραφικό.'));return;}const target=mode==='teach'?'teach':mode==='gametalk'?'gametalk':'spells';sh.querySelector(`.cy-folder-tab[data-workspace=${target}]`)?.click();}
q('spellOpen').onclick=program;
const defs=[['code','code',()=>program()],['edit','pencil',()=>q('pastelEditArtwork').click()],['copy','copy',()=>q('props').querySelector('[data-action=duplicate]').click()],['delete','trash',()=>q('props').querySelector('[data-action=remove]').click()]];
for(const [id,name,fn] of defs){const b=document.createElement('button');b.type='button';b.dataset.quick=id;b.onclick=fn;toolbar.append(b)}
let moving=false,dragging=false,previousTheme='',lastLabels='';
function decorateUI(){const mode=host.dataset.programmingMode,view=host.dataset.bhView,inPouch=q('quickTabs').children[1].getAttribute('aria-pressed')==='true';if(mode==='spells'&&view==='code'&&!current()){q('cyLibraryTab').click();return;}q('cyCodeTab').disabled=mode==='spells'&&!current();
 decorate(q('cyLibraryTab'),'library',tr('Library','Βιβλιοθήκη'));decorate(q('cyPouchTab'),'pouch',tr('My Pouch','Σακίδιο'));decorate(q('cyCodeTab'),mode==='behaviours'?'wand':'code',mode==='behaviours'?tr('Behaviours','Συμπεριφορές'):tr('Spells','Ξόρκια'));
 q('cyLibraryTab').setAttribute('aria-pressed',String(view==='assets'&&!inPouch));q('cyPouchTab').setAttribute('aria-pressed',String(view==='assets'&&inPouch));
 // One explicit primary section, no second visible Library/Pouch row.
 for(const [k,n,a,b] of [['all','grid','All','Όλα'],['characters','person','Characters','Χαρακτήρες'],['props','box','Props','Αντικείμενα']])decorate(sh.querySelector(`[data-filter=${k}]`),n,tr(a,b));
 decorate(pouchEdit,'pencil',tr('Edit selected artwork','Επεξεργασία επιλεγμένου γραφικού'),true);pouchEdit.disabled=!edit()||!chosen||!(asset(project,chosen)||ASSETS.find(a=>a.id===chosen))?.frames;
 decorate(q('library'),'library',tr('Full library','Πλήρης βιβλιοθήκη'));
 decorate(q('spellOpen'),mode==='behaviours'?'wand':'code',tr('Program sprite','Προγραμμάτισε το γραφικό'));decorate(q('pastelEditArtwork'),'pencil',tr('Edit artwork','Επεξεργασία γραφικού'),true);
 for(const [id,n,a,b] of [['duplicate','copy','Duplicate','Αντίγραφο'],['remove','trash','Delete','Διαγραφή'],['resize','resize','Resize artwork','Μέγεθος γραφικού']])decorate(props.querySelector(`[data-action=${id}]`),n,tr(a,b),true);
 decorate(q('premiumBackdropButton'),'image',tr('Backgrounds','Φόντα'));decorate(q('pastelSceneSettingsButton'),'settings',tr('Scene settings','Ρυθμίσεις σκηνής'));decorate(q('cyGameScreensButton'),'monitor',tr('Game screens','Οθόνες παιχνιδιού'));
 for(const [i,a,b] of [[0,'Makes the character fall until it lands.','Κάνει τον χαρακτήρα να πέφτει μέχρι να προσγειωθεί.'],[1,'Stops other objects from passing through.','Δεν επιτρέπει σε άλλα αντικείμενα να περνούν μέσα του.'],[2,'Keeps this object in place.','Κρατά το αντικείμενο στη θέση του.'],[3,'Turns the artwork to face the direction of movement.','Στρέφει το γραφικό προς την κατεύθυνση κίνησης.']]){const n=props.querySelectorAll('.setting')[i];if(n)n.title=tr(a,b)}
 props.dataset.empty=String(!current());noSelection.hidden=!!current();noSelection.textContent=tr('Select a character or object on the Map to see its properties.','Επίλεξε έναν χαρακτήρα ή αντικείμενο στον Χάρτη για να δεις τις ιδιότητές του.');
 const header=q('pouch').querySelector('h2'),text=[...header.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());const title=view==='behaviours'&&mode==='behaviours'?tr('Behaviours','Συμπεριφορές'):view==='code'&&mode==='spells'&&current()?tr('Spells','Ξόρκια'):tr('Library','Βιβλιοθήκη');if(text&&text.textContent!==' '+title)text.textContent=' '+title;
 const hIcon=header.querySelector('svg path');if(hIcon)hIcon.setAttribute('d',paths[view==='behaviours'&&mode==='behaviours'?'wand':view==='code'&&mode==='spells'&&current()?'code':'library']);
 for(const [id,n,en,el] of [['code',mode==='behaviours'?'wand':'code','Code','Κώδικας'],['edit','pencil','Edit','Αλλαγή'],['copy','copy','Copy','Αντίγραφο'],['delete','trash','Delete','Διαγραφή']])decorate(toolbar.querySelector(`[data-quick=${id}]`),n,tr(en,el));toolbar.setAttribute('aria-label',tr('Selected sprite actions','Ενέργειες επιλεγμένου γραφικού'));
}
// Horizontal tile repetition; controls are editor-only and do not intercept ordinary canvas drags.
let widthDrag=null;
const widthHandles=[-1,1].map(side=>{const b=document.createElement('button');b.type='button';b.hidden=true;b.className='cyWidthHandle';b.dataset.side=side;b.textContent='↔';document.body.append(b);Object.assign(b.style,{position:'fixed',zIndex:'94',width:'25px',height:'25px',border:'2px solid white',borderRadius:'8px',background:'#6941ad',color:'white',fontSize:'17px',fontWeight:'bold',padding:'0',cursor:'ew-resize',touchAction:'none',transform:'translate(-50%,-50%)',boxShadow:'0 1px 5px #17294566'});
 function start(e){const o=current(),a=o&&asset(project,o.asset);if(!edit()||!o||!cyWidthEligible(a)||e.button!==0)return;e.preventDefault();e.stopPropagation();widthDrag={owner:project,o,a,side,x:o.x,n:cyWidthCopies(o,a),start:e.clientX,scale:canvas.getBoundingClientRect().width/canvas.width,pointer:e.pointerId};b.setPointerCapture(e.pointerId);}
 b.addEventListener('pointerdown',start);b.addEventListener('pointermove',e=>{const d=widthDrag;if(!d||d.pointer!==e.pointerId||d.side!==side||d.owner!==project||!edit())return;const delta=Math.round((e.clientX-d.start)/d.scale/d.a.w)*side;const limit=side===1?Math.floor((canvas.width-d.x)/d.a.w):Math.floor((d.x+d.n*d.a.w)/d.a.w);const n=Math.max(1,Math.min(Math.max(d.n,limit),128,d.n+delta));d.o.widthCopies=n;if(side===-1)d.o.x=d.x+(d.n-n)*d.a.w;position();});
 function end(e){const d=widthDrag;if(!d||d.pointer!==e.pointerId||d.side!==side)return;widthDrag=null;if(d.owner===project&&edit()){inspector();refresh();}position();}b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('lostpointercapture',end);
 b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const o=current(),a=o&&asset(project,o.asset);if(!edit()||!o||!cyWidthEligible(a))return;e.preventDefault();const n=cyWidthCopies(o,a),next=n+(e.key==='ArrowRight'?1:-1)*side,x=side===-1?o.x+(n-next)*a.w:o.x;if(next<1||next>128||x<0||x+next*a.w>canvas.width)return;o.widthCopies=next;o.x=x;refresh();});return b;});
function widthPosition(o,r,z,sx,sy){const eligible=o&&cyWidthEligible(asset(project,o.asset))&&!chosen&&!o.angle;for(const b of widthHandles){b.hidden=!eligible;if(!eligible)continue;const side=Number(b.dataset.side),x=r.left+(o.x+(side===1?z.w:0))*sx,y=r.top+(o.y+z.h/2)*sy;b.hidden=x<r.left-1||x>r.right+1||y<r.top||y>r.bottom;b.style.left=x+'px';b.style.top=y+'px';const label=({el:side===-1?'Αλλαγή πλάτους αριστερά':'Αλλαγή πλάτους δεξιά',tr:side===-1?'Sol kenarı genişlet':'Sağ kenarı genişlet'}[CyEngine.getLanguage()]|| (side===-1?'Resize left edge':'Resize right edge'));b.title=label;b.setAttribute('aria-label',label);}}
  let ladderDrag=null;
  const ladderHandles=[-1,1].map(side=>{const b=document.createElement('button');b.type='button';b.hidden=true;b.className='cyLadderHandle';b.dataset.side=side;b.textContent='↕';document.body.append(b);Object.assign(b.style,{position:'fixed',zIndex:'94',width:'25px',height:'25px',border:'2px solid white',borderRadius:'8px',background:'#4b8d42',color:'white',fontSize:'17px',fontWeight:'bold',padding:'0',cursor:'ns-resize',touchAction:'none',transform:'translate(-50%,-50%)',boxShadow:'0 1px 5px #17294566'});
    function start(e){const o=current(),a=o&&asset(project,o.asset);if(!edit()||!o||!cyLadderAsset(a)||e.button!==0)return;e.preventDefault();e.stopPropagation();ladderDrag={owner:project,o,a,side,y:o.y,n:cyHeightCopies(o,a),start:e.clientY,scale:canvas.getBoundingClientRect().height/canvas.height,pointer:e.pointerId};b.setPointerCapture(e.pointerId);}    
    b.addEventListener('pointerdown',start);
    b.addEventListener('pointermove',e=>{const d=ladderDrag;if(!d||d.pointer!==e.pointerId||d.side!==side||d.owner!==project||!edit())return;const delta=Math.round((e.clientY-d.start)/d.scale/d.a.h)*side;const limit=side===1?Math.floor((canvas.height-d.y)/d.a.h):Math.floor((d.y+d.n*d.a.h)/d.a.h);const n=Math.max(1,Math.min(Math.max(d.n,limit),64,d.n+delta));d.o.heightCopies=n;if(side===-1)d.o.y=d.y+(d.n-n)*d.a.h;position();});
    function end(e){const d=ladderDrag;if(!d||d.pointer!==e.pointerId||d.side!==side)return;ladderDrag=null;if(d.owner===project&&edit()){inspector();refresh();}position();}
    b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('lostpointercapture',end);
    b.addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;const o=current(),a=o&&asset(project,o.asset);if(!edit()||!o||!cyLadderAsset(a))return;e.preventDefault();const n=cyHeightCopies(o,a),next=n+(e.key==='ArrowDown'?1:-1)*side,y=side===-1?o.y+(n-next)*a.h:o.y;if(next<1||next>64||y<0||y+next*a.h>canvas.height)return;o.heightCopies=next;o.y=y;refresh();});
    return b;
  });

  function ladderPosition(o,r,z,sx,sy){
    const eligible=o&&cyLadderAsset(asset(project,o.asset))&&!chosen&&!o.angle;
    for(const b of ladderHandles){
      b.hidden=!eligible; if(!eligible) continue;
      const side=Number(b.dataset.side),x=r.left+(o.x+z.w/2)*sx,y=r.top+(o.y+(side===1?z.h:0))*sy;
      b.hidden=x<r.left||x>r.right||y<r.top-1||y>r.bottom+1;
      b.style.left=x+'px'; b.style.top=y+'px';
      const label=(CyEngine.getLanguage()==='el'?(side===-1?'Αλλαγή ύψους πάνω':'Αλλαγή ύψους κάτω'):(CyEngine.getLanguage()==='tr'?(side===-1?'Üst kenarı uzat':'Alt kenarı uzat'):(side===-1?'Resize top edge':'Resize bottom edge')));
      b.title=label; b.setAttribute('aria-label',label);
    }
  }


function position(){const o=current(),r=canvas.getBoundingClientRect();const usable=edit()&&o&&!o.tile&&!o.template&&!moving&&!dragging&&mapTool==='objects'&&(host.dataset.workspace||'map')==='map'&&canvas.classList.contains('pastel-live-canvas')&&r.width>0&&r.height>0&&!document.querySelector('dialog[open]')&&getComputedStyle(canvas).visibility==='visible';if(!usable){toolbar.hidden=outline.hidden=true;widthHandles.forEach(b=>b.hidden=true);ladderHandles.forEach(b=>b.hidden=true);return;}const z=size(project,o),sx=r.width/canvas.width,sy=r.height/canvas.height;if(o.x+z.w<=0||o.y+z.h<=0||o.x>=canvas.width||o.y>=canvas.height){toolbar.hidden=outline.hidden=true;widthHandles.forEach(b=>b.hidden=true);ladderHandles.forEach(b=>b.hidden=true);return;}
 const theme=getComputedStyle(host),vals=['--cy-page-edge','--cy-page-surface','--cy-page-ink','--cy-page-panel'].map(k=>theme.getPropertyValue(k).trim()),sig=vals.join('|');if(sig!==previousTheme){previousTheme=sig;['--qa-edge','--qa-bg','--qa-ink','--qa-soft'].forEach((k,i)=>toolbar.style.setProperty(k,vals[i]||['#c8d8e6','#f8fbff','#294d68','#dce9f3'][i]))}
 widthPosition(o,r,z,sx,sy);ladderPosition(o,r,z,sx,sy);toolbar.hidden=outline.hidden=false;const ox=Math.max(r.left,r.left+o.x*sx),oy=Math.max(r.top,r.top+o.y*sy),ow=Math.min(r.right,r.left+(o.x+z.w)*sx)-ox,oh=Math.min(r.bottom,r.top+(o.y+z.h)*sy)-oy;Object.assign(outline.style,{left:ox+'px',top:oy+'px',width:ow+'px',height:oh+'px'});toolbar.querySelector('[data-quick=edit]').disabled=!asset(project,o.asset)?.frames;const w=toolbar.offsetWidth,h=toolbar.offsetHeight,left=r.left+(o.x+z.w/2)*sx-w/2,above=r.top+o.y*sy-h-23,below=r.top+(o.y+z.h)*sy+7;toolbar.style.left=Math.max(r.left+2,Math.min(r.right-w-2,left))+'px';toolbar.style.top=Math.max(r.top+2,Math.min(r.bottom-h-2,above>=r.top?above:below))+'px';
}
// Do not intercept ordinary drags; hide the toolbar during selection, dragging, and gameplay.
canvas.addEventListener('pointerdown',()=>{moving=true;toolbar.hidden=outline.hidden=true},true);window.addEventListener('pointerup',()=>{moving=false;position()},true);window.addEventListener('pointercancel',()=>{moving=false;position()},true);document.addEventListener('dragstart',()=>{dragging=true;toolbar.hidden=outline.hidden=true},true);document.addEventListener('dragend',()=>{dragging=false;position()},true);document.addEventListener('drop',()=>{dragging=false;position()},true);window.addEventListener('blur',()=>{moving=dragging=false;toolbar.hidden=outline.hidden=true});
canvas.addEventListener('dblclick',e=>{if(!edit()||mapTool!=='objects'||(host.dataset.workspace||'map')!=='map'||chosen)return;const o=current(),p=point(e);if(!o||o.template)return;const z=size(project,o);if(p.x>=o.x&&p.x<o.x+z.w&&p.y>=o.y&&p.y<o.y+z.h){e.preventDefault();program()}});
const previousRefresh=refresh;refresh=function(...args){const result=previousRefresh.apply(this,args);decorateUI();position();return result};
const previousRender=render;render=function(...args){const result=previousRender.apply(this,args);position();return result};
const previousLanguage=CyEngine.setLanguage;CyEngine.setLanguage=function(...args){const result=previousLanguage.apply(this,args);decorateUI();position();return result};
// Internal library selection can occur when saving a sprite, or when clicking an asset card; mirror it without changing the model.
q('quickTabs').addEventListener('click',()=>queueMicrotask(decorateUI));q('assets').addEventListener('click',()=>queueMicrotask(decorateUI));q('pouch').querySelector('.tabs').addEventListener('click',()=>queueMicrotask(decorateUI));
// The legacy renderer can change captions via sync without going through refresh, so refresh icon labels on these navigation actions.
for(const b of [q('cyLibraryTab'),q('cyPouchTab'),q('cyCodeTab')])b.addEventListener('click',()=>queueMicrotask(decorateUI));
// The legacy sync path also runs after pointerup and scene navigation. Restore icons only when their text was replaced.
const watched=[...sh.querySelectorAll('#pouch .cy-bh-switch button,#pouch .tabs button,#pouch #library,#pastelPouchEdit,#spellOpen,#pastelEditArtwork,#props [data-action],#premiumBackdropButton,#pastelSceneSettingsButton,#cyGameScreensButton')];
const labelObserver=new MutationObserver(()=>{if(watched.some(b=>!b.querySelector('.cy-ux-icon')))decorateUI()});for(const b of watched)labelObserver.observe(b,{childList:true});
decorateUI();position();
})()}

