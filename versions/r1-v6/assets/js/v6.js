/* Rutta Bar R1 · v6 Unified Interactive Controller */
(() => {
  'use strict';

  const ASSET_BASE = (document.documentElement.dataset.assetBase || 'assets/').replace(/\/?$/, '/');
  const SET = (el, key) => { if (el && window.ruttaSet) window.ruttaSet(el, key); };

  /* 1. Mobile Navigation Drawer */
  const topbar = document.querySelector('[data-topbar]');
  const navToggle = topbar?.querySelector('.v6-nav-toggle');
  if (topbar && navToggle) {
    navToggle.addEventListener('click', () => {
      const open = topbar.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    topbar.querySelectorAll('.v6-nav a').forEach(a => {
      a.addEventListener('click', () => {
        topbar.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. Hero & Story-card Jump Buttons -> Live Audio App Demo */
  document.querySelectorAll('[data-jump-app]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const targetApp = btn.dataset.jumpApp || 'hubspot';
      const autoPlay = btn.dataset.autoplay === 'true';
      const targetEl = document.getElementById('apps') || document.getElementById('demo');
      if (typeof window.ruttaSelectApp === 'function') {
        window.ruttaSelectApp(targetApp, { autoPlay });
      }
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* 3. Horizontal Expandable Scenario Rail (326px / 700px right-peek) */
  document.querySelectorAll('[data-story-rail]').forEach(rail => {
    const track = rail.querySelector('.v6-story-track');
    const cards = [...rail.querySelectorAll('.v6-story')];
    const prev = rail.querySelector('.v6-story-arrow--prev');
    const next = rail.querySelector('.v6-story-arrow--next');
    const dots = [...rail.querySelectorAll('.v6-story-dots button')];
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
      }
      track.scrollTo({ left: desired, behavior });
    }

    function openCard(index, shouldScroll) {
      current = (index + cards.length) % cards.length;
      cards.forEach((card, i) => {
        const open = i === current;
        card.classList.toggle('is-open', open);
        const btn = card.querySelector('.v6-story-toggle');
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
      const toggle = card.querySelector('.v6-story-toggle');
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
    track.addEventListener('scroll', syncArrows, { passive: true });
    window.addEventListener('resize', syncArrows, { passive: true });
    syncArrows();
  });

  /* 4. Interactive Team Sync Vision Stage */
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
    });
    stage.querySelectorAll('[data-vis-assign]').forEach(btn => {
      btn.addEventListener('click', () => {
        const assigned = btn.classList.toggle('is-assigned');
        btn.setAttribute('aria-pressed', String(assigned));
        SET(btn, assigned ? 'vis.ui.w.assigned' : 'vis.ui.w.assign');
      });
    });
  });

  /* 5. Unified 3-Tab Dark-Obsidian Hardware Workbench (Physical Mute / Finishes / 3D View) */
  const wb = document.querySelector('[data-workbench]');
  if (wb) {
    const tabs = [...wb.querySelectorAll('[data-wb-tab]')];
    const panels = [...wb.querySelectorAll('[data-wb-panel]')];

    function openWorkbenchTab(name) {
      tabs.forEach(t => {
        const active = t.dataset.wbTab === name;
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach(p => {
        p.hidden = p.dataset.wbPanel !== name;
      });
    }
    tabs.forEach(t => t.addEventListener('click', () => openWorkbenchTab(t.dataset.wbTab)));
    window.ruttaOpenHardwareTab = openWorkbenchTab;

    /* 5a. Physical Mute State Switcher (Muted orange default!) */
    const pvPhoto = document.getElementById('privacy-photo');
    const pvStage = wb.querySelector('.v6-mute-stage');
    const pvCaption = document.getElementById('privacy-caption');
    const pvBtns = [...wb.querySelectorAll('[data-pstate]')].filter(el => el.tagName === 'BUTTON');
    const pvOrder = ['mute', 'ready', 'input'];
    const pvSrc = {
      mute: `${ASSET_BASE}media/privacy-r1-mute.webp`,
      ready: `${ASSET_BASE}media/privacy-r1-ready.webp`,
      input: `${ASSET_BASE}media/privacy-r1-input.webp`
    };
    function applyPrivacyState(state) {
      if (!pvSrc[state] || !pvPhoto) return;
      pvBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.pstate === state)));
      pvPhoto.src = pvSrc[state];
      if (pvStage) pvStage.dataset.pstate = state;
      SET(pvCaption, 'v5.pv.cap.' + state);
    }
    pvBtns.forEach(b => b.addEventListener('click', () => applyPrivacyState(b.dataset.pstate)));
    pvStage?.addEventListener('click', () => {
      const cur = pvStage.dataset.pstate || 'mute';
      applyPrivacyState(pvOrder[(pvOrder.indexOf(cur) + 1) % pvOrder.length]);
    });

    /* 5b. 4-Finish Anodized Aluminum Switcher */
    const finPhoto = document.getElementById('r1-finish-image');
    const finLabel = document.getElementById('r1-finish-name');
    const finBtns = [...wb.querySelectorAll('[data-tone]')];
    finBtns.forEach(btn => {
      const tone = btn.dataset.tone;
      const url = `${ASSET_BASE}media/hero-${tone}.webp`;
      btn.addEventListener('pointerenter', () => { const i = new Image(); i.src = url; }, { once: true });
      btn.addEventListener('click', () => {
        if (finPhoto) finPhoto.src = url;
        SET(finLabel, 'finish.' + tone);
        finBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });
  }

  /* 6. Interactive 1:1 Light-Surface CAD Angle Switcher + Live Readout */
  const cadPhoto = document.getElementById('v6-cad-photo');
  const cadReadout = document.getElementById('v6-cad-readout');
  const cadBtns = [...document.querySelectorAll('[data-cad-angle]')];
  const cadMap = {
    portmacro: `${ASSET_BASE}media/cad/portmacro-2000.webp`,
    closedside: `${ASSET_BASE}media/cad/closedside-2000.webp`,
    overhead: `${ASSET_BASE}media/cad/overhead-2000.webp`,
    acoustic: `${ASSET_BASE}media/cad/acoustic-2000.webp`
  };
  if (cadPhoto && cadBtns.length) {
    cadBtns.forEach(btn => {
      const angle = btn.dataset.cadAngle;
      btn.addEventListener('pointerenter', () => {
        if (cadMap[angle]) { const i = new Image(); i.src = cadMap[angle]; }
      }, { once: true });
      btn.addEventListener('click', () => {
        if (!cadMap[angle]) return;
        cadPhoto.src = cadMap[angle];
        cadPhoto.dataset.angle = angle;
        cadBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        SET(cadReadout, 'cad.cap.' + angle);
      });
    });
  }

  /* 7. Waitlist 3-Card Metallic Deck + Live 4-Finish Sync */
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
          setDeck(i !== deckIdx ? i : deckIdx + 1);
        });
      });
      tabs.forEach((tab, i) => tab.addEventListener('click', () => setDeck(i)));
      prevBtn?.addEventListener('click', () => setDeck(deckIdx - 1));
      nextBtn?.addEventListener('click', () => setDeck(deckIdx + 1));
    }

    if (!img || !swatches.length) return;
    function applyTone(btn) {
      const tone = btn.dataset.wlTone;
      img.src = prefix + tone + '.webp';
      box.dataset.finish = tone;
      if (syncedDot) syncedDot.dataset.tone = tone;
      swatches.forEach(s => s.setAttribute('aria-pressed', String(s === btn)));
      SET(label, 'finish.' + tone);
      if (syncedLabel) SET(syncedLabel, 'finish.' + tone);
      if (cards.length && deckIdx !== 0) setDeck(0);
    }
    swatches.forEach(btn => {
      const url = prefix + btn.dataset.wlTone + '.webp';
      btn.addEventListener('pointerenter', () => { const i = new Image(); i.src = url; }, { once: true });
      btn.addEventListener('click', e => { e.stopPropagation(); applyTone(btn); });
    });
    const finishFromUrl = new URLSearchParams(location.search).get('finish');
    const initialSwatch = finishFromUrl && swatches.find(s => s.dataset.wlTone === finishFromUrl);
    if (initialSwatch) applyTone(initialSwatch);
  });

  /* 8. Specs Opener, 3D Tab Opener & Privacy Dialog */
  document.querySelectorAll('[data-open-specs]').forEach(a => a.addEventListener('click', () => {
    const specs = document.getElementById('specs');
    if (specs) specs.open = true;
  }));
  document.querySelectorAll('[data-open-3d]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (typeof window.ruttaOpenHardwareTab === 'function') window.ruttaOpenHardwareTab('explore');
    document.getElementById('hw-tab-explore')?.click();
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
