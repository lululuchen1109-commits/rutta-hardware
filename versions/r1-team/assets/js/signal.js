// The routes live in the gutter. Only a short pulse travels over the actual words.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const canHover = matchMedia('(hover: hover)');
  const rect = node => node.getBoundingClientRect();
  // Start and finish on a real line of text when a highlighted phrase wraps.
  function fragment(node) {
    const lines=[...node.getClientRects()];
    return lines.reduce((a,b)=>a.width>b.width ? a : b,lines[0]) || rect(node);
  }
  const center = (a,b) => (a+b)/2;
  const clamp = (x,min,max) => Math.max(min,Math.min(max,x));
  const point = (x,y) => Math.round(x*10)/10 + ',' + Math.round(y*10)/10;

  function signal(root, sourceBox, destinations) {
    const link = document.createElement('div');
    link.className = 'signal';
    link.setAttribute('aria-hidden','true');
    link.innerHTML = '<svg fill="none" stroke-linecap="round" focusable="false"></svg>' +
      '<div class="signal-core"><span>' + [16,40,66,34,53,25,14].map((v,i)=>
        '<i style="height:'+v+'%;animation-delay:-'+(i*.21)+'s"></i>').join('')+'</span></div>';
    root.append(link);
    const svg = link.querySelector('svg');
    const core = link.querySelector('.signal-core');
    const bars=[...core.querySelectorAll('i')];
    let source, fields=[], paths=[], flights=[], pulses=[];
    let layoutKey='';
    const cancel = () => {
      flights.forEach(e=>e.remove());
      pulses.forEach(a=>a.cancel());
      flights=[];
      pulses=[];
    };

    // The silent preview follows the same cues as listening. Only explicit clicks
    // may move the page or start audio. Give manual exploration priority.
    const events = new AbortController();
    let timer, visible=false, audio, preview, resumeAt=0;
    function schedule(delay, first=false) {
      clearTimeout(timer);
      if (!visible || document.hidden || reduce.matches || !audio?.paused) return;
      timer=setTimeout(()=>{
        const occupied=root.querySelector('.trace-source:focus-visible,.sync-line:focus-visible,dialog[open],.proposal:not([data-state="review"])');
        const hovering=canHover.matches && root.querySelector('.trace-source:hover,.sync-line:hover');
        if (!occupied && !hovering) preview(first || root.dataset.signal==='2' ? 1 : 2);
        schedule(3600);
      },delay);
    }
    function reset() {
      cancel();
      const hold=resumeAt-performance.now();
      schedule(Math.max(450,hold),hold<=0);
    }
    const seen = new IntersectionObserver(entries=>{
      visible=entries[entries.length-1].isIntersecting;
      link.classList.toggle('in-view',visible);
      reset();
    },{rootMargin:'-24px 0px -56px'});
    function guide(player, step) {
      audio=player;
      preview=step;
      const options={signal:events.signal};
      const hold=()=>{
        resumeAt=performance.now()+5200;
        schedule(5200);
      };
      for(const event of ['play','pause','seeked']) audio.addEventListener(event,hold,options);
      for(const event of ['pointerdown','focusin','pointerout']) root.addEventListener(event,e=>{
        if(e.target.closest('.trace-source,.sync-line,.meet-open,.confirm,.undo')) hold();
      },options);
      document.addEventListener('visibilitychange',reset,options);
      reduce.addEventListener('change',reset,options);
      seen.observe(core);
    }

    function draw() {
      if (!source || !source.isConnected || !fields.length || !fields[0].isConnected) return;
      const base=rect(root), from=rect(sourceBox), to=destinations.map(rect), word=fragment(source);
      const stack=to[0].top>=from.bottom-1;
      const rtl=!stack && to[0].right<=from.left+1;
      const localX=x=>x-base.left, localY=y=>y-base.top;
      const ends=fields.map(fragment);
      const startY=localY(center(word.top,word.bottom));
      const startX=localX(center(word.left,word.right));
      const ys=ends.map(box=>localY(center(box.top,box.bottom)));
      const side=rtl?-1:1;
      const x0=stack?clamp(startX,base.width*.18,base.width*.82):localX(rtl?from.left:from.right);
      const x1=stack?base.width*.5:localX(rtl?to[0].right:to[0].left);
      const y0=stack?localY(from.bottom)+5:startY;
      const y1=stack?localY(to[0].top)-3:ys.reduce((sum,n)=>sum+n)/ys.length;
      const cx=stack?base.width/2:center(x0,x1);
      const cy=center(y0,y1);
      const size=stack?36:clamp(Math.abs(x1-x0)*.44,34,68);
      const key=[x0,y0,x1,y1,cx,cy,size,...ys,...ends.map(a=>a.left),startX,startY].map(Math.round).join('/');
      if (layoutKey===key) return;
      layoutKey=key;
      cancel();
      core.style.left=cx+'px';
      core.style.top=cy+'px';
      core.style.width=size+'px';
      const p=point;
      // Nested Bézier strands narrow into the audio processor and fan out to each app.
      function ribbon(x,y,u,v,output) {
        const amp=Math.min(size*.54,Math.max(Math.abs(u-x),Math.abs(y-v))*.34);
        const route=k=>{
          const d=amp*k;
          if(stack) return 'C'+p(x+d,y+(v-y)*.58)+' '+p(u+d,v-(v-y)*.5)+' '+p(u,v);
          const tilt=Math.min(1,Math.abs(v-y)/(size*1.4));
          const spread=d*(1-tilt*.7);
          return 'C'+p(x+(u-x)*.78+d*tilt,y+spread)+' '+p(u-(u-x)*.27+d*tilt,v+spread)+' '+p(u,v);
        };
        const start='M'+p(x,y)+' ';
        let lines='';
        for(let i=-3;i<=3;i++) {
          const k=i/3;
          lines+='<path d="'+start+route(k)+'" stroke="var(--wire-'+(i<0?'a':'b')+')" stroke-width="'+(i===0?1.6:.85)+'" opacity="'+(i === 0 ? .9 : .55-.085*Math.abs(i))+'"/>';
        }
        const route0=start+route(0);
        lines+='<path class="signal-packet" pathLength="100" d="'+route0+'" style="animation-delay:'+(output?'-.98s':'0s')+'"/>';
        const end=p(output?u:x,output?v:y).split(',');
        lines+='<g transform="translate('+end.join(' ')+')"><circle r="6" fill="var(--wire-a)" opacity=".17"/><circle r="3.25" fill="var(--wire-b)" stroke="white" stroke-width="1.25"/></g>';
        return {lines, route:route(0)};
      }
      const sx=stack?x0:x0+side*5;
      const incoming=ribbon(sx,y0,cx,cy,false);
      let markup=incoming.lines;
      paths=ends.map((end,i)=>{
        const ex=stack ? x1+(i-(ends.length-1)/2)*Math.min(140,base.width*.35) : x1-side*2;
        const ey=stack?y1:ys[i];
        const outgoing=ribbon(cx,cy,ex,ey,true);
        markup+=outgoing.lines;
        // In the stacked meeting, name each branch before the two cards.
        if(stack && ends.length>1) {
          const logo=R1.BRAND_SVGS[i?'slack':'notion'];
          markup+='<g transform="translate('+ex+' '+(ey-10)+')"><circle r="12" fill="white" stroke="#ddd"/>'+
            logo.replace('<svg ', '<svg x="-8" y="-8" width="16" height="16" ')+'</g>';
        }
        const finalX=localX(rtl?end.right-6:end.left+6);
        return 'M'+p(startX,startY)+' L'+p(sx,y0)+' '+incoming.route+' '+outgoing.route+' Q'+p(ex,ys[i])+' '+p(finalX,ys[i]);
      });
      svg.innerHTML=markup;
    }

    function breathe(node,delay) {
      // Two soft peaks fit inside a cue, including the delayed arrival in each app.
      // Keep the text fully opaque and the box fixed while the fill and halo breathe.
      const rest={backgroundColor:'var(--tint)',boxShadow:'0 0 .5em rgb(var(--wire-rgb)/.14)'};
      const peak={backgroundColor:'var(--pulse-fill)',
        boxShadow:'0 0 .42em .1em rgb(var(--wire-rgb)/.43),0 0 1.12em .18em rgb(var(--wire-rgb)/.26)'};
      pulses.push(node.animate([
        {...rest,easing:'ease-in-out'},
        {...peak,offset:.44,easing:'ease-in-out'},
        rest
      ],{duration:1480,iterations:2,delay}));
    }
    function send() {
      if(reduce.matches || !paths.length) return;
      // A quote can include both a customer name and the quantity from a second speaker.
      const phrases=sourceBox.querySelectorAll('.trace-source[data-point="'+root.dataset.signal+'"]');
      if (phrases.length>1 && audio?.paused) phrases.forEach(node=>breathe(node,0));
      else breathe(source,0);
      fields.forEach((field,i)=>breathe(field,500+i*115));
      if(!CSS.supports('offset-path','path("M0 0L1 1")'))return;
      paths.forEach((d,i)=>{
        const packet=document.createElement('span');
        packet.className='signal-flight';
        packet.style.offsetPath='path("'+d+'")';
        link.append(packet);
        flights.push(packet);
        const move=packet.animate([
          {offsetDistance:'0%',opacity:0},{offsetDistance:'12%',opacity:1,offset:.15},
          {offsetDistance:'95%',opacity:1,offset:.93},{offsetDistance:'100%',opacity:0}
        ],{duration:780+i*115,easing:'cubic-bezier(.32,.05,.28,1)'});
        move.onfinish=()=>packet.remove();
      });
    }
    const resize = new ResizeObserver(draw);
    [root,sourceBox,...destinations].forEach(node=>resize.observe(node));
    return {
      guide,
      show(word,targets,n,animate=true) {
        cancel();
        source=word;
        fields=targets;
        root.dataset.signal=n;
        draw();
        if(animate)send();
      },
      sample(clip,audio) {
        if (reduce.matches || audio.paused) {
          core.classList.remove('sampling');
          return;
        }
        const wave=clip.waveform;
        const i=Math.floor(audio.currentTime/clip.duration*wave.length);
        core.classList.add('sampling');
        bars.forEach((bar,j)=>{
          const v=wave[clamp(i+j-3,0,wave.length-1)];
          bar.style.setProperty('--peak',clamp(v/16,.22,1.35));
        });
      },
      dispose() {
        clearTimeout(timer);
        events.abort();
        cancel();
        resize.disconnect();
        seen.disconnect();
        link.remove();
      }
    };
  }
  window.R1.signal=signal;
})();
