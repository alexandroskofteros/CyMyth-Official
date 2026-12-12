
if(!window.__cyPlayerData){(()=>{
const tr=(a,b)=>cyLocalized(a,b,CyEngine.getLanguage());
const newButton=document.createElement('button');newButton.id='cyNewComposition';newButton.type='button';$('msClose').before(newButton);
const priorOpen=msOpen;msOpen=function(mode='compose',a=null){if(!edit())return;const entry=$('cyEntryBeat'),voice=$('cyEntryVoice');entry.value='1';voice.value='0';return priorOpen(mode,a)};
newButton.onclick=async()=>{if(!edit()||!ms.open)return;if(!await appConfirm(tr('Start a new composition? Unsaved changes to this score will be discarded.','Νέα σύνθεση; Οι μη αποθηκευμένες αλλαγές θα χαθούν.')))return;msStopAudio();recordCancel();ms.close();msOpen('compose');};
function labels(){newButton.textContent=tr('New composition','Νέα σύνθεση');newButton.title=tr('Create a separate sound without replacing a saved composition','Δημιούργησε νέο ήχο χωρίς να αντικαταστήσεις αποθηκευμένη σύνθεση');}
const lang=CyEngine.setLanguage;CyEngine.setLanguage=function(...a){const result=lang.apply(this,a);labels();return result};labels();
})();}
