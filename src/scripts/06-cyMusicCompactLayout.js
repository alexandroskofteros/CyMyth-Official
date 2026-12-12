
if(!window.__cyPlayerData){(()=>{
const tr=(a,b)=>cyLocalized(a,b,CyEngine.getLanguage());
const head=ms.querySelector('.ms-head'), title=head.querySelector('strong'), back=$('msClose'), tabs=$('msCompose').parentElement, transport=ms.querySelector('.ms-bottom');
head.prepend(back);head.classList.add('cyMusicHeader');title.after($('cyNewComposition'));head.after(transport);transport.classList.add('cyMusicTransport');tabs.classList.add('cyMusicTabs');
const scroll=document.createElement('div');scroll.id='cyVoiceScroll';scroll.setAttribute('role','region');scroll.tabIndex=0;$('msStaves').before(scroll);scroll.append($('msStaves'),$('cyAddVoice'));
const keyboard=$('cyInstrumentBar'), tools=document.createElement('div');tools.className='cyCompactKeyboardTools';keyboard.prepend(tools);tools.append(keyboard.querySelector('.cy-music-tools'),$('cyEntry'));
const css=document.createElement('style');css.textContent=`
body.pastel-integrated #musicScore[open]{display:flex!important;flex-direction:column!important;gap:6px!important;padding:10px 12px!important;overflow:hidden!important;min-height:0!important}
body.pastel-integrated #musicScore .cyMusicHeader{justify-content:flex-start!important;gap:8px!important;min-height:34px!important;padding:4px 6px!important;flex:none!important}
body.pastel-integrated #musicScore .cyMusicHeader strong{margin-right:auto!important;white-space:nowrap;font-size:16px!important}
body.pastel-integrated #musicScore #msClose{background:#654096!important;color:white!important;border-color:#654096!important;font-weight:700!important;white-space:nowrap}
body.pastel-integrated #musicScore #cyWorkshopFullscreen{white-space:nowrap}
body.pastel-integrated #musicScore :is(.cyMusicTransport,.cyMusicTabs,#msScorePanel>.ms-row){flex:none!important;margin:0!important;padding:4px 6px!important;gap:6px!important;min-height:34px!important}
body.pastel-integrated #musicScore :is(.cyMusicTransport,.cyMusicTabs,#msScorePanel>.ms-row) :is(button,input,select),body.pastel-integrated #musicScore .cyMusicHeader button{font:600 12px system-ui!important;min-height:28px!important;padding:4px 8px!important}
body.pastel-integrated #musicScore .cyMusicTransport label{display:flex;align-items:center;gap:5px;white-space:nowrap;font-size:12px}
body.pastel-integrated #musicScore .cyMusicTransport #msName{width:clamp(110px,18vw,220px)!important}
body.pastel-integrated #musicScore .cyMusicTransport #msSave{margin-left:auto!important}
body.pastel-integrated #musicScore #msScorePanel:not([hidden]){flex:1 1 0!important;min-height:0!important;overflow:hidden!important;gap:5px!important}
body.pastel-integrated #musicScore #cyVoiceScroll{flex:1 1 0;min-height:0;overflow-y:auto;overflow-x:hidden;padding:0 2px 2px 0;scrollbar-gutter:stable;outline-offset:-2px}
body.pastel-integrated #musicScore #msStaves{display:flex!important;flex-direction:column;gap:5px!important;min-height:0!important}
body.pastel-integrated #musicScore #msStaves[hidden],body.pastel-integrated #musicScore #cyVoiceScroll[hidden]{display:none!important}
body.pastel-integrated #musicScore .ms-track{min-height:0!important;padding:3px 8px!important;margin:0!important;flex:none!important}
body.pastel-integrated #musicScore #msStaves .ms-row{min-height:25px!important;margin:0!important;gap:5px!important;padding:0!important}
body.pastel-integrated #musicScore #msStaves .ms-row :is(input,select){min-height:25px!important;padding:2px 5px!important;font:500 12px system-ui!important}
body.pastel-integrated #musicScore .cy-staff-layout{gap:5px!important;grid-template-columns:clamp(58px,7vw,94px) minmax(0,1fr)!important}
body.pastel-integrated #musicScore .cy-instrument-art{gap:1px!important;font-size:10px!important}
body.pastel-integrated #musicScore .cy-instrument-art img{height:clamp(48px,8vh,72px)!important}
body.pastel-integrated #musicScore .ms-track svg{height:clamp(100px,14vh,136px)!important;min-height:100px!important;max-height:136px!important;width:100%!important;aspect-ratio:auto!important;margin:0!important}
body.pastel-integrated #musicScore #cyAddVoice{min-height:28px!important;margin:5px 0 0!important;padding:4px 8px!important;font-size:12px!important}
body.pastel-integrated #musicScore #cyInstrumentBar{flex:none!important;padding:5px 8px!important;margin:0!important}
body.pastel-integrated #musicScore .cyCompactKeyboardTools{display:flex;align-items:center;justify-content:space-between;gap:4px 10px;flex-wrap:wrap;margin-bottom:4px}
body.pastel-integrated #musicScore :is(.cy-music-tools,#cyEntry){display:flex;align-items:center;gap:5px!important;margin:0!important;flex-wrap:wrap;font-size:12px}
body.pastel-integrated #musicScore .cyCompactKeyboardTools :is(button,select,input){font:500 12px system-ui!important;min-height:25px!important;padding:2px 5px!important}
body.pastel-integrated #musicScore #cyEntryBeat{width:45px!important}
body.pastel-integrated #musicScore #cyMusicKeys{height:clamp(52px,9vh,80px)!important}
body.pastel-integrated #musicScore #cyMusicHint{margin-top:3px!important;font-size:11px!important}
body.pastel-integrated #musicScore #cySavedMusic{max-height:80px;overflow:auto;padding:4px!important}
body.pastel-integrated #musicScore #cyRhythm{flex:1 1 0!important;min-height:0!important;overflow:auto!important;margin:0!important;padding:8px!important}
body.pastel-integrated #musicScore #msTrimPanel:not([hidden]){flex:1 1 0!important;min-height:0!important;overflow:auto!important}
body.pastel-integrated #musicScore #msMessage{min-width:100px;font-size:11px!important}
body.pastel-integrated #musicScore #msScorePanel>.ms-help{display:none!important}
@media(max-height:650px){body.pastel-integrated #musicScore .ms-track svg{height:100px!important;min-height:100px!important}body.pastel-integrated #musicScore #cyMusicKeys{height:52px!important}}
@media(max-height:620px){body.pastel-integrated #musicScore[open]{gap:3px!important;padding:6px 10px!important}body.pastel-integrated #musicScore .ms-track svg{height:88px!important;min-height:88px!important}body.pastel-integrated #musicScore #cyMusicKeys{height:48px!important}body.pastel-integrated #musicScore #msScorePanel:not([hidden]){gap:3px!important}body.pastel-integrated #musicScore :is(.cyMusicTransport,.cyMusicTabs,#msScorePanel>.ms-row){padding:2px 6px!important;min-height:30px!important}}
`;document.head.append(css);
function labelText(el,text){const n=[...el.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(n)n.textContent=text;}
function labels(){back.textContent=tr('← Back to game editor','← Επιστροφή στον επεξεργαστή παιχνιδιού');back.title=tr('Return to the main game scene','Επιστροφή στην κύρια σκηνή του παιχνιδιού');$('msPlay').textContent=tr('▶ Play / Preview','▶ Αναπαραγωγή');$('msStop').textContent=tr('■ Stop','■ Διακοπή');$('msSave').textContent=tr('Save sound','Αποθήκευση ήχου');$('msSave').title=tr('Save to Sounds and return to the game editor','Αποθήκευση στους ήχους και επιστροφή στον επεξεργαστή');labelText($('msLoop').parentElement,tr(' Loop',' Επανάληψη'));labelText($('msName').parentElement,tr('Name ','Όνομα '));labelText($('cyEntryBeat').parentElement,tr('Beat ','Χρόνος '));$('cyWav').textContent=tr('Export WAV','Εξαγωγή WAV');scroll.setAttribute('aria-label',tr('Instrument tracks','Πεντάγραμμα οργάνων'));}
function sync(){scroll.hidden=$('msStaves').hidden;}
const mode=msSetMode;msSetMode=function(m){mode(m);sync();};const rhythm=$('cyRhythmMode').onclick;$('cyRhythmMode').onclick=function(...a){const r=rhythm.apply(this,a);sync();return r;};const draw=msDraw;msDraw=function(){draw();sync();};const add=$('cyAddVoice').onclick;$('cyAddVoice').onclick=function(...a){const r=add.apply(this,a);requestAnimationFrame(()=>{$('cyAddVoice').hidden?scroll.scrollTo(0,scroll.scrollHeight):$('cyAddVoice').scrollIntoView({block:'nearest'});});return r;};
const say=msSay;msSay=function(msg){const dictionary={'Preview finished.':'Η αναπαραγωγή ολοκληρώθηκε.','Preview stopped.':'Η αναπαραγωγή σταμάτησε.','Previewing compose.':'Αναπαραγωγή σύνθεσης.','Previewing trim.':'Αναπαραγωγή ήχου.'};return say(CyEngine.getLanguage()==='el'?(dictionary[msg]||msg):msg)};
const lang=CyEngine.setLanguage;CyEngine.setLanguage=function(...a){const r=lang.apply(this,a);labels();return r};labels();sync();
})();}
