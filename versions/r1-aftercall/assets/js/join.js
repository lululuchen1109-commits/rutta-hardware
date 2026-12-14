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
