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
 const dialog=$('.macro');
 $('.zoom').onclick=()=>dialog.showModal();
 dialog.onclick=ev=>{if(ev.target===dialog||ev.target.closest('a,button'))dialog.close()};
 const names={hubspot:'HubSpot',gmail:'Gmail',claude:'Claude',notion:'Notion',slack:'Slack',cursor:'Cursor'};
 $('#partners').innerHTML=Object.entries(names).map(([id,label])=>'<button data-app="'+id+'">'+BRAND_SVGS[id]+label+'</button>').join('');
 // One player drives the recording, speaker highlights and CRM detail.
 const audio=$('#audio'), play=$('#play'), seek=$('.seek input'), dock=$('.dock');
 const initial=APP_ALIASES[(new URLSearchParams(location.search).get('app')||'').toLowerCase()];
 let selected=DAY_ORDER.includes(initial)?initial:'hubspot', recording, frame;
 const headings={hubspot:['title','intro'],gmail:['gm','gmi'],claude:['cl','cli'],notion:['nt','nti'],slack:['sl','sli'],cursor:['cu','cui'],apple:['ap','api']};
 const formatTime=s=>'0:'+String(Math.round(s)).padStart(2,'0');
 function positionTab(){
   const current=$('[aria-pressed=true]',dock);
   const a=current.getBoundingClientRect(),b=dock.getBoundingClientRect();
   if(a.left<b.left||a.right>b.right) dock.scrollLeft+=a.left-b.left-(b.width-a.width)/2;
 }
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
   $('#timepoints').hidden=$('#safeguard').hidden=(id!=='hubspot');
   for(const b of dock.children)b.setAttribute('aria-pressed',b.dataset.app===id);
   positionTab();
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
   Array.from(document.getElementById("waveform").children).forEach((el,i)=>el.classList.toggle("past",i<percent*0.62));
   $('#duration').textContent=formatTime(!now||done?length:now);
   play.classList.toggle('playing',on);
   play.setAttribute('aria-label',t(on?'d.pause':done?'d.again':'d.play'));
   const index=recording.turns.findIndex(({start,end})=>now>=start&&now<end);
   $$('.speaker').forEach((el,i)=>el.classList.toggle('speaking',i===index&&on));
   $$('.hs-bullets li',$('#desktop')).forEach((el,i)=>el.classList.toggle('highlight',i===index&&on));
   $$('#timepoints>span').forEach((el,i)=>el.classList.toggle('moment',i===(done?2:1)));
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
 function showDemo(id,autoplay){
   render(id);
   if(autoplay)start();
   const target=autoplay&&innerWidth<=740?$('.dock'):$('#apps');
   target.scrollIntoView({block:'start'});
   if(autoplay)play.focus({preventScroll:true});
 }
 dock.addEventListener('click',e=>{
   const tab=e.target.closest('button');
   if(tab&&tab.dataset.app!==selected)render(tab.dataset.app);
 });
 dock.addEventListener('keydown',e=>{
   if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
   e.preventDefault();
   const dir=(document.dir==='rtl'?-1:1)*(e.key==='ArrowRight'?1:-1);
   const index=(DAY_ORDER.indexOf(selected)+dir+DAY_ORDER.length)%DAY_ORDER.length;
   render(DAY_ORDER[index]);
   dock.children[index].focus({preventScroll:true});
 });
 $$('#partners button').forEach(btn=>btn.onclick=()=>showDemo(btn.dataset.app,false));
 $$('[data-demo]').forEach(btn=>btn.onclick=()=>showDemo(btn.dataset.demo,true));
 const shots=$$('.shot'), rail=$('.rail');
 let scene=0;
 function expand(index,scroll=true){
   scene=(index+shots.length)%shots.length;
   shots.forEach((shot,i)=>{
     $('.expand',shot).setAttribute('aria-expanded',i===scene);
     $('.listen',shot).inert=i!==scene;
   });
   if(scroll&&rail.scrollWidth>rail.clientWidth){
     const rect=shots[scene].getBoundingClientRect(),container=rail.getBoundingClientRect();
     rail.scrollBy({left:document.dir==='rtl'?rect.right-container.right:rect.left-container.left,behavior:'auto'});
   }
 }
 shots.forEach((shot,i)=>$('.expand',shot).onclick=()=>expand(i===scene?i+1:i));
 $$('.arrows button').forEach((btn,i)=>btn.onclick=()=>expand(scene+(i?1:-1)));
 rail.addEventListener('scrollend',()=>{
   if(rail.scrollWidth<=rail.clientWidth)return;
   const center=rail.getBoundingClientRect().left+rail.clientWidth/2;
   const visible=shots.findIndex(el=>{const box=el.getBoundingClientRect();return box.left<center&&box.right>center});
   if(visible>=0 && visible!==scene)expand(visible,false);
 });
 expand(0,false);
 const approval=$('.approval'),beforeDate=$('strong',approval).innerHTML;
 $('button',approval).onclick=()=>{
   const done=approval.classList.toggle('confirmed');
   window.ruttaSet($('div[aria-live] span',approval),done?'s.done':'s.suggest');
   window.ruttaSet($('button',approval),done?'s.reset':'stage.cnf.btn');
   $('strong',approval).innerHTML=done?'Notion · Dec 10':beforeDate;
 };
 let first=true;
 document.addEventListener('ruttalang',()=>{
   dock.innerHTML=DAY_ORDER.map(id=>'<button data-app="'+id+'">'+BRAND_SVGS[id]+pick(getCase(id).dockName,isZh())+'</button>').join('');
   render(selected);
   if(first&&initial&&!location.hash)$('#apps').scrollIntoView({behavior:'instant'});
   first=false;
 });
})();
