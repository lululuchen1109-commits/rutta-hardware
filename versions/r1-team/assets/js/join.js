(() => {
  'use strict';
  const root = document.getElementById('contact');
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
    requestId = null;
    const chip = find('.intent-finish');
    const swatch = getComputedStyle(button);
    ['--hi','--lo'].forEach(k => chip.style.setProperty(k,swatch.getPropertyValue(k)));
    copy(chip.querySelector('b'),'finish.'+finish,button.getAttribute('aria-label'));
    document.dispatchEvent(new CustomEvent('ruttafinish', {detail:finish}));
    find('[data-wl-photo]').src = showcase.dataset.finishPrefix + finish + '.webp';
    tones.forEach(tone => tone.setAttribute('aria-pressed', String(tone === button)));
    copy(find('[data-wl-label]'), 'finish.' + finish, button.getAttribute('aria-label'));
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



  const form = find('#lead-form');
  const submit = form.querySelector('[type=submit]');
  const email = form.elements.email;
  const error = find('#contact-error');
  const result = find('.contact-response');
  const status = find('#contact-status');
  const draft = find('.draft-actions');
  const draftText = find('#draft-text');
  const open = find('#open-draft');
  const copyButton = find('#copy-draft');
  const t = key => window.ruttaT('lead.' + key);
  const label = (element, key) => copy(element, 'lead.' + key, t(key));
  const local = ['127.0.0.1:4891','127.0.0.1:4892'].includes(location.host);
  // Static previews have no intake service. Let the visitor review and send the message.
  const endpoint = local ? '/__r1/contact' : form.dataset.endpoint;
  const hint = find('#contact-route');
  if (local) { label(hint,'local');  }
  else if (endpoint) hint.hidden = true;
  let requestId, copying;
  submit.disabled = false;

  selectFinish(selected || tones[0]);
  const extra = form.elements.otherScenario;
  function toggleOther() {
    extra.disabled = !find('[value="other"]').checked;
    find('#custom-case').hidden = extra.disabled;
  }
  find('[value="other"]').addEventListener('change', toggleOther);
  toggleOther();
  const privacy = find('[aria-controls="intent-privacy"]');
  privacy.onclick = () => {
    const note = find('#intent-privacy');
    note.hidden = !note.hidden;
    privacy.setAttribute('aria-expanded', String(!note.hidden));
  };
  let shareTimer;
  find('#share-form').onclick = async () => {
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set('lang',document.documentElement.lang);
    url.searchParams.set('finish',showcase.dataset.finish);
    url.hash='contact';
    try {
      await navigator.clipboard.writeText(url.href);
      label(find('#share-form span'),'shared');
      clearTimeout(shareTimer);
      shareTimer=setTimeout(()=>label(find('#share-form span'),'share'),2100);
    } catch {
      const address=find('#share-address');
      address.hidden=false;
      address.value=url.href;
      address.select();
    }
  };
  function details() {
    return {
      name:form.elements.name.value.trim(), teamSize:form.elements.teamSize.value,
      useCases:all('input[name=useCase]:checked').map(input=>input.value),
      otherScenario:extra.disabled ? '' : extra.value.trim(), finish:showcase.dataset.finish,
      notes:form.elements.notes.value.trim(), consent:form.elements.consent.checked
    };
  }
  function compose() {
    const lines = [t('greeting'), '', t('email') + '  ' + email.value.trim()];
    const data=details();
    if (data.name) lines.push(t('name')+'  '+data.name);
    lines.push(t('team')+'  '+data.teamSize, t('selected')+'  '+window.ruttaT('finish.'+data.finish));
    if (data.useCases.length) lines.push(t('cases'),data.useCases.map(t).join(' / '));
    if (data.otherScenario) lines.push(data.otherScenario);
    if (data.notes) lines.push('',data.notes);
    lines.push('',t('agree'));
    const body = lines.join('\r\n');
    draftText.value = body;
    open.href = 'mailto:bar@rutta.io?subject=' + encodeURIComponent(t('subject')) + '&body=' + encodeURIComponent(body);
  }
  document.addEventListener('ruttalang', () => {
    if (!draft.hidden) compose();
  });
  form.addEventListener('input', () => {
    requestId = null;
    error.hidden = true;
    email.removeAttribute('aria-invalid');
  });
  function report(key) {
    label(error,key);
    error.hidden = false;
  }
  function showResult(key) {
    form.hidden = true;
    result.hidden = false;
    label(status,key);
    status.focus();
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || form.hidden) return;
    error.hidden = true;
    if (!email.validity.valid || !/^[^\s@]{1,64}@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.setAttribute('aria-invalid','true');
      report('invalid');
      email.focus();
      return;
    }
    if (!form.elements.consent.checked) {
      report('mustAgree');
      form.elements.consent.focus();
      return;
    }
    if (!endpoint) {
      compose();
      draft.hidden = false;
      showResult('draft');
      if (open.href.length < 1900) open.click();
      else {
        open.href = 'mailto:bar@rutta.io?subject='+encodeURIComponent(t('subject'));
        draftText.hidden = false;
        draftText.select();
      }
      return;
    }
    requestId = requestId || crypto.randomUUID();
    const payload = {
      leadId:requestId, type:'contact', product:'Rutta Bar R1',
      email:email.value.trim(), ...details(), locale:document.documentElement.lang
    };
    const timer = new AbortController();
    const timeout = setTimeout(() => timer.abort(), 12000);
    for (const field of form.elements) field.disabled = true;
    label(submit.querySelector('span'),'sending');
    try {
      const res = await fetch(endpoint, {
        method:'POST', credentials:'omit', redirect:'error', signal:timer.signal,
        headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify(payload)
      });
      const receipt = await res.json();
      if (!res.ok || receipt.received !== true) throw new Error('Unconfirmed receipt');
      form.reset();
      toggleOther();
      requestId = null;
      showResult(local ? 'saved' : 'sent');
    } catch {
      report('error');
    } finally {
      clearTimeout(timeout);
      for (const field of form.elements) field.disabled = false;
      toggleOther();
      label(submit.querySelector('span'),'submit');
    }
  });
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draftText.value);
      label(copyButton,'copied');
      clearTimeout(copying);
      copying = setTimeout(() => label(copyButton,'copy'),2000);
    } catch {
      draftText.hidden = false;
      draftText.focus();
      draftText.select();
    }
  });
  find('#edit-contact').addEventListener('click', () => {
    result.hidden = draft.hidden = draftText.hidden = true;
    draftText.value = '';
    open.removeAttribute('href');
    form.hidden = false;
    email.focus();
  });
})();
