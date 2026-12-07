(() => {
  'use strict';
  if (window.ruttaBarLeads) return;

  const config = typeof barLeadsConfig !== 'undefined'
    ? barLeadsConfig
    : { endpoint: '', channel: 'development' };

  const routes = new Set(['/', 'https://bar.rutta.io/product/r1/', '/rutta-hardware/versions/apps-preview/waitlist/r1/']);
  const prefix = 'rutta.bar.lead.';
  const firstKey = prefix + 'first';
  const currentKey = prefix + 'current';
  const handoffPrefix = prefix + 'handoff.';
  const legacyKey = 'rutta-attribution';
  const handoffParam = '_rbl';
  const internalParams = new Set(['_rb', '_rbl']);
  const lifetime = 30 * 60 * 1000;

  const route = location.pathname.replace(/\/?$/, '/');
  if (!routes.has(route)) return;

  function createLeadId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return 'lead-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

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
    return url && (url.protocol === 'http:' || url.protocol === 'https:') ? url : null;
  }

  function stripInternalParams(urlObj) {
    const copy = new URL(urlObj.href);
    for (const p of internalParams) copy.searchParams.delete(p);
    return copy.href;
  }

  function cleanSingleLine(value, maxLen) {
    if (typeof value !== 'string') return '';
    return value.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLen);
  }

  function extractUtm(searchParams) {
    const utm = {};
    for (const [key, value] of searchParams.entries()) {
      if (/^utm(?:_.+)?$/i.test(key)) {
        const cleaned = cleanSingleLine(value, 500);
        if (cleaned) utm[key] = cleaned;
      }
    }
    return utm;
  }

  function cleanUtmMap(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const utm = {};
    for (const [key, value] of Object.entries(raw)) {
      if (/^utm(?:_.+)?$/i.test(key) && typeof value === 'string') {
        const cleaned = cleanSingleLine(value, 500);
        if (cleaned) utm[key] = cleaned;
      }
    }
    return utm;
  }

  function cleanEntry(value) {
    if (!value || typeof value !== 'object') return null;
    const path = typeof value.landingPath === 'string' ? value.landingPath.replace(/\/?$/, '/') : '';
    if (!routes.has(path)) return null;
    const landingUrl = typeof value.landingUrl === 'string' && webUrl(value.landingUrl)
      ? stripInternalParams(new URL(value.landingUrl))
      : location.origin + path;
    const rawRef = cleanSingleLine(value.ref, 500);
    let referrer = '';
    const cleanedRef = cleanSingleLine(value.referrer, 2000);
    if (cleanedRef) {
      const refUrl = webUrl(cleanedRef);
      if (refUrl && refUrl.origin !== location.origin) {
        referrer = cleanedRef;
      }
    }
    const utm = cleanUtmMap(value.utm);
    const at = typeof value.at === 'string' && value.at ? value.at : new Date().toISOString();
    return { landingPath: path, landingUrl, referrer, ref: rawRef, utm, at };
  }

  function hasCampaignTag(urlObj) {
    for (const [key, value] of urlObj.searchParams.entries()) {
      if ((/^utm(?:_.+)?$/i.test(key) || key === 'ref') && value.trim()) return true;
    }
    return false;
  }

  function hasSource(entry) {
    if (!entry) return false;
    return Object.keys(entry.utm).length > 0 || Boolean(entry.ref) || Boolean(entry.referrer);
  }

  const locationUrl = new URL(location.href);
  const incoming = webUrl(document.referrer);
  const internal = incoming?.origin === location.origin;

  const fresh = cleanEntry({
    landingPath: route,
    landingUrl: stripInternalParams(locationUrl),
    referrer: incoming && !internal ? document.referrer : '',
    ref: locationUrl.searchParams.get('ref') || '',
    utm: extractUtm(locationUrl.searchParams),
    at: new Date().toISOString()
  });

  const handoffId = locationUrl.searchParams.get(handoffParam);
  const savedHandoff = /^[0-9a-f-]{36}$/i.test(handoffId || '')
    ? read('localStorage', handoffPrefix + handoffId)
    : null;
  const linkedEntry = (!incoming || internal) && savedHandoff?.expires > Date.now()
    ? cleanEntry(savedHandoff.entry)
    : null;

  if (locationUrl.searchParams.has(handoffParam)) {
    locationUrl.searchParams.delete(handoffParam);
  }

  const navigation = performance.getEntriesByType('navigation')[0]?.type;
  const restored = navigation === 'reload' || navigation === 'back_forward';
  const tagged = hasCampaignTag(locationUrl);
  const tabEntry = cleanEntry(read('sessionStorage', currentKey));
  const historyEntry = restored && cleanEntry(history.state?.ruttaBarLeadEntry);
  const inherited = historyEntry || (!tagged && (linkedEntry || (internal && tabEntry))) || (restored && tabEntry);
  const current = inherited || fresh;

  write('sessionStorage', currentKey, current);
  try {
    history.replaceState({ ...history.state, ruttaBarLeadEntry: current }, '', locationUrl);
  } catch {}

  let first = cleanEntry(read('localStorage', firstKey));
  if (!first) {
    first = current;
    write('localStorage', firstKey, first);
  }

  function syncLegacyMirror(firstEntry, currentEntry) {
    const effective = hasSource(currentEntry) ? currentEntry : firstEntry;
    const legacy = {
      landing: firstEntry.landingPath,
      at: firstEntry.at,
      referrer: effective.referrer || ''
    };
    if (effective.ref) legacy.ref = effective.ref;
    for (const [k, v] of Object.entries(effective.utm)) legacy[k] = v;
    write('localStorage', legacyKey, legacy);
  }
  syncLegacyMirror(first, current);

  // Clean expired handoff records.
  try {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(handoffPrefix) && !(read('localStorage', key)?.expires > Date.now())) {
        localStorage.removeItem(key);
      }
    }
  } catch {}

  const outgoingId = createLeadId();
  let expires = 0;

  function decorateHref(href) {
    if (!href || href.startsWith('#')) return href;
    const url = parseUrl(href, location.href);
    if (!url || url.origin !== location.origin || !routes.has(url.pathname.replace(/\/?$/, '/')) ||
        (url.pathname === location.pathname && url.hash) || hasCampaignTag(url)) {
      return href;
    }
    if (expires - Date.now() < lifetime / 2) {
      expires = Date.now() + lifetime;
      if (!write('localStorage', handoffPrefix + outgoingId, { entry: current, expires })) {
        expires = 0;
        return href;
      }
    }
    url.searchParams.set(handoffParam, outgoingId);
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
  document.addEventListener('click', e => decorate(e.target.closest?.('a[href]')), true);
  document.addEventListener('auxclick', e => { if (e.button === 1) decorate(e.target.closest?.('a[href]')); }, true);

  function readVisitorId() {
    const profile = read('localStorage', 'rutta.bar.analytics.profile');
    return typeof profile?.visitor === 'string' && /^rutta_web_[a-f0-9-]{36}$/.test(profile.visitor)
      ? profile.visitor
      : '';
  }

  function getAttribution() {
    const storedFirst = cleanEntry(read('localStorage', firstKey)) || first;
    const effective = hasSource(current) ? current : storedFirst;
    const utm = { ...effective.utm };
    const utmSource = utm.utm_source || utm.utm || '';
    const utmMedium = utm.utm_medium || '';
    const utmCampaign = utm.utm_campaign || '';
    const utmTerm = utm.utm_term || '';
    const utmContent = utm.utm_content || '';
    const visitorId = readVisitorId();

    const result = {
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      utm,
      ref: effective.ref || '',
      referrer: effective.referrer || '',
      firstLanding: storedFirst.landingPath,
      currentLanding: current.landingPath,
      firstAttribution: storedFirst,
      currentAttribution: current,
      // Legacy compatibility keys
      landing: storedFirst.landingPath,
      at: storedFirst.at
    };
    if (utmSource) result.utm_source = utmSource;
    if (utmMedium) result.utm_medium = utmMedium;
    if (utmCampaign) result.utm_campaign = utmCampaign;
    if (utmTerm) result.utm_term = utmTerm;
    if (utmContent) result.utm_content = utmContent;
    if (visitorId) result.visitorId = visitorId;
    return result;
  }

  function resolveEndpoint(overrideEndpoint) {
    return (typeof overrideEndpoint === 'string' ? overrideEndpoint.trim() : '') ||
      (typeof config.endpoint === 'string' ? config.endpoint.trim() : '');
  }

  async function submit(payload, options = {}) {
    const endpoint = resolveEndpoint(options.endpoint);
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
      let response = null;
      try { response = await res.json(); } catch {}
      return { mode: 'remote', response };
    }

    const storageName = options.storage === 'sessionStorage' ? 'sessionStorage' : 'localStorage';
    const storageKey = options.storageKey || 'rutta-waitlist-r1';
    const mode = options.mode === 'replace' ? 'replace' : 'append';
    try {
      if (mode === 'replace') {
        window[storageName].setItem(storageKey, JSON.stringify(payload));
      } else {
        const existing = read(storageName, storageKey);
        const list = Array.isArray(existing) ? existing : [];
        list.push(payload);
        window[storageName].setItem(storageKey, JSON.stringify(list));
      }
    } catch {
      const err = new Error('Storage failed');
      err.submissionMode = 'local';
      err.failureStage = 'storage';
      err.failureReason = 'storage_write_failed';
      err.errorCode = 'storage_error';
      err.retryable = true;
      throw err;
    }
    return { mode: 'local', response: null };
  }

  window.ruttaBarLeads = {
    getAttribution,
    submit,
    decorateHref,
    resolveEndpoint,
    createLeadId
  };
})();
