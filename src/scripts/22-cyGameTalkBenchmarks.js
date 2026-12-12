
/* GameTalk benchmark variants: all converted rules verified against originals. */
if(!window.__cyPlayerData){(()=>{
const old=teachingProject;
function convertProject(p){
 const scenes=sceneList(p),report=[];
 for(const scene of scenes){const data=sceneData(p,scene.id);for(const o of data.objects){if(!o.rules?.length)continue;const a=asset(p,o.asset)||data.assets?.find(a=>a.id===o.asset);const c={id:o.id,sprite:a?.category==='Animation',objects:data.objects,sounds:mediaSounds(p),scenes,sequences:(a?.sequences||[]).map(x=>x.name),points:(a?.points||[]).map(x=>x.name)};const r=GameTalk.fromSpells(o.rules,c);report.push({scene:scene.name,object:o.name,ok:r.ok,error:r.error,count:o.rules.length});if(r.ok){o.rules=r.rules;o.gameTalk={source:r.source,signature:JSON.stringify(r.rules)};o.gameTalkDraft=r.source;}}
 if(scene.active)sceneApply(p,data);else p.scenes.items.find(x=>x.id===scene.id).data=data;
 }return {project:p,report};
}
CyEngine.convertBenchmark=convertProject;
const variants=[];
for(const info of teachingInfo.slice()){try{const p=old(info.id),result=convertProject(p);if(!result.report.length||result.report.some(r=>!r.ok))continue;variants.push({...info,id:'gt-'+info.id,title:info.title+' · GameTalk',lesson:'GameTalk source on programmed objects · '+info.lesson});}catch(e){console.warn('GameTalk example '+info.id,e.message)}}
teachingProject=function(kind){if(kind.startsWith('gt-')){const r=convertProject(old(kind.slice(3)));if(r.report.some(x=>!x.ok))throw Error('Benchmark conversion incomplete');return r.project;}return old(kind)};CyEngine.teachingProject=teachingProject;
for(const info of variants){teachingInfo.push(info);const card=document.createElement('button');card.className='ts-card';card.dataset.example=info.id;const preview=document.createElement('canvas'),p=teachingProject(info.id);preview.width=320;preview.height=200;const c=preview.getContext('2d');c.fillStyle=p.backgroundColour;c.fillRect(0,0,320,200);for(const o of p.objects.filter(o=>!o.template)){const a=asset(p,o.asset);drawAsset(c,a,o.x,o.y,a.w,a.h,o);}card.append(preview);const heading=document.createElement('strong');heading.textContent=info.title;card.append(heading);for(const str of [info.desc,info.keys,info.lesson]){const t=document.createElement('span');t.textContent=str;card.append(t);}const label=document.createElement('b');label.textContent='GameTalk';card.append(label);card.onclick=()=>tsChoose(info.id);$('tsCards').append(card);}
})()}
