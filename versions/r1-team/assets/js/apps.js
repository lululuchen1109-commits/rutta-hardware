/* Rutta native app examples, bilingual transcripts and audio cue points */
(() => {
  'use strict';

  const ASSET_BASE = (document.documentElement.dataset.assetBase || 'assets/').replace(/\/?$/, '/');

  const BRAND_SVGS = {
    claude: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="#D97757" d="M12.01 1.8c.58 0 1.02.48 1.07 1.15l.47 5.22 3.85-3.68c.46-.44 1.15-.44 1.54.02.39.46.31 1.15-.16 1.54l-4.24 3.55 5.45-.18c.66-.02 1.18.43 1.2 1.02.02.59-.45 1.07-1.12 1.1l-5.38.28 4.46 3.12c.53.37.65 1.05.27 1.54-.38.49-1.08.56-1.58.18l-4.21-3.27.58 5.44c.07.66-.36 1.19-.95 1.25-.59.06-1.1-.38-1.16-1.05l-.44-5.34-3.7 3.84c-.44.46-1.13.48-1.55.04-.42-.44-.36-1.14.1-1.56l4.08-3.67-5.44.3c-.66.04-1.19-.4-1.22-.99-.03-.59.43-1.08 1.1-1.13l5.37-.39-4.53-3.02c-.54-.36-.68-1.04-.31-1.54.37-.5 1.06-.59 1.57-.22l4.29 3.18-.7-5.43c-.08-.65.34-1.2.93-1.26.05-.01.1-.01.15-.01Z"/></svg>',
    gmail: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.5 7.4v10.2c0 .9.7 1.6 1.6 1.6h2.1v-7.1l4.8 3.6 4.8-3.6v7.1h2.1c.9 0 1.6-.7 1.6-1.6V7.4c0-1.4-1.6-2.2-2.7-1.3L12 10.5 6.2 6.1C5.1 5.2 3.5 6 3.5 7.4z" fill="#EA4335"/><path d="M3.5 7.4v10.2c0 .9.7 1.6 1.6 1.6h2.1v-7.8L3.5 8.6V7.4z" fill="#4285F4"/><path d="M20.5 7.4v10.2c0 .9-.7 1.6-1.6 1.6h-2.1v-7.8l3.7-2.8V7.4z" fill="#34A853"/><path d="M16.8 11.4V6.9l1-.8c1.1-.9 2.7-.1 2.7 1.3v1.2l-3.7 2.8z" fill="#FBBC04"/><path d="M7.2 11.4V6.9l-1-.8C5.1 5.2 3.5 6 3.5 7.4v1.2l3.7 2.8z" fill="#C5221F"/></svg>',
    gcal: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16.5" rx="2.8" fill="#FFFFFF" stroke="#4285F4" stroke-width="1.8"/><path d="M16.5 4h1.2A2.8 2.8 0 0120.5 6.8V8h-4V4z" fill="#EA4335"/><path d="M20.5 16v1.7a2.8 2.8 0 01-2.8 2.8H16V16h4.5z" fill="#34A853"/><path d="M3.5 16H8v4.5H6.3A2.8 2.8 0 013.5 17.7V16z" fill="#FBBC04"/><text x="12" y="15.4" text-anchor="middle" fill="#1A73E8" font-size="9.5" font-weight="800" font-family="-apple-system,sans-serif">31</text></svg>',
    apple: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.2 3.3c.7-.9 1.2-2.1 1-3.3-1 .1-2.3.7-3 1.6-.6.8-1.2 2-1 3.2 1.2.1 2.3-.6 3-1.5zM18.9 13c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.8-2.1-1.6-.2-3.1 1-3.9 1-.8 0-2.1-.9-3.4-.9-1.8 0-3.4 1-4.3 2.6-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.9 3.4-.9s2 .9 3.4.8c1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.5-3-.1-.1-2.9-1.1-2.9-4.2z" transform="translate(0, 0.8) scale(0.92)" transform-origin="12 12"/></svg>',
    notion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#111111" d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.139c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"/></svg>',
    hubspot: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="15.2" cy="13.2" r="4.1" stroke="#FF7A59" stroke-width="2.2"/><circle cx="15.2" cy="5.2" r="1.7" fill="#FF7A59"/><path d="M15.2 6.8v2.3" stroke="#FF7A59" stroke-width="2.1" stroke-linecap="round"/><circle cx="6.2" cy="10.2" r="1.9" fill="#FF7A59"/><path d="M7.9 10.8l3.5 1.3" stroke="#FF7A59" stroke-width="2.1" stroke-linecap="round"/><circle cx="8.2" cy="18.3" r="1.6" fill="#FF7A59"/><path d="M9.6 17.3l2.6-1.7" stroke="#FF7A59" stroke-width="2.1" stroke-linecap="round"/></svg>',
    slack: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="#E01E5A" d="M6 15a2 2 0 1 1-2-2h2v2zm1 0a2 2 0 1 1 4 0v5a2 2 0 1 1-4 0v-5z"/><path fill="#36C5F0" d="M9 6a2 2 0 1 1 2-2v2H9zm0 1a2 2 0 1 1 0 4H4a2 2 0 1 1 0-4h5z"/><path fill="#2EB67D" d="M18 9a2 2 0 1 1 2 2h-2V9zm-1 0a2 2 0 1 1-4 0V4a2 2 0 1 1 4 0v5z"/><path fill="#ECB22E" d="M15 18a2 2 0 1 1-2 2v-2h2zm0-1a2 2 0 1 1 0-4h5a2 2 0 1 1 0 4h-5z"/></svg>',
    cursor: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#111111" d="M12 1.5 21 6.7v10.6L12 22.5 3 17.3V6.7L12 1.5Z"/><path fill="#525866" d="M12 1.5 21 6.7 12 12 3 6.7 12 1.5Z"/><path fill="#ffffff" d="M12 5.4 18.8 9.3 12 19.2v-7.2L5.2 9.3 12 5.4Z" opacity=".92"/></svg>',
    linear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#5E6AD2" d="M2.28 13.79a9.97 9.97 0 0 0 7.93 7.93l-7.93-7.93Zm-.3-2.6 10.83 10.83a9.9 9.9 0 0 0 1.73-.38L2.36 9.46a9.9 9.9 0 0 0-.38 1.73Zm1.02-3.42 13.23 13.23a10 10 0 0 0 1.38-.82L3.82 6.39a10 10 0 0 0-.82 1.38Zm2.03-2.54L18.77 18.97A10 10 0 1 0 5.03 5.23Z"/></svg>',
    shield: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.1l4.7 1.8v3.6c0 3.1-2 5.4-4.7 6.3-2.7-.9-4.7-3.2-4.7-6.3V3.9L8 2.1z"/><path d="M6 8.1l1.4 1.4 2.8-3"/></svg>'
  };

  /* Crisp UI micro-icons for authentic native macOS / SaaS app chrome */
  const UI = {
    lights: '<span class="r1-mac-lights" aria-hidden="true"><i></i><i></i><i></i></span>',
    search: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L13.5 13.5"/></svg>',
    home: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 7.2L8 2.8l5.5 4.4V13a.8.8 0 01-.8.8H3.3a.8.8 0 01-.8-.8V7.2z"/></svg>',
    chat: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.2A1.7 1.7 0 014.7 2.5h6.6A1.7 1.7 0 0113 4.2v5a1.7 1.7 0 01-1.7 1.7H6.8L4 13.2v-2.3H4.7A1.7 1.7 0 013 9.2v-5z"/></svg>',
    bell: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 6.5a3.8 3.8 0 117.6 0c0 3 1.2 4 1.2 4H3s1.2-1 1.2-4z"/><path d="M6.8 12.6a1.3 1.3 0 002.4 0"/></svg>',
    more: '<svg viewBox="0 0 16 16" fill="currentColor"><circle cx="3.5" cy="8" r="1.2"/><circle cx="8" cy="8" r="1.2"/><circle cx="12.5" cy="8" r="1.2"/></svg>',
    compose: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M9.8 3.2l3 3-7.2 7.2H2.6v-3l7.2-7.2z"/></svg>',
    sidebar: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="2.2" y="2.8" width="11.6" height="10.4" rx="1.8"/><path d="M6 2.8v10.4"/></svg>',
    headset: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"><path d="M3 9v-.8a5 5 0 0110 0V9"/><rect x="2" y="8.8" width="2.4" height="4" rx="1"/><rect x="11.6" y="8.8" width="2.4" height="4" rx="1"/></svg>',
    copy: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.4"/><path d="M3.5 10.5V3.8A1.3 1.3 0 014.8 2.5h6.7"/></svg>',
    thumbUp: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 7.2L7.7 2.8c.6 0 1.4.4 1.4 1.4v2.3h3a1.2 1.2 0 011.2 1.4l-.7 4.1a1.3 1.3 0 01-1.3 1H5.5V7.2zM2.5 7.2h3v5.8h-3z"/></svg>',
    send: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M2.2 2.6l11.8 5.4-11.8 5.4 1.9-4.5 5.4-.9-5.4-.9-1.9-4.5z"/></svg>',
    clip: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"><path d="M11.6 5.2L6.4 10.4a1.6 1.6 0 01-2.3-2.3l5.7-5.7a2.8 2.8 0 014 4L8 12.2a4 4 0 01-5.6-5.6l5-5"/></svg>',
    link: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"><path d="M6.8 9.2l2.4-2.4M5.4 7.5L4 8.9a2.2 2.2 0 103.1 3.1l1.4-1.4M10.6 8.5L12 7.1A2.2 2.2 0 108.9 4L7.5 5.4"/></svg>',
    trash: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M3 4.5h10M6 4.5V3h4v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/></svg>',
    folder: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.2 4.4A1.2 1.2 0 013.4 3.2h3l1.3 1.4h4.9a1.2 1.2 0 011.2 1.2v6a1.2 1.2 0 01-1.2 1.2H3.4a1.2 1.2 0 01-1.2-1.2V4.4z"/></svg>',
    checkCircle: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"><circle cx="8" cy="8" r="5.6"/><path d="M5.6 8.1l1.6 1.6 3.2-3.3"/></svg>',
    lock: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="3.5" y="7.2" width="9" height="6.2" rx="1.4"/><path d="M5.5 7.2V5.3a2.5 2.5 0 015 0v1.9"/></svg>',
    phone: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M4.2 2.6h2.1l.9 2.5-1.3 1a8.2 8.2 0 003.9 3.9l1-1.3 2.6.9v2.1a1.2 1.2 0 01-1.3 1.2A10.6 10.6 0 013 3.9a1.2 1.2 0 011.2-1.3z"/></svg>',
    mail: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="2.2" y="3.5" width="11.6" height="9" rx="1.4"/><path d="M2.6 4.2L8 8.4l5.4-4.2"/></svg>',
    cal: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="2.4" y="3.4" width="11.2" height="10.2" rx="1.6"/><path d="M5.3 2v2.4M10.7 2v2.4M2.4 6.6h11.2"/></svg>',
    note: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><rect x="3" y="2.4" width="10" height="11.2" rx="1.5"/><path d="M5.4 5.8h5.2M5.4 8.4h5.2M5.4 11h3.2"/></svg>',
    branch: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="4.5" cy="3.8" r="1.5"/><circle cx="4.5" cy="12.2" r="1.5"/><circle cx="11.5" cy="6.2" r="1.5"/><path d="M4.5 5.3v5.4M11.5 7.7c0 2-1.6 2.5-4.4 2.5H4.5"/></svg>',
    table: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.4" y="3" width="11.2" height="10" rx="1.4"/><path d="M2.4 6.3h11.2M6.8 6.3V13"/></svg>',
    board: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2.4" y="3" width="3.1" height="10" rx=".8"/><rect x="6.5" y="3" width="3.1" height="6.8" rx=".8"/><rect x="10.6" y="3" width="3" height="8.5" rx=".8"/></svg>',
    inbox: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M2.6 8.8L4 3.4h8l1.4 5.4v3.8a1 1 0 01-1 1H3.6a1 1 0 01-1-1V8.8z"/><path d="M2.6 8.8h3.1l1 1.6h2.6l1-1.6h3.1"/></svg>',
    star: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"><path d="M8 2.4l1.7 3.4 3.8.6-2.7 2.6.6 3.7L8 10.9 4.6 12.7l.6-3.7-2.7-2.6 3.8-.6L8 2.4z"/></svg>',
    keep: '<svg viewBox="0 0 16 16" fill="none"><rect x="2.2" y="2.2" width="11.6" height="11.6" rx="2.2" fill="#FBBC04"/><path d="M8 5a2.2 2.2 0 00-1.2 4v1h2.4V9A2.2 2.2 0 008 5z" fill="#FFF"/><rect x="6.8" y="10.8" width="2.4" height=".9" rx=".4" fill="#FFF"/></svg>',
    tasks: '<svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="5.8" stroke="#1A73E8" stroke-width="1.7"/><path d="M5.6 8.2l1.8 1.8 4.4-4.4" stroke="#1A73E8" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const CASES = [
    {
      id: 'claude',
      scope: 'personal',
      backdrop: ASSET_BASE + 'media/wf-work-editorial.webp',
      dockName: { zh: 'Claude', en: 'Claude' },
      turns: [
        {
          avatar: ASSET_BASE + 'media/av-maya.webp?v=v15',
          name: 'Maya',
          html: {
            zh: "“咱们先不讲后台，<span class=\"r1-ac-hl\">直接给他们看写好的邮件</span>吧。”",
            en: "“Do we really need the dashboard up front? I’d <span class=\"r1-ac-hl\">show the email you get after the call</span>.”"
          }
        },
        {
          avatar: ASSET_BASE + 'media/av-alex.webp?v=v16',
          name: 'Leo',
          html: {
            zh: "“对哦，我上午刚好列了<span class=\"r1-ac-hl\">七个例子</span>，我让克劳德把它们加进去。”",
            en: "“Oh, yeah. I’ve got <span class=\"r1-ac-hl\">seven examples</span> from this morning. I’ll have Claude work those in.”"
          }
        }
      ],
      renderMock(zh) {
        return `
          <div class="r1-app r1-app--claude">
            <aside class="cl-nav" aria-hidden="true">
              <div class="cl-nav-top">
                ${UI.lights}
                <span class="cl-nav-ico">${UI.sidebar}</span>
              </div>
              <div class="cl-brand">${BRAND_SVGS.claude}<span>Claude</span></div>
              <div class="cl-new-btn"><span class="cl-new-plus">+</span><span>${zh ? '新建对话' : 'New chat'}</span></div>
              <ul class="cl-nav-menu">
                <li>${UI.chat}<span>${zh ? '对话' : 'Chats'}</span></li>
                <li class="is-on">${UI.folder}<span>${zh ? '项目' : 'Projects'}</span></li>
                <li>${UI.note}<span>Artifacts</span></li>
              </ul>
              <div class="cl-recents-head">${zh ? '最近' : 'Recents'}</div>
              <ul class="cl-recents">
                <li class="is-on">${zh ? 'R1 官网结构重构' : 'R1 Landing Rewrite'}</li>
                <li>${zh ? '团队报价核对' : 'Team pricing'}</li>
                <li>${zh ? '声学双麦规格梳理' : 'Dual-Mic Spec'}</li>
              </ul>
              <div class="cl-user">
                <span class="cl-user-av">L</span>
                <div><strong>Leo</strong><small>Pro plan</small></div>
              </div>
            </aside>

            <div class="cl-center">
              <header class="cl-topbar">
                <div class="cl-crumb">
                  <span>Projects</span><i>/</i><strong>R1 Product Core</strong>
                  <span class="cl-star">${UI.star}</span>
                </div>
                <span class="cl-share">${zh ? '分享' : 'Share'}</span>
              </header>

              <div class="cl-stream">
                <div class="cl-human">
                  <span class="cl-human-av">L</span>
                  <div class="cl-human-msg">${zh ? '按刚才我和 Maya 聊的方向，结合上午那 7 个场景，给我一版极简官网结构。' : 'Using what Maya and I just agreed on plus this morning’s 7 scenarios, draft a clean landing structure.'}</div>
                </div>

                <div class="cl-assistant">
                  <div class="cl-tool-read">
                    <span class="cl-tool-dot"></span>
                    <span>${zh ? '已读取项目知识库 · 12-07_定位讨论.md（10:15 + 14:20）' : 'Read Project knowledge · 12-07_Positioning.md (10:15 + 14:20)'}</span>
                  </div>
                  <div class="cl-prose">
                    <p>${zh ? '已结合 14:20 工位结论与 10:15 个人思路，建议放弃复杂后台演示，改用两层结构：' : 'Combining your 14:20 desk alignment with the 10:15 solo note, skip dashboard demos and structure the page in two layers:'}</p>
                    <ol>
                      <li>${zh ? '<strong>首屏直给硬件定位：</strong>Mac 侧插静默在线，说完直接落进每天用的 App。' : '<strong>Lead with presence:</strong> Seated flush on Mac, landing real output in daily apps.'}</li>
                      <li>${zh ? '<strong>7 款经典 App 实景：</strong>按个人私有（Claude / Gmail / Apple）与团队协作分组呈现。' : '<strong>7 classic app scenes:</strong> Split clearly by Personal (Claude / Gmail / Apple) vs. Team.'}</li>
                    </ol>
                  </div>
                  <div class="cl-actions" aria-hidden="true">
                    <span>${UI.copy}</span>
                    <span>${UI.thumbUp}</span>
                    <span class="cl-actions-meta">${zh ? '引用 2 段 R1 语音上下文' : '2 R1 voice blocks cited'}</span>
                  </div>
                </div>
              </div>

              <div class="cl-composer" aria-hidden="true">
                <div class="cl-comp-input">${zh ? '继续向 Claude 追问…' : 'Reply to Claude…'}</div>
                <div class="cl-comp-bar">
                  <div class="cl-comp-left">
                    <span class="cl-comp-plus">+</span>
                    <span class="cl-mcp-tag"><i class="cl-mcp-dot"></i>rutta-r1 MCP</span>
                  </div>
                  <div class="cl-comp-right">
                    <span class="cl-model">Sonnet 4.6 ▾</span>
                    <span class="cl-send-up">↑</span>
                  </div>
                </div>
              </div>
            </div>

            <aside class="cl-know" aria-hidden="true">
              <div class="cl-know-head">
                <strong>${zh ? '项目知识库' : 'Project knowledge'}</strong>
                <span>14%</span>
              </div>
              <div class="cl-cap-bar"><i></i></div>
              <div class="cl-files">
                <div class="cl-file is-new">
                  <span class="cl-file-ext">MD</span>
                  <div class="cl-file-meta">
                    <strong>${zh ? '12-07_定位讨论.md' : '12-07_Positioning.md'}</strong>
                    <span>${zh ? '14:22 · R1 拼接 · 4.2 KB' : '14:22 · R1 sync · 4.2 KB'}</span>
                  </div>
                </div>
                <div class="cl-file">
                  <span class="cl-file-ext">MD</span>
                  <div class="cl-file-meta">
                    <strong>r1_pricing_rules.md</strong>
                    <span>Dec 5 · 1.8 KB</span>
                  </div>
                </div>
                <div class="cl-file">
                  <span class="cl-file-ext cl-file-ext--pdf">PDF</span>
                  <div class="cl-file-meta">
                    <strong>r1_hardware_spec.pdf</strong>
                    <span>Dec 2 · 310 KB</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>`;
      }
    },
    {
      id: 'gmail',
      scope: 'personal',
      backdrop: ASSET_BASE + 'media/vision-05-weekly.webp',
      dockName: { zh: 'Gmail & 日历', en: 'Gmail & Cal' },
      turns: [
        {
          avatar: ASSET_BASE + 'media/av-maya.webp?v=v15',
          name: 'Maya',
          html: {
            zh: "“哎，给<span class=\"r1-ac-hl\">莎拉</span>的报价发了吗？”",
            en: "“Hey, did <span class=\"r1-ac-hl\">Sarah</span> ever get that quote?”"
          }
        },
        {
          avatar: ASSET_BASE + 'media/av-sam.webp?v=v15',
          name: 'Sam',
          html: {
            zh: "“我<span class=\"r1-ac-hl\">今晚发</span>，十台对吧？对了，再约一下艾利克斯，<span class=\"r1-ac-hl\">下周二下午三点看原型</span>。”",
            en: "“Oh, I’ll <span class=\"r1-ac-hl\">send it tonight</span>. Ten units, right? And I’ll <span class=\"r1-ac-hl\">grab Alex Tuesday at three</span> to go over the prototype.”"
          }
        }
      ],
      renderMock(zh) {
        return `
          <div class="r1-app r1-app--gmail">
            <div class="gm-chrome" aria-hidden="true">
              ${UI.lights}
              <div class="gm-tab">${BRAND_SVGS.gmail}<span>${zh ? '草稿 (1) - sam@rutta.io' : 'Drafts (1) - sam@rutta.io'}</span></div>
              <div class="gm-url">${UI.lock}<span>mail.google.com/mail/u/0/#drafts</span></div>
            </div>

            <div class="gm-header" aria-hidden="true">
              <div class="gm-h-left">
                <span class="gm-burger"><i></i><i></i><i></i></span>
                ${BRAND_SVGS.gmail}
                <span class="gm-wordmark">Gmail</span>
              </div>
              <div class="gm-search">
                ${UI.search}
                <span>${zh ? '在邮件中搜索' : 'Search mail'}</span>
              </div>
              <div class="gm-h-right">
                <img src="${ASSET_BASE}media/av-sam.webp?v=v15" width="40" height="40" alt="">
              </div>
            </div>

            <div class="gm-body-grid">
              <aside class="gm-left" aria-hidden="true">
                <div class="gm-compose-fab">${UI.compose}<span>${zh ? '写邮件' : 'Compose'}</span></div>
                <ul class="gm-nav">
                  <li>${UI.inbox}<span>${zh ? '收件箱' : 'Inbox'}</span><em>12</em></li>
                  <li>${UI.star}<span>${zh ? '已加星标' : 'Starred'}</span></li>
                  <li class="is-on">${UI.note}<span>${zh ? '草稿' : 'Drafts'}</span><em>1</em></li>
                  <li>${UI.send}<span>${zh ? '已发送' : 'Sent'}</span></li>
                </ul>
              </aside>

              <div class="gm-draft-wrap">
                <div class="gm-sheet">
                  <div class="gm-sheet-head">
                    <strong>${zh ? '新邮件' : 'New Message'}</strong>
                    <span>${zh ? '草稿已保存 · 11:16' : 'Draft saved · 11:16'}</span>
                  </div>
                  <div class="gm-field">
                    <span class="gm-flabel">${zh ? '收件人' : 'To'}</span>
                    <span class="gm-chip"><i>S</i>Sarah Chen &lt;sarah@acmecorp.com&gt;</span>
                  </div>
                  <div class="gm-field">
                    <span class="gm-flabel">${zh ? '主题' : 'Subject'}</span>
                    <strong class="gm-subj">${zh ? 'Rutta Bar R1 · 10 台设备与 10 人订阅报价' : 'Rutta Bar R1 · Quote for 10 devices and 10 seats'}</strong>
                  </div>
                  <div class="gm-editor">
                    <p>${zh ? 'Hi Sarah，' : 'Hi Sarah,'}</p>
                    <p>${zh ? '按我们讨论的配置，费用如下。' : 'Here’s the quote we discussed.'}</p>
                    <ul>
                      <li>${zh ? '硬件　10 台 × $79 = $790（一次性）' : 'Hardware · 10 × $79 = $790 once'}</li>
                      <li>${zh ? '软件　10 人 × $30 = $300 / 月' : 'Software · 10 × $30 = $300/month'}</li>
                    </ul>
                    <p>${zh ? '如果设备数量或人数有变化，我可以调整报价。' : 'I can update the quote if the device or seat count changes.'}</p>
                  </div>
                  <div class="gm-sheet-foot">
                    <div class="gm-foot-l">
                      <span class="gm-send-btn">${zh ? '发送' : 'Send'}<i>▾</i></span>
                      <span class="gm-fmt-icons" aria-hidden="true"><b>A</b>${UI.clip}${UI.link}</span>
                    </div>
                    <div class="gm-foot-r">
                      <span>${zh ? '仅存草稿，待你发送' : 'Draft only'}</span>
                      ${UI.trash}
                    </div>
                  </div>
                </div>
              </div>

              <aside class="gm-cal" aria-label="Google Calendar panel">
                <div class="gm-cal-top">
                  <span class="gm-cal-title">${BRAND_SVGS.gcal}<span>${zh ? '日历' : 'Calendar'}</span></span>
                  <span class="gm-cal-nav">‹ ›</span>
                </div>
                <div class="gm-cal-day">
                  <span class="gm-cal-dow">${zh ? '周二' : 'TUE'}</span>
                  <span class="gm-cal-num">8</span>
                  <span class="gm-cal-mon">${zh ? '12 月' : 'Dec'}</span>
                </div>
                <div class="gm-cal-grid">
                  <div class="gm-cal-row">
                    <time>14:00</time>
                    <div class="gm-ev gm-ev--busy">
                      <strong>${zh ? '产品周会' : 'Product Sync'}</strong>
                      <span>14:00 – 14:45</span>
                    </div>
                  </div>
                  <div class="gm-cal-row">
                    <time>15:00</time>
                    <div class="gm-ev gm-ev--hold">
                      <strong>${zh ? '与 Alex 过新版原型' : 'Prototype w/ Alex'}</strong>
                      <span>${zh ? '15:00 – 15:30 · 待确认' : '15:00 – 15:30 · Hold'}</span>
                    </div>
                  </div>
                  <div class="gm-cal-row">
                    <time>16:00</time>
                    <div class="gm-ev-empty"></div>
                  </div>
                  <div class="gm-cal-row">
                    <time>17:00</time>
                    <div class="gm-ev-empty"></div>
                  </div>
                </div>
                <div class="gm-cal-foot">${zh ? '已避开 14:00 冲突 · 待确认邀请' : 'No conflict · Ready to send invite'}</div>
              </aside>

              <aside class="gm-rail" aria-hidden="true">
                <span class="gm-rail-ico is-on">${BRAND_SVGS.gcal}</span>
                <span class="gm-rail-ico">${UI.keep}</span>
                <span class="gm-rail-ico">${UI.tasks}</span>
              </aside>
            </div>
          </div>`;
      }
    },
    {
      id: 'apple',
      scope: 'personal',
      backdrop: ASSET_BASE + 'media/privacy-05-localmac.webp',
      dockName: { zh: 'Apple 备忘录', en: 'Apple Notes' },
      turns: [
        {
          avatar: ASSET_BASE + 'media/av-alex.webp?v=v16',
          name: 'Leo',
          html: {
            zh: "“哦，提醒我<span class=\"r1-ac-hl\">周五之前把域名续费了</span>。对了，唤醒的时候，重试间隔就用<span class=\"r1-ac-hl\">三秒、七秒，最长十五秒</span>。”",
            en: "“I need to <span class=\"r1-ac-hl\">renew the dev domain by Friday</span>. Oh, and for that wake issue, try <span class=\"r1-ac-hl\">three seconds, then seven, then fifteen max</span>.”"
          }
        }
      ],
      renderMock(zh) {
        return `
          <div class="r1-ap-windows">
            <div class="r1-app r1-app--notes">
              <div class="an-toolbar" aria-hidden="true">
                <div class="an-tb-l">
                  ${UI.lights}
                  <span class="an-tb-ico">${UI.sidebar}</span>
                  <span class="an-tb-ico an-tb-ico--gold">${UI.compose}</span>
                </div>
                <div class="an-tb-r">
                  <span class="an-tb-ico an-tb-ico--gold">${UI.checkCircle}</span>
                  <span class="an-tb-txt">Aa</span>
                  <span class="an-tb-ico an-tb-ico--gold">${UI.table}</span>
                  <span class="an-tb-ico">${UI.lock}</span>
                </div>
              </div>
              <div class="an-body">
                <aside class="an-list" aria-hidden="true">
                  <div class="an-list-sec">${zh ? '今天' : 'Today'}</div>
                  <div class="an-item is-sel">
                    <strong>${zh ? '开盖唤醒 Wi-Fi 重传优化' : 'Lid-Wake Wi-Fi Retry Cap'}</strong>
                    <span>09:42 ${zh ? '后台重传撞上 60s...' : 'Background retry hit...'}</span>
                    <em>${UI.folder}${zh ? '仅存我的 Mac' : 'On My Mac'}</em>
                  </div>
                  <div class="an-list-sec">${zh ? '前 7 天' : 'Previous 7 Days'}</div>
                  <div class="an-item">
                    <strong>${zh ? 'R1 声纹门禁压测记录' : 'Voiceprint Gate Notes'}</strong>
                    <span>${zh ? '昨天  0.86 零误触' : 'Yesterday · 0.86 zero FP'}</span>
                  </div>
                  <div class="an-item">
                    <strong>${zh ? '包装内衬打样' : 'Packaging insert sample'}</strong>
                    <span>${zh ? '周四  阳极氧化铝灰...' : 'Thu · Bead-blasted tray'}</span>
                  </div>
                </aside>
                <div class="an-paper">
                  <div class="an-date">${zh ? '2026年12月7日 09:42' : 'December 7, 2026 at 09:42'}</div>
                  <h4>${zh ? '开盖唤醒 Wi-Fi 重传优化' : 'Lid-Wake Wi-Fi Retry Cap'}</h4>
                  <p>${zh ? '后台重传撞上 60s 固定退避窗口，导致休眠唤醒后短暂掉线。调整为阶梯重试上限：' : 'Background retry hit the 60s fixed backoff window on wake. Move to stepped backoff:'}</p>
                  <div class="an-code">retryBackoff: [3s, 7s, 15s]</div>
                  <ul class="an-checks">
                    <li><i class="an-chk-empty"></i><span>${zh ? '下午跑完 20 次合盖唤醒压测后合并' : 'Run 20x lid-wake stress pass this afternoon'}</span></li>
                    <li class="is-done"><i class="an-chk-done">✓</i><span>${zh ? '保持正常在线心跳策略不变' : 'Keep steady-state heartbeat unchanged'}</span></li>
                  </ul>
                  <div class="an-foot">${zh ? '仅存我的 Mac · 零云端同步' : 'On My Mac · Zero iCloud/cloud sync'}</div>
                </div>
              </div>
            </div>

            <div class="r1-app r1-app--reminders">
              <div class="ar-toolbar" aria-hidden="true">
                ${UI.lights}
                <span class="ar-local-tag">${zh ? '本机' : 'Local'}</span>
                <span class="ar-add">+</span>
              </div>
              <div class="ar-tiles" aria-hidden="true">
                <div class="ar-tile is-blue">
                  <div class="ar-tile-top"><span class="ar-tile-ico ar-tile-ico--blue">${UI.cal}</span><strong>1</strong></div>
                  <span>${zh ? '今天' : 'Today'}</span>
                </div>
                <div class="ar-tile">
                  <div class="ar-tile-top"><span class="ar-tile-ico ar-tile-ico--red">${UI.cal}</span><strong>3</strong></div>
                  <span>${zh ? '计划' : 'Scheduled'}</span>
                </div>
              </div>
              <div class="ar-main">
                <div class="ar-head">
                  <strong>${zh ? '今天' : 'Today'}</strong>
                  <span>1</span>
                </div>
                <div class="ar-row">
                  <span class="ar-ring" aria-hidden="true"></span>
                  <div class="ar-row-body">
                    <strong>${zh ? '续费 rutta-dev 测试域名' : 'Renew rutta-dev test domain'}</strong>
                    <small class="ar-sub">${zh ? '由 R1 本机 09:42 语音创建' : 'Captured locally by R1 · 09:42'}</small>
                    <span class="ar-due">${UI.cal}${zh ? '周五 18:00' : 'Fri 6:00 PM'}</span>
                  </div>
                </div>
                <div class="ar-done-sec">${zh ? '已完成 (1)' : 'Completed (1)'}</div>
                <div class="ar-row is-done">
                  <span class="ar-ring is-checked" aria-hidden="true">✓</span>
                  <div class="ar-row-body">
                    <strong>${zh ? '确认固件 v1.4.2 声纹门禁 0.86' : 'Verify v1.4.2 voiceprint gate 0.86'}</strong>
                    <small class="ar-sub">${zh ? '昨天 · 仅本机可见' : 'Yesterday · Local only'}</small>
                  </div>
                </div>
                <div class="ar-foot">${zh ? '团队空间与管理员不可见' : 'Invisible to team & admins'}</div>
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'notion',
      scope: 'team',
      backdrop: ASSET_BASE + 'media/value-tools-editorial.webp',
      dockName: { zh: 'Notion', en: 'Notion' },
      turns: [
        {
          avatar: ASSET_BASE + 'media/av-maya.webp?v=v15',
          name: 'Maya',
          html: {
            zh: "“三号来不及了。咱们<span class=\"r1-ac-hl\">改到十二月十号上线</span>吧，留一周再测测唤醒的问题。”",
            en: "“I don't think we'll make the third. Can we <span class=\"r1-ac-hl\">move the launch to December tenth</span>? That gives us more time to test it.”"
          }
        },
        {
          avatar: ASSET_BASE + 'media/av-sam.webp?v=v15',
          name: 'Sam',
          html: {
            zh: "“行啊，<span class=\"r1-ac-hl\">周一上午我把新排期发出去</span>。”",
            en: "“Yeah, that works. I’ll <span class=\"r1-ac-hl\">send the new dates out Monday morning</span>.”"
          }
        }
      ],
      renderMock(zh) {
        return `
          <div class="r1-app r1-app--notion">
            <aside class="nt-side" aria-hidden="true">
              <div class="nt-side-top">
                ${UI.lights}
                <span class="nt-collapse">«</span>
              </div>
              <div class="nt-ws">
                <span class="nt-ws-badge">R</span>
                <strong>Rutta Team</strong>
              </div>
              <ul class="nt-core">
                <li>${UI.search}<span>${zh ? '搜索' : 'Search'}</span></li>
                <li>${UI.home}<span>${zh ? '主页' : 'Home'}</span></li>
                <li>${UI.inbox}<span>${zh ? '收件箱' : 'Inbox'}</span><em>2</em></li>
              </ul>
              <div class="nt-sec">Teamspaces</div>
              <ul class="nt-tree">
                <li class="nt-tree-parent">▾ Product</li>
                <li class="is-on">${UI.table}<span>Q4 Launch Roadmap</span></li>
                <li>${UI.note}<span>${zh ? '官网改版思路' : 'Site Structure'}</span></li>
                <li>${UI.board}<span>${zh ? '客户名单' : 'Customers'}</span></li>
                <li>${UI.folder}<span>Firmware v1.4</span></li>
              </ul>
            </aside>

            <div class="nt-main">
              <header class="nt-topbar" aria-hidden="true">
                <div class="nt-crumb">Product <i>/</i> <span>Q4 Launch Roadmap</span></div>
                <div class="nt-top-r">
                  <span>${zh ? '1 分钟前编辑' : 'Edited 1m ago'}</span>
                  <span class="nt-share">${zh ? '共享' : 'Share'}</span>
                  ${UI.star}
                  ${UI.more}
                </div>
              </header>

              <div class="nt-page">
                <div class="nt-title-row">
                  <span class="nt-page-ico">${BRAND_SVGS.notion}</span>
                  <h4>${zh ? 'Q4 公开上线排期表' : 'Q4 Launch Roadmap'}</h4>
                </div>

                <div class="nt-db-bar">
                  <div class="nt-views" aria-hidden="true">
                    <span class="is-on">${UI.table}${zh ? '排期表' : 'Table'}</span>
                    <span>${UI.board}${zh ? '看板' : 'Board'}</span>
                    <span>${UI.cal}${zh ? '时间轴' : 'Timeline'}</span>
                  </div>
                  <div class="nt-db-tools" aria-hidden="true">
                    <span>Filter</span>
                    <span>Sort</span>
                    <span class="nt-new-btn">${zh ? '新建' : 'New'}<i>▾</i></span>
                  </div>
                </div>

                <table class="nt-table">
                  <thead>
                    <tr>
                      <th><i>Aa</i>${zh ? '里程碑 / 任务' : 'Milestone / Task'}</th>
                      <th>${UI.cal}${zh ? '目标时间' : 'Target Date'}</th>
                      <th>${zh ? '负责人' : 'Owner'}</th>
                      <th>${zh ? '状态' : 'Status'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="is-edited">
                      <td><strong>${zh ? 'R1 公开上线里程碑' : 'R1 Public Launch'}</strong></td>
                      <td><span class="nt-del">${zh ? '12/03' : 'Dec 3'}</span><span class="nt-new">${zh ? '12 月 10 日' : 'Dec 10'}</span></td>
                      <td><span class="nt-person"><img src="${ASSET_BASE}media/av-maya.webp?v=v15" width="36" height="36" alt="Maya">Maya</span></td>
                      <td><span class="nt-tag nt-tag--amber"><i></i>${zh ? '已顺延' : 'Shifted'}</span></td>
                    </tr>
                    <tr>
                      <td>${zh ? '周一上午同步最新排期' : 'Share new date Monday morning'}</td>
                      <td>${zh ? '周一 10:00' : 'Mon 10:00'}</td>
                      <td><span class="nt-person"><img src="${ASSET_BASE}media/av-sam.webp?v=v15" width="36" height="36" alt="Sam">Sam</span></td>
                      <td><span class="nt-tag nt-tag--blue"><i></i>${zh ? '待同步' : 'To do'}</span></td>
                    </tr>
                    <tr>
                      <td>${zh ? '合盖休眠唤醒压测回归' : 'Lid-closed wakeup QA pass'}</td>
                      <td>${zh ? '本周五' : 'This Fri'}</td>
                      <td><span class="nt-person"><img src="${ASSET_BASE}media/av-alex.webp?v=v16" width="36" height="36" alt="Leo">Leo</span></td>
                      <td><span class="nt-tag nt-tag--blue"><i></i>${zh ? '进行中' : 'In progress'}</span></td>
                    </tr>
                    <tr>
                      <td>${zh ? '包装盒丝印终稿确认' : 'Box silkscreen sign-off'}</td>
                      <td>${zh ? '12 月 4 日' : 'Dec 4'}</td>
                      <td><span class="nt-person"><img src="${ASSET_BASE}media/av-maya.webp?v=v15" width="36" height="36" alt="Maya">Maya</span></td>
                      <td><span class="nt-tag nt-tag--green"><i></i>${zh ? '已完成' : 'Done'}</span></td>
                    </tr>
                  </tbody>
                </table>
                <div class="nt-add-row" aria-hidden="true">+ ${zh ? '新建页面' : 'New page'}</div>

                <div class="nt-callout">
                  <span class="nt-callout-ico">R</span>
                  <div><strong>${zh ? 'R1 原位更新出处：' : 'R1 provenance:'}</strong> ${zh ? '周二 16:40 白板讨论 · Maya & Sam 已确认（原因：预留 1 周休眠回归测试）' : 'Tue 16:40 whiteboard · Confirmed by Maya & Sam (+1 week QA buffer)'}</div>
                </div>
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'hubspot',
      scope: 'team',
      backdrop: ASSET_BASE + 'media/value-decisions-editorial.webp',
      dockName: { zh: 'HubSpot', en: 'HubSpot' },
      turns: [
        {
          avatar: ASSET_BASE + 'media/av-sam.webp?v=v15',
          name: 'Sam',
          html: {
            zh: "“哎，你听出来了吗？他们技术总监问了两遍，<span class=\"r1-ac-hl\">录音会不会传到网上</span>。”",
            en: "“Did you catch that? Their CTO asked twice if <span class=\"r1-ac-hl\">the audio goes to the cloud</span>.”"
          }
        },
        {
          avatar: ASSET_BASE + 'media/av-maya.webp?v=v15',
          name: 'Maya',
          html: {
            zh: "“嗯，<span class=\"r1-ac-hl\">周二给她看一下，录音只存在本机</span>。再让她试试静音开关。”",
            en: "“Yeah. <span class=\"r1-ac-hl\">On Tuesday, let’s show her it stays on the Mac</span>. And let her try the mute switch.”"
          }
        }
      ],
      renderMock(zh) {
        return `
          <div class="r1-app r1-app--hubspot">
            <div class="hs-chrome" aria-hidden="true">
              ${UI.lights}
              <div class="hs-tab">${BRAND_SVGS.hubspot}<span>Acme Corp · Deals | HubSpot</span></div>
              <div class="hs-url">${UI.lock}<span>app.hubspot.com/contacts/deals/acme-r1</span></div>
            </div>

            <div class="hs-navbar" aria-hidden="true">
              <div class="hs-nav-l">
                ${BRAND_SVGS.hubspot}
                <div class="hs-search">${UI.search}<span>Search HubSpot</span></div>
              </div>
              <div class="hs-nav-r">
                <span>+</span>
                ${UI.phone}
                ${UI.bell}
                <span class="hs-user"><img src="${ASSET_BASE}media/av-sam.webp?v=v15" width="32" height="32" alt="">Sam ▾</span>
              </div>
            </div>

            <div class="hs-workspace">
              <aside class="hs-left">
                <div class="hs-back">‹ Deals</div>
                <div class="hs-deal-title">Acme Corp · ${zh ? "10 台硬件" : "10 devices"}</div>
                <div class="hs-amount-row">
                  <strong>$790</strong>
                  <span class="hs-lock-pill">${UI.lock}${zh ? '金额锁定' : 'Locked'}</span>
                </div>
                <div class="hs-stage-txt">${zh ? '阶段：技术合规评估' : 'Stage: Security Evaluation'}</div>
                <div class="hs-bars" aria-hidden="true"><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i></i></div>

                <div class="hs-actions" aria-hidden="true">
                  <div><span>${UI.note}</span><small>Note</small></div>
                  <div><span>${UI.mail}</span><small>Email</small></div>
                  <div><span>${UI.phone}</span><small>Call</small></div>
                  <div><span>${UI.checkCircle}</span><small>Task</small></div>
                  <div><span>${UI.cal}</span><small>Meet</small></div>
                </div>

                <div class="hs-about">
                  <div class="hs-about-h">▾ ${zh ? '商机属性' : 'About this deal'}</div>
                  <div class="hs-prop"><span>Close date</span><strong>2026-12-20</strong></div>
                  <div class="hs-prop"><span>Next step</span><strong>${zh ? '下周二演示本机处理' : 'Tue local-audio demo'}</strong></div>
                  <div class="hs-prop"><span>Deal owner</span><strong>Sam</strong></div>
                </div>
              </aside>

              <div class="hs-feed">
                <div class="hs-tabs" aria-hidden="true">
                  <span>Overview</span>
                  <span>Activities</span>
                  <span class="is-on">Notes (1)</span>
                  <span>Emails</span>
                  <span>Calls</span>
                </div>

                <div class="hs-feed-body">
                  <div class="hs-card hs-card--note">
                    <div class="hs-card-head">
                      <span class="hs-card-type">▾ ${UI.note}<strong>${zh ? '备注 · 会后讨论' : 'Note · After the call'}</strong></span>
                      <span class="hs-card-meta">
                        <span class="hs-pin">Pinned</span>
                        <time>15:04</time>
                      </span>
                    </div>
                    <ul class="hs-bullets">
                      <li><strong>${zh ? '客户顾虑：' : 'Concern:'}</strong> ${zh ? 'CTO 担心原始录音会上传到云端。' : 'The CTO is worried about raw audio leaving the Mac.'}</li>
                      <li><strong>${zh ? '策略调整：' : 'Strategy:'}</strong> ${zh ? '周二演示 Mac 本机处理和实体静音开关。' : 'Show local processing and the mute switch on Tuesday.'}</li>
                    </ul>
                    <div class="hs-card-foot">
                      <span>${zh ? '已关联：' : 'Associated:'} <a aria-disabled="true">Acme Corp</a> · <a aria-disabled="true">Sarah Chen</a></span>
                      <span class="hs-avs">
                        <img src="${ASSET_BASE}media/av-sam.webp?v=v15" width="36" height="36" alt="Sam">
                        <img src="${ASSET_BASE}media/av-maya.webp?v=v15" width="36" height="36" alt="Maya">
                      </span>
                    </div>
                  </div>

                  <div class="hs-card hs-card--call">
                    <div class="hs-card-head">
                      <span class="hs-card-type">▸ ${UI.phone}<strong>Zoom ${zh ? '通话已结束' : 'Call Ended'}</strong></span>
                      <time>14:30 – 15:02</time>
                    </div>
                    <p class="hs-call-sub">${zh ? '本次会议记录到此结束。' : 'Meeting notes end here.'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'slack',
      scope: 'team',
      backdrop: ASSET_BASE + 'media/stage-sync-moment.webp',
      dockName: { zh: 'Slack', en: 'Slack' },
      turns: [
        {
          avatar: ASSET_BASE + 'media/av-sam.webp?v=v15',
          name: 'Sam',
          html: {
            zh: "“等等，<span class=\"r1-ac-hl\">远程那几位同事</span>知道咱们改时间了吗？”",
            en: "“Hey, did anybody tell <span class=\"r1-ac-hl\">the folks working from home</span>?”"
          }
        },
        {
          avatar: ASSET_BASE + 'media/av-maya.webp?v=v15',
          name: 'Maya',
          html: {
            zh: "“哎，还真忘了。我<span class=\"r1-ac-hl\">在群里说一声</span>，<span class=\"r1-ac-hl\">十二月十号上线</span>，就别再开会了。”",
            en: "“Oh, good catch. I’ll <span class=\"r1-ac-hl\">post it in Slack</span>. We’re launching <span class=\"r1-ac-hl\">December tenth</span>, so we can skip that meeting.”"
          }
        }
      ],
      renderMock(zh) {
        return `
          <div class="r1-app r1-app--slack">
            <div class="sl-topbar" aria-hidden="true">
              <div class="sl-tb-l">
                ${UI.lights}
                <span class="sl-hist">←</span>
                <span class="sl-hist">→</span>
              </div>
              <div class="sl-search">${UI.search}<span>${zh ? '搜索 Rutta Team' : 'Search Rutta Team'}</span></div>
              <div class="sl-tb-r">?</div>
            </div>

            <div class="sl-shell">
              <aside class="sl-iconrail" aria-hidden="true">
                <div class="sl-ws-ico">R</div>
                <div class="sl-rail-btn is-on">${UI.home}<span>Home</span></div>
                <div class="sl-rail-btn">${UI.chat}<span>DMs</span></div>
                <div class="sl-rail-btn">${UI.bell}<i class="sl-unread-dot"></i><span>Activity</span></div>
                <div class="sl-rail-btn">${UI.more}<span>More</span></div>
                <div class="sl-me">
                  <img src="${ASSET_BASE}media/av-alex.webp?v=v16" width="40" height="40" alt="">
                  <i class="sl-online"></i>
                </div>
              </aside>

              <aside class="sl-sidebar" aria-hidden="true">
                <div class="sl-sb-head">
                  <strong>Rutta Team ▾</strong>
                  <span class="sl-sb-new">${UI.compose}</span>
                </div>
                <ul class="sl-sb-quick">
                  <li>${UI.chat}<span>${zh ? '消息串' : 'Threads'}</span></li>
                  <li>${UI.headset}<span>${zh ? '抱团讨论' : 'Huddles'}</span></li>
                </ul>
                <div class="sl-sb-sec">▾ ${zh ? '频道' : 'Channels'}</div>
                <ul class="sl-chlist">
                  <li class="is-on"><i>#</i><span>product</span></li>
                  <li class="is-bold"><i>#</i><span>deals-war-room</span></li>
                  <li><i>#</i><span>firmware-r1</span></li>
                  <li><i>#</i><span>general</span></li>
                </ul>
                <div class="sl-sb-sec">▾ ${zh ? '私信' : 'Direct messages'}</div>
                <ul class="sl-dmlist">
                  <li><span class="sl-dm-av"><img src="${ASSET_BASE}media/av-maya.webp?v=v15" width="32" height="32" alt=""><i></i></span>Maya</li>
                  <li><span class="sl-dm-av"><img src="${ASSET_BASE}media/av-sam.webp?v=v15" width="32" height="32" alt=""><i></i></span>Sam</li>
                  <li><span class="sl-dm-av"><img src="${ASSET_BASE}media/av-alex.webp?v=v16" width="32" height="32" alt=""><i></i></span>Alex</li>
                </ul>
              </aside>

              <div class="sl-main">
                <header class="sl-ch-head">
                  <div class="sl-ch-row">
                    <strong># product ▾</strong>
                    <div class="sl-ch-tools" aria-hidden="true">
                      <span class="sl-members">
                        <img src="${ASSET_BASE}media/av-maya.webp?v=v15" width="32" height="32" alt="">
                        <img src="${ASSET_BASE}media/av-sam.webp?v=v15" width="32" height="32" alt="">
                        <img src="${ASSET_BASE}media/av-alex.webp?v=v16" width="32" height="32" alt="">
                        <em>4</em>
                      </span>
                      <span class="sl-huddle">${UI.headset}</span>
                    </div>
                  </div>
                  <div class="sl-ch-tabs" aria-hidden="true">
                    <span class="is-on">${zh ? '消息' : 'Messages'}</span>
                    <span>Canvas</span>
                    <span>${zh ? '文件' : 'Files'}</span>
                  </div>
                </header>

                <div class="sl-feed">
                  <div class="sl-msg sl-msg--dim">
                    <img class="sl-av" src="${ASSET_BASE}media/av-sam.webp?v=v15" width="64" height="64" alt="Sam">
                    <div class="sl-msg-body">
                      <div class="sl-mhead"><strong>Sam</strong><time>15:50</time></div>
                      <p>${zh ? 'Notion 上的项目排期刚更新，白板聊完同步一下。' : 'Updated the schedule in Notion — let me know after the whiteboard chat.'}</p>
                    </div>
                  </div>

                  <div class="sl-divider" aria-hidden="true"><span>${zh ? '今天' : 'Today'}</span></div>

                  <div class="sl-msg">
                    <span class="sl-bot-av">R</span>
                    <div class="sl-msg-body">
                      <div class="sl-mhead">
                        <strong>Rutta Bar R1</strong>
                        <span class="sl-app-badge">APP</span>
                        <time>16:42</time>
                      </div>
                      <p>${zh ? '白板 2 分钟排期变更（Maya · Leo · Sam 已确认）：' : '2-min whiteboard schedule update (confirmed by Maya, Leo & Sam):'}</p>
                      <div class="sl-block">
                        <div><strong>${zh ? '结论：' : 'Decision:'}</strong> ${zh ? 'Q4 上线顺延至 12 月 10 日（原 12/03），留出 1 周回归测试。' : 'Q4 launch moved to Dec 10 (was Dec 3) for 1 extra QA week.'}</div>
                        <div><strong>${zh ? '跟进：' : 'Next:'}</strong> ${zh ? 'Sam 周一上午同步新排期。Notion 排期与 3 条任务已顺延。' : 'Sam shares the new schedule Monday morning. Notion and 3 tasks updated.'}</div>
                        <div><strong>${zh ? '出处：' : 'Source:'}</strong> <span class="sl-link">Notion · Q4 Launch Roadmap ↗</span> · ${zh ? '原声留当事人本机' : 'Raw audio kept local'}</div>
                      </div>
                      <div class="sl-reacts">
                        <span class="sl-react is-me">👀 3</span>
                        <span class="sl-react">✅ 2</span>
                        <span class="sl-saved-note">${zh ? '免开 30 分钟对齐会' : 'Saved 30-min sync'}</span>
                      </div>
                    </div>
                  </div>

                  <div class="sl-msg">
                    <img class="sl-av" src="${ASSET_BASE}media/av-alex.webp?v=v16" width="64" height="64" alt="Alex">
                    <div class="sl-msg-body">
                      <div class="sl-mhead"><strong>Alex</strong><time>16:44</time></div>
                      <p>${zh ? '收到，我远程直接按 12 月 10 日更新发布稿，不用再拉会了 👍' : 'Got it — updating launch copy for Dec 10 from remote, no sync needed 👍'}</p>
                      <div class="sl-thread-link">
                        <img src="${ASSET_BASE}media/av-maya.webp?v=v15" width="24" height="24" alt="">
                        <strong>${zh ? '1 条回复' : '1 reply'}</strong>
                        <span>${zh ? '今天 16:45' : 'Last reply today at 16:45'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="sl-composer" aria-hidden="true">
                  <div class="sl-comp-fmt">
                    <b>B</b><i>I</i><s>S</s><span class="sl-sep"></span>${UI.link}<span class="sl-code-tag">&lt;/&gt;</span>
                  </div>
                  <div class="sl-comp-in">${zh ? '发消息给 #product' : 'Message #product'}</div>
                  <div class="sl-comp-foot">
                    <div class="sl-comp-l"><span>+</span><span>Aa</span><span>@</span></div>
                    <span class="sl-send-pill">${UI.send}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'cursor',
      scope: 'team',
      backdrop: ASSET_BASE + 'media/hero-r1-twilight-wide.webp',
      dockName: { zh: 'Cursor & Linear', en: 'Cursor & Linear' },
      turns: [
        {
          avatar: ASSET_BASE + 'media/av-maya.webp?v=v15',
          name: 'Maya',
          html: {
            zh: "“那个<span class=\"r1-ac-hl\">参数改了</span>以后，还有人不小心触发吗？”",
            en: "“Hey, any more false alarms with <span class=\"r1-ac-hl\">the new settings</span>?”"
          }
        },
        {
          avatar: ASSET_BASE + 'media/av-alex.webp?v=v16',
          name: 'Leo',
          html: {
            zh: "“一整天都没了。我从<span class=\"r1-ac-hl\">零点七八调到了零点八六</span>，这个<span class=\"r1-ac-hl\">工单可以关了</span>。”",
            en: "“Nope, not one all day. I went <span class=\"r1-ac-hl\">from point seven eight to point eight six</span>. We can <span class=\"r1-ac-hl\">close that ticket</span>.”"
          }
        }
      ],
      renderMock(zh) {
        return `
          <div class="r1-dev-windows">
            <div class="r1-app r1-app--cursor">
              <div class="cu-titlebar" aria-hidden="true">
                <div class="cu-tb-l">
                  ${UI.lights}
                  <span class="cu-arrows">← →</span>
                </div>
                <div class="cu-cmd">${UI.search}<span>r1-firmware</span></div>
                <div class="cu-tb-r">${BRAND_SVGS.cursor}</div>
              </div>

              <div class="cu-split">
                <div class="cu-editor">
                  <div class="cu-tabs" aria-hidden="true">
                    <span class="is-on"><i class="cu-ts">TS</i>voiceprint_gate.ts<em class="cu-dirty"></em></span>
                    <span><i class="cu-js">{}</i>acoustic_profile.json</span>
                  </div>
                  <div class="cu-crumb" aria-hidden="true">src › audio › voiceprint_gate.ts › VOICEPRINT_GATE</div>
                  <div class="cu-code">
                    <div class="cu-ln"><i>12</i><span class="c-com">// Local RAM voiceprint matching gate (v1.4.2)</span></div>
                    <div class="cu-ln"><i>13</i><span><em class="c-kw">export const</em> <em class="c-var">DISCARD_UNMATCHED_IN_RAM</em> = <em class="c-bool">true</em>;</span></div>
                    <div class="cu-ln"><i>14</i><span><em class="c-kw">export const</em> <em class="c-var">DUAL_MIC_BASELINE_MM</em> = <em class="c-num">15.7</em>;</span></div>
                    <div class="cu-ln cu-ln--del"><i>15</i><span>- <em class="c-kw">export const</em> <em class="c-var">VOICEPRINT_GATE</em> = <em class="c-num">0.78</em>;</span></div>
                    <div class="cu-ln cu-ln--add"><i>16</i><span>+ <em class="c-kw">export const</em> <em class="c-var">VOICEPRINT_GATE</em> = <em class="c-num">0.86</em>; <em class="c-com">// Leo · 17:15</em></span></div>
                    <div class="cu-diff-bar" aria-hidden="true">
                      <span class="cu-accept">Accept ⌘Y</span>
                      <span class="cu-reject">Reject ⌘N</span>
                      <span class="cu-diff-src">@rutta-r1 Local MCP</span>
                    </div>
                    <div class="cu-ln"><i>17</i><span><em class="c-kw">export const</em> <em class="c-var">WAKE_BACKOFF_MS</em> = [<em class="c-num">3000</em>, <em class="c-num">7000</em>, <em class="c-num">15000</em>];</span></div>
                  </div>
                </div>

                <aside class="cu-agent">
                  <div class="cu-agent-head" aria-hidden="true">
                    <span class="is-on">Agent</span>
                    <span>Ask</span>
                    <em class="cu-agent-plus">+</em>
                  </div>
                  <div class="cu-prompt">
                    <span class="cu-mcp-chip">@rutta-r1</span>
                    <p>${zh ? '按刚才工位评审定下的声纹门禁阈值更新固件配置。' : 'Update firmware config using the voiceprint gate we just locked.'}</p>
                  </div>
                  <div class="cu-steps">
                    <div class="cu-step"><span>✓</span>${zh ? '读取 MCP · Leo 17:15 评审结论' : 'Read MCP · Leo 17:15 review'}</div>
                    <div class="cu-step"><span>✓</span>${zh ? '修改 voiceprint_gate.ts (+1 -1)' : 'Edited voiceprint_gate.ts (+1 -1)'}</div>
                  </div>
                  <div class="cu-mini-in" aria-hidden="true">
                    <span>${zh ? '继续下达指令…' : 'Plan, search, build…'}</span>
                    <em>Claude 4.6</em>
                  </div>
                </aside>
              </div>

              <div class="cu-statusbar" aria-hidden="true">
                <div class="cu-sb-l">${UI.branch}<span>main*</span><span>✓ 0</span></div>
                <div class="cu-sb-r"><span>TypeScript</span><span class="cu-mcp-ok"><i></i>R1 MCP · 12ms</span></div>
              </div>
            </div>

            <div class="r1-app r1-app--linear">
              <div class="ln-head" aria-hidden="true">
                <span class="ln-crumb">${BRAND_SVGS.linear}<span>Rutta Hardware</span><i>›</i><strong>Firmware v1.4.2</strong></span>
                <span class="ln-sync">${zh ? '由 R1 语音自动结单 · 17:16' : 'Auto-closed via R1 · 17:16'}</span>
              </div>
              <div class="ln-row">
                <div class="ln-row-l">
                  <span class="ln-pri" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="ln-id">R1-108</span>
                  <span class="ln-done-ico" aria-hidden="true">✓</span>
                  <strong class="ln-title">${zh ? '固件 v1.4.2 声纹门禁阈值锁定 (0.86)' : 'Firmware v1.4.2 Voiceprint Gate Lock (0.86)'}</strong>
                </div>
                <div class="ln-row-r">
                  <span class="ln-pill"><i style="background:#818CF8"></i>Firmware</span>
                  <span class="ln-pill">v1.4.2</span>
                  <img class="ln-av" src="${ASSET_BASE}media/av-alex.webp?v=v16" width="32" height="32" alt="Leo">
                  <span class="ln-status">Done</span>
                </div>
              </div>
            </div>
          </div>`;
      }
    }
  ];

  const AUDIO_MANIFEST = {"hubspot":{"en":{"src":"audio/hubspot-en.mp3","duration":12.045,"turns":[{"speaker":"Sam","start":0,"end":4.709},{"speaker":"Maya","start":4.765,"end":12.045}],"waveform":[19,13,13,13,23,6,5,19,18,13,26,17,22,9,23,10,16,25,23,20,17,12,23,21,10,24,19,6,18,14,20,18,19,6,11,28,16,26,16,20,17,16,19,18,20,17,6,3,5,6,24,17,22,21,15,20,21,20,11,19,12,3]},"zh":{"src":"audio/hubspot-zh.mp3","duration":14.407,"turns":[{"speaker":"Sam","start":0,"end":7.997},{"speaker":"Maya","start":8.053,"end":14.407}],"waveform":[11,6,7,3,10,17,25,16,17,5,6,10,17,20,15,21,18,22,18,20,28,4,7,4,14,18,12,6,16,13,14,19,16,18,14,18,12,3,20,12,8,16,10,4,18,25,18,13,15,14,17,4,15,18,16,14,13,22,21,13,20,3]}},"gmail":{"en":{"src":"audio/gmail-en.mp3","duration":8.81,"turns":[{"speaker":"Maya","start":0,"end":2.567},{"speaker":"Sam","start":2.676,"end":8.81}],"waveform":[6,19,15,8,3,15,13,18,26,19,19,15,17,17,6,17,17,7,3,12,18,5,3,10,19,17,14,18,5,3,15,21,18,8,20,14,3,9,21,16,25,24,19,8,9,3,16,16,20,10,20,17,16,19,28,17,15,13,12,10,6,3]},"zh":{"src":"audio/gmail-zh.mp3","duration":9.016,"turns":[{"speaker":"Maya","start":0,"end":1.83},{"speaker":"Sam","start":1.94,"end":9.016}],"waveform":[7,5,3,19,21,16,13,16,18,8,17,25,8,8,13,16,15,19,19,11,23,16,14,15,13,16,8,3,23,17,11,3,15,11,28,20,23,22,17,18,21,9,4,17,13,11,16,22,11,14,25,14,12,7,3,19,10,8,13,15,12,3]}},"claude":{"en":{"src":"audio/claude-en.mp3","duration":10.143,"turns":[{"speaker":"Maya","start":0,"end":5.46},{"speaker":"Leo","start":5.533,"end":10.143}],"waveform":[13,17,18,16,16,16,17,16,17,20,15,6,16,8,3,4,5,4,19,11,21,19,16,20,16,15,19,12,12,18,10,18,16,6,28,8,22,19,3,10,20,21,18,17,15,14,12,10,12,13,12,12,8,8,19,8,18,12,12,11,10,3]},"zh":{"src":"audio/claude-zh.mp3","duration":8.616,"turns":[{"speaker":"Maya","start":0,"end":3.177},{"speaker":"Leo","start":3.25,"end":8.616}],"waveform":[7,12,17,20,20,12,15,16,6,6,15,20,20,10,14,25,25,16,18,21,16,14,7,12,28,26,8,4,3,17,14,25,14,11,23,12,12,23,13,14,17,17,15,6,5,4,4,18,20,13,23,18,24,20,11,17,11,22,17,11,6,3]}},"notion":{"en":{"src":"audio/notion-en.mp3","duration":11.12,"turns":[{"speaker":"Maya","start":0,"end":6.291},{"speaker":"Sam","start":6.364,"end":11.12}],"waveform":[18,20,12,17,22,18,14,22,19,4,13,23,21,21,22,15,14,16,20,16,18,10,4,6,20,19,22,21,20,19,19,13,18,15,11,9,17,16,3,10,23,3,6,25,17,11,3,15,15,20,20,23,18,28,20,5,8,21,24,20,12,3]},"zh":{"src":"audio/notion-zh.mp3","duration":10.496,"turns":[{"speaker":"Maya","start":0,"end":6.16},{"speaker":"Sam","start":6.233,"end":10.496}],"waveform":[10,18,18,13,18,11,3,26,20,20,20,23,20,22,15,22,20,18,9,3,25,19,22,15,3,17,15,17,22,8,6,15,22,16,20,12,8,16,18,28,17,6,4,4,12,28,22,21,13,21,6,18,14,15,16,16,19,26,20,14,12,3]}},"slack":{"en":{"src":"audio/slack-en.mp3","duration":10.962,"turns":[{"speaker":"Sam","start":0,"end":3.043},{"speaker":"Maya","start":3.152,"end":10.962}],"waveform":[13,22,6,3,14,22,21,17,21,10,22,8,16,15,14,18,16,3,28,18,15,8,16,11,5,5,13,21,17,12,17,19,16,16,4,3,5,5,3,15,25,21,13,16,17,18,20,11,17,9,4,10,24,17,16,16,20,21,17,17,12,3]},"zh":{"src":"audio/slack-zh.mp3","duration":11.69,"turns":[{"speaker":"Sam","start":0,"end":4.723},{"speaker":"Maya","start":4.832,"end":11.69}],"waveform":[13,19,9,4,4,4,24,13,17,20,15,14,20,11,6,3,18,17,15,15,16,18,28,23,21,5,7,4,4,3,11,20,25,17,6,8,16,23,19,27,21,12,3,5,4,5,17,19,18,18,17,16,20,19,6,7,16,19,16,22,15,4]}},"cursor":{"en":{"src":"audio/cursor-en.mp3","duration":9.818,"turns":[{"speaker":"Maya","start":0,"end":3.429},{"speaker":"Leo","start":3.502,"end":9.818}],"waveform":[7,23,10,3,17,22,22,19,26,20,19,17,16,10,22,21,26,18,22,21,17,9,24,28,3,22,19,3,13,20,23,27,22,23,12,3,27,22,22,20,20,24,21,21,9,19,17,3,14,16,11,14,8,4,22,22,27,22,17,15,15,3]},"zh":{"src":"audio/cursor-zh.mp3","duration":10.174,"turns":[{"speaker":"Maya","start":0,"end":4.29},{"speaker":"Leo","start":4.363,"end":10.174}],"waveform":[17,19,15,19,22,17,18,19,23,15,15,5,3,5,5,17,20,23,25,18,21,15,15,19,15,18,10,21,11,23,22,20,13,5,10,18,18,21,14,14,22,25,8,16,24,14,17,12,24,19,5,6,28,17,18,23,12,20,12,14,10,3]}},"apple":{"en":{"src":"audio/apple-en.mp3","duration":6.714,"turns":[{"speaker":"Leo","start":0,"end":6.714}],"waveform":[8,23,23,17,22,22,19,14,18,17,12,17,16,14,14,8,15,14,12,4,3,21,23,3,3,16,18,25,13,28,20,21,19,12,3,3,17,12,16,13,21,21,19,3,3,14,16,16,23,19,4,3,3,19,14,9,16,17,14,7,5,3]},"zh":{"src":"audio/apple-zh.mp3","duration":8.051,"turns":[{"speaker":"Leo","start":0,"end":8.051}],"waveform":[15,19,5,3,10,25,28,20,27,12,25,16,20,14,14,13,15,20,19,24,7,3,3,4,4,21,21,7,4,15,25,16,11,17,18,14,4,15,19,22,25,18,24,18,22,10,24,22,6,8,15,25,12,3,13,22,19,14,21,24,12,3]}}};

  const DAY_ORDER = ['hubspot', 'gmail', 'claude', 'notion', 'slack', 'cursor', 'apple'];

  const APP_ALIASES = {
    gmail: 'gmail', email: 'gmail', mail: 'gmail', calendar: 'gmail',
    claude: 'claude', ai: 'claude', agent: 'claude',
    apple: 'apple', notes: 'apple', reminders: 'apple',
    hubspot: 'hubspot', crm: 'hubspot', sales: 'hubspot',
    notion: 'notion', docs: 'notion',
    slack: 'slack', chat: 'slack',
    cursor: 'cursor', linear: 'cursor', code: 'cursor'
  };

  function isZh() {
    const lang = (window.ruttaI18n && window.ruttaI18n.getLang && window.ruttaI18n.getLang())
      || document.documentElement.lang
      || 'en';
    return lang === 'zh-CN' || lang === 'zh-TW';
  }

  function pick(obj, zh) {
    if (typeof obj === 'string') return obj;
    return zh ? (obj.zh || obj.en) : (obj.en || obj.zh);
  }

  function getCase(id) {
    return CASES.find(c => c.id === id) || CASES[0];
  }

  function buildRightColumn(c, zh) {
    const bgHtml = c.backdrop
      ? `<img class="r1-ac-right-bg" src="${c.backdrop}" alt="" aria-hidden="true" decoding="sync">`
      : '';
    return `
      <div class="r1-ac-right r1-ac-right--${c.id}">
        ${bgHtml}
        <div class="r1-ac-right-inner">
          ${c.renderMock(zh)}
        </div>
      </div>`;
  }

  window.R1 = {CASES, BRAND_SVGS, AUDIO_MANIFEST, DAY_ORDER, getCase, isZh, pick, buildRightColumn, APP_ALIASES};
})();
