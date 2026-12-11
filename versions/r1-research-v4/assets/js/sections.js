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
    stage.querySelectorAll('[data-stage-go]').forEach(btn => {
      btn.addEventListener('click', () => select(btn.dataset.stageGo));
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
    let settleTimer = null;

    function syncArrows() {
      if (!prev || !next) return;
      const isRtl = getComputedStyle(track).direction === 'rtl';
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const pos = isRtl ? Math.abs(track.scrollLeft) : track.scrollLeft;
      prev.disabled = current <= 0 && pos <= 6;
      next.disabled = current >= cards.length - 1 && pos >= maxScroll - 6;
    }

    function alignCard(index, behavior = 'smooth') {
      const target = cards[index];
      if (!target) return;
      const isRtl = getComputedStyle(track).direction === 'rtl';
      if (isRtl) {
        target.scrollIntoView({ behavior, block: 'nearest', inline: 'center' });
        return;
      }
      const trackRect = track.getBoundingClientRect();
      const cardRect = target.getBoundingClientRect();
      const cardLeft = (cardRect.left - trackRect.left) + track.scrollLeft;
      const cardW = cardRect.width;
      const viewW = track.clientWidth;
      const maxScroll = Math.max(0, track.scrollWidth - viewW);
      let desired;
      if (index === 0) desired = 0;
      else if (index === cards.length - 1) desired = maxScroll;
      else {
        desired = cardLeft - Math.max(0, (viewW - cardW) / 2);
        desired = Math.min(Math.max(0, desired), maxScroll);
        if (cardLeft < desired) desired = cardLeft;
        if (cardLeft + cardW > desired + viewW) desired = cardLeft + cardW - viewW;
        desired = Math.min(Math.max(0, desired), maxScroll);
      }
      track.scrollTo({ left: desired, behavior });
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
      clearTimeout(settleTimer);
      if (shouldScroll) {
        const desktop = window.innerWidth > 940;
        const isRtl = getComputedStyle(track).direction === 'rtl';
        if (desktop && !isRtl) {
          const gap = parseFloat(getComputedStyle(track).gap) || 18;
          const collapsedW = 326;
          const openW = Math.min(700, window.innerWidth * 0.76);
          const padL = parseFloat(getComputedStyle(track).paddingLeft) || 2;
          const predLeft = padL + current * (collapsedW + gap);
          const predTotal = padL * 2 + (cards.length - 1) * collapsedW + openW + (cards.length - 1) * gap;
          const viewW = track.clientWidth;
          const predMax = Math.max(0, predTotal - viewW);
          let predDesired = current === 0 ? 0
            : current === cards.length - 1 ? predMax
            : predLeft - Math.max(0, (viewW - openW) / 2);
          predDesired = Math.min(Math.max(0, predDesired), predMax);
          track.scrollTo({ left: predDesired, behavior: 'smooth' });
        } else {
          requestAnimationFrame(() => alignCard(current, 'smooth'));
        }
        settleTimer = setTimeout(() => {
          alignCard(current, 'smooth');
          setTimeout(syncArrows, 220);
        }, 520);
      } else {
        settleTimer = setTimeout(syncArrows, 520);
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
    track.addEventListener('transitionend', e => {
      if (e.propertyName === 'flex-basis' && e.target === cards[current]) {
        alignCard(current, 'smooth');
        setTimeout(syncArrows, 220);
      }
    });
    track.addEventListener('scroll', syncArrows, { passive: true });
    window.addEventListener('resize', syncArrows, { passive: true });
    syncArrows();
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
    stage.querySelectorAll('[data-vis-assign]').forEach(btn => {
      btn.addEventListener('click', () => {
        const assigned = btn.classList.toggle('is-assigned');
        btn.setAttribute('aria-pressed', String(assigned));
        SET(btn, assigned ? 'vis.ui.w.assigned' : 'vis.ui.w.assign');
      });
    });
  });

  /* 3d. Waitlist Apple-style interactive stacked card deck + live 4-finish sync */
  document.querySelectorAll('[data-wl-showcase]').forEach(box => {
    const img = box.querySelector('[data-wl-photo]');
    const label = box.querySelector('[data-wl-label]');
    const swatches = [...box.querySelectorAll('[data-wl-tone]')];
    const prefix = box.dataset.finishPrefix || '/rutta-hardware/versions/r1-studio-v3/assets/media/hero-';
    const root = box.closest('.r1-wl-grid, .ct-stage') || document;
    const syncedLabel = root.querySelector('[data-wl-selected-finish]');
    const syncedDot = root.querySelector('[data-wl-selected-dot]');

    const cards = [...box.querySelectorAll('[data-deck-card]')];
    const tabs = [...box.querySelectorAll('[data-deck-tab]')];
    const prevBtn = box.querySelector('[data-deck-prev]');
    const nextBtn = box.querySelector('[data-deck-next]');
    let deckIdx = 0;

    function setDeck(index) {
      if (!cards.length) return;
      deckIdx = ((index % cards.length) + cards.length) % cards.length;
      cards.forEach((card, i) => {
        const rel = (i - deckIdx + cards.length) % cards.length;
        card.dataset.pos = String(rel);
        card.setAttribute('aria-hidden', String(rel !== 0));
      });
      tabs.forEach((tab, i) => tab.setAttribute('aria-selected', String(i === deckIdx)));
    }
    if (cards.length) {
      setDeck(0);
      cards.forEach((card, i) => {
        card.addEventListener('click', e => {
          if (e.target.closest('button')) return;
          if (i !== deckIdx) setDeck(i);
          else setDeck(deckIdx + 1);
        });
      });
      tabs.forEach((tab, i) => tab.addEventListener('click', () => setDeck(i)));
      prevBtn?.addEventListener('click', () => setDeck(deckIdx - 1));
      nextBtn?.addEventListener('click', () => setDeck(deckIdx + 1));
    }

    if (!img || !swatches.length) return;
    function applyTone(btn) {
      const tone = btn.dataset.wlTone;
      const url = prefix + tone + '.webp?v=studio-v7';
      img.src = url;
      box.dataset.finish = tone;
      if (syncedDot) syncedDot.dataset.tone = tone;
      swatches.forEach(s => s.setAttribute('aria-pressed', String(s === btn)));
      SET(label, 'finish.' + tone);
      if (syncedLabel) SET(syncedLabel, 'finish.' + tone);
      if (cards.length && deckIdx !== 0) setDeck(0);
    }
    swatches.forEach(btn => {
      const tone = btn.dataset.wlTone;
      const url = prefix + tone + '.webp?v=studio-v7';
      btn.addEventListener('pointerenter', () => { const i = new Image(); i.src = url; }, { once: true });
      btn.addEventListener('click', e => {
        e.stopPropagation();
        applyTone(btn);
      });
    });
    const finishFromUrl = new URLSearchParams(location.search).get('finish');
    const initialSwatch = finishFromUrl && swatches.find(s => s.dataset.wlTone === finishFromUrl);
    if (initialSwatch) applyTone(initialSwatch);
  });

  /* 4. Privacy status preview — pure transparent R1 hardware macro + volumetric studio state aura */
  const privacyPhoto = document.getElementById('privacy-photo');
  const privacyStage = document.querySelector('.r1-privacy-stage, .r4-mute-stage');
  const privacyCaption = document.getElementById('privacy-caption');
  const privacyButtons = [...document.querySelectorAll('.r1-privacy-states [data-pstate], .r4-mute-pills [data-pstate], .r4-mute-tabs [data-pstate]')];
  const privacySrc = {
    ready: '/rutta-hardware/versions/r1-studio-v3/assets/media/cad/active-710d528987-2000.webp',
    input: '/rutta-hardware/versions/r1-studio-v3/assets/media/cad/voice-bca24076e2-2000.webp',
    mute: '/rutta-hardware/versions/r1-studio-v3/assets/media/cad/mute-3a1fba67d2-2000.webp'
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
      btn.addEventListener('click', e => {
        e.stopPropagation();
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
    research: 'waitlist', why: 'compare', value: 'apps', story: 'apps', how: 'workflow', stories: 'apps',
    scenes: 'apps', scenarios: 'apps', notes: 'workflow', people: 'privacy', unboxing: 'hardware', journal: 'hardware', main: 'overview'
  };
  const followOldLink = () => {
    const target = document.getElementById(equivalents[location.hash.slice(1)]);
    if (target) target.scrollIntoView({ block: 'start' });
  };
  followOldLink();
  window.addEventListener('hashchange', followOldLink);
  /* 7. Studio v3 — Clickable privacy macro + Hero 1:1 CAD 4-angle switcher + mobile header + Hero Play CTA */
  if (privacyStage && privacyButtons.length) {
    privacyStage.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      const order = ['mute', 'ready', 'input'];
      const cur = privacyStage.dataset.pstate || 'mute';
      const next = order[(order.indexOf(cur) + 1) % order.length];
      const btn = privacyButtons.find(b => b.dataset.pstate === next);
      if (btn) btn.click();
    });
  }

  const cadStage = document.querySelector('[data-cad-stage]');
  if (cadStage) {
    const cadImg = document.getElementById('s3-cad-img');
    const cadVp = cadStage.querySelector('[data-cad-viewport]');
    const cadBtns = [...cadStage.querySelectorAll('[data-cad-angle]')];
    const cadMap = {
      openside: '/rutta-hardware/versions/r1-studio-v3/assets/media/cad/openside-2000.webp',
      overhead: '/rutta-hardware/versions/r1-studio-v3/assets/media/cad/overhead-2000.webp',
      portmacro: '/rutta-hardware/versions/r1-studio-v3/assets/media/cad/portmacro-2000.webp',
      closedside: '/rutta-hardware/versions/r1-studio-v3/assets/media/cad/closedside-2000.webp'
    };
    Object.values(cadMap).forEach(u => { const i = new Image(); i.src = u; });
    cadBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.cadAngle;
        if (!cadMap[key] || !cadImg) return;
        cadBtns.forEach(b => b.setAttribute('aria-selected', String(b === btn)));
        cadVp?.classList.add('is-swapping');
        if (cadVp) cadVp.dataset.angle = key;
        cadImg.src = cadMap[key];
        setTimeout(() => cadVp?.classList.remove('is-swapping'), 180);
      });
    });
  }

  const s3Header = document.querySelector('[data-s3-header]');
  const s3Toggle = document.querySelector('[data-s3-toggle]');
  if (s3Header && s3Toggle) {
    s3Toggle.addEventListener('click', () => {
      const open = s3Header.classList.toggle('is-open');
      s3Toggle.setAttribute('aria-expanded', String(open));
    });
    s3Header.querySelectorAll('.r1-s3-links a').forEach(a => {
      a.addEventListener('click', () => {
        s3Header.classList.remove('is-open');
        s3Toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.querySelectorAll('[data-hero-play-demo]').forEach(heroPlayBtn => {
    heroPlayBtn.addEventListener('click', () => {
      const target = document.getElementById('apps');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        if (typeof window.ruttaPlayCurrentDemo === 'function') window.ruttaPlayCurrentDemo();
      }, 360);
    });
  });

  document.querySelectorAll('[data-jump-app]').forEach(row => {
    row.addEventListener('click', () => {
      const id = row.dataset.jumpApp;
      if (id && typeof window.ruttaSelectApp === 'function') window.ruttaSelectApp(id);
      const target = document.getElementById('apps');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

})();
