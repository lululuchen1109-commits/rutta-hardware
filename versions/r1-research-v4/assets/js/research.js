(() => {
  const SET = (el, key) => { if (!el) return; if (window.ruttaSet) window.ruttaSet(el, key); else el.textContent = key; };

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }
  };
  const params = new URLSearchParams(location.search);

  /* Analytics hook for GA4 / GTM / Plausible */
  window.dataLayer = window.dataLayer || [];
  const track = (event, props = {}) => {
    window.dataLayer.push({ event, ...props });
    if (typeof window.plausible === 'function') window.plausible(event, { props });
  };
  window.ruttaTrack = track;

  /* First-touch / cross-page UTM, ref & referral attribution */
  const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'ref'];
  if (!window.ruttaBarLeads && !store.get('rutta-attribution') && utmKeys.some(k => params.has(k))) {
    const data = { landing: location.pathname, at: new Date().toISOString(), referrer: document.referrer || '' };
    utmKeys.forEach(k => { if (params.has(k)) data[k] = params.get(k); });
    store.set('rutta-attribution', data);
  }
  const attribution = () => window.ruttaBarLeads
    ? window.ruttaBarLeads.getAttribution()
    : store.get('rutta-attribution', { referrer: document.referrer || '' });

  /* Hero headline A/B test: ?h=a|b|c, or ?ab=1 for sticky random */
  const variants = ['a', 'b', 'c'];
  const requested = params.get('h');
  let variant = variants.includes(requested) ? requested : 'a';
  if (variants.includes(requested)) store.set('rutta-headline', requested);
  else if (params.get('ab') === '1') {
    variant = store.get('rutta-headline') || variants[Math.floor(Math.random() * variants.length)];
    store.set('rutta-headline', variant);
  }
  const h1 = document.querySelector('[data-headline]');
  if (h1) {
    SET(h1, 'hero.h1.' + variant);
    document.documentElement.dataset.headlineVariant = variant;
  }
  track('headline_view', { variant });

  document.querySelectorAll('[data-track]').forEach(el => {
    el.addEventListener('click', () => track('cta_click', { cta: el.dataset.track, variant }));
  });

  document.querySelectorAll('[data-research-form]').forEach(form => {
    const card = form.closest('.r1-research-card');
    const choices = [...form.querySelectorAll('[data-use-case]')];
    const useCase = form.elements.useCase;
    const otherWrap = form.querySelector('[data-other-wrap]');
    const otherInput = form.elements.otherScenario;
    const email = form.elements.email;
    const consent = form.elements.consent;
    const note = form.querySelector('[data-research-note]');
    const submitBtn = form.querySelector('.r1-research-submit');
    const thanks = card?.querySelector('[data-research-thanks]');
    const thanksStatus = card?.querySelector('[data-thanks-status]');
    const surveyForm = card?.querySelector('[data-survey-form]');
    const shareBtn = card?.querySelector('[data-share-copy]');
    const getEndpoint = () => window.ruttaBarLeads
      ? window.ruttaBarLeads.resolveEndpoint(form.dataset.endpoint)
      : (form.dataset.endpoint || '').trim();
    const createLeadId = () => window.ruttaBarLeads
      ? window.ruttaBarLeads.createLeadId()
      : (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : 'lead-' + Date.now().toString(36));
    let pendingLeadId = '';
    let lastSignup = null;

    function setNote(key, tone) {
      if (!note) return;
      SET(note, key);
      if (tone) note.dataset.tone = tone; else delete note.dataset.tone;
    }

    async function sendPayload(payload) {
      if (window.ruttaBarLeads) {
        const result = await window.ruttaBarLeads.submit(payload, {
          endpoint: form.dataset.endpoint,
          storage: 'localStorage',
          storageKey: 'rutta-waitlist-r1',
          mode: 'append'
        });
        return result.mode;
      }
      const endpoint = getEndpoint();
      if (endpoint) {
        let res;
        try {
          res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
          });
        } catch {
          const err = new Error('Network error');
          err.submissionMode = 'remote';
          err.failureStage = 'network';
          err.failureReason = 'request_failed';
          err.errorCode = 'network_error';
          err.retryable = true;
          throw err;
        }
        if (!res.ok) {
          const err = new Error('Request failed');
          err.submissionMode = 'remote';
          err.failureStage = 'remote_http';
          err.failureReason = 'http_error';
          err.errorCode = 'http_' + res.status;
          err.httpStatus = res.status;
          err.retryable = res.status === 429 || res.status >= 500;
          throw err;
        }
        return 'remote';
      }
      try {
        const list = store.get('rutta-waitlist-r1', []);
        list.push(payload);
        localStorage.setItem('rutta-waitlist-r1', JSON.stringify(list));
      } catch {
        const err = new Error('Storage failed');
        err.submissionMode = 'local';
        err.failureStage = 'storage';
        err.failureReason = 'storage_write_failed';
        err.errorCode = 'storage_error';
        err.retryable = true;
        throw err;
      }
      return 'local';
    }

    let started = false;
    let submitted = false;
    form.addEventListener('focusin', () => {
      if (!started) {
        started = true;
        track('waitlist_start', { variant });
        window.ruttaBarAnalytics?.track('waitlist_started');
      }
    });

    function getSelectedUseCases() {
      return choices.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.useCase);
    }

    choices.forEach(choice => choice.addEventListener('click', () => {
      const next = choice.getAttribute('aria-pressed') !== 'true';
      choice.setAttribute('aria-pressed', String(next));
      const selected = getSelectedUseCases();
      useCase.value = selected.join(', ');
      const hasOther = selected.includes('Others');
      if (otherWrap) {
        otherWrap.hidden = !hasOther;
        if (choice.dataset.useCase === 'Others' && hasOther && otherInput) otherInput.focus();
      }
      setNote('note.default');
    }));

    const teamPills = [...form.querySelectorAll('[data-team-pill]')];
    if (teamPills.length && form.elements.teamSize) {
      const initialPill = teamPills.find(p => p.getAttribute('aria-pressed') === 'true')
        || teamPills.find(p => p.dataset.teamPill === '3-15')
        || teamPills[0];
      if (initialPill) {
        teamPills.forEach(p => p.setAttribute('aria-pressed', String(p === initialPill)));
        form.elements.teamSize.value = initialPill.dataset.teamPill;
      }
      teamPills.forEach(pill => pill.addEventListener('click', () => {
        teamPills.forEach(p => p.setAttribute('aria-pressed', String(p === pill)));
        form.elements.teamSize.value = pill.dataset.teamPill;
      }));
    }

    function reportValidationFailure(reason) {
      window.ruttaBarAnalytics?.track('waitlist_failed', {
        failure_stage: 'validation',
        failure_reason: reason,
        error_code: reason,
        retryable: true
      });
    }

    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (submitted || submitBtn.disabled) return;
      const selected = getSelectedUseCases();
      const allowOptionalUc = form.dataset.allowOptionalUsecase === '1';
      const effectiveSelected = selected.length ? selected : (allowOptionalUc ? ['Early access'] : []);
      useCase.value = effectiveSelected.join(', ');
      if (!email.value.trim() || !email.checkValidity()) { setNote('err.email', 'error'); reportValidationFailure('invalid_email'); email.focus(); return; }
      if (!effectiveSelected.length) { setNote('err.usecase', 'error'); reportValidationFailure('missing_use_case'); choices[0]?.focus(); return; }
      if (effectiveSelected.includes('Others') && otherInput && !otherInput.value.trim()) { setNote('err.other', 'error'); reportValidationFailure('missing_other_scenario'); otherInput.focus(); return; }
      if (!consent.checked) { setNote('err.consent', 'error'); reportValidationFailure('missing_consent'); consent.focus(); return; }

      const notesVal = (form.elements.notes?.value || '').trim();
      const otherVal = effectiveSelected.includes('Others') ? (otherInput?.value || '').trim() : '';
      const formattedUseCases = effectiveSelected.map(item => (item === 'Others' && otherVal ? 'Others: ' + otherVal : item));
      const regionInfo = window.ruttaRegionInfo ? window.ruttaRegionInfo() : { locale: 'en', timeZone: '', browserLocale: '' };
      const showcase = form.closest('.r1-wl-grid, .ct-stage')?.querySelector('[data-wl-showcase]') || document.querySelector('[data-wl-showcase]');
      const activeFinish = showcase?.dataset.finish || '';
      if (!pendingLeadId) pendingLeadId = createLeadId();
      lastSignup = {
        leadId: pendingLeadId,
        type: 'waitlist',
        model: 'R1',
        email: email.value.trim(),
        useCase: formattedUseCases.join('; '),
        useCases: formattedUseCases,
        otherScenario: otherVal,
        name: (form.elements.name?.value || '').trim(),
        teamSize: form.elements.teamSize?.value || '',
        finish: activeFinish,
        notesText: notesVal,
        notesHtml: notesVal,
        consent: true,
        locale: regionInfo.locale,
        browserLocale: regionInfo.browserLocale,
        timeZone: regionInfo.timeZone,
        headline: variant,
        page: location.pathname.replace(/\/?$/, '/'),
        savedAt: new Date().toISOString(),
        ...attribution()
      };

      submitBtn.disabled = true;
      const startedAt = Date.now();
      try {
        const mode = await sendPayload(lastSignup);
        submitted = true;
        window.ruttaBarAnalytics?.track('waitlist_submitted', {
          submission_mode: mode,
          team_size: lastSignup.teamSize,
          finish: lastSignup.finish,
          use_cases: selected
        });
        track('waitlist_submit', { variant, useCase: useCase.value, teamSize: lastSignup.teamSize, locale: regionInfo.locale });
        form.hidden = true;
        if (thanks) {
          SET(thanksStatus, mode === 'remote' ? 'th.remote' : 'th.local');
          thanks.hidden = false;
          thanks.focus();
        }
      } catch (err) {
        window.ruttaBarAnalytics?.track('waitlist_failed', {
          submission_mode: err?.submissionMode || (getEndpoint() ? 'remote' : 'local'),
          failure_stage: err?.failureStage || 'submit',
          failure_reason: err?.failureReason || 'submit_failed',
          error_code: err?.errorCode || 'submit_failed',
          http_status: err?.httpStatus,
          retryable: err?.retryable ?? true,
          duration_ms: Date.now() - startedAt
        });
        setNote('err.generic', 'error');
      } finally {
        submitBtn.disabled = false;
      }
    });

    if (surveyForm) {
      let surveySubmitting = false;
      const surveySubmitBtn = surveyForm.querySelector('.r1-survey-submit');
      surveyForm.addEventListener('submit', async event => {
        event.preventDefault();
        if (surveySubmitting) return;
        const data = Object.fromEntries(new FormData(surveyForm).entries());
        if (!Object.values(data).some(v => String(v).trim())) return;
        surveySubmitting = true;
        if (surveySubmitBtn) surveySubmitBtn.disabled = true;
        const startedAt = Date.now();
        try {
          const regionInfo = window.ruttaRegionInfo ? window.ruttaRegionInfo() : { locale: 'en', browserLocale: '', timeZone: '' };
          await sendPayload({
            leadId: lastSignup?.leadId || pendingLeadId || '',
            type: 'survey',
            model: 'R1',
            email: lastSignup?.email || '',
            locale: regionInfo.locale,
            browserLocale: regionInfo.browserLocale || '',
            timeZone: regionInfo.timeZone || '',
            headline: variant,
            page: location.pathname.replace(/\/?$/, '/'),
            ...data,
            savedAt: new Date().toISOString(),
            ...attribution()
          });
          window.ruttaBarAnalytics?.track('survey_submitted', {
            outcome: 'succeeded',
            price_reaction: data.priceReaction || '',
            interview_pref: data.interviewPref || ''
          });
        } catch (err) {
          window.ruttaBarAnalytics?.track('survey_submitted', {
            outcome: 'failed',
            price_reaction: data.priceReaction || '',
            interview_pref: data.interviewPref || '',
            failure_stage: err?.failureStage || 'submit',
            failure_reason: err?.failureReason || 'submit_failed',
            error_code: err?.errorCode || 'submit_failed',
            http_status: err?.httpStatus,
            retryable: err?.retryable ?? true,
            duration_ms: Date.now() - startedAt
          });
        } finally {
          surveySubmitting = false;
          if (surveySubmitBtn) surveySubmitBtn.disabled = false;
        }
        track('survey_submit', { priceReaction: data.priceReaction || '', interviewPref: data.interviewPref || '' });
        const done = document.createElement('p');
        done.className = 'r1-thanks-sub';
        SET(done, 'sv.done');
        surveyForm.replaceWith(done);
      });
    }

    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const code = lastSignup ? btoa(lastSignup.email).replace(/[^a-z0-9]/gi, '').slice(0, 8) : 'team';
        const activeLocale = window.ruttaLang ? window.ruttaLang() : 'en';
        const q = activeLocale && activeLocale !== 'en' ? `?lang=${encodeURIComponent(activeLocale)}&ref=${code}` : `?ref=${code}`;
        const url = location.origin + location.pathname + q;
        try {
          await navigator.clipboard.writeText(url);
          SET(shareBtn, 'sh.copied');
          window.ruttaBarAnalytics?.track('cta_clicked', { cta: 'share_copy', method: 'clipboard', outcome: 'succeeded' });
        } catch {
          shareBtn.textContent = url;
          window.ruttaBarAnalytics?.track('cta_clicked', {
            cta: 'share_copy',
            method: 'fallback',
            outcome: 'failed',
            failure_stage: 'clipboard',
            failure_reason: 'copy_failed',
            error_code: 'copy_failed',
            retryable: true
          });
        }
        track('share_copy', { locale: activeLocale });
      });
    }
  });
})();
