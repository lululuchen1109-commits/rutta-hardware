/* Rutta Bar R1 · v6b Unified Interactive Controller
   - Dual-atmosphere 2-frame Hero (Dark Twilight <-> Warm Stone Editorial with adaptive topbar)
   - Official calibrated draggable physical orange mute switch
   - 5-angle 1:1 Industrial CAD macro inspector
   - Expandable horizontal story rail + 4-tab Living Team Sync
   - 4 Mac finishes & WebGL 3D workbench + Waitlist 3-card metallic deck */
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

  /* 2. Dual-Atmosphere 2-Frame Hero Switcher (Dark Cinema <-> Warm Stone Light) */
  const heroRoot = document.querySelector('[data-hero-carousel]');
  if (heroRoot) {
    const slides = [...heroRoot.querySelectorAll('[data-hero-slide]')];
    const dots = [...heroRoot.querySelectorAll('[data-hero-dot]')];
    const prevBtn = heroRoot.querySelector('[data-hero-prev]');
    const nextBtn = heroRoot.querySelector('[data-hero-next]');
    let heroIdx = 0;
    let userPaused = false;
    let hoverPaused = false;
    let timer = null;

    function goHero(index, manual = false) {
      if (!slides.length) return;
      heroIdx = ((index % slides.length) + slides.length) % slides.length;
      const activeSlide = slides[heroIdx];
      heroRoot.dataset.heroTheme = activeSlide.dataset.theme || 'dark';
      slides.forEach((slide, i) => {
        const on = i === heroIdx;
        slide.classList.toggle('is-active', on);
        slide.setAttribute('aria-hidden', String(!on));
      });
      dots.forEach((dot, i) => dot.setAttribute('aria-selected', String(i === heroIdx)));
      if (manual) {
        userPaused = true;
        clearInterval(timer);
      }
    }

    dots.forEach((dot, i) => dot.addEventListener('click', () => goHero(i, true)));
    prevBtn?.addEventListener('click', () => goHero(heroIdx - 1, true));
    nextBtn?.addEventListener('click', () => goHero(heroIdx + 1, true));
    heroRoot.addEventListener('mouseenter', () => { hoverPaused = true; });
    heroRoot.addEventListener('mouseleave', () => { hoverPaused = false; });
    heroRoot.addEventListener('focusin', () => { hoverPaused = true; });
    heroRoot.addEventListener('focusout', () => { hoverPaused = false; });

    let swipeX = null;
    heroRoot.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch') swipeX = e.clientX;
    });
    heroRoot.addEventListener('pointerup', e => {
      if (swipeX === null) return;
      const dx = e.clientX - swipeX;
      swipeX = null;
      if (Math.abs(dx) > 48) goHero(heroIdx + (dx < 0 ? 1 : -1), true);
    });

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(() => {
        if (!userPaused && !hoverPaused && !document.hidden) goHero(heroIdx + 1, false);
      }, 9000);
    }
    window.ruttaSetHeroSlide = idx => goHero(idx, true);
  }

  /* 3. Hero App Chips & Story-card Jump Buttons -> Live Audio App Demo */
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

  /* 4. Official Calibrated Draggable Physical Mute Switch (Screen 3 Stage) */
    const swSection = document.getElementById('switch');
  if (swSection) {
    const pvSection = document.getElementById('privacy');
    const pvTitle = pvSection?.querySelector('[data-switch-title]');
    const photo = swSection.querySelector('.rb-switch-still');
    const handle = swSection.querySelector('.rb-switch-handle');
    const callout = handle?.querySelector('.rb-switch-callout span');
    const badge = swSection.querySelector('[data-switch-badge]');
    const dbReadout = swSection.querySelector('[data-switch-db]');
    const reading = swSection.querySelector('.rb-switch-reading');
    const choices = [...swSection.querySelectorAll('[data-mode]')];
    const shot = swSection.querySelector('.rb-switch-shot');

    const source = mode => `${ASSET_BASE}media/switch-photo-${mode}.webp`;
    let beforeMute = 'ready';

    if (shot && handle) {
      const mechanism = document.createElement('span');
      mechanism.className = 'rb-switch-mechanism';
      mechanism.setAttribute('aria-hidden', 'true');
      ['track', 'knob'].forEach(part => {
        const image = new Image();
        image.alt = '';
        image.src = `${ASSET_BASE}media/switch-${part}.webp`;
        image.className = `rb-switch-${part}`;
        mechanism.append(image);
      });
      shot.insertBefore(mechanism, handle);
    }

    let drag = null;
    let suppressClick = false;

    function setSwitchMode(mode) {
      if (mode !== 'mute') beforeMute = mode;
      if (swSection.dataset.state === mode) return;
      swSection.dataset.state = mode;
      if (pvSection) pvSection.dataset.switchState = mode;
      if (photo) photo.src = source(mode);
      const muted = mode === 'mute';
      handle?.setAttribute('aria-checked', String(muted));
      SET(pvTitle, 'v6.pv.h2.' + mode);
      SET(callout, muted ? 'v6.sw.drag.muted' : 'v6.sw.drag.live');
      SET(badge, 'v6.sw.badge.' + mode);
      SET(dbReadout, 'v6.sw.db.' + mode);
      SET(reading, 'v5.pv.cap.' + mode);
      choices.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    }

    choices.forEach(b => b.addEventListener('click', () => setSwitchMode(b.dataset.mode)));
    handle?.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        setSwitchMode(e.key === 'ArrowLeft' ? 'mute' : beforeMute);
      }
    });
    handle?.addEventListener('click', e => {
      if (e.detail && suppressClick) return;
      setSwitchMode(swSection.dataset.state === 'mute' ? beforeMute : 'mute');
    });
    handle?.addEventListener('pointerdown', e => {
      if (e.button !== 0 || !e.isPrimary) return;
      suppressClick = false;
      drag = {
        id: e.pointerId,
        start: e.clientX,
        initial: swSection.dataset.state === 'mute' ? 0 : 1
      };
      handle.setPointerCapture(e.pointerId);
    });
    handle?.addEventListener('pointermove', e => {
      if (drag?.id !== e.pointerId || !shot) return;
      const distance = e.clientX - drag.start;
      if (!suppressClick && Math.abs(distance) < 4) return;
      const travel = Math.max(18, shot.offsetWidth * 0.040033);
      const fraction = Math.max(0, Math.min(1, drag.initial + distance / travel));
      shot.dataset.dragging = 'true';
      shot.style.setProperty('--sw-travel', String(fraction));
      suppressClick = true;
      setSwitchMode(fraction < 0.5 ? 'mute' : beforeMute);
    });
    handle?.addEventListener('lostpointercapture', () => {
      if (shot) delete shot.dataset.dragging;
      drag = null;
    });

    const warmSwitch = () => {
      ['ready', 'input'].forEach(m => { const i = new Image(); i.src = source(m); });
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { warmSwitch(); obs.disconnect(); }
      }, { rootMargin: '250px' });
      obs.observe(swSection);
    } else warmSwitch();
  }

  /* 5. Interactive 5-Angle 1:1 Industrial CAD Macro Switcher (Zero AI!) */
  const cadPhoto = document.getElementById('v6-cad-photo');
  const cadReadout = document.getElementById('v6-cad-readout');
  const cadBtns = [...document.querySelectorAll('[data-cad-angle]')];
  const cadMap = {
    mute: `${ASSET_BASE}media/cad/mute-3a1fba67d2-2000.webp`,
    closedside: `${ASSET_BASE}media/cad/closedside-2000.webp`,
    portmacro: `${ASSET_BASE}media/cad/portmacro-2000.webp`,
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

  /* 6. Horizontal Expandable Scenario Rail (326px / 700px right-peek) */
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

  /* 7. Interactive Team Sync Vision Stage */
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

  /* 8. Progressive Hardware Drawer + Craft Workbench (4 Finishes · 1:1 CAD · 3D · Specs) */
  const hwDrawer = document.querySelector('[data-hw-drawer]');
  const hwToggle = hwDrawer?.querySelector('[data-hw-toggle]');
  const hwBody = document.getElementById('v6-hw-drawer-body');
  const wb = document.querySelector('[data-workbench]');

  function setHardwareDrawer(open) {
    if (!hwToggle || !hwBody) return;
    hwToggle.setAttribute('aria-expanded', String(open));
    hwBody.hidden = !open;
    if (open) {
      setTimeout(() => window.dispatchEvent(new Event('resize')), 60);
    }
  }
  hwToggle?.addEventListener('click', () => {
    const next = hwToggle.getAttribute('aria-expanded') !== 'true';
    setHardwareDrawer(next);
  });

  if (wb) {
    const tabs = [...wb.querySelectorAll('[data-wb-tab]')];
    const panels = [...wb.querySelectorAll('[data-wb-panel]')];

    function openWorkbenchTab(name) {
      wb.dataset.wbActive = name;
      tabs.forEach(t => t.setAttribute('aria-selected', String(t.dataset.wbTab === name)));
      panels.forEach(p => { p.hidden = p.dataset.wbPanel !== name; });
      if (name === 'explore') {
        setTimeout(() => window.dispatchEvent(new Event('resize')), 80);
      }
    }
    tabs.forEach(t => t.addEventListener('click', () => openWorkbenchTab(t.dataset.wbTab)));
    window.ruttaOpenHardwareTab = openWorkbenchTab;
    window.ruttaOpenHardwareDrawer = tabName => {
      setHardwareDrawer(true);
      if (tabName) openWorkbenchTab(tabName);
      if (tabName === 'explore') document.getElementById('hw-tab-explore')?.click();
    };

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

  /* 8b. Interactive Dual-App Review Card ("One change. Two updates.") + Inline Whiteboard Clip */
  document.querySelectorAll('[data-dual-sync]').forEach(card => {
    const confirmBtn = card.querySelector('[data-dual-confirm]');
    const privateBtn = card.querySelector('[data-dual-private]');
    const undoBtn = card.querySelector('[data-dual-undo]');
    const stateBadge = card.querySelector('[data-dual-state-badge]');
    const tagNotion = card.querySelector('[data-dual-tag-notion]');
    const tagSlack = card.querySelector('[data-dual-tag-slack]');
    const foot = card.querySelector('[data-dual-foot]');

    function applyDualStatus(status) {
      card.dataset.status = status;
      const resolved = status !== 'pending';
      if (confirmBtn) confirmBtn.hidden = resolved;
      if (privateBtn) privateBtn.hidden = resolved;
      if (undoBtn) undoBtn.hidden = !resolved;
      SET(stateBadge, 'v6.dual.st.' + status);
      SET(tagNotion, 'v6.dual.n.' + status);
      SET(tagSlack, 'v6.dual.s.' + status);
      SET(foot, 'v6.dual.foot.' + status);
    }

    confirmBtn?.addEventListener('click', () => applyDualStatus('confirmed'));
    privateBtn?.addEventListener('click', () => applyDualStatus('private'));
    undoBtn?.addEventListener('click', () => applyDualStatus('pending'));

    const playBtn = card.querySelector('[data-mini-audio]');
    if (playBtn) {
      const ico = playBtn.querySelector('.v6-dual-play-ico');
      const timeEl = playBtn.querySelector('[data-mini-time]');
      const labelEl = playBtn.querySelector('[data-mini-label]');
      const clipId = playBtn.dataset.miniAudio || 'notion';
      let miniAudio = null;

      function fmtSec(s) {
        const sec = Math.max(0, Math.round(s || 0));
        return `0:${sec < 10 ? '0' : ''}${sec}`;
      }
      function stopMini() {
        if (miniAudio) {
          miniAudio.pause();
          miniAudio.currentTime = 0;
        }
        playBtn.classList.remove('is-playing');
        playBtn.setAttribute('aria-pressed', 'false');
        if (ico) ico.textContent = '▶';
        SET(labelEl, 'v6.dual.play');
        if (timeEl) timeEl.textContent = '0:10';
      }

      playBtn.addEventListener('click', () => {
        if (miniAudio && !miniAudio.paused) {
          stopMini();
          return;
        }
        const lang = (document.documentElement.lang || 'en').toLowerCase().startsWith('zh') ? 'zh' : 'en';
        const src = `${ASSET_BASE}audio/${clipId}-${lang}.mp3?v=v6i`;
        if (!miniAudio || !miniAudio.src.includes(`${clipId}-${lang}.mp3`)) {
          miniAudio?.pause();
          miniAudio = new Audio(src);
          miniAudio.addEventListener('timeupdate', () => {
            if (timeEl) timeEl.textContent = fmtSec(miniAudio.currentTime);
          });
          miniAudio.addEventListener('ended', stopMini);
        }
        miniAudio.play().then(() => {
          playBtn.classList.add('is-playing');
          playBtn.setAttribute('aria-pressed', 'true');
          if (ico) ico.textContent = '❚❚';
          SET(labelEl, 'v6.dual.playing');
        }).catch(() => {});
      });
      document.addEventListener('ruttalang', stopMini);
    }
  });

  /* 8c. Copy Waitlist Form Link Utility */
  document.querySelectorAll('[data-copy-form-link]').forEach(btn => {
    const label = btn.querySelector('span');
    let resetTimer = null;
    btn.addEventListener('click', async () => {
      const url = new URL(location.href);
      url.hash = '#waitlist';
      try {
        await navigator.clipboard.writeText(url.href);
      } catch {
        const tmp = document.createElement('input');
        tmp.value = url.href;
        document.body.append(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      btn.classList.add('is-copied');
      SET(label, 'v6.wl.copied');
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        btn.classList.remove('is-copied');
        SET(label, 'v6.wl.copy');
      }, 2200);
    });
  });

  /* 9. Waitlist 3-Card Metallic Deck + Live 4-Finish Sync */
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

  /* 10. Specs Opener, 3D Tab Opener & Privacy Dialog */
  document.querySelectorAll('[data-open-specs]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (typeof window.ruttaOpenHardwareDrawer === 'function') window.ruttaOpenHardwareDrawer('specs');
    document.getElementById('hardware')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  document.querySelectorAll('[data-open-3d]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    if (typeof window.ruttaOpenHardwareDrawer === 'function') window.ruttaOpenHardwareDrawer('explore');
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
