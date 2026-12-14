(() => {
  'use strict';
  const root = document.getElementById('waitlist');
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
    find('[data-wl-photo]').src = showcase.dataset.finishPrefix + finish + '.webp';
    tones.forEach(tone => tone.setAttribute('aria-pressed', String(tone === button)));
    copy(find('[data-wl-label]'), 'finish.' + finish, button.getAttribute('aria-label'));
  }
  tones.forEach(tone => tone.addEventListener('click', () => selectFinish(tone)));
  const finish = new URLSearchParams(location.search).get('finish');
  const selected = tones.find(t => t.dataset.wlTone === finish);
  if (selected) selectFinish(selected);
  document.addEventListener('ruttalang', () => {
    const translate = window.ruttaT;
    if (!translate) return;
    find('[data-deck-prev]').setAttribute('aria-label', translate('join.prev'));
    find('[data-deck-next]').setAttribute('aria-label', translate('join.next'));
    tones.forEach(tone => tone.setAttribute('aria-label', translate('finish.' + tone.dataset.wlTone)));
  });

  const dialog = find('.join-privacy');
  find('[data-open-privacy]').addEventListener('click', () => dialog.showModal());
  find('.join-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });

  // Preview only. Neither form persists input, creates a lead or makes a request.
  const form = find('[data-research-form]');
  const fields = form.elements;
  const survey = find('[data-survey-form]');
  const thanks = find('[data-research-thanks]');
  const status = thanks.querySelector('[role=status]');
  const error = find('[data-research-note]');
  const cases = all('[data-use-case]');
  const custom = find('[data-other-wrap]');
  const checked = el => el.checked;

  document.addEventListener('ruttalang', () => {
    find('.join-close').setAttribute('aria-label', window.ruttaT('join.close', 'Close'));
  });

  function clearError() {
    error.hidden = true;
    const invalidField = find('[aria-invalid]');
    invalidField?.removeAttribute('aria-invalid');
    invalidField?.removeAttribute('aria-describedby');
  }
  function invalid(input, key, fallback) {
    error.id = 'join-error';
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', error.id);
    copy(error, key, fallback);
    input.closest('.r1-wl-step').append(error);
    error.hidden = false;
    input.focus();
  }
  form.addEventListener('input', clearError);
  function updateScenarios() {
    const chosen = cases.filter(checked).map(item => item.dataset.useCase);
    fields.useCase.value = chosen.join(', ');
    custom.hidden = !chosen.includes('Others');
    fields.otherScenario.disabled = custom.hidden;
    fields.otherScenario.required = !custom.hidden;
  }
  cases.forEach(choice => choice.addEventListener('change', updateScenarios));
  updateScenarios();
  window.addEventListener('pageshow', updateScenarios);

  function focusPanel(panel) {
    panel.focus({ preventScroll:true });
    panel.scrollIntoView({ block:'center' });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearError();
    updateScenarios();
    if (!fields.email.validity.valid) return invalid(fields.email, 'err.email', 'Please enter a valid email address.');
    if (!cases.some(checked)) return invalid(cases[0], 'err.usecase', 'Please choose a scenario.');
    if (!custom.hidden && !fields.otherScenario.value.trim()) return invalid(fields.otherScenario, 'err.other', 'Please describe your scenario.');
    if (!fields.consent.checked) return invalid(fields.consent, 'err.consent', 'Please check the consent box.');
    form.hidden = true;
    thanks.hidden = false;
    survey.hidden = false;
    copy(status, 'join.preview', 'Form checked. Nothing was sent.');
    focusPanel(thanks);
  });
  survey.addEventListener('submit', event => {
    event.preventDefault();
    survey.hidden = true;
    copy(status, 'join.done', 'Preview complete. No application or survey was sent.');
    focusPanel(thanks);
  });
  find('[data-join-edit]').addEventListener('click', () => {
    thanks.hidden = true;
    form.hidden = false;
    focusPanel(fields.email);
  });
  all('button[type=submit]').forEach(button => button.disabled = false);
})();
