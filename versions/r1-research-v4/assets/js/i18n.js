/* Rutta Bar R1 · Multi-Region i18n Engine (v25)
   - Supported locales: en, zh-CN, zh-TW, ja, ko, de, fr, es, ar
   - Detection order (matches /product/r1/):
     1) explicit ?lang= or ?region= query param (saved to tab sessionStorage)
     2) saved user choice in tab sessionStorage ('rutta_region')
     3) browser language (navigator.languages / navigator.language)
     4) fallback 'en'
   - Loads modular JSON packs from /assets/locales/<locale>.json with in-memory caching. */
(() => {
  const LOCALES = {
    'en':    { short: 'EN',    name: 'English',    dir: 'ltr', intl: 'en-US' },
    'zh-CN': { short: '简中',  name: '中文（简体）', dir: 'ltr', intl: 'zh-CN' },
    'zh-TW': { short: '繁中',  name: '中文（繁體）', dir: 'ltr', intl: 'zh-TW' },
    'ja':    { short: '日本語', name: '日本語',      dir: 'ltr', intl: 'ja-JP' },
    'ko':    { short: '한국어', name: '한국어',      dir: 'ltr', intl: 'ko-KR' },
    'de':    { short: 'DE',    name: 'Deutsch',     dir: 'ltr', intl: 'de-DE' },
    'fr':    { short: 'FR',    name: 'Français',    dir: 'ltr', intl: 'fr-FR' },
    'es':    { short: 'ES',    name: 'Español',     dir: 'ltr', intl: 'es-ES' },
    'ar':    { short: 'AR',    name: 'العربية',     dir: 'rtl', intl: 'ar-AE-u-nu-latn' }
  };
  const SUPPORTED = Object.keys(LOCALES);
  const SESSION_KEY = 'rutta_region';
  const PACK_VER = 'v43';

  /* English fallback for dynamic script-driven strings (HTML already carries full EN) */
  const EN_BASE = {
    'hero.h1.a': 'What your team says becomes what your team knows.',
    'hero.h1.b': 'Never lose a spoken decision again.',
    'hero.h1.c': 'Team Agent hardware with no manual start.',
    'detail.always.body': 'No manual start, no battery. Plugged into your Mac, R1 stays quietly present whenever your Mac is on — capturing the brief conversations that move work forward.',
    'detail.voice.body': 'Each teammate binds a local voiceprint once. R1 knows who said what — giving every task a clear owner — and discards unrecognized voices automatically.',
    'detail.flow.body': 'Confirmed notes are saved first as your team’s voice assets, then routed to the docs, task tools, chat apps and AI Agents you already use via MCP, API and CLI.',
    'pv.cap.ready': 'Green breathing light · R1 is ready.',
    'pv.cap.input': 'Solid amber light · R1 is capturing enrolled teammates.',
    'pv.cap.mute': 'Light off · an orange marker shows it’s physically muted.',
    'finish.silver': 'R1 · Silver',
    'finish.sky': 'R1 · Sky Blue',
    'finish.starlight': 'R1 · Starlight',
    'finish.midnight': 'R1 · Midnight',
    'fit.unplugged': 'Unplugged',
    'fit.aligning': 'Aligning',
    'fit.connected': 'Connected',
    'fit.retry': 'Try again',
    'sw.mute': 'Slide to mute',
    'sw.unmute': 'Slide to unmute',
    'sw.read.ready': 'The light on top breathes green while R1 is ready.',
    'sw.read.input': 'The light stays amber while R1 is capturing enrolled teammates.',
    'sw.read.mute': 'The light goes out, and an orange marker appears in the switch track.',
    'ex.intro': 'Drag to rotate, or choose a detail.',
    'ex.introStill': 'Choose a detail to see how R1 fits together.',
    'ex.home': 'R1 in silver',
    'ex.ports': 'One pinhole faces the palm rest; a second sits mid-side 15.5 mm away — a 15.7 mm dual-mic baseline.',
    'ex.plug': 'The USB-C plug draws power from your Mac and carries audio back through the same connection.',
    'ex.mute': 'Slide the switch to mute. An orange mark appears in the track so you can see its position.',
    'note.default': 'Our team will follow up directly to confirm your early-bird benefits and onboarding setup.',
    'f.multi': '(select all that apply)',
    'err.email': 'Please enter a valid email address.',
    'err.usecase': 'Please choose where R1 would help most.',
    'err.other': 'Please describe your scenario briefly.',
    'err.consent': 'Please tick the box so we can email you.',
    'err.generic': 'Something went wrong. Please try again.',
    'th.remote': 'We’ll share early-batch availability soon, and can arrange a 15-minute walkthrough for your team.',
    'th.local': 'We’ve received your request and will reach out by email with early-batch updates soon.',
    'sv.done': 'Thank you — we’ll be in touch soon.',
    'sh.copied': 'Link copied ✓'
  };

  function normalizeLocale(raw) {
    if (!raw || typeof raw !== 'string') return null;
    const tag = raw.trim().replace(/_/g, '-');
    if (LOCALES[tag]) return tag;
    const low = tag.toLowerCase();
    if (low === 'en' || low.startsWith('en-')) return 'en';
    if (low === 'zh-tw' || low === 'zh-hk' || low === 'zh-mo' || low.includes('hant')) return 'zh-TW';
    if (low === 'zh' || low === 'zh-cn' || low === 'zh-sg' || low.includes('hans') || low.startsWith('zh-')) return 'zh-CN';
    if (low === 'ja' || low.startsWith('ja-')) return 'ja';
    if (low === 'ko' || low.startsWith('ko-')) return 'ko';
    if (low === 'de' || low.startsWith('de-')) return 'de';
    if (low === 'fr' || low.startsWith('fr-')) return 'fr';
    if (low === 'es' || low.startsWith('es-')) return 'es';
    if (low === 'ar' || low.startsWith('ar-')) return 'ar';
    return null;
  }

  function detectBrowserLocale() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];
    for (const cand of candidates) {
      const matched = normalizeLocale(cand);
      if (matched) return matched;
    }
    return 'en';
  }

  function readSavedLocale() {
    try { return normalizeLocale(window.sessionStorage.getItem(SESSION_KEY)); }
    catch { return null; }
  }

  function saveLocale(code) {
    try { window.sessionStorage.setItem(SESSION_KEY, code); } catch {}
  }

  function readQueryLocale() {
    try {
      const sp = new URLSearchParams(location.search);
      return normalizeLocale(sp.get('lang') || sp.get('region'));
    } catch { return null; }
  }

  function syncUrl(code) {
    if (!location.protocol.startsWith('http')) return;
    try {
      const url = new URL(location.href);
      if (code === detectBrowserLocale()) url.searchParams.delete('lang');
      else url.searchParams.set('lang', code);
      url.searchParams.delete('region');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    } catch {}
  }

  const capturedEn = { ...EN_BASE };
  const cache = new Map();
  const initialQuery = readQueryLocale();
  const initialSaved = readSavedLocale();
  const initialBrowser = detectBrowserLocale();
  let manualOverride = Boolean(initialQuery || initialSaved);
  let lang = initialQuery || initialSaved || initialBrowser || 'en';
  if (initialQuery) saveLocale(initialQuery);
  let activeDict = capturedEn;

  function captureDomEnglish() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.dataset.i18n;
      if (capturedEn[k] == null) capturedEn[k] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const k = el.dataset.i18nPh;
      if (capturedEn[k] == null) capturedEn[k] = el.getAttribute('placeholder') || '';
    });
    document.querySelectorAll('[data-i18n-dph]').forEach(el => {
      const k = el.dataset.i18nDph;
      if (capturedEn[k] == null) capturedEn[k] = el.dataset.placeholder || '';
    });
    const titleEl = document.querySelector('title[data-i18n-title]');
    if (titleEl && capturedEn[titleEl.dataset.i18nTitle] == null) {
      capturedEn[titleEl.dataset.i18nTitle] = titleEl.textContent;
    }
    document.querySelectorAll('meta[data-i18n-meta]').forEach(meta => {
      const k = meta.dataset.i18nMeta;
      if (capturedEn[k] == null) capturedEn[k] = meta.getAttribute('content') || '';
    });
  }

  async function loadPack(code) {
    if (cache.has(code)) return cache.get(code);
    if (window.RUTTA_LOCALES && window.RUTTA_LOCALES[code]) {
      const merged = { ...capturedEn, ...window.RUTTA_LOCALES[code] };
      cache.set(code, merged);
      return merged;
    }
    try {
      const res = await fetch(`/rutta-hardware/versions/r1-research-v4/assets/locales/${encodeURIComponent(code)}.json?v=${PACK_VER}`, {
        headers: { 'Accept': 'application/json' },
        cache: 'no-cache'
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      const merged = { ...capturedEn, ...data };
      cache.set(code, merged);
      return merged;
    } catch {
      return capturedEn;
    }
  }

  function t(key, fallback) {
    if (activeDict && activeDict[key] != null) return activeDict[key];
    if (capturedEn[key] != null) return capturedEn[key];
    return fallback != null ? fallback : key;
  }

  function formatUsd(amount, intlTag) {
    try {
      const useNarrow = intlTag.startsWith('en') || intlTag.startsWith('ar');
      return new Intl.NumberFormat(intlTag, {
        style: 'currency',
        currency: 'USD',
        currencyDisplay: useNarrow ? 'narrowSymbol' : 'symbol',
        maximumFractionDigits: 0
      }).format(amount);
    } catch {
      return '$' + Number(amount).toLocaleString('en-US');
    }
  }

  function syncInternalLinks() {
    const browserLang = detectBrowserLocale();
    document.querySelectorAll('a[data-keep-lang], a[href^="/waitlist/r1"], a[href^="/product/r1"], a[href^="/apps"], a[href="/"]').forEach(a => {
      const raw = a.dataset.baseHref || a.getAttribute('href');
      if (!a.dataset.baseHref) a.dataset.baseHref = raw;
      if (!raw || raw.startsWith('#') || /^https?:\/\//i.test(raw)) return;
      const [pathAndQuery, hash] = raw.split('#');
      const [pathname, query] = pathAndQuery.split('?');
      const sp = new URLSearchParams(query || '');
      if (manualOverride && lang !== browserLang) sp.set('lang', lang);
      else sp.delete('lang');
      const qs = sp.toString();
      a.setAttribute('href', pathname + (qs ? '?' + qs : '') + (hash ? '#' + hash : ''));
    });
  }

  function syncPickers() {
    const meta = LOCALES[lang] || LOCALES.en;
    document.querySelectorAll('[data-locale-current]').forEach(el => { el.textContent = meta.short; });
    document.querySelectorAll('[data-locale-name]').forEach(el => { el.textContent = meta.name; });
    document.querySelectorAll('[data-lang]').forEach(btn => {
      const match = btn.dataset.lang === lang;
      if (btn.getAttribute('role') === 'menuitemradio') btn.setAttribute('aria-checked', String(match));
      else btn.setAttribute('aria-pressed', String(match));
    });
  }

  function applyDom() {
    const meta = LOCALES[lang] || LOCALES.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.innerHTML = t(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      el.setAttribute('placeholder', t(el.dataset.i18nPh));
    });
    document.querySelectorAll('[data-i18n-dph]').forEach(el => {
      el.dataset.placeholder = t(el.dataset.i18nDph);
    });
    document.querySelectorAll('[data-i18n-usd]').forEach(el => {
      const n = Number(el.dataset.i18nUsd);
      if (Number.isFinite(n)) el.textContent = formatUsd(n, meta.intl);
    });
    const titleEl = document.querySelector('title[data-i18n-title]');
    if (titleEl) document.title = t(titleEl.dataset.i18nTitle);
    document.querySelectorAll('meta[data-i18n-meta]').forEach(m => {
      m.setAttribute('content', t(m.dataset.i18nMeta));
    });

    syncPickers();
    syncInternalLinks();
    document.dispatchEvent(new CustomEvent('ruttalang', { detail: { lang, meta } }));
  }

  async function setLang(next, { manual = false, trackSwitch = false } = {}) {
    const previous = lang;
    const normalized = normalizeLocale(next) || 'en';
    lang = normalized;
    if (manual) {
      manualOverride = true;
      saveLocale(lang);
      syncUrl(lang);
    }
    activeDict = await loadPack(lang);
    applyDom();
    if (trackSwitch && previous !== lang) {
      window.ruttaTrack?.('language_switch', { locale: lang });
      window.ruttaBarAnalytics?.track('locale_switched', { previous_locale: previous, target_locale: lang });
    }
    return lang;
  }

  /* Dropdown UI wiring for every [data-locale-picker] */
  function wirePickers() {
    const pickers = [...document.querySelectorAll('[data-locale-picker]')];
    function closeAll(except) {
      pickers.forEach(p => {
        if (p === except) return;
        p.classList.remove('is-open');
        const btn = p.querySelector('.r1-locale-btn');
        const menu = p.querySelector('.r1-locale-menu');
        btn?.setAttribute('aria-expanded', 'false');
        if (menu) menu.hidden = true;
      });
    }

    pickers.forEach(picker => {
      const trigger = picker.querySelector('.r1-locale-btn');
      const menu = picker.querySelector('.r1-locale-menu');
      const items = [...picker.querySelectorAll('[data-lang]')];
      if (!trigger || !menu) return;

      trigger.addEventListener('click', e => {
        e.stopPropagation();
        const willOpen = menu.hidden;
        closeAll(willOpen ? picker : null);
        picker.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
        menu.hidden = !willOpen;
        if (willOpen) {
          const checked = items.find(i => i.dataset.lang === lang) || items[0];
          checked?.focus();
        }
      });

      items.forEach((item, idx) => {
        item.addEventListener('click', () => {
          closeAll();
          trigger.focus();
          if (item.dataset.lang !== lang) setLang(item.dataset.lang, { manual: true, trackSwitch: true });
        });
        item.addEventListener('keydown', e => {
          if (e.key === 'ArrowDown') { e.preventDefault(); items[(idx + 1) % items.length].focus(); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); items[(idx + items.length - 1) % items.length].focus(); }
          else if (e.key === 'Escape') { e.preventDefault(); closeAll(); trigger.focus(); }
        });
      });
    });

    document.addEventListener('click', () => closeAll());
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  }

  window.ruttaT = t;
  window.ruttaLang = () => lang;
  window.ruttaLocales = () => [...SUPPORTED];
  window.ruttaSetLang = code => setLang(code, { manual: true, trackSwitch: true });
  window.ruttaSet = (el, key) => {
    if (!el) return;
    el.dataset.i18n = key;
    el.innerHTML = t(key);
  };
  window.ruttaRegionInfo = () => ({
    locale: lang,
    browserLocale: navigator.language || '',
    browserLanguages: Array.isArray(navigator.languages) ? navigator.languages.slice(0, 5) : [],
    timeZone: (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } })()
  });

  document.documentElement.lang = lang;
  document.documentElement.dir = (LOCALES[lang] || LOCALES.en).dir;
  window.addEventListener('languagechange', () => {
    if (manualOverride) return;
    const next = detectBrowserLocale();
    if (next !== lang) setLang(next, { manual: false, trackSwitch: false });
  });

  captureDomEnglish();
  wirePickers();
  syncPickers();
  syncInternalLinks();

  /* Apply immediately on startup strictly from browser language (unless explicit ?lang=) */
  window.ruttaI18nReady = setLang(lang, { manual: false, trackSwitch: false });
})();
