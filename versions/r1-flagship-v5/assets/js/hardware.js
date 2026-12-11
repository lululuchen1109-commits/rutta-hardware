(() => {
  const ASSET_BASE = (document.documentElement.dataset.assetBase || 'assets/').replace(/\/?$/, '/');
  const hardware = document.querySelector('.r1-hardware');
  if (!hardware) return;

  const tabs = [...hardware.querySelectorAll('.r1-hw-tabs a')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls'))).filter(Boolean);

  function displayPanel(id) {
    panels.forEach((panel, i) => {
      const active = panel.id === id;
      panel.hidden = !active;
      tabs[i].tabIndex = active ? 0 : -1;
      tabs[i].setAttribute('aria-selected', String(active));
    });
  }

  function handleAnchor(shouldScroll) {
    const id = location.hash.slice(1);
    if (panels.some(panel => panel.id === id)) {
      displayPanel(id);
      if (shouldScroll) {
        hardware.querySelector('.r1-hw-workbench')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
      }
    } else if (id === 'specs') {
      const sp = hardware.querySelector('#specs');
      if (sp) sp.open = true;
    }
  }

  if (panels.length) displayPanel(panels[0].id);
  handleAnchor(false);
  window.addEventListener('hashchange', () => handleAnchor(true));

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const id = panels[i].id;
      displayPanel(id);
      history.replaceState(history.state, '', '#' + id);
    });
    tab.addEventListener('keydown', event => {
      const keys = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      const next = tabs[keys[event.key]];
      next.click();
      next.focus();
    });
  });

  /* 1:1 Studio CAD angle switcher inside #fit-cad panel */
  const cadImg = hardware.querySelector('#r1-cad-image');
  const cadCap = hardware.querySelector('#r1-cad-caption');
  const cadBtns = [...hardware.querySelectorAll('[data-cad-angle]')];
  const cadMap = {
    portmacro: `${ASSET_BASE}media/cad/portmacro-2000.webp`,
    closedside: `${ASSET_BASE}media/cad/closedside-2000.webp`,
    overhead: `${ASSET_BASE}media/cad/overhead-2000.webp`,
    acoustic: `${ASSET_BASE}media/cad/acoustic-2000.webp`
  };
  if (cadImg && cadBtns.length) {
    const warmCad = () => Object.values(cadMap).forEach(url => { const i = new Image(); i.src = url; });
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) { warmCad(); obs.disconnect(); }
      }, { rootMargin: '250px' });
      obs.observe(hardware);
    } else warmCad();

    cadBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const angle = btn.dataset.cadAngle;
        if (!cadMap[angle]) return;
        cadImg.src = cadMap[angle];
        cadImg.dataset.angle = angle;
        cadBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        if (cadCap && window.ruttaSet) window.ruttaSet(cadCap, 'cad.cap.' + angle);
      });
    });
  }

  /* 4-Finish anodized aluminum switcher */
  const finishes = [...hardware.querySelectorAll('[data-tone]')];
  const photo = hardware.querySelector('#r1-finish-image');
  const label = hardware.querySelector('#r1-finish-name');
  const loaded = new Map();
  function preload(url) {
    if (!loaded.has(url)) {
      const img = new Image();
      img.src = url;
      loaded.set(url, img.decode().then(() => url).catch(err => { loaded.delete(url); throw err; }));
    }
    return loaded.get(url);
  }
  let change = 0;
  finishes.forEach(button => {
    const color = button.dataset.tone;
    const url = `${ASSET_BASE}media/hero-${color}.webp`;
    button.addEventListener('pointerenter', () => preload(url).catch(() => {}), { once: true });
    button.addEventListener('click', async () => {
      const request = ++change;
      try {
        await preload(url);
        if (request !== change) return;
        photo.src = url;
        const name = button.getAttribute('aria-label');
        photo.alt = 'R1 in ' + name + ', viewed from its outer face.';
        if (window.ruttaSet) window.ruttaSet(label, 'finish.' + color);
        else label.textContent = 'R1 · ' + name;
        hardware.querySelector('#finish').dataset.finish = color;
        finishes.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      } catch {
        if (request === change) label.textContent = 'Finish unavailable. Try again.';
      }
    });
  });

  window.ruttaOpenHardwareTab = id => {
    const tab = hardware.querySelector(`.r1-hw-tabs a[aria-controls="${id}"]`);
    if (tab) tab.click();
  };
})();
