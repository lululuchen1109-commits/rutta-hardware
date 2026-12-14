(() => {
  'use strict';
  const root = document.getElementById('buy');
  if (!root) return;
  const find = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const copy = (element, key, fallback) => {
    element.dataset.i18n = key;
    element.textContent = window.ruttaT?.(key, fallback) ?? fallback;
  };

  // Keep the finish selector attached to the front card only.
  const showcase = find('[data-wl-showcase]');
  const cards = all('[data-deck-card]');
  const tabs = all('[data-deck-tab]');
  const tones = all('[data-wl-tone]');
  let active = 0;
  function showView(index) {
    active = (index + cards.length) % cards.length;
    cards.forEach((card,i) => {
      card.dataset.pos = (i - active + cards.length) % cards.length;
      card.setAttribute('aria-hidden', String(i !== active));
      tabs[i].setAttribute('aria-pressed', String(i === active));
    });
    tones.forEach(tone => tone.disabled = active !== 0);
  }
  const deck = find('.r1-wl-deck');
  let touchStart;
  deck.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  deck.addEventListener('touchend', event => {
    if (!touchStart) return;
    const current = event.changedTouches[0];
    const deltaX = current.clientX - touchStart.clientX;
    const deltaY = current.clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(deltaX) > Math.max(36, Math.abs(deltaY) * 1.25)) {
      const sign = document.dir === 'rtl' ? -1 : 1;
      showView(active - sign * Math.sign(deltaX));
    }
  }, {passive:true});
  cards.forEach((card, i) => card.addEventListener('click', event => {
    if (!event.target.closest('button')) showView(active === i ? i + 1 : i);
  }));
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => showView(i));
    tab.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const step = document.dir === 'rtl' ? -1 : 1;
      showView(i + (event.key === 'ArrowLeft' ? -step : step));
      tabs[active].focus();
    });
  });
  find('[data-deck-prev]').addEventListener('click', () => showView(active - 1));
  find('[data-deck-next]').addEventListener('click', () => showView(active + 1));
  function selectFinish(button) {
    const finish = button.dataset.wlTone;
    showcase.dataset.finish = finish;
    document.dispatchEvent(new CustomEvent('ruttafinish', {detail:finish}));
    find('[data-wl-photo]').src = showcase.dataset.finishPrefix + finish + '.webp';
    tones.forEach(tone => tone.setAttribute('aria-pressed', String(tone === button)));
    copy(find('[data-wl-label]'), 'finish.' + finish, button.getAttribute('aria-label'));
    refreshQuote();
  }
  tones.forEach(tone => tone.addEventListener('click', () => selectFinish(tone)));
  document.addEventListener('ruttafinish', event => {
    if (showcase.dataset.finish !== event.detail) selectFinish(tones.find(t => t.dataset.wlTone === event.detail));
  });
  const finish = new URLSearchParams(location.search).get('finish');
  const selected = tones.find(t => t.dataset.wlTone === finish);

  document.addEventListener('ruttalang', () => {
    const translate = window.ruttaT;
    if (!translate) return;
    find('[data-deck-prev]').setAttribute('aria-label', translate('join.prev'));
    find('[data-deck-next]').setAttribute('aria-label', translate('join.next'));
    tones.forEach(tone => tone.setAttribute('aria-label', translate('finish.' + tone.dataset.wlTone)));
  });

  // Compute the hardware and software charges separately. Only the visitor
  // can send a message, using the mail client of their choice.
  const unitPrice = 79;
  const seatPrice = 30;
  const devices = find('#devices');
  const people = find('#people');
  const mail = find('.sales-contact');
  const recipient = mail.href;
  const copyOrder = find('#copy-order');
  const copyLabel = copyOrder.querySelector('span');
  const order = find('#order-text');
  const error = find('#sale-error');
  const amount = n => '$' + n.toLocaleString('en-US');
  const text = key => window.ruttaT('buy.' + key);
  let resetTimer;

  function refreshQuote() {
    clearTimeout(resetTimer);
    copyLabel.textContent = text('copy');
    order.hidden = true;
    let valid = true;
    for (const input of [devices, people]) {
      const n = input.valueAsNumber;
      const ok = input.validity.valid && Number.isSafeInteger(n * unitPrice) && /^\d+$/.test(input.value);
      valid = valid && ok;
      input.setAttribute('aria-invalid', String(!ok));
      const minus = input.previousElementSibling;
      const plus = input.nextElementSibling;
      minus.disabled = !ok || n <= 1;
      minus.setAttribute('aria-label', text('minus') + ' ' + text(input.id));
      plus.setAttribute('aria-label', text('plus') + ' ' + text(input.id));
    }
    const hardware = valid ? amount(devices.valueAsNumber * unitPrice) : '—';
    const software = valid ? amount(people.valueAsNumber * seatPrice) : '—';
    find('#once').textContent = hardware;
    find('#monthly').textContent = software;
    copyOrder.disabled = !valid;
    error.hidden = valid;
    mail.setAttribute('aria-disabled', String(!valid));
    if (!valid) {
      order.value = '';
      mail.removeAttribute('href');
      return;
    }
    const body = [
      text('greeting'), '',
      window.ruttaT('finish.' + showcase.dataset.finish),
      text('devices') + ' × ' + devices.value,
      text('people') + ' × ' + people.value,
      text('once') + '  ' + hardware,
      text('monthly') + '  ' + software
    ].join('\r\n');
    order.value = body;
    mail.href = recipient + '?subject=' + encodeURIComponent(text('subject')) + '&body=' + encodeURIComponent(body);
  }

  for (const input of [devices, people]) {
    input.addEventListener('input', refreshQuote);
    input.parentElement.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => {
        input.value = Math.max(1, (Math.floor(input.valueAsNumber) || 0) + Number(button.dataset.step));
        refreshQuote();
      });
    });
  }
  copyOrder.addEventListener('click', async () => {
    const message = order.value;
    try {
      await navigator.clipboard.writeText(message);
      if (message !== order.value) return;
      copyLabel.textContent = text('copied');
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { copyLabel.textContent = text('copy'); }, 2200);
    } catch {
      order.hidden = false;
      order.focus();
      order.select();
    }
  });
  document.addEventListener('ruttalang', refreshQuote);
  if (selected) selectFinish(selected);
  else refreshQuote();
})();
