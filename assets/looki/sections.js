(() => {
  const SET = (el, key) => { if (el && window.ruttaSet) window.ruttaSet(el, key); };

  /* 1. Tabbed workflow showcase */
  document.querySelectorAll('[data-stage]').forEach(stage => {
    const tabs = [...stage.querySelectorAll('[data-stage-tab]')];
    const panels = [...stage.querySelectorAll('[data-stage-panel]')];
    function select(name) {
      tabs.forEach(tab => {
        const active = tab.dataset.stageTab === name;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.stagePanel !== name; });
    }
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => select(tab.dataset.stageTab));
      tab.addEventListener('keydown', e => {
        const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length
          : e.key === 'ArrowLeft' ? (idx + tabs.length - 1) % tabs.length : -1;
        if (nextIdx < 0) return;
        e.preventDefault();
        tabs[nextIdx].click();
        tabs[nextIdx].focus();
      });
    });
  });

  /* 2. Kinetic 3-word principle strip */
  const detailButtons = [...document.querySelectorAll('[data-detail]')];
  const explainer = document.getElementById('detail-explainer');
  detailButtons.forEach(button => {
    button.addEventListener('click', () => {
      detailButtons.forEach(sibling => sibling.setAttribute('aria-pressed', String(sibling === button)));
      SET(explainer, 'detail.' + button.dataset.detail + '.body');
    });
  });

  /* 3. Horizontal expandable scenario rail */
  document.querySelectorAll('[data-story-rail]').forEach(rail => {
    const track = rail.querySelector('.r1-story-track');
    const cards = [...rail.querySelectorAll('.r1-story')];
    const prev = rail.querySelector('.r1-story-arrow--prev');
    const next = rail.querySelector('.r1-story-arrow--next');
    const dots = [...rail.querySelectorAll('.r1-story-dots button')];
    if (!track || !cards.length) return;

    let current = 0;

    function syncArrows() {
      if (!prev || !next) return;
      prev.disabled = track.scrollLeft <= 6;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 6;
    }

    function openCard(index, shouldScroll) {
      current = (index + cards.length) % cards.length;
      cards.forEach((card, i) => {
        const open = i === current;
        card.classList.toggle('is-open', open);
        const btn = card.querySelector('.r1-story-toggle');
        if (btn) btn.setAttribute('aria-expanded', String(open));
      });
      dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
      if (shouldScroll) {
        const target = cards[current];
        const gap = parseFloat(getComputedStyle(track).gap) || 18;
        const desktop = window.innerWidth > 940;
        const estLeft = desktop
          ? (current === cards.length - 1 ? track.scrollWidth + 420 : Math.max(0, current * (326 + gap) - 12))
          : Math.max(0, target.offsetLeft - 12);
        track.scrollTo({ left: estLeft, behavior: 'smooth' });
        setTimeout(() => {
          const settledLeft = current === cards.length - 1
            ? track.scrollWidth
            : Math.max(0, target.offsetLeft - 12);
          track.scrollTo({ left: settledLeft, behavior: 'smooth' });
          syncArrows();
        }, 500);
      } else {
        setTimeout(syncArrows, 500);
      }
    }

    cards.forEach((card, idx) => {
      const toggle = card.querySelector('.r1-story-toggle');
      card.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        if (!card.classList.contains('is-open')) openCard(idx, true);
      });
      toggle?.addEventListener('click', e => {
        e.stopPropagation();
        if (card.classList.contains('is-open')) openCard((idx + 1) % cards.length, true);
        else openCard(idx, true);
      });
    });

    prev?.addEventListener('click', () => openCard(Math.max(0, current - 1), true));
    next?.addEventListener('click', () => openCard(Math.min(cards.length - 1, current + 1), true));
    dots.forEach((dot, idx) => dot.addEventListener('click', () => openCard(idx, true)));
    track.addEventListener('scroll', syncArrows, { passive: true });
    window.addEventListener('resize', syncArrows, { passive: true });
    syncArrows();
  });

  /* 3b. Workflow interactive top stepper + wide 2-column spotlight */
  document.querySelectorAll('[data-wf-story]').forEach(story => {
    const tabs = [...story.querySelectorAll('[data-wf-tab]')];
    const panes = [...story.querySelectorAll('[data-wf-pane]')];
    const counter = story.querySelector('[data-wf-counter]');
    const prev = story.querySelector('[data-wf-prev]');
    const next = story.querySelector('[data-wf-next]');
    let cur = 0;
    const go = idx => {
      cur = (idx + tabs.length) % tabs.length;
      story.dataset.wfStory = String(cur);
      tabs.forEach((t, i) => {
        const active = i === cur;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panes.forEach((p, i) => { p.hidden = i !== cur; });
      if (counter) counter.textContent = `0${cur + 1} / 0${tabs.length}`;
    };
    tabs.forEach((t, idx) => {
      t.addEventListener('click', () => go(idx));
      t.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); tabs[(idx + 1) % tabs.length].focus(); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); tabs[(idx + tabs.length - 1) % tabs.length].focus(); }
      });
    });
    prev?.addEventListener('click', () => go(cur - 1));
    next?.addEventListener('click', () => go(cur + 1));
  });

  /* 3c. Long-term vision interactive split live workspace preview */
  document.querySelectorAll('[data-vision-stage]').forEach(stage => {
    const tabs = [...stage.querySelectorAll('[data-vis-tab]')];
    const panels = [...stage.querySelectorAll('[data-vis-panel]')];
    const select = idx => {
      stage.dataset.visionStage = String(idx);
      tabs.forEach((tab, i) => {
        const active = i === idx;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p, i) => { p.hidden = i !== idx; });
    };
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => select(idx));
      tab.addEventListener('mouseenter', () => { if (window.innerWidth > 940) select(idx); });
      tab.addEventListener('keydown', e => {
        const next = e.key === 'ArrowDown' ? (idx + 1) % tabs.length
          : e.key === 'ArrowUp' ? (idx + tabs.length - 1) % tabs.length : -1;
        if (next < 0) return;
        e.preventDefault();
        select(next);
        tabs[next].focus();
      });
    });
  });

  /* 4. Privacy status preview — pure transparent R1 hardware macro + volumetric studio state aura */
  const privacyPhoto = document.getElementById('privacy-photo');
  const privacyStage = document.querySelector('.r1-privacy-stage');
  const privacyCaption = document.getElementById('privacy-caption');
  const privacyButtons = [...document.querySelectorAll('[data-pstate]')];
  const privacySrc = {
    ready: 'assets/looki/privacy-r1-ready.webp?v=v9',
    input: 'assets/looki/privacy-r1-input.webp?v=v9',
    mute: 'assets/looki/privacy-r1-mute.webp?v=v9'
  };
  if (privacyPhoto && privacyButtons.length) {
    const warm = () => Object.values(privacySrc).forEach(src => { const i = new Image(); i.src = src; });
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { warm(); obs.disconnect(); }
      }, { rootMargin: '250px' });
      obs.observe(privacyPhoto);
    } else warm();

    privacyButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const state = btn.dataset.pstate;
        if (!privacySrc[state]) return;
        privacyButtons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        privacyPhoto.src = privacySrc[state];
        if (privacyStage) privacyStage.dataset.pstate = state;
        SET(privacyCaption, 'pv.cap.' + state);
      });
    });
  }

  /* 5. Privacy notice dialog, footer specs opener & closing 3D tab opener */
  document.querySelectorAll('[data-open-specs]').forEach(a => a.addEventListener('click', () => {
    const specs = document.getElementById('specs');
    if (specs) specs.open = true;
  }));
  document.querySelectorAll('[data-open-3d]').forEach(a => a.addEventListener('click', () => {
    const tab = document.getElementById('hw-tab-explore');
    if (tab) tab.click();
  }));
  const dialog = document.getElementById('privacy-dialog');
  if (dialog) {
    document.querySelectorAll('[data-open-privacy]').forEach(btn => btn.addEventListener('click', () => dialog.showModal()));
    document.querySelectorAll('[data-close-privacy]').forEach(btn => btn.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }

  /* 6. Legacy anchor aliases */
  const equivalents = {
    research: 'waitlist', why: 'value', story: 'scenarios', how: 'workflow', stories: 'scenarios',
    scenes: 'scenarios', notes: 'workflow', people: 'privacy', unboxing: 'hardware', journal: 'hardware', main: 'overview'
  };
  const followOldLink = () => {
    const target = document.getElementById(equivalents[location.hash.slice(1)]);
    if (target) target.scrollIntoView({ block: 'start' });
  };
  followOldLink();
  window.addEventListener('hashchange', followOldLink);
})();
