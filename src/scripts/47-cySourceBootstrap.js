
(()=>{
 if(document.getElementById("cyWebLoading"))return;
 const loader=document.getElementById('cyLogoLoader');
 const fill=loader?.querySelector('.cyLoadFill');
 const player=!!window.__cyPlayerData;
 if(!player)window.__cySourceTemplate=document.documentElement.outerHTML;
 function hide(){if(loader){loader.hidden=true;loader.style.setProperty('display','none','important');}}
 if(player)hide();
 const sources=Array.from(document.querySelectorAll('script[type="text/cyengine-source"]'));
 try {
 for(const source of sources){const script=document.createElement('script');if(source.id)script.id=source.id;script.textContent=source.textContent;source.replaceWith(script);}
 } finally {
 if(!player){if(fill)fill.style.clipPath='inset(0 0 0 0)';setTimeout(hide,500);requestAnimationFrame(()=>requestAnimationFrame(()=>{loader?.classList.add('done');}));}
 }
})();
