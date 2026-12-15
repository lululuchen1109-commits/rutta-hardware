/* Rutta Bar R1 · Multi-Region i18n Engine (Aftercall — relative asset paths)
   - Supported locales: en, zh-CN, zh-TW, ja, ko, de, fr, es, ar (RTL)
   - Detection order: ?lang= / ?region= -> sessionStorage -> navigator.languages -> en */
(() => {
  const ASSET_BASE = (document.documentElement.dataset.assetBase || 'assets/').replace(/\/?$/, '/');
  const LOCALES = {
    'en':    { short: 'EN',    name: 'English', dir: 'ltr', intl: 'en-US' },
    'zh-CN': { short: '简中',  name: '中文（简体）', english: 'Chinese (Simplified)', dir: 'ltr', intl: 'zh-CN' },
    'zh-TW': { short: '繁中',  name: '中文（繁體）', english: 'Chinese (Traditional)', dir: 'ltr', intl: 'zh-TW' },
    'ja':    { short: '日本語', name: '日本語', english: 'Japanese', dir: 'ltr', intl: 'ja-JP' },
    'ko':    { short: '한국어', name: '한국어', english: 'Korean', dir: 'ltr', intl: 'ko-KR' },
    'de':    { short: 'DE',    name: 'Deutsch', english: 'German', dir: 'ltr', intl: 'de-DE' },
    'fr':    { short: 'FR',    name: 'Français', english: 'French', dir: 'ltr', intl: 'fr-FR' },
    'es':    { short: 'ES',    name: 'Español', english: 'Spanish', dir: 'ltr', intl: 'es-ES' },
    'ar':    { short: 'AR',    name: 'العربية', english: 'Arabic', dir: 'rtl', intl: 'ar-AE-u-nu-latn' }
  };
  const SUPPORTED = Object.keys(LOCALES);
  const SESSION_KEY = 'rutta_region';
  const PACK_VER = 'cases1';

  const EN_BASE = {
    'sync.sent': 'Notion updated. Posted to #team in Slack.',
    'sync.sentMessage': 'Sent',
    'sync.saved': 'Updated',
    'sync.cancelled': 'Time unchanged. No message sent.',
    'meet.pending': 'Not sent',
    'v5.pv.cap.mute': 'Top light off · Orange physical marker visible — mic circuit cut at hardware level.',
    'v5.pv.cap.ready': 'Soft green breathing light on top · R1 is plugged in and ready.',
    'v5.pv.cap.input': 'Steady amber light on top · R1 is capturing enrolled teammates.',
    'finish.silver': 'R1 · Silver',
    'finish.sky': 'R1 · Sky Blue',
    'finish.starlight': 'R1 · Starlight',
    'finish.midnight': 'R1 · Midnight',
    'sw.mute': 'Slide to mute',
    'sw.unmute': 'Slide to unmute',
    'sw.read.ready': 'The light on top breathes green while R1 is ready.',
    'sw.read.input': 'The light stays amber while R1 is capturing enrolled teammates.',
    'sw.read.mute': 'The light goes out and an orange marker appears — microphone circuit cut at the hardware level.',
    'cad.cap.portmacro': '32.0 × 5.4 × 5.5 mm · Leaves MagSafe and adjacent Thunderbolt ports completely open.',
    'cad.cap.closedside': 'macOS disables built-in laptop mics when closed — USB-C R1 stays silently powered with an external display.',
    'cad.cap.overhead': 'Roughly two MacBook keycaps wide — flush along the side with zero battery to charge.',
    'cad.cap.acoustic': 'Dual Ø 0.40 mm acoustic pinholes spaced 15.7 mm apart for clear desk-side pickup.',
    'ex.intro': 'Drag to rotate, or choose a detail.',
    'ex.introStill': 'Choose a detail to see how R1 fits together.',
    'ex.home': 'R1 in silver',
    'ex.ports': 'One pinhole faces the palm rest; a second sits mid-side 15.5 mm away — a 15.7 mm dual-mic baseline.',
    'ex.plug': 'The USB-C plug draws power from your Mac and carries audio back through the same connection.',
    'ex.mute': 'Slide the switch to mute. An orange mark appears in the track so you can see its position.',
    'sh.copied': 'Link copied ✓',
    'vis.ui.w.assign': 'Assign',
    'vis.ui.w.assigned': 'Assigned'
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
    try {
      const res = await fetch(`${ASSET_BASE}locales/${encodeURIComponent(code)}.json?v=${PACK_VER}`, {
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
    document.querySelectorAll('a[data-keep-lang]').forEach(a => {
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
    document.querySelectorAll('[data-locale-current]').forEach(el => {
      el.textContent = meta.short;
      el.closest('button')?.setAttribute('aria-label', 'Choose language, ' + meta.name);
    });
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
    const dict = await loadPack(normalized);
    if (lang !== normalized) return lang;
    activeDict = dict;
    applyDom();
    if (trackSwitch && previous !== lang) {
      window.ruttaTrack?.('language_switch', { locale: lang });
      window.ruttaBarAnalytics?.track('locale_switched', { previous_locale: previous, target_locale: lang });
    }
    return lang;
  }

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
      if (!trigger || !menu) return;
      const items = SUPPORTED.map(code => {
        const {name, english, dir} = LOCALES[code];
        const item = document.createElement('button');
        item.type = 'button';
        item.dataset.lang = code;
        item.setAttribute('role', 'menuitemradio');
        const label = document.createElement('span');
        label.lang = code;
        label.dir = dir;
        label.textContent = name;
        item.append(label);
        if (english) {
          const translation = document.createElement('small');
          translation.lang = 'en';
          translation.dir = 'ltr';
          translation.textContent = english;
          item.append(translation);
        }
        menu.append(item);
        return item;
      });
      picker.addEventListener('focusout', e => {
        if (e.relatedTarget && !picker.contains(e.relatedTarget)) closeAll();
      });

      trigger.addEventListener('click', e => {
        e.stopPropagation();
        const willOpen = menu.hidden;
        closeAll(willOpen ? picker : null);
        picker.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
        menu.hidden = !willOpen;
        if (willOpen) {
          const checked = items.find(i => i.dataset.lang === lang) || items[0];
          checked.focus({preventScroll:true});
          menu.scrollTop = checked.offsetTop - (menu.clientHeight - checked.offsetHeight) / 2;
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
          else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
          else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
          else if (e.key === 'Escape') { e.preventDefault(); closeAll(); trigger.focus(); }
        });
      });
    });

    document.addEventListener('click', () => closeAll());
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  }

  window.ruttaT = t;
  window.ruttaLang = () => lang;
  window.ruttaSet = (el, key) => {
    if (!el) return;
    el.dataset.i18n = key;
    el.innerHTML = t(key);
  };
  window.ruttaRegionInfo = () => ({
    locale: lang,
    browserLocale: navigator.language || '',
    timeZone: (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } })()
  });
  window.ruttaI18n = {
    getLang: () => lang,
    setLang,
    t,
    supported: SUPPORTED,
    locales: LOCALES
  };

  function boot() {
    captureDomEnglish();
    wirePickers();
    syncPickers();
    syncInternalLinks();
    setLang(lang, { manual: false });
  }

  // Defer the initial language event until all deferred page scripts can listen.
  if (document.readyState !== 'complete') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
