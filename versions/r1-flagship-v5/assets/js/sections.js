(() => {
  const ASSET_BASE = (document.documentElement.dataset.assetBase || 'assets/').replace(/\/?$/, '/');
  const SET = (el, key) => { if (el && window.ruttaSet) window.ruttaSet(el, key); };

  /* 1. Hero & Story-card jump buttons -> Live Audio App Demo */
  document.querySelectorAll('[data-jump-app]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const targetApp = btn.dataset.jumpApp || 'hubspot';
      const autoPlay = btn.dataset.autoplay === 'true';
      const appsSec = document.getElementById('apps');
      if (typeof window.ruttaSelectApp === 'function') {
        window.ruttaSelectApp(targetApp, { autoPlay });
      }
      appsSec?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* 2. Horizontal expandable scenario rail (live bar.rutta.io 326px / 700px right-peek) */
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
        if (e.target.closest('a, [data-jump-app]')) return;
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

  /* 3. Long-term vision interactive split live workspace preview */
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

  /* 4. Physical Privacy MacBook-Mounted Cinema Stage (Muted / Ready / Active) */
  const privacyPhoto = document.getElementById('privacy-photo');
  const privacyStage = document.querySelector('.r1-privacy-stage');
  const privacyCaption = document.getElementById('privacy-caption');
  const privacyButtons = [...document.querySelectorAll('.r1-privacy-states [data-pstate]')];
  const privacyOrder = ['mute', 'ready', 'input'];
  const privacySrc = {
    mute: `${ASSET_BASE}media/privacy-r1-mute.webp`,
    ready: `${ASSET_BASE}media/privacy-r1-ready.webp`,
    input: `${ASSET_BASE}media/privacy-r1-input.webp`
  };

  if (privacyPhoto && privacyButtons.length) {
    const warm = () => Object.values(privacySrc).forEach(src => { const i = new Image(); i.src = src; });
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { warm(); obs.disconnect(); }
      }, { rootMargin: '250px' });
      obs.observe(privacyPhoto);
    } else warm();

    function applyPrivacyState(state) {
      if (!privacySrc[state]) return;
      privacyButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pstate === state)));
      privacyPhoto.src = privacySrc[state];
      if (privacyStage) privacyStage.dataset.pstate = state;
      SET(privacyCaption, 'v5.pv.cap.' + state);
    }

    privacyButtons.forEach(btn => btn.addEventListener('click', () => applyPrivacyState(btn.dataset.pstate)));
    privacyStage?.addEventListener('click', () => {
      const cur = privacyStage.dataset.pstate || 'mute';
      const next = privacyOrder[(privacyOrder.indexOf(cur) + 1) % privacyOrder.length];
      applyPrivacyState(next);
    });
  }

  /* 5. Light-Surface 1:1 CAD Angle Switcher inside Privacy Card 1 */
  const cadPhoto = document.getElementById('r1-pv-cad-photo');
  const cadBtns = [...document.querySelectorAll('[data-pv-cad]')];
  const cadMap = {
    portmacro: `${ASSET_BASE}media/cad/portmacro-2000.webp`,
    closedside: `${ASSET_BASE}media/cad/closedside-2000.webp`,
    overhead: `${ASSET_BASE}media/cad/overhead-2000.webp`,
    acoustic: `${ASSET_BASE}media/cad/acoustic-2000.webp`
  };
  if (cadPhoto && cadBtns.length) {
    const warmCad = () => Object.values(cadMap).forEach(src => { const i = new Image(); i.src = src; });
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { warmCad(); obs.disconnect(); }
      }, { rootMargin: '250px' });
      obs.observe(cadPhoto);
    } else warmCad();

    cadBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const angle = btn.dataset.pvCad;
        if (!cadMap[angle]) return;
        cadPhoto.src = cadMap[angle];
        cadPhoto.dataset.angle = angle;
        cadBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });
  }

  /* 6. Waitlist 3-Card Metallic Deck + Live 4-Finish Sync */
  document.querySelectorAll('[data-wl-showcase]').forEach(box => {
    const img = box.querySelector('[data-wl-photo]');
    const label = box.querySelector('[data-wl-label]');
    const swatches = [...box.querySelectorAll('[data-wl-tone]')];
    const prefix = box.dataset.finishPrefix || `${ASSET_BASE}media/hero-`;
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
      const url = prefix + tone + '.webp';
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
      const url = prefix + tone + '.webp';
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

  /* 7. Specs opener, 3D opener & Privacy notice dialog */
  document.querySelectorAll('[data-open-specs]').forEach(a => a.addEventListener('click', () => {
    const specs = document.getElementById('specs');
    if (specs) specs.open = true;
  }));
  document.querySelectorAll('[data-open-3d]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (typeof window.ruttaOpenHardwareTab === 'function') {
      window.ruttaOpenHardwareTab('explore');
    }
    document.getElementById('hardware')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
})();
