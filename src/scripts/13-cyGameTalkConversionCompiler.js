
/* Safe Spells -> GameTalk conversion. No mutations until explicitly adopted. */
(function(gt){
'use strict';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const number=n=>{if(typeof n!=='number'||!Number.isFinite(n))throw Error('Invalid numeric value');return String(n)};
const quoted=(items,id,kind)=>{const a=items.find(x=>x.id===id);if(!a||typeof a.name!=='string'||!a.name)throw Error('Missing '+kind);return JSON.stringify(a.name)};
function key(k){if(cyPadValid(k))return cyPadText(k);const m={ArrowRight:'Right Arrow',ArrowLeft:'Left Arrow',ArrowUp:'Up Arrow',ArrowDown:'Down Arrow',Space:'Space',Enter:'Enter',Escape:'Escape',ControlLeft:'Control',ShiftLeft:'Shift',AltLeft:'Alt'};if(m[k])return m[k];if(/^Key[A-Z]$/.test(k))return k.slice(3);if(/^Digit[0-9]$/.test(k))return k.slice(5);throw Error('Unsupported key '+k)}
function head(r,c){switch(r.event){
case 'Energy hit':return 'On Hit';case 'Energy zero':return 'On Energy Zero';case 'Energy healed':return 'On Healed';case 'Start':return 'On SceneStart';case 'Game start':return 'On GameStart';case 'Mouse down':return 'On MouseDown';case 'Mouse up':return 'On MouseUp';case 'Edge hit':return 'On Edge';case 'Land':return 'On Land';case 'Solid hit':return 'On Solid hit';
case 'Key':return 'On '+key(r.key)+' Down';case 'Key released':return 'On '+key(r.key)+' Up';case 'Key held':return 'While '+key(r.key)+' Down';
case 'Touch':return 'On Collision with '+(isAssetTarget(r.target)?'any '+JSON.stringify(r.target.slice(6)):r.target===0?'any object':quoted(c.objects,r.target,'collision object'));
case 'Timer':return 'Every '+number(r.interval)+' seconds';
case 'Condition':if(r.conditionOp==='>='){if(r.conditionSource==='score')return 'On Score reaches '+number(r.conditionValue);if(r.conditionSource==='time')return 'On GameTime reaches '+number(r.conditionValue);if(r.conditionSource==='variable')return 'On game variable '+r.conditionVariable+' reaches '+number(r.conditionValue);}break;
}throw Error('No equivalent event: '+r.event)}
const simple={'Use nearby switch':'Use nearby switch','Destroy self':'Remove self','Destroy other':'Remove touched object','Reset other':'Reset touched object','Next Scene':'Go to next scene','Restart Scene':'Restart scene','Game over':'Lose game','Stop movement':'Stop movement','Reverse X':'Reverse horizontal direction','Reverse Y':'Reverse vertical direction','Enable bounce':'Enable bounce','Stop animation':'Stop animation','Auto animation':'Use automatic animation','Stop all sounds':'Stop all sounds'};
function action(r,c){if(Object.hasOwn(simple,r.action))return simple[r.action];const n=()=>number(r.amount);switch(r.action){
case 'Damage self':return 'Damage self by '+n();case 'Damage other':return 'Damage touched object by '+n();case 'Damage by property':return 'Damage touched object using property';case 'Heal self':return 'Heal self by '+n();case 'Heal other':return 'Heal touched object by '+n();case 'Set energy':return 'Set energy to '+n();case 'Move X':case 'Move Y':return 'Move '+(r.action==='Move X'?(r.amount<0?'left':'right'):(r.amount<0?'up':'down'))+' by '+number(Math.abs(r.amount));
case 'Jump':return 'Jump with strength '+n();case 'Set speed X':return 'Set horizontal speed to '+n();case 'Set speed Y':return 'Set vertical speed to '+n();case 'Scale speed':return 'Scale speed to '+n()+' percent';
case 'Score':return 'Add '+n()+' to Score';case 'Set score':return 'Set Score to '+n();case 'Add life':return 'Add '+n()+' lives';case 'Lose life':return 'Lose '+n()+' lives';
case 'Play sound':case 'Loop sound':case 'Stop sound':return r.action+' '+quoted(c.sounds,r.soundId,'sound');
case 'Play animation':return 'Play animation '+JSON.stringify(r.sequence||'*');
case 'Spawn':return 'Create '+quoted(c.objects,r.spawnTarget,'template')+(r.point?' at '+JSON.stringify(r.point):'');
case 'Go to Scene':return 'Go to scene '+quoted(c.scenes,r.sceneTarget,'scene');
case 'Add variable':return 'Add '+n()+' to game variable '+r.variable;case 'Set variable':return 'Set game variable '+r.variable+' to '+n();case 'Win':return r.point?'Win game with message '+JSON.stringify(r.point):'Win game';
case 'GameTalk script':throw Error('Advanced GameTalk is stored in its original source');
}throw Error('No equivalent action: '+r.action)}
function semantic(r){let a=[r.event,r.action];if(['Key','Key released','Key held'].includes(r.event))a.push(r.key);if(r.event==='Touch')a.push(r.target);if(r.event==='Timer')a.push(r.interval);if(r.event==='Condition')a.push(r.conditionSource,r.conditionOp,r.conditionValue,r.conditionSource==='variable'?r.conditionVariable:null);
if(['Move X','Move Y','Jump','Set speed X','Set speed Y','Scale speed','Score','Set score','Add life','Lose life','Add variable','Set variable','Damage self','Damage other','Heal self','Heal other','Set energy'].includes(r.action))a.push(r.amount);
if(['Add variable','Set variable'].includes(r.action))a.push(r.variable);
if(['Play sound','Loop sound','Stop sound'].includes(r.action))a.push(r.soundId);
if(r.action==='Play animation')a.push(r.sequence||'*');if(r.action==='Spawn')a.push(r.spawnTarget||0,r.point||'');if(r.action==='Go to Scene')a.push(r.sceneTarget);if(r.action==='Win')a.push(r.point||'');return a}
function convert(rules,c){try{if(!rules.length)throw Error('This sprite has no Spells.');const groups=[],seen=new Set();for(const [i,r] of rules.entries()){const id=r.blockId||'legacy-'+i;if(groups.at(-1)?.id!==id){if(seen.has(id))throw Error('Non-contiguous Spell groups must stay unchanged.');seen.add(id);groups.push({id,rules:[]})}groups.at(-1).rules.push(r)}
const source=groups.map(g=>{const h=head(g.rules[0],c);if(g.rules.some(r=>head(r,c)!==h))throw Error('A Spell contains different events.');return h+'\n'+g.rules.map(r=>'    '+action(r,c)).join('\n')+'\n'+(h.startsWith('While ')?'End While':'End')}).join('\n\n');
const q=gt.compile(source,c);if(!q.ok)throw Error(q.errors.map(e=>'Line '+e.line+': '+e.message).join('\n'));
if(q.rules.some(r=>r.action==='GameTalk script')||q.rules.length!==rules.length||!same(q.rules.map(semantic),rules.map(semantic)))throw Error('The round-trip changes a rule. Original Spells are preserved.');
const grouping=rs=>rs.map((r,i)=>i===0||!r.blockId||r.blockId!==rs[i-1].blockId);if(!same(grouping(q.rules),grouping(rules)))throw Error('The round-trip changes Spell grouping.');
return {ok:true,source,rules:q.rules};
}catch(e){return {ok:false,error:String(e.message||e)}}}
gt.fromSpells=convert;gt.ruleSemantics=semantic;
})(window.GameTalk);

