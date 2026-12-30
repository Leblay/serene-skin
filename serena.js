for(const [name,file,opts] of [['SerenaSans','DMSans_400Regular',{}],['SerenaSans','DMSans_700Bold',{weight:'700'}],['SerenaTitle','PlayfairDisplay_400Regular',{}],['SerenaTitle','PlayfairDisplay_400Regular_Italic',{style:'italic'}]]){
 new FontFace(name,'url('+file+'.ttf)',opts).load().then(f=>document.fonts.add(f)).catch(()=>{});
}
const one=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const lang=one('#lang'), player=one('#player'), video=one('video'), listen=one('#listen'), audio=one('audio'), download=one('#download');
let english=navigator.language.toLowerCase().startsWith('en');
try{english=(localStorage.getItem('serenaLanguage')||navigator.language).startsWith('en')}catch{}
const title=document.title;
function language(){
 document.documentElement.lang=english?'en':'es';
 document.title=english?'Serene Skin | Facial ASMR game for Android':title;
 all('[data-en]').forEach(el=>{el.dataset.es??=el.textContent;el.textContent=english?el.dataset.en:el.dataset.es});
 lang.querySelector('span').textContent=english?'EN':'ES';
 lang.setAttribute('aria-label',english?'Cambiar a español':'Switch to English');
 all('.close').forEach(el=>el.setAttribute('aria-label',english?'Close':'Cerrar'));
 video.src=english?'en.mp4':'es.mp4';soundState()
}
lang.onclick=()=>{english=!english;language();try{localStorage.setItem('serenaLanguage',document.documentElement.lang)}catch{}};
all('.wave').forEach((el,i)=>{for(let h of (i?[5,9,15,8,19,24,12,8,15,22,12,16,8,11,5]:[5,13,20,10,26,17,8,14,5])){let b=document.createElement('b');b.style.cssText='height:'+h+'px;animation-delay:-'+h*.09+'s';el.append(b)}});
function soundState(){
 listen.setAttribute('aria-pressed',!audio.paused);
 if(!audio.paused)listen.querySelector('span').textContent=english?'Pause ASMR':'Pausar ASMR';
 else listen.querySelector('span').textContent=english?'Listen to ASMR':'Escucha el ASMR'
}
audio.onplay=audio.onpause=soundState;
listen.onclick=()=>{if(audio.paused)audio.play().catch(()=>listen.querySelector('span').textContent=english?'Retry audio':'Reintentar audio');else audio.pause()};
one('#watch').onclick=()=>{audio.pause();player.showModal();video.currentTime=0;video.play().catch(()=>{})};
player.onclose=()=>video.pause();
all('dialog').forEach(d=>{d.querySelector('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}});
all('a[download]').forEach(link=>link.onclick=()=>{audio.pause();setTimeout(()=>download.showModal(),150)});
download.querySelector('a').onclick=()=>download.close();
document.addEventListener('visibilitychange',()=>{if(document.hidden){audio.pause();video.pause()}});
language()
