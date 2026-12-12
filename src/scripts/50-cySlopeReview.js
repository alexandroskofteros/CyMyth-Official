
(()=>{if(window.__cyPlayerData)return;
const L=(en,el,tr)=>({el,tr}[CyEngine.getLanguage()]||en);
const host=document.getElementById('pastelHost'),sh=host?.shadowRoot;if(!sh)return;
const field=document.createElement('div');field.id='cySlopeField';field.style.cssText='display:grid;grid-template-columns:1fr;gap:6px;margin:8px 0 10px;font-size:12px';
const topRow=document.createElement('div');topRow.style.cssText='display:grid;grid-template-columns:minmax(88px,1fr) auto auto;gap:8px;align-items:center';
const label=document.createElement('span');label.style.cssText='font-weight:600;line-height:1.2';
const number=document.createElement('input');number.type='number';number.min=-45;number.max=45;number.step=1;number.inputMode='numeric';number.placeholder='0';number.style.cssText='width:96px;min-width:96px;height:44px;padding:0 14px;border-radius:20px;border:1px solid #c7d1db;background:#fff;color:#244560;font-size:16px;font-weight:600;appearance:auto;-webkit-appearance:auto;box-sizing:border-box';
const resetButton=document.createElement('button');resetButton.type='button';resetButton.textContent='0°';resetButton.style.cssText='height:44px;padding:0 14px;border-radius:20px;font-weight:700;white-space:nowrap';
topRow.append(label,number,resetButton);
const hint=document.createElement('div');hint.style.cssText='display:flex;justify-content:space-between;gap:8px;font-size:11px;color:#58708a;line-height:1.25';
const leftHint=document.createElement('span'),rightHint=document.createElement('span');leftHint.style.cssText='text-align:left';rightHint.style.cssText='text-align:right';hint.append(leftHint,rightHint);
field.append(topRow,hint);
const y=sh.getElementById('y');(y?.closest('label')||y?.parentElement||sh.querySelector('#props .content')).after(field);
const handle=document.createElement('button');handle.type='button';handle.textContent='↻';handle.hidden=true;handle.style.cssText='position:fixed;z-index:97;width:30px;height:30px;border-radius:50%;border:2px solid white;background:#7950bc;color:white;font-size:20px;touch-action:none;padding:0';document.body.append(handle);let active=null;
function set(o,v){if(!o||!edit()||!cySlopeEligible(project,o)||!Number.isFinite(v))return;o.angle=Math.max(-45,Math.min(45,Math.round(v)));o.fixed=true;number.value=o.angle;}
number.oninput=()=>{if(number.value==='')return;set(current(),Number(number.value));refresh();};
number.onchange=()=>{set(current(),Number(number.value));refresh();};
number.onkeydown=e=>{if(e.key==='Enter'){set(current(),Number(number.value));refresh();}};
resetButton.onclick=()=>{set(current(),0);refresh();};
function sync(){const o=current(),ok=!!(edit()&&o&&cySlopeEligible(project,o));field.hidden=!ok;field.style.display=ok?'grid':'none';if(!ok){handle.hidden=true;return;}label.textContent=L('Inclination (°)','Κλίση (°)','Eğim (°)');leftHint.textContent=L('−45° = counter-clockwise','−45° = αριστερόστροφα','−45° = saat yönünün tersine');rightHint.textContent=L('+45° = clockwise','+45° = δεξιόστροφα','+45° = saat yönünde');number.setAttribute('aria-label',label.textContent);number.title=L('Type a value from −45 to +45. Negative tilts counter-clockwise, positive tilts clockwise.','Πληκτρολόγησε τιμή από −45 έως +45. Οι αρνητικές τιμές γέρνουν αριστερόστροφα και οι θετικές δεξιόστροφα.','−45 ile +45 arasında bir değer yazın. Negatif değerler saat yönünün tersine, pozitif değerler saat yönünde eğer.');if(sh.activeElement!==number)number.value=Math.max(-45,Math.min(45,Math.round(o.angle||0)));resetButton.title=L('Reset inclination','Μηδενισμός κλίσης','Eğimi sıfırla');const r=canvas.getBoundingClientRect(),z=size(project,o),sx=r.width/canvas.width,sy=r.height/canvas.height,a=(o.angle||0)*Math.PI/180,R=z.h/2+18/sy;const x=r.left+(o.x+z.w/2-Math.sin(a)*R)*sx,y=r.top+(o.y+z.h/2+Math.cos(a)*R)*sy;handle.hidden=!(r.width&&r.height&&host.dataset.workspace==='map'&&!chosen&&!document.querySelector('dialog[open]'));handle.style.left=Math.max(r.left,Math.min(r.right-30,x-15))+'px';handle.style.top=Math.max(r.top,Math.min(r.bottom-30,y-15))+'px';handle.title=L('Drag to incline platform','Σύρε για κλίση πλατφόρμας','Platformu eğmek için sürükle');handle.setAttribute('aria-label',handle.title);} 
handle.onpointerdown=e=>{const o=current();if(!o||!edit())return;e.preventDefault();e.stopPropagation();active={o,x:e.clientX,angle:o.angle||0};handle.setPointerCapture(e.pointerId);};handle.onpointermove=e=>{if(!active)return;set(active.o,active.angle+(active.x-e.clientX)/2);};handle.onpointerup=handle.onpointercancel=()=>{active=null;refresh();};
const r=render;render=function(...args){const v=r.apply(this,args);sync();return v;};const f=refresh;refresh=function(...args){const v=f.apply(this,args);sync();return v;};sync();
})();
