
/* v0.9.9j.4: editor-only focus, workspace navigation and visual consistency. */
if(!window.__cyPlayerData){(()=>{
 const host=$('pastelHost'),sh=host.shadowRoot,tabs=sh.querySelector('.cy-folder-tabs');
 const L=(en,el,tr)=>({en,el,tr}[CyEngine.getLanguage()]||en);
 const style=(root,id,css)=>{const s=document.createElement('style');s.id=id;s.textContent=css;root.append(s);};
 // A two-tone, inset focus indicator remains visible in clipping/scroll containers.
 // Do not change the authored game's colours, canvas, animation or player controls.
 const focus=`:is(button,summary,input,select,textarea,[role=button],[role=tab],[tabindex]):focus-visible{outline:2px solid #142b40!important;outline-offset:-3px!important;box-shadow:inset 0 0 0 5px #fff!important}
 @media(forced-colors:active){:is(button,summary,input,select,textarea,[role=button],[role=tab],[tabindex]):focus-visible{outline:3px solid Highlight!important;outline-offset:-3px!important;box-shadow:none!important}}
 @media(prefers-reduced-motion:reduce){:is(button,summary,input,select,textarea,[role=tab]){transition:none!important;scroll-behavior:auto!important}}`;
 style(sh,'cyA11yShadowCSS',focus+`
 header.cy-application-bar .cy-global-tools button:not(#play),#cyFileMenu summary,#cyPreferences summary{border-radius:999px!important}
 header.cy-application-bar #cyFileMenu summary,header.cy-application-bar #cyPreferences summary{color:var(--cy-page-ink,#293748)!important}
 .cy-global-tools #play:not([style*="background"]),.cy-play-menu summary{background:#216c4b!important;color:#fff!important}
 .cy-global-tools #play[style*="background"]{background:#a82c40!important;color:#fff!important}
 .cy-split-play #play{border-radius:999px 0 0 999px!important}
 .cy-play-menu summary{border-radius:0 999px 999px 0!important;border-left:1px solid #ffffff70!important}
 .cy-folder-tabs .cy-folder-tab[aria-selected=true]{font-weight:800!important}
 .cy-folder-tabs .cy-folder-tab:focus-visible{outline:2px solid #142b40!important;outline-offset:-4px!important;box-shadow:inset 0 0 0 6px #fff!important}
 #pouch #assets .quick-name{font-weight:650!important}
 #cyPreferences .cy-keyboard-hint{margin:0;font:12px/1.45 system-ui;color:var(--cy-page-ink,#293748)}
 @media(forced-colors:active){.cy-folder-tabs .cy-folder-tab:focus-visible{outline-color:Highlight!important;box-shadow:none!important}}`);
 style(document.head,'cyA11yDocumentCSS',`body.pastel-integrated ${focus.split('@media')[0]}
 @media(forced-colors:active){body.pastel-integrated :is(button,summary,input,select,textarea,[role=button],[role=tab],[tabindex]):focus-visible{outline:3px solid Highlight!important;outline-offset:-3px!important;box-shadow:none!important}}
 @media(prefers-reduced-motion:reduce){body.pastel-integrated :is(button,summary,input,select,textarea,[role=tab]){transition:none!important;scroll-behavior:auto!important}}
 body.pastel-integrated :is(#spriteWorkshop,#musicScore,#storyEditor,#backgroundWorkshop,#cyGameTalkPage,#cyTeachPage) :is(button,summary):not(.swframe):not(.ux5-icon):not(.ms-cell){border-radius:10px}
 body.pastel-integrated :is(#spriteWorkshop,#musicScore,#storyEditor,#backgroundWorkshop,#cyGameTalkPage,#cyTeachPage) :is(input,textarea,select){scroll-margin:8px}
 /* Use darker scheme-specific solid accents where the older theme recolouring
    produced pale backgrounds with white labels. RGB notation preserves the intended values. */
 body.pastel-integrated{--cy-readable-primary:rgb(105,65,161)}
 body.pastel-integrated[data-cy-color-scheme=ocean]{--cy-readable-primary:rgb(35,90,138)}
 body.pastel-integrated[data-cy-color-scheme=forest]{--cy-readable-primary:rgb(31,100,66)}
 body.pastel-integrated[data-cy-color-scheme=sand]{--cy-readable-primary:rgb(128,74,36)}
 body.pastel-integrated.cy-persistent-page.cy-sprite-active #spriteWorkshop :is(#swToPouch,#swNewFrame),
 body.pastel-integrated.cy-persistent-page.cy-sprite-active #spriteWorkshop button.tool.active,
 body.pastel-integrated #musicScore .cyMusicTabs .cyMusicTabGroup :is(#msCompose,#cyRhythmMode,#msTrim)[aria-pressed=true],
 body.pastel-integrated #musicScore #msPlay,
 body.pastel-integrated #musicScore #msSave{background:var(--cy-readable-primary)!important;color:white!important;border-color:var(--cy-readable-primary)!important}
 body.pastel-integrated #storyEditor #storyWritingHelp,body.pastel-integrated #storyEditor :is(.st4-chapters,.st4-writebar) small{color:var(--cy-page-ink)!important}

 body.pastel-integrated #pastelSpellSheet #spellsPanel .cy-accordion-body .spell-tab:focus-visible{outline:2px solid #142b40!important;outline-offset:-3px!important;box-shadow:inset 0 0 0 5px #fff!important}
 body.pastel-integrated #musicScore .cyMusicTabs .cyMusicTabGroup button:focus-visible{outline:2px solid #142b40!important;outline-offset:-3px!important;box-shadow:inset 0 0 0 5px #fff!important}
 @media(forced-colors:active){body.pastel-integrated #pastelSpellSheet #spellsPanel .cy-accordion-body .spell-tab:focus-visible,body.pastel-integrated #musicScore .cyMusicTabs .cyMusicTabGroup button:focus-visible{outline-color:Highlight!important;box-shadow:none!important}}`);
 // Manual activation: arrows move focus, Enter/Space activate the existing guarded handler.
 // Hidden programming-mode tabs are excluded; Tab exits the tablist normally.
 const all=()=>[...tabs.querySelectorAll('.cy-folder-tab')];
 const available=()=>all().filter(b=>!b.disabled&&!b.hidden&&getComputedStyle(b).display!=='none'&&getComputedStyle(b).visibility!=='hidden');
 function sync(preferred){const visible=available(),active=visible.find(b=>b.getAttribute('aria-selected')==='true')||visible[0],target=visible.includes(preferred)?preferred:active;for(const b of all()){const n=b===target?0:-1;if(b.tabIndex!==n)b.tabIndex=n;}}
 tabs.addEventListener('keydown',e=>{const b=e.target.closest('.cy-folder-tab');if(!b||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;const list=available(),i=list.indexOf(b);if(i<0||!list.length)return;let next;if(e.key==='ArrowRight')next=list[(i+1)%list.length];else if(e.key==='ArrowLeft')next=list[(i+list.length-1)%list.length];else if(e.key==='Home')next=list[0];else if(e.key==='End')next=list.at(-1);else return;e.preventDefault();e.stopPropagation();sync(next);next.focus({preventScroll:true});next.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});});
 tabs.addEventListener('focusin',e=>sync(e.target.closest('.cy-folder-tab')));
 tabs.addEventListener('focusout',e=>{if(!tabs.contains(e.relatedTarget))sync();});
 new MutationObserver(()=>sync(tabs.contains(sh.activeElement)?sh.activeElement:null)).observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-selected','style','hidden','disabled'],childList:true});sync();
 const pref=sh.querySelector('#cyPreferences'),hint=document.createElement('p');hint.className='cy-keyboard-hint';pref.querySelector('.cy-preferences-menu').append(hint);
 // Explicit labels for stable controls without visible text. Existing labels are retained.
 const fields=[['search','Search assets','Αναζήτηση αντικειμένων','Varlıkları ara',sh],['swName','Sprite name','Όνομα γραφικού','Karakter adı',document],['swWidth','Sprite width','Πλάτος γραφικού','Karakter genişliği',document],['swHeight','Sprite height','Ύψος γραφικού','Karakter yüksekliği',document],['swZoom','Sprite zoom','Μεγέθυνση γραφικού','Karakter yakınlaştırma',document],['swCustom','Custom colour','Προσαρμοσμένο χρώμα','Özel renk',document],['swFps','Animation frames per second','Καρέ ανά δευτερόλεπτο','Saniyedeki kare sayısı',document],['swSeqFirst','First frame','Πρώτο καρέ','İlk kare',document],['swSeqLast','Last frame','Τελευταίο καρέ','Son kare',document],['swPointX','Attachment X','Σύνδεση X','Bağlantı X',document],['swPointY','Attachment Y','Σύνδεση Y','Bağlantı Y',document],['swPointAngle','Attachment angle','Γωνία σύνδεσης','Bağlantı açısı',document],['cyWelcomeLanguage','Interface language','Γλώσσα περιβάλλοντος','Arayüz dili',document],['bgFit','Background fit','Προσαρμογή φόντου','Arka plan sığdırma',document],['bgZoom','Background zoom','Μεγέθυνση φόντου','Arka plan yakınlaştırma',document]];
 const dialogs={imageImport:['Import image','Εισαγωγή εικόνας','Görsel içe aktar'],importDestination:['Import destination','Προορισμός εισαγωγής','İçe aktarma hedefi'],musicScore:['MusicScore','MusicScore','MusicScore'],appNotice:['Message','Μήνυμα','Mesaj'],appLaunch:['Launch CyMyth','Εκκίνηση CyMyth','CyMyth başlat'],teachingSplash:['Example games','Παραδείγματα παιχνιδιών','Örnek oyunlar'],storyEditor:['Story','Ιστορία','Hikâye'],storyPlayer:['Story preview','Προεπισκόπηση ιστορίας','Hikâye önizleme'],cyFormatDialog:['Project format','Μορφή έργου','Proje biçimi'],cyExportDialog:['Export game','Εξαγωγή παιχνιδιού','Oyunu dışa aktar'],cyGTConversion:['Convert code','Μετατροπή κώδικα','Kodu dönüştür'],cyPropertyHelp:['Property help','Βοήθεια ιδιοτήτων','Özellik yardımı'],cyMyGames:['My games','Τα παιχνίδια μου','Oyunlarım']};
 const managed=new WeakSet();
 function labels(){tabs.setAttribute('aria-label',L('Workspaces','Χώροι εργασίας','Çalışma alanları'));hint.textContent=L('Keyboard: use Left / Right or Home / End on the workspace tabs, then Enter to open. Tab moves to the next control.','Πληκτρολόγιο: αριστερό / δεξί βέλος ή Home / End στις καρτέλες, έπειτα Enter για άνοιγμα. Το Tab μετακινεί στο επόμενο στοιχείο.','Klavye: çalışma alanı sekmelerinde Sol / Sağ veya Home / End, açmak için Enter. Tab sonraki denetime geçer.');
 for(const [id,en,el,tr,root] of fields){const e=root.getElementById(id);if(e&&(!e.getAttribute('aria-label')||managed.has(e))&&!e.getAttribute('aria-labelledby')&&!e.labels?.length){e.setAttribute('aria-label',L(en,el,tr));managed.add(e);}}
 for(const [id,names] of Object.entries(dialogs)){const d=$(id);if(!d||d.hasAttribute('aria-labelledby'))continue;const heading=d.querySelector('h1,h2');if(heading&&!heading.closest('[hidden]')&&heading.textContent.trim()&&id!=='musicScore'&&id!=='storyEditor'){if(!heading.id)heading.id=id+'A11yHeading';d.setAttribute('aria-labelledby',heading.id);d.removeAttribute('aria-label');}else if(!d.hasAttribute('aria-label')||managed.has(d)){d.setAttribute('aria-label',L(...names));managed.add(d);}}
 const search=sh.getElementById('search');if(search&&managed.has(search))search.setAttribute('aria-label',L('Search assets','Αναζήτηση αντικειμένων','Varlıkları ara'));
 }
 // Labels should follow locale switches and native title changes, without watching the entire render tree.
 const previousLanguage=CyEngine.setLanguage;CyEngine.setLanguage=function(...a){const r=previousLanguage.apply(this,a);labels();return r};labels();
 const toolbar=sh.querySelector('header.cy-application-bar');
 const autoNames=new WeakSet();function nameIcons(root){for(const b of root.querySelectorAll('button[title],summary[title]')){if(!b.title.trim()||b.textContent.trim()||b.hasAttribute('aria-labelledby')||b.hasAttribute('aria-label')&&!autoNames.has(b))continue;if(b.getAttribute('aria-label')!==b.title)b.setAttribute('aria-label',b.title);autoNames.add(b);}}
 for(const root of [toolbar,sh.querySelector('.cy-map-tools')].filter(Boolean)){nameIcons(root);new MutationObserver(()=>nameIcons(root)).observe(root,{subtree:true,attributes:true,attributeFilter:['title'],childList:true});}
 // Status text is announced without moving focus. Avoid announcing animation/game counters.
 for(const id of ['status','msMessage','swStatus']){const e=$(id);if(e&&!e.hasAttribute('aria-live')){e.setAttribute('role','status');e.setAttribute('aria-live','polite');e.setAttribute('aria-atomic','true');}}
 const searchShadow=sh.getElementById('search');if(searchShadow&&!searchShadow.hasAttribute('aria-label'))searchShadow.setAttribute('aria-label',L('Search assets','Αναζήτηση αντικειμένων','Varlıkları ara'));
 // Escape from a focused disclosure restores its summary, not an unrelated editor control.
 sh.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const menu=e.composedPath().find(n=>n instanceof HTMLDetailsElement&&n.open&&['cyPreferences','cyFileMenu','cySceneActions','cyPlayOptions'].includes(n.id));if(!menu)return;e.preventDefault();e.stopPropagation();menu.open=false;menu.querySelector('summary')?.focus();},true);
 })()}

