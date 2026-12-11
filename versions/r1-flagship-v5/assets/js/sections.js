(() => {
  const ASSET_BASE = (document.documentElement.dataset.assetBase || 'assets/').replace(/\/?$/, '/');
  const SET = (el, key) => { if (el && window.ruttaSet) window.ruttaSet(el, key); };

  /* 1. Hero & Bridge jump buttons -> Live Audio App Demo */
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

  /* 2. Physical Privacy MacBook-Mounted Cinema Stage (Muted / Ready / Active) */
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

  /* 3. Light-Surface 1:1 CAD Angle Switcher inside Privacy Card 1 */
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

  /* 4. Waitlist 3-Card Metallic Deck + Live 4-Finish Sync */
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

  /* 5. Specs opener, 3D opener & Privacy notice dialog */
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
