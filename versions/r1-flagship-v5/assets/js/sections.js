(() => {
  const ASSET_BASE = (document.documentElement.dataset.assetBase || 'assets/').replace(/\/?$/, '/');
  const SET = (el, key) => { if (el && window.ruttaSet) window.ruttaSet(el, key); };

  /* 1. Horizontal expandable 4-card story gallery */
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
      prev.disabled = current <= 0;
      next.disabled = current >= cards.length - 1;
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
      syncArrows();
      if (shouldScroll && window.innerWidth <= 1080) {
        const target = cards[current];
        target?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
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
    syncArrows();
  });

  /* 2. Hero & Story-card jump buttons -> Live Audio App Demo */
  document.querySelectorAll('[data-jump-app]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      const targetApp = btn.dataset.jumpApp || 'hubspot';
      const autoPlay = btn.dataset.autoplay !== 'false';
      const appsSec = document.getElementById('apps');
      if (typeof window.ruttaSelectApp === 'function') {
        window.ruttaSelectApp(targetApp, { autoPlay });
      }
      if (appsSec) {
        appsSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* 3. Hero Slide 2 -> Physical Mute Switch tab shortcut */
  document.querySelectorAll('[data-open-hw]').forEach(link => {
    link.addEventListener('click', e => {
      const tabId = link.dataset.openHw;
      if (!tabId) return;
      e.preventDefault();
      if (typeof window.ruttaOpenHardwareTab === 'function') {
        window.ruttaOpenHardwareTab(tabId);
      }
      document.getElementById('hardware')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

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

  /* 5. Specs opener, 3D opener & Privacy notice modal */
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
