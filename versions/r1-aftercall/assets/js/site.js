(() => {
 const $ = (s, root=document) => root.querySelector(s);
 const $$ = (s, root=document) => Array.from(root.querySelectorAll(s));
 const {BRAND_SVGS, AUDIO_MANIFEST, DAY_ORDER, getCase, isZh, pick, buildRightColumn, APP_ALIASES} = R1;
 const t = key => window.ruttaT(key);
 const mast=$('.mast'), burger=$('#burger');
 function restyle(){mast.classList.toggle('solid',scrollY>26)}
 addEventListener('scroll',restyle,{passive:true}); restyle();
 function menu(state){
   burger.setAttribute('aria-expanded',state);
   $('#menu').classList.toggle('open',state);
 }
 burger.onclick=()=>menu(!$('#menu').classList.contains('open'));
 document.addEventListener('click',ev=>{if (!burger.contains(ev.target)) menu(false)});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape') menu(false)});
 // One player drives the recording, speaker highlights and CRM detail.
 const audio=$('#audio'), play=$('#play'), seek=$('.seek input'), more=$('.suggestions');
 const initial=APP_ALIASES[(new URLSearchParams(location.search).get('app')||'').toLowerCase()];
 let selected=DAY_ORDER.includes(initial)?initial:'hubspot', recording, frame;
 const headings={hubspot:['title','intro'],gmail:['gm','gmi'],claude:['cl','cli'],notion:['nt','nti'],slack:['sl','sli'],cursor:['cu','cui'],apple:['ap','api']};
 const formatTime=s=>'0:'+String(Math.round(s)).padStart(2,'0');
 function render(id){
   audio.pause();
   selected=id;
   const zh=isZh(), item=getCase(id);
   recording=AUDIO_MANIFEST[id][zh?'zh':'en'];
   audio.src='assets/'+recording.src;
   $('#waveform').innerHTML=recording.waveform.map(h=>'<i style="height:'+h+'px"></i>').join('');
   $('#audio-error').textContent='';
   const pair=headings[id];
   window.ruttaSet($('#case-title'),'d.'+pair[0]);
   window.ruttaSet($('#case-intro'),'d.'+pair[1]);
   $('#safeguard').hidden=id!=='hubspot';
   $('#case-context').hidden=id!=='hubspot';
   $('#case-name').innerHTML=BRAND_SVGS[id]+pick(item.dockName,zh);
   more.innerHTML=['hubspot','gmail','claude'].filter(key=>key!==id).slice(0,2).map(key=>
     '<a href="apps/#case-'+key+'" data-keep-lang>'+BRAND_SVGS[key]+pick(getCase(key).dockName,zh)+'<span>'+t('d.'+key)+'</span></a>').join('');
   for (const link of more.children)link.href='apps/?lang='+encodeURIComponent(document.documentElement.lang)+link.hash;
   $('#voices').innerHTML=item.turns.map((turn,i)=>
     '<div class="speaker" dir="ltr"><img width="36" height="36" src="'+turn.avatar+'" alt=""><div><strong>'+turn.name+'</strong><time>'+formatTime(recording.turns[i].start)+'</time><p>'+pick(turn.html,zh)+'</p></div></div>').join('');
   const desk=$('#desktop');
   desk.innerHTML=buildRightColumn(item,zh);
   // The app window is an illustration, not a second set of controls.
   desk.querySelectorAll('a,button,input').forEach(node=>{node.tabIndex=-1;node.setAttribute('inert','')});
   update();
 }
 function update(){
   if(!recording)return;
   const length=audio.duration||recording.duration, now=audio.currentTime;
   const percent=Math.min(100,now*100/length);
   const on=!audio.paused, done=audio.ended;
   seek.value=percent;
   Array.from(document.getElementById("waveform").children).forEach((el,i)=>el.classList.toggle("past",i<percent*recording.waveform.length/100));
   $('#duration').textContent=formatTime(!now||done?length:now);
   play.classList.toggle('playing',on);
   play.setAttribute('aria-label',t(on?'d.pause':done?'d.again':'d.play'));
   const index=recording.turns.findIndex(({start,end})=>now>=start&&now<end);
   $$('.speaker').forEach((el,i)=>el.classList.toggle('speaking',i===index&&on));
   $$('.hs-bullets li',$('#desktop')).forEach((el,i)=>el.classList.toggle('highlight',i===index&&on));
 }
 function tick(){
   cancelAnimationFrame(frame);
   const loop=()=>{update();if(!audio.paused)frame=requestAnimationFrame(loop)};
   loop();
 }
 function start(){
   $('#audio-error').textContent='';
   if(audio.error)audio.load();
   audio.play().catch(e=>{if(e.name!=='AbortError')$('#audio-error').textContent=t('d.error')});
 }
 play.onclick=()=>audio.paused?start():audio.pause();
 audio.onplay=tick;
 audio.onpause=audio.onended=audio.onseeked=audio.onloadedmetadata=update;
 seek.oninput=()=>{audio.currentTime=Number(seek.value)*(audio.duration||recording.duration)/100;update()};

 $('.actions button').onclick=()=>{
   if(selected!=='hubspot')render('hubspot');
   if(!audio.paused) audio.currentTime=0;
   start();
   const target=innerWidth<=820?$('.playback'):$('#apps');
   target.scrollIntoView({block:'start'});
   play.focus({preventScroll:true});
 };
 let first=true;
 document.addEventListener('ruttalang',()=>{
   render(selected);
   if(first){
     // Reserve the anchor after the app illustration and translated copy have their final height.
     const target=location.hash ? document.getElementById(location.hash.slice(1)) : initial && $('#apps');
     if(target)target.scrollIntoView({behavior:'instant'});
   }
   first=false;
 });
})();
