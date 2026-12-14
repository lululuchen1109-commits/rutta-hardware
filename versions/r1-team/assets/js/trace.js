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
    const signal = R1.signal(root, story, [screen]);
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
      // Keep punctuation with its phrase on narrow screens.
      const tail=phrase.nextSibling;
      const suffix=tail?.textContent.match(/^[.,?!，。！？、”]+/)?.[0];
      if (suffix) {
        const group=document.createElement('span');
        group.className='trace-phrase';
        group.append(label,suffix);
        tail.deleteData(0,suffix.length);
        phrase.replaceWith(group);
      } else phrase.replaceWith(label);
      return label;
    });

    let current;
    function select(button, replay=false) {
      if (button === current && !replay) return;
      const animate = !!current;
      current = button;
      const n = button.dataset.point;
      buttons.forEach(b => b.setAttribute('aria-pressed',b.dataset.point === n));
      fields.forEach(field => field.classList.toggle('is-linked',field.dataset.result === n));
      signal.show(button,[ordered(n)],n,animate);
    }
    for (const button of buttons) {
      button.addEventListener('pointerenter',e=>{ if (e.pointerType === 'mouse' && audio.paused) select(button,true) });
      button.onfocus = () => select(button);
      button.onclick = () => {
        select(button,true);
        const field = ordered(button.dataset.point);
        const box = field.getBoundingClientRect();
        if (box.top < 70 || box.bottom > innerHeight - 110) {
          field.scrollIntoView({block:'center', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
        }
      };
    }
    let cue;
    function follow(event) {
      signal.sample(clip,audio);
      const turn = clip.turns[clip.turns.length-1];
      const offset = secondCue[id]?.[isZh()?1:0] || 0;
      const i = audio.currentTime >= turn.start + offset ? buttons.length-1 :
        (id === 'gmail' && audio.currentTime >= turn.start ? 1 : 0);
      if (cue !== i || event?.type === 'seeked') select(buttons[i], true);
      cue = i;
    }
    select(buttons[0]);
    signal.guide(audio,n=>select(n===1 ? buttons[0] : buttons[buttons.length-1],true));
    const resume = () => { cue = null; follow(); };
    audio.addEventListener('play',resume);
    audio.addEventListener('seeked',resume);
    audio.addEventListener('timeupdate',follow);
    return () => {
      signal.dispose();
      audio.removeEventListener('play',resume);
      audio.removeEventListener('seeked',resume);
      audio.removeEventListener('timeupdate',follow);
    };
  }
  window.R1.attachTrace = attach;
})();
