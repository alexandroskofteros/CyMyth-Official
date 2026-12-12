
/* Theme-native Library, including active states, labels and search. */
if(!window.__cyPlayerData){(()=>{const host=document.getElementById('pastelHost'),sh=host?.shadowRoot;if(!sh)return;const style=document.createElement('style');style.id='cyLibraryThemeFix';style.textContent=`
#pouch{background:var(--cy-page-surface)!important;color:var(--cy-page-ink)!important;border-color:var(--cy-page-edge)!important}
#pouch h2{background:var(--cy-page-panel)!important;color:var(--cy-page-ink)!important;border-color:var(--cy-page-edge)!important}
#pouch>.content:not(.cy-bh-panel):not(#contextSpells){background:var(--cy-page-surface)!important;color:var(--cy-page-ink)!important}
#pouch #assets .category{background:var(--cy-page-panel)!important;color:var(--cy-page-ink)!important}
#pouch #quickHint,#pouch #assets .quick-name{color:var(--cy-page-ink)!important}
#pouch>.content:not(.cy-bh-panel):not(#contextSpells) input,#pouch>.content:not(.cy-bh-panel):not(#contextSpells) button,#pouch .cy-bh-switch button{background:var(--cy-page-surface)!important;color:var(--cy-page-ink)!important;border-color:var(--cy-page-edge)!important}
#pouch input::placeholder{color:var(--cy-page-ink)!important;opacity:.72}
#pouch>.content:not(.cy-bh-panel):not(#contextSpells) button[aria-pressed=true],#pouch>.content:not(.cy-bh-panel):not(#contextSpells) button.active,#pouch>.content:not(.cy-bh-panel):not(#contextSpells) button.chosen,#pouch>.content:not(.cy-bh-panel):not(#contextSpells) button.selected,#pouch .cy-bh-switch button[aria-pressed=true]{background:var(--cy-page-panel)!important;color:var(--cy-page-ink)!important;border-color:var(--cy-page-accent)!important}
#pouch button:not(.cy-bh-card):hover{border-color:var(--cy-page-accent)!important}

`;sh.append(style)})();}
