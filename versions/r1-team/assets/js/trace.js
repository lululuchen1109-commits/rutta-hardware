// One numbered pair per decision, shared by the landing page and the full examples.
(() => {
  const {isZh} = window.R1;
  const routes = {
    hubspot: ['HubSpot · Concern', 'HubSpot · Next step', 'HubSpot · 客户顾虑', 'HubSpot · 跟进计划'],
    gmail: ['Gmail · Draft', 'Calendar · Hold', 'Gmail · 报价草稿', '日历 · 预留时间'],
    claude: ['Claude · Opening', 'Claude · Examples', 'Claude · 开场', 'Claude · 案例'],
    notion: ['Notion · Date', 'Notion · Task', 'Notion · 发布日期', 'Notion · 待办'],
    slack: ['Slack · Launch date', 'Slack · Meeting', 'Slack · 上线日期', 'Slack · 取消同步会'],
    cursor: ['Cursor · Code', 'Linear · Issue', 'Cursor · 代码', 'Linear · 工单'],
    apple: ['Reminders', 'Apple Notes', '提醒事项', '备忘录']
  };
  // Approximate split within a single speaker's turn, in seconds from its start.
  const secondCue = {gmail:[3.3,2.6], apple:[3.1,2.6], slack:[2.45,2.0], cursor:[3.6,3.0]};
  const tag = (value, index) => routes[value][index + (isZh() ? 2 : 0)];
  function attach(root, id, clip) {
    const audio = root.querySelector('audio');
    const story = root.querySelector('.copy, .example-story');
    const screen = root.querySelector('.screen, #desktop');
    const fields = [...screen.querySelectorAll('[data-result]')];
    const phrases = [...story.querySelectorAll('.r1-ac-hl')];
    const path = document.createElement('div');
    path.className = 'trace-wire';
    path.setAttribute('aria-hidden','true');
    path.innerHTML = '<svg><path/><circle r="3"/><path/></svg><b>R1</b>';
    root.appendChild(path);
    const [curve,dot,arrow] = path.querySelector('svg').children;
    const ordered = n => fields.find(f => f.dataset.result === n);
    const buttons = phrases.map((phrase, i) => {
      const n = String(i === phrases.length - 1 ? 2 : 1);
      const field = ordered(n);
      field.id = 'field-' + id + '-' + n;
      const label = document.createElement('button');
      label.type = 'button';
      label.className = 'trace-source';
      label.dataset.point = n;
      label.textContent = phrase.textContent;
      label.setAttribute('aria-controls',field.id);
      label.setAttribute('aria-describedby',field.id);
      label.setAttribute('aria-label',phrase.textContent + ' → ' + tag(id, +n-1));
      label.title = tag(id,+n-1);
      phrase.replaceWith(label);
      return label;
    });

    // Route only through the space between columns so the mock UI stays legible.
    let current;
    function draw() {
      const base = root.getBoundingClientRect();
      const a = story.getBoundingClientRect(), b = screen.getBoundingClientRect();
      const left = b.left > a.right;
      const stacked = !left && b.right >= a.left;
      path.classList.toggle('stacked',stacked);
      if (stacked) {
        path.style.left = (b.left + b.width / 2 - base.left) + 'px';
        path.style.top = (a.bottom + b.top) / 2 - base.top + 'px';
        return;
      }
      path.style.removeProperty('left');
      path.style.removeProperty('top');
      const source = current.getBoundingClientRect();
      const target = ordered(current.dataset.point).getBoundingClientRect();
      const s = left ? 1 : -1;
      const x = (left ? a.right : a.left) - base.left + s*8;
      const x2 = (left ? b.left : b.right) - base.left - s*5;
      const cx = (x+x2)/2;
      const y = source.top + source.height/2 - base.top;
      const y2 = target.top + target.height/2 - base.top;
      const cy = (y+y2)/2;
      curve.setAttribute('d', 'M'+x+' '+y+' C'+cx+' '+y+' '+cx+' '+y+' '+cx+' '+cy+' S'+cx+' '+y2+' '+x2+' '+y2);
      dot.setAttribute('cx',x);
      dot.setAttribute('cy',y);
      arrow.setAttribute('d','M'+(x2-s*6)+' '+(y2-5)+' L'+x2+' '+y2+' l'+(-s*6)+' 5');
      path.style.setProperty('--x',cx+'px');
      path.style.setProperty('--y',cy+'px');
    }
    function select(button) {
      if (button === current) return;
      current = button;
      const n = button.dataset.point;
      path.dataset.point = n;
      buttons.forEach(b => b.setAttribute('aria-pressed',b.dataset.point === n));
      fields.forEach(field => field.classList.toggle('is-linked',field.dataset.result === n));
      draw();
    }
    for (const button of buttons) {
      button.addEventListener('pointerenter',e=>{ if (e.pointerType === 'mouse') select(button) });
      button.onfocus = () => select(button);
      button.onclick = () => {
        select(button);
        const field = ordered(button.dataset.point);
        const box = field.getBoundingClientRect();
        if (box.top < 70 || box.bottom > innerHeight - 110) {
          field.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        }
      };
    }
    let cue;
    function follow() {
      const turn = clip.turns[clip.turns.length-1];
      const offset = secondCue[id]?.[isZh()?1:0] || 0;
      const i = audio.currentTime >= turn.start + offset ? buttons.length-1 :
        (id === 'gmail' && audio.currentTime >= turn.start ? 1 : 0);
      if (cue !== i) select(buttons[i]);
      cue = i;
    }
    select(buttons[0]);
    const resume = () => { cue = null; follow(); };
    audio.addEventListener('play',resume);
    audio.addEventListener('seeked',resume);
    audio.addEventListener('timeupdate',follow);
    const observer = new ResizeObserver(draw);
    [root, screen, story].forEach(node=>observer.observe(node));
    return () => {
      observer.disconnect();
      path.remove();
      audio.removeEventListener('play',resume);
      audio.removeEventListener('seeked',resume);
      audio.removeEventListener('timeupdate',follow);
    };
  }
  window.R1.attachTrace = attach;
})();
