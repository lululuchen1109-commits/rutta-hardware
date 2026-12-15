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
 const audio=$('#audio'), play=$('#play'), seek=$('.seek input');
 const initial=APP_ALIASES[(new URLSearchParams(location.search).get('app')||'').toLowerCase()];
 let selected=DAY_ORDER.includes(initial)?initial:'hubspot', recording, frame;
 const headings={hubspot:['title','intro'],gmail:['gm','gmi'],claude:['cl','cli'],notion:['nt','nti'],slack:['sl','sli'],cursor:['cu','cui'],apple:['ap','api']};
 const formatTime=s=>'0:'+String(Math.round(s)).padStart(2,'0');
 let detachTrace;
 function render(id){
   detachTrace?.();
   audio.pause();
   selected=id;
   const zh=isZh(), item=getCase(id);
   recording=AUDIO_MANIFEST[id][zh?'zh':'en'];
   $('.actions .length').textContent=formatTime(AUDIO_MANIFEST.hubspot[zh?'zh':'en'].duration);
   audio.src='assets/'+recording.src+'?v=desk2';
   $('#waveform').innerHTML=recording.waveform.map(h=>'<i style="height:'+h+'px"></i>').join('');
   $('#audio-error').textContent='';
   const pair=headings[id];
   window.ruttaSet($('#case-title'),'d.'+pair[0]);
   window.ruttaSet($('#case-intro'),'d.'+pair[1]);

   $('#case-context').hidden=id!=='hubspot';
   $('#case-name').innerHTML=BRAND_SVGS[id]+pick(item.dockName,zh);
   showSelected();
   $('#safeguard').hidden=!['hubspot','gmail'].includes(id);
   window.ruttaSet($('#safeguard'),id==='gmail'?'d.gnote':'d.note');
   $('#voices').innerHTML=item.turns.map((turn,i)=>
     '<div class="speaker" dir="ltr"><img width="36" height="36" src="'+turn.avatar+'" alt=""><div><strong>'+turn.name+'</strong><time>'+formatTime(recording.turns[i].start)+'</time><p>'+pick(turn.html,zh)+'</p></div></div>').join('');
   const desk=$('#desktop');
   desk.dataset.case=id;
   desk.innerHTML=buildRightColumn(item,zh);
   detachTrace=R1.attachTrace($('#example'),id,recording);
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

 // A destination is a shortcut to a specific recording and its proposed output.
 const wires=$('.paths'), map=$('.spread'), places=$$('.destination');
 const buttons=$('.examples');
 const compact=matchMedia('(max-width:720px)');
 const mutedMotion=matchMedia('(prefers-reduced-motion:reduce)');
 const label=id=>pick(getCase(id).dockName,isZh());
 const colors=['#ee7748','#da574a','#3982e9','#d97848','#544f4c','#358a77'];
 function drawPaths(){
   wires.setAttribute('viewBox',compact.matches?'0 0 360 300':'0 0 1000 300');
   wires.innerHTML=places.map((place,i)=>{
     const side=i<3?-1:1, k=i%3;
     const ex=500+side*(k===1?340:290), ey=36+k*114, sx=500+side*118, sy=150+side*17;
     const mx=180+side*[92,145,38][k], my=[30,135,260][k];
     const path=compact.matches ?
      (k===1?'M180 140 L'+mx+' '+my:'M180 140 C180 '+my+' '+mx+' 150 '+mx+' '+my):
      'M'+sx+' '+sy+' C'+(sx+side*112)+' '+sy+' '+(ex-side*94)+' '+ey+' '+ex+' '+ey;
     return '<g style="--tone:'+colors[i]+';--delay:'+(-i*.86)+'s"><path d="'+path+'"/><path class="packet" pathLength="100" d="'+path+'"/></g>';
   }).join('');
 }
 drawPaths();
 compact.addEventListener('change',drawPaths);
 places.forEach((el,i)=>{
   $('.app-symbol',el).innerHTML=BRAND_SVGS[el.dataset.icon];
   const hover=value=>wires.children[i].classList.toggle('active',value);
   el.onpointerenter=el.onfocus=()=>hover(true);
   el.onpointerleave=el.onblur=()=>hover(false);
   el.onclick=()=>openExample(el.dataset.app,false);
 });
 $$('[data-brand]').forEach(el=>el.innerHTML=BRAND_SVGS[el.dataset.brand]);
 const photo=$('#fit-view');
 $$('.preview,.hardware-shot').forEach(b=>b.onclick=()=>photo.showModal());
 $('.close-view').onclick=()=>photo.close();
 $('.fit-text a').onclick=()=>photo.close();
 photo.onclick=e=>{if(e.target===photo)photo.close()};
 function choose(id){
   if(selected!==id)render(id);
 }
 function openExample(id,listen){
   choose(id);
   if(listen){
     if(!audio.paused || audio.ended)audio.currentTime=0;
     start();
   }
   const target=compact.matches&&listen?$('.playback'):$('.examples');
   target.scrollIntoView({block:'start'});
   if(listen)play.focus({preventScroll:true});
 }
 $('.actions [data-demo]').onclick=()=>openExample('hubspot',true);
 function setSelectors(){
   buttons.innerHTML=DAY_ORDER.map(id=>'<button type="button" data-app="'+id+'" aria-pressed="'+(id===selected)+'">'+BRAND_SVGS[id]+'<span>'+label(id)+'</span></button>').join('');
   $$('button',buttons).forEach(btn=>btn.onclick=()=>choose(btn.dataset.app));
 }
 function showSelected(){
   const item=$('[data-app="'+selected+'"]',buttons);
   if(!item)return;
   for(const b of buttons.children)b.setAttribute('aria-pressed',b===item);
   if(buttons.scrollWidth>buttons.clientWidth){
     const diff=item.getBoundingClientRect().left-buttons.getBoundingClientRect().left;
     buttons.scrollBy({left:diff+(item.offsetWidth-buttons.clientWidth)/2,behavior:'instant'});
   }
 }
 // The gallery changes only on request. Each quote links back to its own sample.
 const rail=$('.rail'), cards=$$('.moment');
 let activeCard=0;
 function selectStory(i){
   activeCard=(i+cards.length)%cards.length;
   cards.forEach((el,k)=>{
     $('.expand',el).setAttribute('aria-expanded',k===activeCard);
     $('.moment-body',el).inert=k!==activeCard;
     $('[data-listen]',el).tabIndex=k===activeCard?0:-1;
   });
   const current=cards[activeCard], rtl=document.dir==='rtl';
   const shift=(rtl?current.getBoundingClientRect().right-innerWidth:current.getBoundingClientRect().left);
   const inset=parseFloat(getComputedStyle(rail).paddingInlineStart);
   rail.scrollBy({left:shift+(rtl?inset:-inset),behavior:mutedMotion.matches?'instant':'smooth'});
 }
 cards.forEach((card,i)=>{
   $('.moment-body',card).inert=i!==0;
   $('.expand',card).onclick=()=>selectStory(i);
   $('[data-listen]',card).onclick=()=>openExample(card.dataset.for,true);
 });
 $('.prev').onclick=()=>selectStory(activeCard-1);
 $('.next').onclick=()=>selectStory(activeCard+1);
 // This example only changes the local project preview.
 const proposal=$('#sync .proposal');
 function decide(state){
   proposal.dataset.state=state;
   const reviewing=state==='review', shared=state==='approve';
   $('.confirm',proposal).hidden=!reviewing;
   $('.undo',proposal).hidden=reviewing;
   $$('.page-flag span',proposal).forEach(el=>window.ruttaSet(el,shared?'sync.saved':'meet.change'));
   $$('.msg-flag span',proposal).forEach(el=>window.ruttaSet(el,shared?'sync.sentMessage':reviewing?'sync.draftLabel':'meet.pending'));
   window.ruttaSet($('.modal-state span',proposal),shared?'sync.sent':reviewing?'meet.change':'sync.cancelled');
   window.ruttaSet($('.return-review span',proposal),reviewing?'meet.review':'meet.close');
   window.ruttaSet($('.scope',proposal),reviewing?'sync.private':shared?'sync.sent':'sync.cancelled');
   // Cancel any in-flight highlights and anchor the completed route to the new time.
   projectTurn(reviewing ? Math.max(0,lastTurn) : 0,false);
   $(reviewing?'.yes':'.undo',proposal).focus({preventScroll:true});
   // Reveal the result only if the added reply would push it underneath the email bar.
   const bar=$('#quick-contact:not([hidden])');
   const limit=bar ? bar.getBoundingClientRect().top : innerHeight;
   const overflow=$('.meeting-footer',proposal).getBoundingClientRect().bottom+12-limit;
   if(overflow>0)window.scrollBy({top:overflow,behavior:'instant'});
 }
 $('.yes',proposal).onclick=()=>decide('approve');
 $('.no',proposal).onclick=()=>decide('keep');
 $('.undo',proposal).onclick=()=>decide('review');

 // Both previews show the same local decision. Closing them never writes to a workspace.
 const docDialog=$('.meet-dialog',proposal);
 function showDocument(id){
   $$('[data-view]',docDialog).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===id)));
   $$('[data-doc]',docDialog).forEach(el=>el.hidden=el.dataset.doc!==id);
   $('.meet-body',docDialog).scrollTop=0;
 }
 $$('.meet-open',proposal).forEach(button=>button.onclick=()=>{
   showDocument(button.dataset.open);
   docDialog.showModal();
   $('[data-view][aria-pressed=true]',docDialog).focus({preventScroll:true});
 });
 $$('[data-view]',docDialog).forEach(button=>button.onclick=()=>showDocument(button.dataset.view));
 $('.meet-close',docDialog).onclick=()=>docDialog.close();
 $('.return-review',docDialog).onclick=()=>{
   docDialog.close();
   $(proposal.dataset.state==='review'?'.yes':'.undo',proposal).focus();
 };
 docDialog.addEventListener('click',e=>{
   const r=docDialog.getBoundingClientRect();
   if(e.target===docDialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))docDialog.close();
 });
 const meetingClips={"en":{"src":"audio/meeting-en.mp3","duration":9.761,"turns":[{"speaker":"Maya","start":0,"end":5.831},{"speaker":"Sam","start":5.887,"end":7.868},{"speaker":"Maya","start":7.908,"end":9.761}],"waveform":[18,10,27,15,17,21,25,26,12,22,23,19,16,22,23,17,5,6,21,26,23,14,24,22,20,19,14,14,22,17,13,9,19,21,17,21,18,6,14,26,8,5,18,24,28,17,13,22,19,18,14,27,20,5,6,16,27,16,20,19,13,3]},"zh":{"src":"audio/meeting-zh.mp3","duration":8.861,"turns":[{"speaker":"Maya","start":0,"end":4.031},{"speaker":"Sam","start":4.087,"end":7.405},{"speaker":"Maya","start":7.445,"end":8.861}],"waveform":[9,18,16,16,19,17,15,20,20,16,12,3,5,8,17,19,13,23,21,9,24,20,19,19,14,25,17,21,7,18,24,26,3,4,4,4,3,16,19,24,28,20,16,15,20,20,17,5,9,15,24,12,21,12,4,5,23,24,15,19,7,3]}};
 const excerpt=$('#sync-audio'), listen=$('#sync-play'), range=$('.sync-track input');
 const meeting=$('#sync .sync-stage');
 const lines=$$('.sync-line',meeting);
 const papers=$$('.meeting-paper',meeting);
 const routes=R1.signal(meeting,$('.sync-scene',meeting),papers);
 let lastTurn=-1;
 function projectTurn(turn,animate=true){
   if(animate && proposal.dataset.state!=='review')return;
   const n=turn===0?'1':'2';
   const source=$('[data-point]',lines[turn===0 ? 0 : 1]);
   const targets=papers.map(p=>p.querySelector('[data-point="'+n+'"]'));
   if (targets.every(Boolean)) routes.show(source,targets,n,animate);
 }
 routes.guide(excerpt,n=>projectTurn(n-1));
 lines.forEach((line,i)=>{
   const preview=()=>{if(excerpt.paused)projectTurn(i)};
   line.onpointerenter=e=>{if (e.pointerType==='mouse') preview()};
   line.onfocus=preview;
 });
 let clip;
 function updateClip(){
   routes.sample(clip,excerpt);
   const duration=excerpt.duration||clip.duration;
   const elapsed=excerpt.currentTime;
   const fraction=elapsed/duration;
   const now=excerpt.paused ? -1 : clip.turns.findIndex(turn=>elapsed>=turn.start && elapsed<turn.end);
   if(now!==lastTurn && now>=0)projectTurn(now);
   lastTurn=now;
   meeting.dataset.cue=now<0 ? '' : now===0 ? '1' : '2';
   lines.forEach((line,i)=>line.setAttribute('aria-current',String(i===now)));
   range.value=100*fraction;
   range.setAttribute('aria-valuetext',formatTime(elapsed)+' / '+formatTime(duration));
   $('.sync-time').textContent=formatTime(excerpt.ended?duration:duration-elapsed);
   $('.sync-wave').childNodes.forEach((bar,i,list)=>bar.classList.toggle('past',i<list.length*fraction));
 }
 function setTransport(){
   const playing=!excerpt.paused;
   listen.classList.toggle('playing',playing);
   window.ruttaSet($('span',listen),playing?'d.pause':excerpt.ended?'d.again':'sync.listen');
   updateClip();
 }
 function setClip(){
   excerpt.pause();
   projectTurn(0,false);
   clip=meetingClips[isZh()?'zh':'en'];
   excerpt.src='assets/'+clip.src+'?v=friday1';
   const peak=Math.max(...clip.waveform);
   $('.sync-wave').innerHTML=clip.waveform.map(h=>'<i style="height:'+Math.round(100*h/peak)+'%"></i>').join('');
   range.disabled=false;
   range.setAttribute('aria-label',t('d.seek'));
   $('.sync-error').hidden=true;
   setTransport();
 }
 audio.addEventListener('play',()=>excerpt.pause());
 excerpt.addEventListener('play',()=>audio.pause());
 excerpt.onplay=excerpt.onpause=excerpt.onended=setTransport;
 excerpt.ontimeupdate=excerpt.onseeked=excerpt.onloadedmetadata=updateClip;
 range.oninput=()=>{excerpt.currentTime=Number(range.value)*(excerpt.duration||clip.duration)/100;updateClip()};
 function playMeeting(start){
   if(!clip)return;
   if(start==null&&!excerpt.paused)return excerpt.pause();
   $('.sync-error').hidden=true;
   if(excerpt.error)excerpt.load();
   if(start!=null)excerpt.currentTime=start;
   else if(excerpt.currentTime>=excerpt.duration)excerpt.currentTime=0;
   excerpt.play().catch(err=>{if(err.name!=='AbortError')$('.sync-error').hidden=false});
 }
 listen.onclick=()=>playMeeting();
 lines.forEach((line,i)=>line.onclick=()=>playMeeting(clip?.turns[i].start));
 document.addEventListener('ruttalang',setClip);
 let first=true;
 document.addEventListener('ruttalang',()=>{
   setSelectors();
   render(selected);
   $('.seek input').setAttribute('aria-label',t('d.seek'));
   if(first){
     if(['#waitlist','#buy','#pricing'].includes(location.hash)) history.replaceState(history.state,'',location.pathname+location.search+'#contact');
     const target=location.hash?document.getElementById(location.hash.slice(1)):initial&&buttons;
     if(target)target.scrollIntoView({behavior:'instant'});
   }
   first=false;
 });
})();
