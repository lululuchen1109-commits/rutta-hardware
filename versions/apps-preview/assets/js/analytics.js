(() => {
  'use strict';
  if (typeof barPostHog === 'undefined' || window.ruttaBarAnalytics) return;
  const config = barPostHog;

  const routes = new Set(['/', 'https://bar.rutta.io/product/r1/', '/rutta-hardware/versions/apps-preview/waitlist/r1/']);
  const campaignKeys = ['utm', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  const clickKeys = ['gclid', 'gbraid', 'wbraid', 'msclkid', 'fbclid', 'ttclid', 'twclid', 'li_fat_id', 'dclid'];
  const prefix = 'rutta.bar.analytics.';
  const transferParam = '_rb';
  const transferPrefix = prefix + 'link.';
  const lifetime = 30 * 60 * 1000;
  const uuid = () => crypto.randomUUID();
  const locationUrl = new URL(location.href);
  const route = location.pathname.replace(/\/?$/, '/');
  if (!routes.has(route)) return;

  function read(storage, key) {
    try { return JSON.parse(window[storage].getItem(key)); } catch { return null; }
  }
  function write(storage, key, value) {
    try { window[storage].setItem(key, JSON.stringify(value)); return true; } catch { return false; }
  }
  function parseUrl(value, base) {
    try { return base ? new URL(value, base) : new URL(value); } catch { return null; }
  }
  function webUrl(value) {
    const url = parseUrl(value);
    return url && ['http:', 'https:'].includes(url.protocol) ? url : null;
  }
  const incoming = webUrl(document.referrer);
  const internal = incoming?.origin === location.origin;
  const previousPath = internal ? incoming.pathname.replace(/\/?$/, '/') : null;
  const host = incoming?.hostname.toLowerCase().replace(/^www\./, '');
  function referrerType(domain) {
    if (!domain) return 'direct';
    if (internal) return 'internal';
    if (/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|copilot\.com|deepseek\.com|kimi\.com|moonshot\.cn|doubao\.com)$/.test(domain)) return 'ai_assistant';
    if (/(^|\.)(reddit\.com|redd\.it|x\.com|t\.co|twitter\.com|facebook\.com|fb\.com|instagram\.com|linkedin\.com|lnkd\.in|youtube\.com|youtu\.be|tiktok\.com|producthunt\.com|news\.ycombinator\.com|weibo\.com|weibo\.cn|zhihu\.com|bilibili\.com|b23\.tv|xiaohongshu\.com|xhslink\.com)$/.test(domain)) return 'social';
    if (/^(?:google|(?:[a-z]{2}\.)?search\.yahoo)\.(?:com|cat|(?:co\.|com\.)?[a-z]{2})$/.test(domain) || /(^|\.)(bing\.com|duckduckgo\.com|baidu\.com|yandex\.(?:ru|com|kz|by|com\.tr)|naver\.com|ecosia\.org|search\.brave\.com)$/.test(domain)) return 'search';
    return 'other';
  }

  function safeCampaign(value) {
    return typeof value === 'string' && /^[\p{L}\p{N} _.+\-]{1,100}$/u.test(value.trim()) && !/\bwww\./i.test(value) ? value.trim() : undefined;
  }
  // Rebuild even persisted facts from the same field allowlist before sending.
  function cleanEntry(value) {
    const url = webUrl(value?.landing_url);
    if (url?.origin !== location.origin || !routes.has(url.pathname)) return null;
    if (!['direct', 'internal', 'search', 'social', 'ai_assistant', 'other'].includes(value.referrer_type)) return null;
    const entry = { landing_url: url.origin + url.pathname, referrer_type: value.referrer_type,
      has_ad_click_id: clickKeys.includes(value.ad_click_id_type) };
    if (entry.has_ad_click_id) entry.ad_click_id_type = value.ad_click_id_type;
    if (!['direct', 'internal'].includes(entry.referrer_type) && typeof value.referrer_domain === 'string' && /^[a-z0-9.-]{1,100}$/i.test(value.referrer_domain)) entry.referrer_domain = value.referrer_domain;
    for (const key of campaignKeys) {
      const safe = safeCampaign(value[key]);
      if (safe) entry[key] = safe;
    }
    return entry;
  }
  const fresh = cleanEntry({
    ...Object.fromEntries(campaignKeys.map(key => [key, locationUrl.searchParams.get(key)])),
    landing_url: location.origin + route, referrer_type: referrerType(host), referrer_domain: host,
    ad_click_id_type: clickKeys.find(key => locationUrl.searchParams.has(key))
  });
  const linkId = locationUrl.searchParams.get(transferParam);
  const savedLink = /^[0-9a-f-]{36}$/i.test(linkId || '') ? read('localStorage', transferPrefix + linkId) : null;
  const linkedEntry = (!incoming || internal) && savedLink?.expires > Date.now() ? cleanEntry(savedLink.entry) : null;
  if (locationUrl.searchParams.has(transferParam)) {
    locationUrl.searchParams.delete(transferParam);
  }
  const navigation = performance.getEntriesByType('navigation')[0]?.type;
  const restored = navigation === 'reload' || navigation === 'back_forward';
  const hasCampaign = url => [...campaignKeys, ...clickKeys].some(key => url.searchParams.has(key));
  const tagged = hasCampaign(locationUrl);
  const tabEntry = cleanEntry(read('sessionStorage', prefix + 'entry'));
  const historyEntry = restored && cleanEntry(history.state?.ruttaBarEntry);
  const inherited = historyEntry || (!tagged && (linkedEntry || (internal && tabEntry))) || (restored && tabEntry);
  const current = inherited || fresh;
  write('sessionStorage', prefix + 'entry', current);
  function storedProfile(key) {
    const saved = read('localStorage', key);
    const first = cleanEntry(saved?.first);
    if (first && /^rutta_web_[a-f0-9-]{36}$/.test(saved.visitor)) return { first, visitor: saved.visitor };
    return null;
  }
  const surface = route === '/' ? 'home' : route === 'https://bar.rutta.io/product/r1/' ? 'product_r1' : 'waitlist_r1';
  const previous = historyEntry ? history.state.ruttaBarPrevious : linkedEntry && routes.has(savedLink.route) ? savedLink.route : previousPath;
  history.replaceState({ ...history.state, ruttaBarEntry: current, ruttaBarPrevious: previous }, '', locationUrl);
  const page = { ...current, route, surface };
  if (routes.has(previous)) page.previous_route = previous;

  // A link points to the originating document's entry, including for native
  // middle-click / context-menu opens with rel=noopener.
  const outgoingId = uuid();
  let expires = 0;
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(transferPrefix) && !(read('localStorage', key)?.expires > Date.now())) localStorage.removeItem(key);
    }
  } catch {}
  function decorateHref(href) {
    if (!href || href.startsWith('#')) return href;
    const url = parseUrl(href, location.href);
    if (!url || url.origin !== location.origin || !routes.has(url.pathname.replace(/\/?$/, '/')) ||
        (url.pathname === location.pathname && url.hash) || hasCampaign(url)) return href;
    if (expires - Date.now() < lifetime / 2) {
      expires = Date.now() + lifetime;
      if (!write('localStorage', transferPrefix + outgoingId, { entry: current, route, expires })) {
        expires = 0;
        return href;
      }
    }
    url.searchParams.set(transferParam, outgoingId);
    return url.pathname + url.search + url.hash;
  }
  function decorate(anchor) {
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    const next = decorateHref(href);
    if (next !== href) anchor.setAttribute('href', next);
  }
  const decorateAll = () => document.querySelectorAll('a[href]').forEach(decorate);
  document.addEventListener('DOMContentLoaded', decorateAll);
  document.addEventListener('ruttalang', decorateAll);
  for (const type of ['pointerdown', 'contextmenu', 'focusin']) {
    document.addEventListener(type, e => decorate(e.target.closest?.('a[href]')), true);
  }

  const events = new Set([
    'page_viewed', 'cta_clicked', 'waitlist_started', 'waitlist_submitted',
    'waitlist_failed', 'survey_submitted', 'locale_switched', 'client_exception'
  ]);
  const finishes = new Set(['silver', 'sky', 'starlight', 'midnight']);
  const variants = new Set(['a', 'b', 'c']);
  const sdkKeys = ['token', 'distinct_id', '$device_id', '$session_id', '$window_id', '$lib', '$lib_version', '$process_person_profile'];
  function beforeSend(event) {
    const facts = event?.properties?.bar_event;
    if (!facts || !events.has(event.event.replace(/^rutta\.web\./, ''))) return null;
    const properties = { ...facts };
    for (const key of sdkKeys) if (event.properties[key] !== undefined) properties[key] = event.properties[key];
    return { event: event.event, uuid: event.uuid, timestamp: event.timestamp, properties };
  }
  const ua = navigator.userAgent;
  const device = /ipad|tablet|silk/i.test(ua) ? 'tablet' : /mobile|iphone|ipod|android/i.test(ua) ? 'mobile' : 'desktop';
  function osFamily() {
    if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
    if (/android/i.test(ua)) return 'android';
    if (/macintosh|mac os x/i.test(ua)) return 'macos';
    if (/windows/i.test(ua)) return 'windows';
    if (/linux/i.test(ua)) return 'linux';
    return 'unknown';
  }
  const client = config.sdk;
  let browserFields;
  let pending = [];
  function send(name, facts) {
    try {
      client.capture('rutta.web.' + name, { bar_event: { ...facts, ...browserFields } }, {
        uuid: facts.event_id, timestamp: new Date(facts.timestamp_ms), transport: 'sendBeacon', send_instantly: true
      });
    } catch { /* A reporting failure must not interrupt a reservation. */ }
  }
  function safeToken(value, pattern) {
    if (typeof value !== 'string') return undefined;
    const trimmed = value.trim();
    return pattern.test(trimmed) ? trimmed : undefined;
  }
  function attachFailure(facts, data) {
    facts.outcome = data.outcome === 'blocked' ? 'blocked' : 'failed';
    const stage = safeToken(data.failure_stage, /^[a-z0-9_]{1,40}$/);
    const reason = safeToken(data.failure_reason, /^[a-z0-9_]{1,64}$/);
    const code = safeToken(data.error_code, /^[a-zA-Z0-9_.-]{1,64}$/);
    if (stage) facts.failure_stage = stage;
    if (reason) facts.failure_reason = reason;
    if (code) facts.error_code = code;
    facts.retryable = Boolean(data.retryable);
    if (Number.isInteger(data.http_status) && data.http_status >= 100 && data.http_status <= 599) facts.http_status = data.http_status;
    if (typeof data.duration_ms === 'number' && Number.isFinite(data.duration_ms) && data.duration_ms >= 0) facts.duration_ms = Math.round(data.duration_ms);
  }
  function resolveLocale() {
    const raw = (typeof window.ruttaLang === 'function' && window.ruttaLang()) || document.documentElement.lang || 'unknown';
    return safeToken(raw, /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/) || 'unknown';
  }
  function track(name, data = {}) {
    if (!events.has(name)) return;
    const facts = { ...page, platform: 'web', source: 'website', schema_version: 2, device_family: device,
      build_channel: config.channel, locale: resolveLocale(), event_id: uuid(), timestamp_ms: Date.now(), outcome: 'succeeded' };
    const variant = document.documentElement.dataset.headlineVariant;
    if (variants.has(variant) && ['page_viewed', 'cta_clicked', 'waitlist_started', 'waitlist_submitted', 'waitlist_failed'].includes(name)) {
      facts.headline_variant = variant;
    }
    if (name === 'cta_clicked') {
      const cta = safeToken(data.cta, /^[a-zA-Z0-9_-]{1,64}$/);
      if (cta) facts.cta = cta;
      if (['clipboard', 'fallback'].includes(data.method)) facts.method = data.method;
      if (data.outcome === 'failed' || data.outcome === 'blocked') attachFailure(facts, data);
    }
    if (name === 'waitlist_submitted') {
      if (['remote', 'local'].includes(data.submission_mode)) facts.submission_mode = data.submission_mode;
      const teamSize = safeToken(data.team_size, /^[a-zA-Z0-9+_ -]{1,24}$/);
      if (teamSize) facts.team_size = teamSize;
      if (finishes.has(data.finish)) facts.finish = data.finish;
      if (Array.isArray(data.use_cases)) {
        const safeCases = data.use_cases.map(v => safeToken(v, /^[a-zA-Z0-9 _&-]{1,40}$/)).filter(Boolean);
        if (safeCases.length) facts.use_cases = safeCases.join(', ').slice(0, 120);
      }
    }
    if (name === 'waitlist_failed') {
      if (['remote', 'local'].includes(data.submission_mode)) facts.submission_mode = data.submission_mode;
      attachFailure(facts, data);
    }
    if (name === 'survey_submitted') {
      const priceReaction = safeToken(data.price_reaction, /^[a-zA-Z0-9 _$+\-]{1,40}$/);
      const interviewPref = safeToken(data.interview_pref, /^[a-zA-Z0-9 _+\-]{1,40}$/);
      if (priceReaction) facts.price_reaction = priceReaction;
      if (interviewPref) facts.interview_pref = interviewPref;
      if (data.outcome === 'failed' || data.outcome === 'blocked') attachFailure(facts, data);
    }
    if (name === 'locale_switched') {
      const prev = safeToken(data.previous_locale, /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/);
      const next = safeToken(data.target_locale, /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*$/);
      if (prev) facts.previous_locale = prev;
      if (next) facts.target_locale = next;
    }
    if (name === 'client_exception') {
      attachFailure(facts, data);
    }
    if (name === 'page_viewed') Object.assign(facts, { is_session_entry: !inherited, page_view_kind: 'document_load',
      delivery: 'sdk', os_family: osFamily() });
    if (browserFields) send(name, facts);
    else pending?.push({ name, facts });
  }
  function click(event) {
    const el = event.target.closest?.('a, button');
    if (!el) return;
    const link = el.matches('a[href]') ? parseUrl(el.getAttribute('href'), location.href) : null;
    const tracked = Boolean(el.dataset.track);
    const drawer = ['addToBag', 'stickyAddBag', 'finalAddBag', 'openBag'].includes(el.id);
    const waitlistLink = link?.origin === location.origin && (
      (!link.hash && link.pathname.replace(/\/?$/, '/') === '/rutta-hardware/versions/apps-preview/waitlist/r1/') || ['#waitlist', '#ct-form'].includes(link.hash)
    );
    if (tracked || drawer || waitlistLink) {
      track('cta_clicked', { cta: el.dataset.track || el.id || 'waitlist_link' });
    }
    if (link) decorate(el);
  }
  document.addEventListener('click', click, true);
  document.addEventListener('auxclick', e => { if (e.button === 1) click(e); }, true);
  let exceptionCount = 0;
  function reportRuntimeException(stage, errName) {
    if (exceptionCount >= 5) return;
    exceptionCount += 1;
    track('client_exception', {
      outcome: 'failed',
      failure_stage: stage,
      failure_reason: 'runtime_exception',
      error_code: safeToken(errName, /^[a-zA-Z0-9_.-]{1,64}$/) || 'RuntimeError',
      retryable: false
    });
  }
  window.addEventListener('error', event => {
    reportRuntimeException('window_error', event.error?.name || 'RuntimeError');
  });
  window.addEventListener('unhandledrejection', event => {
    reportRuntimeException('unhandled_rejection', event.reason?.name || 'UnhandledRejection');
  });
  window.ruttaBarAnalytics = { track, decorateHref };
  track('page_viewed');
  function initialize({ first, visitor }) {
    if (!pending) return;
    try {
      client.init(config.token, {
        api_host: config.host, bootstrap: { distinctID: visitor, isIdentifiedID: false },
        autocapture: false, capture_pageview: false, capture_pageleave: false, save_campaign_params: false,
        save_referrer: false, cross_subdomain_cookie: false, persistence: 'localStorage', advanced_disable_flags: true,
        opt_out_useragent_filter: config.channel === 'test',
        disable_session_recording: true, disable_surveys: true, person_profiles: 'never', before_send: beforeSend
      });
      browserFields = { visitor_id: visitor };
      for (const [key, value] of Object.entries(first)) browserFields['first_' + key] = value;
      for (const { name, facts } of pending) send(name, facts);
    } finally { pending = null; }
  }
  // Two first-time tabs must agree on the initial visit and the anonymous ID.
  const profileKey = prefix + 'profile';
  const candidateKey = prefix + 'firstCandidate';
  const existingProfile = storedProfile(profileKey);
  if (existingProfile) {
    try { initialize(existingProfile); } catch {}
  } else {
    // Advertise an entry synchronously, before another tab can background it.
    // On capable browsers only the lock holder commits the permanent profile.
    let candidate = storedProfile(candidateKey);
    if (!candidate) {
      candidate = { first: current, visitor: 'rutta_web_' + uuid() };
      write('localStorage', candidateKey, candidate);
    }
    function selectProfile() {
      return storedProfile(profileKey) || storedProfile(candidateKey) || candidate;
    }
    function commitProfile() {
      const profile = selectProfile();
      if (write('localStorage', profileKey, profile)) {
        try { localStorage.removeItem(candidateKey); } catch {}
      }
      return profile;
    }
    if (navigator.locks) {
      window.addEventListener('pagehide', () => {
        if (pending) { try { initialize(selectProfile()); } catch {} }
      }, { once: true });
      navigator.locks.request(profileKey, commitProfile).catch(selectProfile).then(initialize).catch(() => {});
    } else {
      try { initialize(commitProfile()); } catch {}
    }
  }
})();
