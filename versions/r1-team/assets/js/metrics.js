// R1 preview metrics. Static hosting exposes a DOM event only. No tracking SDK,
// user identifier, form field, full URL or free-form event property is used.
(() => {
  'use strict';
  const apps = Boolean(document.getElementById('examples'));
  const home = new URL(apps ? '../' : './', location.href);
  const cases = new Set(['hubspot','gmail','notion','slack','claude','cursor','apple','meeting']);
  const local = ['127.0.0.1:4891', '127.0.0.1:4892'].includes(location.host);
  const params = new URLSearchParams(location.search);
  const campaign = {};
  for (const key of ['utm', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const value = params.get(key)?.trim();
    if (value && /^[\p{L}\p{N}_ +\-]{1,64}$/u.test(value) && !/\d{7}/.test(value)) campaign[key] = value;
  }
  function route(url) {
    if (url.origin !== home.origin) return null;
    const path = url.pathname.replace(/index\.html$/, '');
    if (path === home.pathname) return '/';
    if (path === home.pathname + 'apps/') return '/apps/';
    return null;
  }
  function source() {
    if (!document.referrer) return {referrer_type: 'direct'};
    const ref = new URL(document.referrer);
    const previous = route(ref);
    if (previous) return {referrer_type: 'internal', previous_route: previous};
    const host = ref.hostname;
    if (/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com)$/.test(host)) return {referrer_type: 'ai_assistant'};
    if (/(^|\.)(reddit\.com|x\.com|t\.co|facebook\.com|instagram\.com|linkedin\.com|youtube\.com|tiktok\.com|producthunt\.com|xiaohongshu\.com)$/.test(host)) return {referrer_type: 'social'};
    if (/(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|baidu\.com)$/.test(host)) return {referrer_type: 'search'};
    return {referrer_type: 'other'};
  }
  const page = {surface: apps ? 'apps' : 'home', route: apps ? '/apps/' : '/', ...source(), ...campaign};
  function track(event, properties = {}) {
    const detail = Object.freeze({...page, locale: window.ruttaI18n?.getLang() || 'en', event, ...properties});
    window.dispatchEvent(new CustomEvent('rutta:metric', {detail}));
    if (local) fetch('/__r1/metrics', {
      method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(detail),
      credentials: 'omit', mode: 'same-origin', referrerPolicy: 'no-referrer', redirect: 'error', keepalive: true
    }).catch(() => {});
  }

  // The language switcher rewrites hrefs each time a new dictionary is applied.
  function preserveCampaign() {
    for (const link of document.querySelectorAll('a[data-keep-lang]')) {
      const url = new URL(link.href);
      if (!route(url) || route(url) === page.route) continue;
      for (const [key,value] of Object.entries(campaign)) {
        if (!url.searchParams.has(key)) url.searchParams.set(key, value);
      }
      if (url.href !== link.href) link.setAttribute('href', url.pathname + url.search + url.hash);
    }
  }
  let language = window.ruttaI18n?.getLang() || 'en';
  document.addEventListener('ruttalang', () => {
    preserveCampaign();
    const next = window.ruttaI18n.getLang();
    if (next !== language) track('locale_switched');
    language = next;
  });
  function click(e) {
    const target = e.target.closest?.('a[href], .examples [data-app]');
    if (!target) return;
    const app = target.dataset.app || target.hash?.replace(/^#case-/, '');
    if (cases.has(app)) return track('cta_clicked', {cta: 'case_link', app});
    if (target.matches('.all-link')) track('cta_clicked', {cta:'apps_link'});
    else if (apps && target.matches('.back, .wordmark')) track('cta_clicked', {cta: target.matches('.back') ? 'overview' : 'logo'});
    else if (target.hash === '#contact') {
      const cta = target.closest('header') ? 'header_contact' : target.closest('footer') ? 'footer_contact' : 'contact';
      track('cta_clicked', {cta});
    }
  }
  document.addEventListener('click', click, true);
  document.addEventListener('auxclick', e => { if (e.button === 1) click(e); }, true);

  const playing = new WeakSet();
  function onAudio({target: audio, type}) {
    if (!(audio instanceof HTMLAudioElement)) return;
    const app = audio.closest('#examples article')?.id.slice(5) ||
      (audio.id === 'sync-audio' ? 'meeting' : document.getElementById('desktop')?.dataset.case);
    if (!cases.has(app)) return;
    if (type === 'playing' && !playing.has(audio)) {
      playing.add(audio);
      track('audio_started', {app});
    } else if (type === 'ended' && playing.delete(audio)) track('audio_completed', {app});
    else if (type === 'emptied') playing.delete(audio);
  }
  for (const event of ['playing', 'ended', 'emptied']) document.addEventListener(event, onAudio, true);
  window.addEventListener('rutta:lead:submitted', () => track('lead_submitted'));
  window.addEventListener('rutta:lead:draft', () => track('lead_draft_ready'));
  preserveCampaign();
  track('page_viewed');
})();
