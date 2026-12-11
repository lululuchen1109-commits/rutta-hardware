/* Rutta Bar R1 · Classic Apps Interactive Showcase Engine (v35 Native Desktop Fidelity)
   - Zero gimmick replay flash button; clean editorial prev/counter/next stepping
   - Pixel-authentic macOS desktop App interfaces (Slack, Claude Projects, Gmail + Calendar,
     Apple Notes + Reminders, Notion, HubSpot CRM, Cursor IDE + Linear) */
(() => {
  'use strict';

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
      backdrop: '',
      dockName: { zh: 'Claude', en: 'Claude' },
      context: {
        zh: '14:20 · 工位旁 · 自动串联上午 10:15 思路',
        en: '14:20 · At desk · Stitched with 10:15 AM thought'
      },
      scopeLabel: { zh: '个人常用 · 仅本人可见', en: 'Personal · Private' },
      headline: {
        zh: '聊完打开 Claude，直接接着往下做，不用再写 300 字背景',
        en: 'Open Claude right after talking — zero 300-word background recap'
      },
      transcriptMeta: {
        zh: '一键连接后自动生效 · OAuth / Local MCP',
        en: 'Active after 1-click connect · OAuth / Local MCP'
      },
      turns: [
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15',
          name: 'Maya',
          role: { zh: '14:20 工位旁', en: '14:20 Desk' },
          html: {
            zh: '“别把重点放在后台面板上，用户真正买单的是<span class="r1-ac-hl">插在 Mac 上不打扰，说完直接落进常用 App</span>。”',
            en: '“Don’t pitch another dashboard — people pay because <span class="r1-ac-hl">R1 stays out of the way and lands results in their real apps</span>.”'
          }
        },
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16',
          name: 'Leo',
          role: { zh: '串联上午 10:15 独白', en: 'Linked 10:15 AM note' },
          html: {
            zh: '“明白，把上午我提到的 <span class="r1-ac-hl">7 款常用 App 实例</span> 一起带给 Claude，马上重写官网结构。”',
            en: '“Got it — combine this with the <span class="r1-ac-hl">7 real app workflows</span> from my 10:15 note so Claude can draft the structure.”'
          }
        }
      ],
      why: {
        zh: '<strong>为什么软件做不到：</strong>R1 24h 随 Mac 静默在线，能把上午独处思路与下午桌边对话自动拼成一条完整上下文，同步进你的 Claude Project 知识库。',
        en: '<strong>Why software misses it:</strong> Staying quietly present on Mac, R1 stitches your 10:15 solo thought and 14:20 desk chat into one live Claude Project context.'
      },
      guard: {
        zh: '隐私边界：只写入你明确授权的 Claude Project，绝不读取无关聊天记录。',
        en: 'Safety boundary: Syncs only to the Claude Project you authorize — never reads unrelated chats.'
      },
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
                <li>${zh ? '早鸟定价口径核对' : 'Early-bird Pricing'}</li>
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
      backdrop: '',
      dockName: { zh: 'Gmail & 日历', en: 'Gmail & Cal' },
      context: {
        zh: '11:15 · 站立 45 秒口头承诺',
        en: '11:15 · 45-second standing promise'
      },
      scopeLabel: { zh: '个人常用 · 仅存草稿不代发', en: 'Personal · Drafts only' },
      headline: {
        zh: '随口答应发的报价与日程，草稿和预占已经替你备好',
        en: 'Casually promise a quote or meeting — draft and hold are waiting'
      },
      transcriptMeta: {
        zh: '一键连接后自动生效 · Google 仅草稿授权',
        en: 'Active after 1-click connect · Google Drafts only'
      },
      turns: [
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15',
          name: 'Sam',
          role: { zh: '11:15 工位旁', en: '11:15 Desk' },
          html: {
            zh: '“我今晚把 <span class="r1-ac-hl">10 台试点报价发给 Sarah</span>，按标准价加早鸟 6 折算；另外<span class="r1-ac-hl">下周二下午三点拉 Alex 过一版原型</span>。”',
            en: '“I’ll email <span class="r1-ac-hl">Sarah the 10-unit pilot quote tonight</span> with the 40% early-bird offer, and <span class="r1-ac-hl">book Tuesday 3 PM with Alex</span> to review the prototype.”'
          }
        }
      ],
      why: {
        zh: '<strong>为什么软件做不到：</strong>没人会为了路过工位的 45 秒去开录音软件；R1 把数字、收件人与避开冲突的日程预占一次备齐，消除“会后整理税”。',
        en: '<strong>Why software misses it:</strong> Nobody starts a recorder for a 45-second promise. R1 prepares the exact quote draft and checks Calendar availability automatically.'
      },
      guard: {
        zh: '隐私边界：只生成 Gmail 草稿与待确认日程，绝不未经点击自动发邮件。',
        en: 'Safety boundary: Creates Gmail Drafts & tentative holds only — never auto-sends emails.'
      },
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
                <img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15" width="40" height="40" alt="">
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
                    <strong class="gm-subj">${zh ? 'Rutta Bar R1 · 10 台团队试点报价方案' : 'Rutta Bar R1 · 10-Unit Team Pilot Quote'}</strong>
                  </div>
                  <div class="gm-editor">
                    <p>${zh ? 'Hi Sarah，' : 'Hi Sarah,'}</p>
                    <p>${zh ? '按刚确认的 10 人团队规模整理好试点报价，供你内部评估：' : 'Sharing the 10-seat pilot quote we just discussed:'}</p>
                    <ul>
                      <li>${zh ? '标准定价：$79 / 台 + $30 / 人 / 月' : 'Standard: $79 / device + $30 / member / mo'}</li>
                      <li>${zh ? '首批早鸟：入选赠 1 台 R1 正品，前 3 个月享 6 折（$18 / 人 / 月）' : 'Early-bird: 1 complimentary R1 + 40% off ($18/member/mo) for first 3 months'}</li>
                    </ul>
                    <p>${zh ? '随时告诉我方便的时间，我们约 15 分钟演示。' : 'Let me know a good time for a quick 15-min walkthrough.'}</p>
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
      backdrop: '',
      dockName: { zh: 'Apple 备忘录', en: 'Apple Notes' },
      context: {
        zh: '09:42 · 独处 28 秒自言自语 · 本机直写',
        en: '09:42 · 28s solo monologue · Local Mac IPC'
      },
      scopeLabel: { zh: '个人私密 · 零云端上传', en: 'Private · Local Mac' },
      headline: {
        zh: '独处随口念一句，0ms 本机分拣进苹果提醒事项与备忘录',
        en: 'Mutter a thought solo — filed locally to Apple Reminders & Notes'
      },
      transcriptMeta: {
        zh: '本机一键开启 · 无需账号登录',
        en: '1-click local toggle · No account sign-in'
      },
      turns: [
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16',
          name: 'Leo',
          role: { zh: '09:42 工位独处', en: '09:42 Solo at desk' },
          html: {
            zh: '“提醒我<span class="r1-ac-hl">周五前把测试域名续费了</span>；另外开盖唤醒慢是因为重传撞到 60 秒窗口，<span class="r1-ac-hl">改成 3s / 7s / 上限 15s</span>。”',
            en: '“Remind me to <span class="r1-ac-hl">renew the dev domain before Friday</span>. Also lid-wake lag hit the 60s retry cap — <span class="r1-ac-hl">change backoff to 3s / 7s / 15s</span>.”'
          }
        }
      ],
      why: {
        zh: '<strong>为什么软件做不到：</strong>不用掏手机、不用切窗口、不打断写代码心流；识别到只有你 1 个人说话，自动通过 macOS 本机直写，连团队管理员也完全看不见。',
        en: '<strong>Why software misses it:</strong> Keep your hands on the keyboard and stay in flow. Single-speaker voice thoughts write straight into macOS apps locally with zero cloud upload.'
      },
      guard: {
        zh: '隐私边界：全程在你的 Mac 本机完成，零云端上传，团队空间与管理员不可见。',
        en: 'Safety boundary: 100% local on your Mac — zero cloud upload and invisible to team admins.'
      },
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
                    <strong>${zh ? '首批包装内衬打样' : 'Batch 01 Packaging'}</strong>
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
      backdrop: '',
      dockName: { zh: 'Notion', en: 'Notion' },
      context: {
        zh: '16:40 · 白板旁 2 分钟改期 · 多台 R1 合并去重',
        en: '16:40 · 2m whiteboard pivot · Multi-R1 merged'
      },
      scopeLabel: { zh: '团队协作 · 当事人确认后同步', en: 'Team · Confirmed sync' },
      headline: {
        zh: '口头改了上线排期，原位更新 Notion 排期表而不建重复垃圾任务',
        en: 'Shift a launch date aloud — updates the existing Notion row in place'
      },
      transcriptMeta: {
        zh: '一键授权指定数据库 · 无需配置 Webhook',
        en: '1-click Notion OAuth · Pick databases once'
      },
      turns: [
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15',
          name: 'Maya',
          role: { zh: '16:40 会议室白板', en: '16:40 Whiteboard' },
          html: {
            zh: '“把公开上线从 <span class="r1-ac-hl">12 月 3 日顺延到 12 月 10 日</span>，给休眠回归多留一周测试。”',
            en: '“Let’s move launch from <span class="r1-ac-hl">Dec 3 to Dec 10</span> so QA has a full week for sleep-wake testing.”'
          }
        },
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15',
          name: 'Sam',
          role: { zh: '声纹认领', en: 'Claimed aloud' },
          html: {
            zh: '“收到，我<span class="r1-ac-hl">周一上午同步新排期给试点客户</span>。”',
            en: '“Got it — I’ll <span class="r1-ac-hl">update pilot customers Monday morning</span>.”'
          }
        }
      ],
      why: {
        zh: '<strong>为什么软件做不到：</strong>不是往 Notion 里再塞一篇没人看的会议逐字稿，而是精准找到既有排期行原位修改，并附上谁说的、何时说的出处锚点。',
        en: '<strong>Why software misses it:</strong> Instead of dumping another unread transcript page, R1 locates the exact Roadmap row, edits it in place, and attaches speaker & timestamp provenance.'
      },
      guard: {
        zh: '隐私边界：仅更新授权的数据库与页面，当事人确认后同步，绝不删改无关文档。',
        en: 'Safety boundary: Touches only authorized databases after participant confirmation — never deletes pages.'
      },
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
                <li>${UI.board}<span>${zh ? '首批试点客户' : 'Pilot Customers'}</span></li>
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
                      <td><span class="nt-person"><img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15" width="36" height="36" alt="Maya">Maya</span></td>
                      <td><span class="nt-tag nt-tag--amber"><i></i>${zh ? '已顺延' : 'Shifted'}</span></td>
                    </tr>
                    <tr>
                      <td>${zh ? '同步最新排期给试点客户' : 'Share new date with pilots'}</td>
                      <td>${zh ? '周一 10:00' : 'Mon 10:00'}</td>
                      <td><span class="nt-person"><img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15" width="36" height="36" alt="Sam">Sam</span></td>
                      <td><span class="nt-tag nt-tag--blue"><i></i>${zh ? '待同步' : 'To do'}</span></td>
                    </tr>
                    <tr>
                      <td>${zh ? '合盖休眠唤醒压测回归' : 'Lid-closed wakeup QA pass'}</td>
                      <td>${zh ? '本周五' : 'This Fri'}</td>
                      <td><span class="nt-person"><img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16" width="36" height="36" alt="Leo">Leo</span></td>
                      <td><span class="nt-tag nt-tag--blue"><i></i>${zh ? '进行中' : 'In progress'}</span></td>
                    </tr>
                    <tr>
                      <td>${zh ? '首批包装盒丝印终稿确认' : 'Batch 01 box silkscreen sign-off'}</td>
                      <td>${zh ? '12 月 4 日' : 'Dec 4'}</td>
                      <td><span class="nt-person"><img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15" width="36" height="36" alt="Maya">Maya</span></td>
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
      backdrop: '',
      dockName: { zh: 'HubSpot', en: 'HubSpot' },
      context: {
        zh: '15:04 · Zoom 挂断后 40 秒桌边复盘',
        en: '15:04 · 40s post-Zoom desk debrief'
      },
      scopeLabel: { zh: '团队协作 · 金额字段锁定', en: 'Team · Amount locked' },
      headline: {
        zh: 'Zoom 挂断后那 3 分钟实话，自动沉淀进 HubSpot 商机',
        en: 'The 3 minutes of real truth after Zoom ends — logged in HubSpot'
      },
      transcriptMeta: {
        zh: '一键连接 HubSpot · 自动锁金额字段',
        en: '1-click HubSpot OAuth · Deal Amount locked'
      },
      turns: [
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15',
          name: 'Sam',
          role: { zh: '15:04 刚挂 Zoom', en: '15:04 Post-Zoom' },
          html: {
            zh: '“刚电话里他们客套说再评估，但看 CTO 表情，<span class="r1-ac-hl">他真正怕的是原始录音上传云端</span>。”',
            en: '“On Zoom they said they need time, but I could tell <span class="r1-ac-hl">the CTO’s real worry is raw audio going to the cloud</span>.”'
          }
        },
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15',
          name: 'Maya',
          role: { zh: '桌边拍板', en: 'Desk pivot' },
          html: {
            zh: '“下周二别推年付，直接<span class="r1-ac-hl">演示 Mac 本机原声处理 + 物理静音橙标</span>，先拿 3 个月早鸟试点。”',
            en: '“Drop the annual pitch — <span class="r1-ac-hl">demo local Mac audio + physical mute</span> next Tuesday and start with a 3-month pilot.”'
          }
        }
      ],
      why: {
        zh: '<strong>为什么软件做不到：</strong>客户通话真正的推进策略，往往发生在挂断 Zoom 后的 3 分钟桌边复盘——此时所有会议机器人早已退房，只有 R1 还在。',
        en: '<strong>Why software misses it:</strong> The real deal truth happens 40 seconds after hanging up Zoom — after Gong and meeting bots have already disconnected.'
      },
      guard: {
        zh: '隐私边界：自动锁定合同金额与财务属性字段，绝不误改报价或收入数字。',
        en: 'Safety boundary: Deal Amount & billing fields are hard-locked — never auto-modified.'
      },
      renderMock(zh) {
        return `
          <div class="r1-app r1-app--hubspot">
            <div class="hs-chrome" aria-hidden="true">
              ${UI.lights}
              <div class="hs-tab">${BRAND_SVGS.hubspot}<span>Acme Corp · Deals | HubSpot</span></div>
              <div class="hs-url">${UI.lock}<span>app.hubspot.com/contacts/deals/acme-pilot</span></div>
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
                <span class="hs-user"><img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15" width="32" height="32" alt="">Sam ▾</span>
              </div>
            </div>

            <div class="hs-workspace">
              <aside class="hs-left">
                <div class="hs-back">‹ Deals</div>
                <div class="hs-deal-title">Acme Corp · 10-Seat Pilot</div>
                <div class="hs-amount-row">
                  <strong>$1,330</strong>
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
                      <span class="hs-card-type">▾ ${UI.note}<strong>${zh ? '商机复盘备注 · Post-Zoom 桌边' : 'Note · Post-Zoom Desk Debrief'}</strong></span>
                      <span class="hs-card-meta">
                        <span class="hs-pin">Pinned</span>
                        <time>15:08</time>
                      </span>
                    </div>
                    <ul class="hs-bullets">
                      <li><strong>${zh ? '真实卡点：' : 'Real Blocker:'}</strong> ${zh ? 'CTO 担忧云端存原声，需现场演示 R1 本机处理 + 物理静音橙标。' : 'CTO concern on cloud audio — lead with local Mac processing + hardware mute.'}</li>
                      <li><strong>${zh ? '策略调整：' : 'Strategy:'}</strong> ${zh ? '暂停推年付长约，改用 1 台赠机 + 前 3 个月早鸟 6 折试点切入。' : 'Skip annual pitch; offer 1 free R1 + 3-month early-bird pilot.'}</li>
                    </ul>
                    <div class="hs-card-foot">
                      <span>${zh ? '已关联：' : 'Associated:'} <a href="javascript:void(0)" tabindex="-1">Acme Corp</a> · <a href="javascript:void(0)" tabindex="-1">Sarah Chen</a></span>
                      <span class="hs-avs">
                        <img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15" width="36" height="36" alt="Sam">
                        <img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15" width="36" height="36" alt="Maya">
                      </span>
                    </div>
                  </div>

                  <div class="hs-card hs-card--call">
                    <div class="hs-card-head">
                      <span class="hs-card-type">▸ ${UI.phone}<strong>Zoom ${zh ? '通话已结束' : 'Call Ended'}</strong></span>
                      <time>14:30 – 15:02</time>
                    </div>
                    <p class="hs-call-sub">${zh ? '会议机器人已于 15:02 自动退出 — 挂断后 40 秒桌边复盘由 Rutta Bar R1 补全归档。' : 'Meeting bot disconnected at 15:02 — post-call desk debrief captured by Rutta Bar R1.'}</p>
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
      backdrop: '',
      dockName: { zh: 'Slack', en: 'Slack' },
      context: {
        zh: '16:42 · 白板讨论结束 2 分钟后 · 同步远程同事',
        en: '16:42 · 2m after whiteboard huddle · Sync remote team'
      },
      scopeLabel: { zh: '团队协作 · 仅发指定频道', en: 'Team · Chosen channels' },
      headline: {
        zh: '办公室白板聊完 2 分钟，Slack 自动发 3 行结论，免开对齐会',
        en: '2-minute office huddle → crisp 3-line Slack brief, no status Zoom'
      },
      transcriptMeta: {
        zh: '一键接入指定频道 · 仅发 3 行结论',
        en: '1-click Slack connect · Chosen channels only'
      },
      turns: [
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15',
          name: 'Maya',
          role: { zh: '16:41 白板旁', en: '16:41 Whiteboard' },
          html: {
            zh: '“上线顺延到 12 月 10 日这事，让 R1 <span class="r1-ac-hl">直接发条简讯给远程同事</span>，别再拉半小时对齐会了。”',
            en: '“Let R1 <span class="r1-ac-hl">post the Dec 10 launch shift for our remote teammates</span> so we don’t book another 30-minute sync.”'
          }
        }
      ],
      why: {
        zh: '<strong>为什么软件做不到：</strong>线下 3–15 人小团队最容易让远程或当时不在工位的同事掉队；R1 把口头变动压缩成 3 行结构化摘要，附 Notion 链接，绝不刷屏。',
        en: '<strong>Why software misses it:</strong> Co-located hallway decisions leave remote teammates behind. R1 posts a tight 3-line structured brief with Notion links — zero transcript spam.'
      },
      guard: {
        zh: '隐私边界：只向你指定的公开频道发送，绝不读取私人 DM，绝不滥用 @channel。',
        en: 'Safety boundary: Posts only to designated channels — never reads private DMs, never @channel spams.'
      },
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
                  <img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16" width="40" height="40" alt="">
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
                  <li><span class="sl-dm-av"><img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15" width="32" height="32" alt=""><i></i></span>Maya</li>
                  <li><span class="sl-dm-av"><img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15" width="32" height="32" alt=""><i></i></span>Sam</li>
                  <li><span class="sl-dm-av"><img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16" width="32" height="32" alt=""><i></i></span>Alex</li>
                </ul>
              </aside>

              <div class="sl-main">
                <header class="sl-ch-head">
                  <div class="sl-ch-row">
                    <strong># product ▾</strong>
                    <div class="sl-ch-tools" aria-hidden="true">
                      <span class="sl-members">
                        <img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15" width="32" height="32" alt="">
                        <img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15" width="32" height="32" alt="">
                        <img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16" width="32" height="32" alt="">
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
                    <img class="sl-av" src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-sam.webp?v=v15" width="64" height="64" alt="Sam">
                    <div class="sl-msg-body">
                      <div class="sl-mhead"><strong>Sam</strong><time>15:50</time></div>
                      <p>${zh ? '试点客户排期表刚在 Notion 更新好了，白板聊完同步一下。' : 'Updated the pilot customer list in Notion — let me know after the whiteboard chat.'}</p>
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
                        <div><strong>${zh ? '跟进：' : 'Next:'}</strong> ${zh ? 'Sam 周一通知试点客户；Notion 排期与 3 条任务已顺延。' : 'Sam notifies pilots Mon AM; Notion & 3 tasks shifted.'}</div>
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
                    <img class="sl-av" src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16" width="64" height="64" alt="Alex">
                    <div class="sl-msg-body">
                      <div class="sl-mhead"><strong>Alex</strong><time>16:44</time></div>
                      <p>${zh ? '收到，我远程直接按 12 月 10 日更新发布稿，不用再拉会了 👍' : 'Got it — updating launch copy for Dec 10 from remote, no sync needed 👍'}</p>
                      <div class="sl-thread-link">
                        <img src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-maya.webp?v=v15" width="24" height="24" alt="">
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
      backdrop: '',
      dockName: { zh: 'Cursor & Linear', en: 'Cursor & Linear' },
      context: {
        zh: '17:15 · 工程工位 90 秒评审 · 本机 MCP 直连',
        en: '17:15 · 90s engineering review · Local MCP'
      },
      scopeLabel: { zh: '研发协同 · 仅传结论不传源码', en: 'Dev · Conclusions only' },
      headline: {
        zh: '工位评审定完参数，Cursor 直接读取 @rutta-r1，Linear 自动结单',
        en: 'Lock parameters at the desk — Cursor reads @rutta-r1, Linear closes the issue'
      },
      transcriptMeta: {
        zh: '一键启用 Local MCP + Linear 授权',
        en: '1-click Local MCP + Linear OAuth'
      },
      turns: [
        {
          avatar: '/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16',
          name: 'Leo',
          role: { zh: '17:15 工程工位', en: '17:15 Eng desk' },
          html: {
            zh: '“把本地声纹门禁<span class="r1-ac-hl">从 0.78 锁到 0.86</span>，全天零误触发。<span class="r1-ac-hl">R1-108 可以直接结单</span>，合进 v1.4.2。”',
            en: '“Lock the local voiceprint gate from <span class="r1-ac-hl">0.78 to 0.86</span> — zero false triggers all day. <span class="r1-ac-hl">Close R1-108</span> and merge into v1.4.2.”'
          }
        }
      ],
      why: {
        zh: '<strong>为什么软件做不到：</strong>工程师刚在白板或工位拍板的阈值与边界条件，无需手打一遍给 AI 编码工具，Cursor 通过本机 MCP 毫秒级读取，同时 Linear 状态自动流转。',
        en: '<strong>Why software misses it:</strong> Engineering decisions made beside the desk flow directly into Cursor via Local MCP and auto-close the matching Linear issue with zero manual bookkeeping.'
      },
      guard: {
        zh: '隐私边界：只同步口头工程结论与参数，绝不读取或上传你的本地源代码仓库。',
        en: 'Safety boundary: Syncs spoken engineering conclusions only — never reads or uploads source code.'
      },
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
                  <img class="ln-av" src="/rutta-hardware/versions/r1-studio-v3/assets/media/av-alex.webp?v=v16" width="32" height="32" alt="Leo">
                  <span class="ln-status">Done</span>
                </div>
              </div>
            </div>
          </div>`;
      }
    }
  ];

  const AUDIO_MANIFEST = {"gmail": {"zh": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/gmail-zh.mp3", "duration": 9.14, "turns": [{"speaker": "Sam", "start": 0.0, "end": 9.14}]}, "en": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/gmail-en.mp3", "duration": 9.1, "turns": [{"speaker": "Sam", "start": 0.0, "end": 9.1}]}}, "hubspot": {"zh": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/hubspot-zh.mp3", "duration": 15.41, "turns": [{"speaker": "Sam", "start": 0.0, "end": 7.34}, {"speaker": "Maya", "start": 7.34, "end": 15.41}]}, "en": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/hubspot-en.mp3", "duration": 14.52, "turns": [{"speaker": "Sam", "start": 0.0, "end": 5.78}, {"speaker": "Maya", "start": 5.78, "end": 14.52}]}}, "claude": {"zh": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/claude-zh.mp3", "duration": 14.62, "turns": [{"speaker": "Maya", "start": 0.0, "end": 7.94}, {"speaker": "Leo", "start": 7.94, "end": 14.62}]}, "en": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/claude-en.mp3", "duration": 12.62, "turns": [{"speaker": "Maya", "start": 0.0, "end": 6.02}, {"speaker": "Leo", "start": 6.02, "end": 12.62}]}}, "apple": {"zh": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/apple-zh.mp3", "duration": 9.96, "turns": [{"speaker": "Leo", "start": 0.0, "end": 9.96}]}, "en": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/apple-en.mp3", "duration": 9.79, "turns": [{"speaker": "Leo", "start": 0.0, "end": 9.79}]}}, "notion": {"zh": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/notion-zh.mp3", "duration": 11.4, "turns": [{"speaker": "Maya", "start": 0.0, "end": 6.91}, {"speaker": "Sam", "start": 6.91, "end": 11.4}]}, "en": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/notion-en.mp3", "duration": 9.89, "turns": [{"speaker": "Maya", "start": 0.0, "end": 5.71}, {"speaker": "Sam", "start": 5.71, "end": 9.89}]}}, "slack": {"zh": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/slack-zh.mp3", "duration": 7.99, "turns": [{"speaker": "Maya", "start": 0.0, "end": 7.99}]}, "en": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/slack-en.mp3", "duration": 7.56, "turns": [{"speaker": "Maya", "start": 0.0, "end": 7.56}]}}, "cursor": {"zh": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/cursor-zh.mp3", "duration": 9.43, "turns": [{"speaker": "Leo", "start": 0.0, "end": 9.43}]}, "en": {"src": "/rutta-hardware/versions/r1-studio-v3/assets/audio/cursor-en.mp3", "duration": 12.72, "turns": [{"speaker": "Leo", "start": 0.0, "end": 12.72}]}}};

  const DAY_ORDER = ['apple', 'gmail', 'claude', 'hubspot', 'notion', 'slack', 'cursor'];
  const TOP3_IDS = ['hubspot', 'gmail', 'claude'];
  const EXT_IDS = ['notion', 'slack', 'cursor', 'apple'];
  const TOP3_META = {
    hubspot: {
      time: { zh: '挂断后 40 秒', en: '40s after call' },
      hook: { zh: '挂断后的桌边真话 → 商机备注', en: 'Post-call truth → Deal note' },
      sub: { zh: '自动归档客户真实顾虑，锁死金额字段', en: 'Logs real objections with Deal Amount locked' }
    },
    gmail: {
      time: { zh: '工位 45 秒', en: '45s at desk' },
      hook: { zh: '随口答应的报价 → 草稿 + 日历', en: 'Desk quote → Draft + Calendar' },
      sub: { zh: '备好报价草稿不代发，自动避冲突预占', en: 'Quote draft ready (never auto-sent) + hold' }
    },
    claude: {
      time: { zh: '2 分钟讨论', en: '2-min sync' },
      hook: { zh: '桌边拍完板 → 直接进 AI 接着做', en: 'Desk decision → Live AI context' },
      sub: { zh: '自动拼入项目知识库，零复制粘贴', en: 'Synced to Project knowledge, zero copy-paste' }
    }
  };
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

  function fmtSec(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    return '0:' + String(s).padStart(2, '0');
  }

  function buildLeftColumn(c, zh, { prevCase = null, nextCase = null, index = -1, total = 0, withPlayer = false } = {}) {
    const audioInfo = AUDIO_MANIFEST[c.id] && AUDIO_MANIFEST[c.id][zh ? 'zh' : 'en'];
    const playerHtml = (withPlayer && audioInfo) ? `
      <div class="r1-ac-player" data-ac-player="${c.id}">
        <button type="button" class="r1-ac-play-btn" data-ac-play aria-label="${zh ? '播放真实对话音频' : 'Play real spoken dialogue'}">
          <svg data-play-ico viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 2.8 13.2 8l-9 5.2V2.8Z"/></svg>
          <svg data-pause-ico viewBox="0 0 16 16" aria-hidden="true" hidden><path d="M3.5 2.8h3v10.4h-3V2.8Zm6 0h3v10.4h-3V2.8Z"/></svg>
        </button>
        <div class="r1-ac-player-mid">
          <div class="r1-ac-player-top">
            <span class="r1-ac-player-status"><i class="r1-ac-player-dot" aria-hidden="true"></i><span data-ac-status-txt>${zh ? '试听真实对话 · 看结果实时落位' : 'Hear real dialogue · Watch live sync'}</span></span>
            <span class="r1-ac-player-time" data-ac-time>0:00 / ${fmtSec(audioInfo.duration)}</span>
          </div>
          <div class="r1-ac-progress-track" data-ac-scrub>
            <div class="r1-ac-progress-fill" data-ac-fill></div>
          </div>
        </div>
      </div>` : '';

    const turnsHtml = c.turns.map((turn, ti) => `
      <li class="r1-ac-turn" data-turn-idx="${ti}">
        <img class="r1-ac-avatar" src="${turn.avatar}" width="60" height="60" loading="lazy" alt="${turn.name}">
        <div class="r1-ac-turn-body">
          <strong>${turn.name} <em>${pick(turn.role, zh)}</em><span class="r1-ac-vp-pill">${zh ? '声纹匹配' : 'Voice matched'}</span></strong>
          <p>${pick(turn.html, zh)}</p>
        </div>
      </li>`).join('');

    const footerHtml = (prevCase || nextCase) ? `
      <div class="r1-ac-left-foot">
        <div class="r1-ac-step-group">
          ${prevCase ? `<button type="button" class="r1-ac-prev-btn" data-ac-prev="${prevCase.id}" aria-label="${zh ? '上一个应用' : 'Previous app'}">← ${zh ? '上一个' : 'Prev'}</button>` : ''}
          ${index >= 0 ? `<span class="r1-ac-counter">${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>` : ''}
        </div>
        ${nextCase ? `<button type="button" class="r1-ac-next-btn" data-ac-next="${nextCase.id}">${zh ? '下一个：' : 'Next: '}${pick(nextCase.dockName, zh)} →</button>` : ''}
      </div>` : '';

    return `
      <div class="r1-ac-left">
        <div class="r1-ac-left-top">
          <div class="r1-ac-meta-row">
            <span class="r1-ac-hw-pill">${pick(c.context, zh)}</span>
            <span class="r1-ac-scope-pill">${pick(c.scopeLabel, zh)}</span>
          </div>
          <h3 class="r1-ac-headline">${pick(c.headline, zh)}</h3>
          <div class="r1-ac-transcript">
            ${playerHtml}
            <div class="r1-ac-transcript-bar">
              <span class="r1-ac-conn-badge">${pick(c.transcriptMeta, zh)}</span>
              <span class="r1-ac-mini-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
            </div>
            <ul class="r1-ac-turns">${turnsHtml}</ul>
          </div>
          <div class="r1-ac-why">
            <p class="r1-ac-why-line">${pick(c.why, zh)}</p>
            <div class="r1-ac-guard">${BRAND_SVGS.shield}<span>${pick(c.guard, zh)}</span></div>
          </div>
        </div>
        ${footerHtml}
      </div>`;
  }

  function buildRightColumn(c, zh) {
    return `
      <div class="r1-ac-right r1-ac-right--${c.id}">
        <div class="r1-ac-live-banner" aria-live="polite"><i aria-hidden="true"></i><span data-ac-live-banner>${zh ? 'R1 正在识别声纹并整理…' : 'R1 matching voiceprint…'}</span></div>
        <div class="r1-ac-right-inner">
          ${c.renderMock(zh)}
        </div>
      </div>`;
  }

  function preloadBackdrops() {
    CASES.forEach(c => {
      if (!c.backdrop) return;
      const img = new Image();
      img.src = c.backdrop;
    });
  }

  /* =========================================================================
     1. HOMEPAGE INTERACTIVE STAGE CONTROLLER
     ========================================================================= */
  function resolveInitialApp() {
    const raw = (new URLSearchParams(location.search).get('app') || '').trim().toLowerCase();
    return APP_ALIASES[raw] || 'hubspot';
  }
  let activeId = resolveInitialApp();
  const hasExplicitAppParam = Boolean(APP_ALIASES[(new URLSearchParams(location.search).get('app') || '').trim().toLowerCase()]);

  let activeAudio = null;

  function stopActiveAudio() {
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0; } catch {}
      activeAudio = null;
    }
  }

  function wireAudioPlayer(stage, c, zh) {
    const player = stage.querySelector('[data-ac-player]');
    const playBtn = stage.querySelector('[data-ac-play]');
    const info = AUDIO_MANIFEST[c.id] && AUDIO_MANIFEST[c.id][zh ? 'zh' : 'en'];
    if (!player || !playBtn || !info) return;

    const playIco = playBtn.querySelector('[data-play-ico]');
    const pauseIco = playBtn.querySelector('[data-pause-ico]');
    const statusTxt = player.querySelector('[data-ac-status-txt]');
    const timeEl = player.querySelector('[data-ac-time]');
    const fillEl = player.querySelector('[data-ac-fill]');
    const scrubEl = player.querySelector('[data-ac-scrub]');
    const bannerEl = stage.querySelector('[data-ac-live-banner]');
    const turnEls = [...stage.querySelectorAll('[data-turn-idx]')];
    const appLabel = pick(c.dockName, zh);

    const audio = new Audio(info.src);
    audio.preload = 'metadata';

    function setPlayingUi(playing) {
      player.classList.toggle('is-playing', playing);
      if (playIco) playIco.toggleAttribute('hidden', playing);
      if (pauseIco) pauseIco.toggleAttribute('hidden', !playing);
    }

    function syncProgress() {
      const dur = audio.duration && isFinite(audio.duration) ? audio.duration : info.duration;
      const cur = audio.currentTime || 0;
      const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
      if (fillEl) fillEl.style.width = pct.toFixed(1) + '%';
      if (timeEl) timeEl.textContent = `${fmtSec(cur)} / ${fmtSec(dur)}`;

      // Highlight speaking turn & voiceprint
      let speakingName = '';
      info.turns.forEach((tm, idx) => {
        const active = !audio.paused && cur >= Math.max(0, tm.start - 0.15) && cur <= tm.end + 0.15;
        if (turnEls[idx]) turnEls[idx].classList.toggle('is-speaking', active);
        if (active) speakingName = tm.speaker;
      });

      if (!audio.paused) {
        stage.classList.add('is-audio-active');
        if (statusTxt) {
          statusTxt.textContent = speakingName
            ? (zh ? `声纹识别中 · ${speakingName}` : `Voiceprint matched · ${speakingName}`)
            : (zh ? 'R1 正在识别声纹…' : 'Matching voiceprint…');
        }
        const synced = pct >= 46;
        stage.classList.toggle('is-audio-listening', !synced);
        stage.classList.toggle('is-audio-synced', synced);
        if (bannerEl) {
          bannerEl.textContent = synced
            ? (zh ? `已自动落进 ${appLabel} ✓` : `Landed in ${appLabel} ✓`)
            : (zh ? 'R1 正在识别声纹并整理关键字段…' : 'R1 matching voiceprint & structuring…');
        }
      }
    }

    audio.addEventListener('timeupdate', syncProgress);
    audio.addEventListener('ended', () => {
      setPlayingUi(false);
      if (fillEl) fillEl.style.width = '100%';
      turnEls.forEach(el => el.classList.remove('is-speaking'));
      stage.classList.remove('is-audio-active', 'is-audio-listening');
      stage.classList.add('is-audio-synced');
      if (statusTxt) statusTxt.textContent = zh ? `播放完成 · 已自动落进 ${appLabel}（点此重听）` : `Done · Synced to ${appLabel} (click to replay)`;
      if (bannerEl) bannerEl.textContent = zh ? `已自动落进 ${appLabel} ✓` : `Landed in ${appLabel} ✓`;
    });

    function togglePlay() {
      if (!audio.paused) {
        audio.pause();
        setPlayingUi(false);
        return;
      }
      stopActiveAudio();
      activeAudio = audio;
      if (audio.ended || (audio.duration && audio.currentTime >= audio.duration - 0.1)) {
        audio.currentTime = 0;
      }
      setPlayingUi(true);
      stage.classList.add('is-audio-active', 'is-audio-listening');
      stage.classList.remove('is-audio-synced');
      audio.play().catch(() => setPlayingUi(false));
      if (typeof window.ruttaTrack === 'function') {
        window.ruttaTrack('app_demo_audio_play', { app: c.id, lang: zh ? 'zh' : 'en' });
      }
    }

    playBtn.addEventListener('click', togglePlay);
    if (scrubEl) {
      scrubEl.addEventListener('click', e => {
        const rect = scrubEl.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const dur = audio.duration && isFinite(audio.duration) ? audio.duration : info.duration;
        audio.currentTime = ratio * dur;
        syncProgress();
      });
    }

    window.ruttaPlayCurrentDemo = () => {
      if (audio.paused) togglePlay();
    };
  }

  function renderHomepageShowcase(animate = false) {
    const dock = document.querySelector('[data-appcases-dock]');
    const stage = document.querySelector('[data-appcases-stage]');
    if (!dock || !stage) return;

    const zh = isZh();
    const renderTop3Card = id => {
      const c = getCase(id);
      const m = TOP3_META[id];
      const selected = c.id === activeId;
      return `
        <button type="button" class="r4-top3-card" role="tab" aria-selected="${selected}" data-ac-tab="${c.id}">
          <div class="r4-top3-head">
            <span class="r4-top3-brand">
              <span class="r4-top3-ico">${BRAND_SVGS[c.id]}</span>
              <span class="r4-top3-name">${pick(c.dockName, zh)}</span>
            </span>
            <span class="r4-top3-time">${pick(m.time, zh)}</span>
          </div>
          <span class="r4-top3-hook">${pick(m.hook, zh)}</span>
          <span class="r4-top3-sub">${pick(m.sub, zh)}</span>
        </button>`;
    };

    const renderExtPill = id => {
      const c = getCase(id);
      const selected = c.id === activeId;
      return `
        <button type="button" class="r4-ext-pill" role="tab" aria-selected="${selected}" data-ac-tab="${c.id}">
          ${BRAND_SVGS[c.id]}
          <span>${pick(c.dockName, zh)}</span>
        </button>`;
    };

    const langParam = window.ruttaI18n && window.ruttaI18n.getLang ? window.ruttaI18n.getLang() : (document.documentElement.lang || 'en');
    const allAppsHref = '/rutta-hardware/versions/r1-studio-v3/apps/' + (langParam && langParam !== 'en' ? ('?lang=' + encodeURIComponent(langParam)) : '');

    dock.innerHTML = `
      <div class="r4-top3-grid" role="tablist" aria-label="${zh ? '三大高价值核心场景' : 'Top 3 high-value workflows'}">
        ${TOP3_IDS.map(renderTop3Card).join('')}
      </div>
      <div class="r4-ext-bar">
        <div class="r4-ext-left" role="tablist" aria-label="${zh ? '更多支持的应用' : 'More supported apps'}">
          <span class="r4-ext-label">${zh ? '也支持更多常用 App：' : 'Also works with:'}</span>
          ${EXT_IDS.map(renderExtPill).join('')}
        </div>
        <a class="r4-ext-all" href="${allAppsHref}">${zh ? '查看全部 7 款 24h 实景 →' : 'Full 24h across all 7 apps →'}</a>
      </div>`;

    const order = [...TOP3_IDS, ...EXT_IDS];
    const curIdx = order.indexOf(activeId);
    const prevCase = getCase(order[(curIdx - 1 + order.length) % order.length]);
    const nextCase = getCase(order[(curIdx + 1) % order.length]);

    const c = getCase(activeId);
    stopActiveAudio();
    stage.classList.remove('is-audio-active', 'is-audio-listening', 'is-audio-synced');
    stage.innerHTML = `
      ${buildLeftColumn(c, zh, { prevCase, nextCase, index: curIdx, total: order.length, withPlayer: true })}
      ${buildRightColumn(c, zh)}`;
    wireAudioPlayer(stage, c, zh);

    if (animate) {
      stage.classList.remove('is-switching');
      void stage.offsetWidth;
      stage.classList.add('is-switching');
    }

    dock.querySelectorAll('[data-ac-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.acTab;
        if (next && next !== activeId) {
          activeId = next;
          renderHomepageShowcase(true);
          if (typeof window.ruttaTrack === 'function') {
            window.ruttaTrack('app_case_tab', { app: activeId });
          }
        }
      });
      btn.addEventListener('keydown', e => {
        const idx = order.indexOf(btn.dataset.acTab);
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          activeId = order[(idx + 1) % order.length];
          renderHomepageShowcase(true);
          dock.querySelector(`[data-ac-tab="${activeId}"]`)?.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          activeId = order[(idx - 1 + order.length) % order.length];
          renderHomepageShowcase(true);
          dock.querySelector(`[data-ac-tab="${activeId}"]`)?.focus();
        }
      });
    });

    const prevBtn = stage.querySelector('[data-ac-prev]');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        activeId = prevBtn.dataset.acPrev;
        renderHomepageShowcase(true);
      });
    }

    const nextBtn = stage.querySelector('[data-ac-next]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        activeId = nextBtn.dataset.acNext;
        renderHomepageShowcase(true);
      });
    }
  }

  /* =========================================================================
     2. DEDICATED /apps/ SUBPAGE CONTROLLER
     ========================================================================= */
  let currentFilter = 'all';

  function renderAppsSubpage() {
    const timeline = document.querySelector('[data-apps-timeline]');
    const jumpWrap = document.querySelector('[data-apps-jumps]');
    if (!timeline) return;

    const zh = isZh();

    if (jumpWrap) {
      jumpWrap.innerHTML = DAY_ORDER.map(id => {
        const c = getCase(id);
        return `<a class="ap-jump-pill" href="#case-${c.id}" data-jump-scope="${c.scope}">${BRAND_SVGS[c.id]}<span>${pick(c.dockName, zh)}</span></a>`;
      }).join('');
    }

    timeline.innerHTML = DAY_ORDER.map((id, idx) => {
      const c = getCase(id);
      const rev = idx % 2 === 1 ? ' ap-spread--rev' : '';
      const hiddenAttr = (currentFilter !== 'all' && c.scope !== currentFilter) ? ' hidden' : '';
      return `
        <article id="case-${c.id}" class="ap-spread${rev}" data-spread-scope="${c.scope}"${hiddenAttr}>
          ${buildLeftColumn(c, zh)}
          ${buildRightColumn(c, zh)}
        </article>`;
    }).join('');

    document.querySelectorAll('[data-apps-filter]').forEach(btn => {
      const f = btn.dataset.appsFilter;
      btn.setAttribute('aria-pressed', String(f === currentFilter));
      if (!btn.dataset.wired) {
        btn.dataset.wired = '1';
        btn.addEventListener('click', () => {
          currentFilter = f;
          document.querySelectorAll('[data-apps-filter]').forEach(b => {
            b.setAttribute('aria-pressed', String(b.dataset.appsFilter === currentFilter));
          });
          timeline.querySelectorAll('[data-spread-scope]').forEach(el => {
            el.hidden = currentFilter !== 'all' && el.dataset.spreadScope !== currentFilter;
          });
        });
      }
    });
  }

  let scrolledFromParam = false;
  function renderAll() {
    preloadBackdrops();
    renderHomepageShowcase(false);
    renderAppsSubpage();
    if (hasExplicitAppParam && !scrolledFromParam) {
      scrolledFromParam = true;
      const target = document.getElementById('apps');
      if (target && (!location.hash || location.hash === '#apps')) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
      }
    }
  }

  window.ruttaSelectApp = id => {
    const mapped = APP_ALIASES[(id || '').toLowerCase()];
    if (mapped && mapped !== activeId) {
      activeId = mapped;
      renderHomepageShowcase(true);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll, { once: true });
  } else {
    renderAll();
  }
  document.addEventListener('ruttalang', renderAll);
})();
