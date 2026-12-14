(() => {
  const set = (el, key) => window.ruttaSet(el, key);

  // The original photograph and grip are registered in 2400 × 1200 image space.
  const toggle = document.querySelector('#privacy .device-switch');
  if (!toggle) return;
  const status = document.querySelector('#privacy .privacy-status');
  const hint = toggle.querySelector('#device-label');
  let muted = true, drag, suppressClick = false;
  function slide(value) {
    muted = value;
    toggle.setAttribute('aria-pressed', String(muted));
    set(document.getElementById('privacy-title'), muted ? 'device.title' : 'device.live');
    set(hint, muted ? 'sw.unmute' : 'sw.mute');
    set(status, muted ? 'device.mute' : 'device.ready');
  }
  toggle.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    drag = {
      id: event.pointerId, start: event.clientX, initial: muted ? 0 : 1,
      travel: toggle.clientWidth * 224 / 2400
    };
    toggle.setPointerCapture(event.pointerId);
  });
  toggle.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const delta = event.clientX - drag.start;
    if (!suppressClick && Math.abs(delta) < 4) return;
    suppressClick = true;
    const progress = Math.max(0, Math.min(1, drag.initial + delta / drag.travel));
    toggle.style.setProperty('--throw', progress);
    toggle.classList.add('moving');
    if ((progress < .5) !== muted) slide(progress < .5);
  });
  toggle.addEventListener('lostpointercapture', () => {
    toggle.classList.remove('moving');
    toggle.style.removeProperty('--throw');
    drag = null;
  });
  toggle.addEventListener('click', event => {
    if (!suppressClick || !event.detail) slide(!muted);
  });
  toggle.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      slide(event.key === 'ArrowLeft');
    }
  });
})();
