(() => {
  const root = document.getElementById('hardware');
  if (!root) return;
  const tabs = [...root.querySelectorAll('[role=tab]')];
  const byId = id => root.querySelector('#device-' + id);
  const media = 'assets/media/';
  const set = (el, key) => window.ruttaSet(el, key);

  function activate(tab) {
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute('aria-selected', selected);
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    }
    if (tab === byId('tab-explore')) loadModel();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', event => {
      const sign = document.dir === 'rtl' ? -1 : 1;
      const index = { ArrowLeft:i-sign, ArrowRight:i+sign, Home:0, End:tabs.length-1 }[event.key];
      if (index === undefined) return;
      event.preventDefault();
      const next = tabs[(index + tabs.length) % tabs.length];
      activate(next);
      next.focus();
    });
  });

  const toggle = root.querySelector('.device-switch');
  let mode = 'mute', live = 'ready';
  function choose(id, value) {
    const panel = byId(id);
    const image = panel.querySelector('img');
    const line = panel.querySelector('[aria-live]');
    panel.querySelectorAll('[data-choice][aria-pressed]').forEach(item => {
      item.setAttribute('aria-pressed', item.dataset.choice === value);
    });
    if (id === 'mute') {
      mode = value;
      const muted = mode === 'mute';
      if (!muted) live = mode;
      toggle.setAttribute('aria-checked', muted);
      set(byId('label'), muted ? 'sw.unmute' : 'sw.mute');
      image.src = media + 'privacy-r1-' + mode + '.webp';
      set(line, muted ? 'device.mute' : 'sw.read.' + mode);
    } else if (id === 'fit') {
      image.src = media + 'cad/' + value + '-2000.webp';
      set(line, 'cad.cap.' + value);
    } else if (id === 'finish') {
      image.src = media + 'hero-' + value + '.webp';
      set(line, 'finish.' + value);
    } else if (id === 'explore') {
      detail = value;
      set(line, value === 'ports' ? 'spec.mic.v' : 'ex.' + value);
      if (viewer) {
        viewer.setCamera(views[value]);
        viewer.setMuted(value === 'mute');
        if (value !== 'mute') viewer.setActivity(true);
      } else {
        image.src = media + (value === 'home' ? 'hero-silver' : 'explore-' + value) + '.webp';
      }
    }
  }
  root.querySelectorAll('[data-choice]').forEach(item => {
    item.addEventListener('click', () => choose(item.closest('.device-panel').id.slice(7), item.dataset.choice));
  });

  let start, dragged;
  toggle.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    start = event.clientX;
    dragged = false;
    toggle.setPointerCapture(event.pointerId);
  });
  toggle.addEventListener('pointermove', event => {
    if (start === undefined || !toggle.hasPointerCapture(event.pointerId)) return;
    const dx = event.clientX - start;
    if (Math.abs(dx) < 10) return;
    dragged = true;
    const next = dx < 0 ? 'mute' : live;
    if (next !== mode) choose('mute', next);
  });
  toggle.addEventListener('lostpointercapture', () => { start = undefined; });
  toggle.addEventListener('click', event => {
    if (!dragged || !event.detail) choose('mute', mode === 'mute' ? live : 'mute');
  });
  toggle.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      choose('mute', event.key === 'ArrowLeft' ? 'mute' : live);
    }
  });

  const figure = byId('explore');
  const canvas = figure.querySelector('canvas');
  const still = figure.querySelector('img');
  const views = {
    home: { angle:-0.50, pitch:0.51, magnification:1.27, target:[-2.2,16,0] },
    ports:{ angle:-0.78, pitch:0.24, magnification:1.65, target:[-4.2,7.8,0] },
    plug: { angle: 2.84, pitch:0.36, magnification:1.94, target:[6.50,26,0] },
    mute: { angle:-0.16, pitch:0.19, magnification:2.37, target:[-5.5,26,0] }
  };
  let requested = false, viewer, detail = 'home';
  function usePhotos() {
    viewer?.dispose();
    viewer = null;
    canvas.hidden = true;
    still.hidden = false;
    set(figure.querySelector('.device-copy p'), 'ex.introStill');
    choose('explore', detail);
  }
  function loadModel() {
    if (requested) return;
    requested = true;
    const script = document.createElement('script');
    script.src = 'assets/js/explore-viewer.js';
    script.onerror = usePhotos;
    script.onload = () => {
      try {
        still.hidden = true;
        canvas.hidden = false;
        viewer = window.RuttaViewer.mount(canvas, { transparent:true, inline:true });
        choose('explore', detail);
      } catch { usePhotos(); }
    };
    document.head.append(script);
  }
  canvas.addEventListener('ruttaviewererror', usePhotos);
  canvas.addEventListener('keydown', event => {
    if (event.key === 'Home') {
      event.preventDefault();
      event.stopImmediatePropagation();
      choose('explore','home');
    }
  },true);
  document.querySelectorAll('[data-open-3d]').forEach(el => el.addEventListener('click', () => activate(byId('tab-explore'))));
  document.querySelectorAll('a[href="#specs"]').forEach(el => el.addEventListener('click', () => { root.querySelector('details').open = true; }));
})();
