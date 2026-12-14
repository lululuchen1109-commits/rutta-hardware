(() => {
  'use strict';
  const root = document.getElementById('contact');
  if (root) {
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
      if (!button) return;
      const finish = button.dataset.wlTone;
      showcase.dataset.finish = finish;
      find('[data-wl-photo]').src = showcase.dataset.finishPrefix + finish + '.webp';
      tones.forEach(tone => tone.setAttribute('aria-pressed', String(tone === button)));
      copy(find('[data-wl-label]'), 'finish.' + finish, button.getAttribute('aria-label'));
    }
    tones.forEach(tone => tone.addEventListener('click', () => selectFinish(tone)));
    const finish = new URLSearchParams(location.search).get('finish');
    const selected = tones.find(t => t.dataset.wlTone === finish);

    document.addEventListener('ruttalang', () => {
      const translate = window.ruttaT;
      if (!translate) return;
      find('[data-deck-prev]').setAttribute('aria-label', translate('join.prev'));
      find('[data-deck-next]').setAttribute('aria-label', translate('join.next'));
      tones.forEach(tone => tone.setAttribute('aria-label', translate('finish.' + tone.dataset.wlTone)));
    });
    selectFinish(selected || tones[0]);
  }
  const en = {
    "title": "Want to know more about R1?",
    "email": "Email",
    "submit": "Learn more",
    "privacy": "Only for this conversation. No marketing emails.",
    "invalid": "Enter a valid email address.",
    "error": "We couldn’t submit your details. Please try again.",
    "draft": "Once you send the draft, we’ll get back to you by email.",
    "open": "Open draft",
    "copy": "Copy message",
    "copied": "Copied",
    "edit": "Edit email",
    "subject": "A question about Rutta Bar R1",
    "greeting": "Hi, I’d like to learn more about Rutta Bar R1 and how our team could use it.",
    "sending": "Sending…",
    "saved": "Your email is saved only on this Mac. To get a reply, write to us directly.",
    "emailPh": "Enter your email",
    "dismiss": "Dismiss invitation",
    "invite": "Want to know more about R1?",
    "collapse": "Collapse email form",
    "thanks": "Thanks for your interest in R1!",
    "direct": "You can also email us at {email}.",
    "reassure": "We’ll only reply about R1. No marketing emails or repeated follow-ups."
  };
  const t = key => window.ruttaT('lead.' + key, en[key]);
  const contactEmail = 'bar@rutta.io';
  const local = /^127\.0\.0\.1:489[12]$/.test(location.host);
  const quick = document.createElement('aside');
  quick.id = 'quick-contact';
  quick.hidden = true;
  quick.innerHTML = `
    <div class="quick-header">
      <button type="button" class="quick-toggle" aria-expanded="false" aria-controls="quick-content">
        <img width="58" height="24" alt="" draggable="false">
        <span></span>
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 13 5.5-5.5 5.5 5.5"/></svg>
      </button>
      <button type="button" class="quick-close">
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m5 5 10 10M15 5 5 15"/></svg>
      </button>
    </div>
    <div id="quick-content" inert aria-hidden="true"><div class="quick-wrap">
      <form id="quick-form" class="lead-capture" method="dialog" novalidate>
        <div class="lead-control">
          <label class="lead-label" for="quick-email">Email</label>
          <input name="email" id="quick-email" type="email" required maxlength="254" autocomplete="email" inputmode="email"
                 enterkeyhint="go" autocapitalize="none" spellcheck="false" aria-describedby="quick-error quick-notice">
          <button type="submit" class="contact-primary"><span></span></button>
        </div>
        <p class="lead-error" id="quick-error" role="alert" hidden></p>
        <p class="lead-policy" id="quick-notice"></p>
      </form>
      <div class="contact-response" hidden>
        <p role="status" tabindex="-1"></p>
        <p class="contact-direct"></p>
        <div class="draft-actions" hidden>
          <a class="contact-primary"></a>
          <button type="button"></button>
        </div>
        <button type="button"></button>
        <p class="contact-reassure"></p>
      </div>
    </div></div>`;
  quick.querySelector('img').src = new URL('../media/hero-silver.webp',document.currentScript.src).href;
  document.body.append(quick);

  const panel = root?.querySelector('.contact-panel');
  const title = panel?.querySelector('#lead-title');
  const intro = panel?.querySelector('.contact-intro');
  const first = document.getElementById('overview');
  const switcher = quick.querySelector('.quick-toggle');
  const close = quick.querySelector('.quick-close');
  const content = quick.querySelector('#quick-content');
  const mobile = matchMedia('(max-width: 760px)');
  const viewport = window.visualViewport;
  let expanded = false, dismissed = false;
  function updateToggle() {
    const invitation = t(hasResponse() ? 'thanks' : 'invite');
    switcher.querySelector('span').textContent = invitation;
    switcher.setAttribute('aria-label', expanded ? t('collapse') : invitation);
    switcher.setAttribute('aria-expanded', String(expanded));
    close.setAttribute('aria-label',t('dismiss'));
    quick.classList.toggle('is-open',expanded);
    content.inert = !expanded;
    content.setAttribute('aria-hidden', String(!expanded));
  }
  function place() {
    if (!mobile.matches || dismissed) {
      quick.hidden = true;
      return;
    }
    const focused = quick.contains(document.activeElement);
    const top = first ? first.getBoundingClientRect().bottom > innerHeight * .23 : scrollY < innerHeight * .82;
    const reachedContact = panel && panel.getBoundingClientRect().top < innerHeight;
    const modal = document.querySelector('dialog[open], [aria-modal="true"]:not([hidden]), #burger[aria-expanded=true], .r1-locale-btn[aria-expanded=true]');
    const shouldHide = reachedContact || !!modal || (top && !(expanded && focused));
    if (shouldHide && expanded) {
      expanded = false;
      updateToggle();
    }
    quick.hidden = !!shouldHide;
    if (quick.hidden) return;
    const keyboard = focused && viewport ? Math.max(0, innerHeight - viewport.height - viewport.offsetTop) : 0;
    quick.style.bottom = keyboard + 'px';
    quick.style.setProperty('--visible-height', Math.floor(viewport?.height || innerHeight) + 'px');
  }
  function toggle(open) {
    expanded = open;
    updateToggle();
    if (!expanded) switcher.focus({preventScroll:true});
    else {
      const target = content.querySelector('form').hidden ? content.querySelector('[role=status]') : content.querySelector('input');
      target.focus({preventScroll:true});
      if (document.activeElement !== target) requestAnimationFrame(() => {
        if (expanded && !quick.hidden && document.activeElement === switcher) target.focus({preventScroll:true});
      });
    }
    place();
  }
  switcher.addEventListener('click',()=>toggle(!expanded));
  close.addEventListener('click',()=>{
    dismissed = true;
    quick.hidden = true;
  });
  quick.addEventListener('keydown', e=>{
    if (e.key === 'Escape' && expanded) toggle(false);
  });
  for (const target of [window,viewport]) {
    target?.addEventListener('scroll',place,{passive:true});
    target?.addEventListener('resize',place,{passive:true});
  }
  const observer = new MutationObserver(place);
  document.querySelectorAll('dialog,#burger,.r1-locale-btn,[aria-modal]').forEach(el =>
    observer.observe(el,{attributes:true,attributeFilter:['open','aria-expanded','aria-modal','hidden']}));
  if (panel) {
    new IntersectionObserver(place).observe(panel);
    document.querySelectorAll('a[href="#contact"]').forEach(link => {
      link.addEventListener('click', event => {
        if (!mobile.matches || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (location.hash !== '#contact') history.pushState(null,'','#contact');
        const target = panel.querySelector('form').hidden ? panel.querySelector('[role=status]') : panel.querySelector('input');
        target.focus({preventScroll:true});
        panel.scrollIntoView({behavior:'instant',block:'start'});
        place();
      });
    });
  }
  const forms = [panel,quick].filter(Boolean).map(container => {
    const form = container.querySelector('form');
    const result = container.querySelector('.contact-response');
    const link = document.createElement('a');
    link.href = 'mailto:' + contactEmail;
    link.textContent = contactEmail;
    link.dir = 'ltr';
    return {
      form, result,
      input:form.elements.email, button:form.querySelector('[type=submit]'), error:form.querySelector('.lead-error'),
      status:result.querySelector('[role=status]'), actions:result.querySelector('.draft-actions'),
      link, direct:result.querySelector('.contact-direct'), reassure:result.querySelector('.contact-reassure'),
      open:result.querySelector('.draft-actions a'), copy:result.querySelector('.draft-actions button'),
      edit:result.querySelector(':scope > button')
    };
  });
  let state = 'edit', address = '', copied = false, copyTimer;
  function message() {
    return t('greeting')+'\r\n\r\n'+t('email')+'  '+address;
  }
  function hasResponse() {
    return state === 'saved' || state === 'draft';
  }
  function render() {
    const done = hasResponse();
    if (panel) {
      const key = done ? 'thanks' : 'title';
      title.dataset.i18n = 'lead.' + key;
      title.textContent = t(key);
      intro.hidden = done;
    }
    updateToggle();
    quick.setAttribute('aria-label',t('submit'));
    quick.querySelector('#quick-notice').textContent = t('privacy');
    for (const entry of forms) {
      const {form,input,button,error,status,actions,open,copy,edit,result} = entry;
      form.hidden = done;
      result.hidden = !done;
      input.disabled = button.disabled = state === 'sending';
      input.placeholder = t('emailPh');
      form.querySelector('label').textContent = t('email');
      button.querySelector('span').textContent = t(state === 'sending' ? 'sending' : 'submit');
      error.hidden = state !== 'invalid' && state !== 'error';
      error.textContent = error.hidden ? '' : t(state);
      input.setAttribute('aria-invalid',String(state === 'invalid'));
      actions.hidden = state !== 'draft';
      status.textContent = done ? t(state) : '';
      if (done) {
        const [before, after] = (state === 'draft' ? t('direct') : '{email}').split('{email}');
        entry.direct.replaceChildren(before, entry.link, after);
        entry.reassure.textContent = t('reassure');
      }
      open.textContent = t('open');
      edit.textContent = t('edit');
      copy.textContent = t(copied ? 'copied' : 'copy');
      if (state === 'draft') {
        open.href = entry.link.href + '?subject='+encodeURIComponent(t('subject'))+'&body='+encodeURIComponent(message());
      } else open.removeAttribute('href');
    }
    place();
  }
  function change(value) {
    address = value;
    for (const {input} of forms) if (input.value !== address) input.value = address;
  }
  async function submit(entry) {
    if (entry.form.hidden || state === 'sending') return;
    const input = entry.input;
    change(input.value.trim());
    const left = address.split('@')[0];
    if (!input.validity.valid || !/^[^\s@]{1,64}@[^\s@]+\.[^\s@]+$/.test(address) || /(^\.|\.\.|\.$)/.test(left)) {
      state = 'invalid';
      render();
      input.focus({preventScroll:true});
      if (!quick.contains(input)) entry.error.scrollIntoView({block:'nearest',behavior:'instant'});
      return;
    }
    copied = false;
    if (!local) {
      state = 'draft';
      render();
      window.dispatchEvent(new Event('rutta:lead:draft'));
      entry.status.focus({preventScroll:true});
      entry.open.click();
      return;
    }
    state = 'sending';
    render();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(),12000);
    try {
      const response = await fetch('/__r1/contact',{
        method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal,
        headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({email:address})
      });
      if (!response.ok || (await response.json()).received !== true) throw new Error('No receipt');
      change('');
      state = 'saved';
      window.dispatchEvent(new Event('rutta:lead:submitted'));
    } catch {
      state = 'error';
    } finally {
      clearTimeout(timer);
      render();
      if (state === 'saved') entry.status.focus({preventScroll:true});
    }
  }
  for (const entry of forms) {
    entry.input.addEventListener('input', () => {
      change(entry.input.value);
      if (state !== 'edit') {
        state = 'edit';
        render();
      }
    });
    entry.form.addEventListener('submit', event => {
      event.preventDefault();
      submit(entry);
    });
    entry.edit.onclick = () => {
      state = 'edit';
      render();
      entry.input.focus({preventScroll:true});
    };
    entry.copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(message());
        copied = true;
        render();
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {copied=false; render();},2200);
      } catch {
        window.prompt(t('copy'),message());
      }
    };
  }
  document.addEventListener('ruttalang',render);
  render();
})();
