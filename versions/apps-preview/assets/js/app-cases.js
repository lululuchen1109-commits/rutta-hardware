/* Rutta Bar R1 · Classic Apps Interactive Showcase Engine (v32 Pure Native Fidelity)
   Zero AI-template tropes:
   - Bare editorial horizontal tabs (pure brand SVG + clean 2px ink underline)
   - Authentic real-App layouts (Gmail + built-in Calendar sidebar, macOS Notes | Reminders split,
     clean Cursor + Linear stack, pure Claude / Notion / HubSpot / Slack) */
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
    linear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#818CF8" d="M2.28 13.79a9.97 9.97 0 0 0 7.93 7.93l-7.93-7.93Zm-.3-2.6 10.83 10.83a9.9 9.9 0 0 0 1.73-.38L2.36 9.46a9.9 9.9 0 0 0-.38 1.73Zm1.02-3.42 13.23 13.23a10 10 0 0 0 1.38-.82L3.82 6.39a10 10 0 0 0-.82 1.38Zm2.03-2.54L18.77 18.97A10 10 0 1 0 5.03 5.23Z"/></svg>',
    shield: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.1l4.7 1.8v3.6c0 3.1-2 5.4-4.7 6.3-2.7-.9-4.7-3.2-4.7-6.3V3.9L8 2.1z"/><path d="M6 8.1l1.4 1.4 2.8-3"/></svg>',
    replay: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13.2 8a5.2 5.2 0 1 1-1.5-3.7L13.5 6"/><path d="M13.5 2.8V6h-3.2"/></svg>'
  };

  const CASES = [
    {
      id: 'claude',
      scope: 'personal',
      backdrop: '/rutta-hardware/versions/apps-preview/assets/media/wf-work-editorial.webp?v=v14',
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
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-maya.webp?v=v15',
          name: 'Maya',
          role: { zh: '14:20 工位旁', en: '14:20 Desk' },
          html: {
            zh: '“别把重点放在后台面板上，用户真正买单的是<span class="r1-ac-hl">插在 Mac 上不打扰，说完直接落进常用 App</span>。”',
            en: '“Don’t pitch another dashboard — people pay because <span class="r1-ac-hl">R1 stays out of the way and lands results in their real apps</span>.”'
          }
        },
        {
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-alex.webp?v=v16',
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
          <div class="r1-mock r1-mock--claude">
            <div class="r1-mock-bar">
              <span class="r1-mock-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="r1-mock-bar-title">${BRAND_SVGS.claude}<span>Claude · R1 Product Core</span></span>
              <span class="r1-mock-bar-meta">14:22</span>
            </div>
            <div class="r1-cl-shell">
              <aside class="r1-cl-rail" aria-hidden="true">
                <div class="r1-cl-rail-kicker">Projects</div>
                <ul class="r1-cl-rail-list">
                  <li class="is-on">R1 Product Core</li>
                  <li>${zh ? '官网重构草稿' : 'Site Rewrite'}</li>
                  <li>${zh ? '声学固件日志' : 'Firmware Notes'}</li>
                </ul>
                <div class="r1-cl-rail-foot">
                  <strong>R1 Local MCP</strong>
                  <span>${zh ? '已接入 2 段今日讨论' : '2 spoken blocks linked'}</span>
                </div>
              </aside>
              <div class="r1-cl-main">
                <div class="r1-cl-knowledge r1-mock-land">
                  <div class="r1-cl-kleft">
                    <span class="r1-cl-kdoc">MD</span>
                    <div class="r1-cl-kmeta">
                      <strong>${zh ? '12-07_官网定位讨论与上午思路.md' : '12-07_Positioning_Stitched.md'}</strong>
                      <span>${zh ? '由 Rutta Bar R1 自动拼接 10:15 + 14:20' : 'Auto-stitched by R1 · 10:15 + 14:20'}</span>
                    </div>
                  </div>
                </div>
                <div class="r1-cl-user">${zh ? '按刚才我和 Maya 聊的方向，结合上午那 7 个场景，给我一版极简官网结构。' : 'Using the direction Maya and I just agreed on plus this morning’s 7 scenarios, draft a clean landing structure.'}</div>
                <div class="r1-cl-reply r1-mock-land">
                  <span class="r1-cl-spark">${BRAND_SVGS.claude}</span>
                  <div class="r1-cl-reply-box">
                    <p>${zh ? '已直接读取 14:20 工位结论与 10:15 备忘，建议分两层展开：' : 'Pulled directly from your 14:20 desk alignment and 10:15 notes:'}</p>
                    <ul>
                      <li>${zh ? '<strong>首屏直给价值：</strong>Mac 侧插静默在线，直接落进每天用的 App。' : '<strong>Lead with outcomes:</strong> Quietly present on Mac, landing straight in daily apps.'}</li>
                      <li>${zh ? '<strong>7 款经典 App 实景：</strong>按个人私有与团队协同分区演示。' : '<strong>7 classic app demos:</strong> Split cleanly by Personal vs. Team.'}</li>
                    </ul>
                    <div class="r1-cl-cite">${zh ? '引用自项目知识库 · 14:20 Maya & 10:15 Leo' : 'Referenced from Project Memory · 14:20 Maya & 10:15 Leo'}</div>
                  </div>
                </div>
                <div class="r1-cl-composer" aria-hidden="true">
                  <span>${zh ? '继续向 Claude 追问…' : 'Reply to Claude…'}</span>
                  <span>R1 Context</span>
                </div>
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'gmail',
      scope: 'personal',
      backdrop: '/rutta-hardware/versions/apps-preview/assets/media/vision-05-weekly.webp?v=v17',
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
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-sam.webp?v=v15',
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
          <div class="r1-mock r1-mock--gmail">
            <div class="r1-mock-bar">
              <span class="r1-mock-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="r1-mock-bar-title">${BRAND_SVGS.gmail}<span>Gmail</span></span>
              <span class="r1-mock-bar-meta">${zh ? '草稿已保存 · 11:16' : 'Draft saved · 11:16'}</span>
            </div>
            <div class="r1-gm-workspace">
              <div class="r1-gm-compose r1-mock-land">
                <div class="r1-gm-subbar">
                  <span>${zh ? '新邮件' : 'New Message'}</span>
                  <span class="r1-gm-draft-label">${zh ? '草稿' : 'Draft'}</span>
                </div>
                <div class="r1-gm-row">
                  <span>${zh ? '收件人' : 'To'}</span>
                  <strong>Sarah Chen &lt;sarah@acmecorp.com&gt;</strong>
                </div>
                <div class="r1-gm-row">
                  <span>${zh ? '主题' : 'Subject'}</span>
                  <strong>${zh ? 'Rutta Bar R1 · 10 台团队试点报价方案' : 'Rutta Bar R1 · 10-Unit Team Pilot Quote'}</strong>
                </div>
                <div class="r1-gm-body">
                  <p>${zh ? 'Hi Sarah，' : 'Hi Sarah,'}</p>
                  <p>${zh ? '按刚确认的 10 人团队规模整理好试点报价，供你内部评估：' : 'Sharing the 10-seat pilot quote we just discussed:'}</p>
                  <ul>
                    <li>${zh ? '标准定价：$79 / 台 + $30 / 人 / 月' : 'Standard: $79 / device + $30 / member / mo'}</li>
                    <li>${zh ? '首批早鸟：入选赠 1 台 R1 正品，前 3 个月享 6 折（$18 / 人 / 月）' : 'Early-bird: 1 complimentary R1 + 40% off ($18/member/mo) for first 3 months'}</li>
                  </ul>
                  <p>${zh ? '随时告诉我你方便的时间，我们直接约 15 分钟演示。' : 'Let me know a good time for a quick 15-minute walkthrough.'}</p>
                </div>
                <div class="r1-gm-toolbar">
                  <div class="r1-gm-tb-left">
                    <span class="r1-gm-send">${zh ? '发送' : 'Send'}</span>
                    <span class="r1-gm-icons" aria-hidden="true">A 📎 🔗</span>
                  </div>
                  <span class="r1-gm-saved">${zh ? '仅存草稿，待你发送' : 'Saved to Drafts'}</span>
                </div>
              </div>

              <aside class="r1-gm-calpane r1-mock-land" aria-label="Google Calendar sidebar">
                <div class="r1-gm-calhead">
                  <span class="r1-gm-calhead-l">${BRAND_SVGS.gcal}<span>${zh ? '日历' : 'Calendar'}</span></span>
                  <span>12/08</span>
                </div>
                <div class="r1-gm-caldate">${zh ? '下周二 · 12 月 8 日' : 'Next Tue · Dec 8'}</div>
                <div class="r1-gm-slots">
                  <div class="r1-gm-slot-row">
                    <span class="r1-gm-slot-time">14:00</span>
                    <div class="r1-gm-ev r1-gm-ev--busy">
                      <strong>${zh ? '产品周会' : 'Product Sync'}</strong>
                      <small>14:00 – 14:45</small>
                    </div>
                  </div>
                  <div class="r1-gm-slot-row">
                    <span class="r1-gm-slot-time">15:00</span>
                    <div class="r1-gm-ev r1-gm-ev--hold">
                      <strong>${zh ? '与 Alex 过新版原型' : 'Prototype w/ Alex'}</strong>
                      <small>${zh ? '15:00 – 15:30 · 待确认' : '15:00 – 15:30 · Hold'}</small>
                    </div>
                  </div>
                  <div class="r1-gm-slot-row">
                    <span class="r1-gm-slot-time">16:00</span>
                    <div class="r1-gm-ev"></div>
                  </div>
                </div>
                <div class="r1-gm-calfoot">${zh ? '已避开 14:00 冲突，等待你一键确认发邀请。' : 'Conflict-free slot held; ready for your confirmation.'}</div>
              </aside>
            </div>
          </div>`;
      }
    },
    {
      id: 'apple',
      scope: 'personal',
      backdrop: '/rutta-hardware/versions/apps-preview/assets/media/privacy-05-localmac.webp?v=v18',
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
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-alex.webp?v=v16',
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
          <div class="r1-ap-split">
            <div class="r1-mock r1-mock--apnotes r1-mock-land">
              <div class="r1-mock-bar">
                <span class="r1-mock-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="r1-mock-bar-title">${BRAND_SVGS.apple}<span>${zh ? '备忘录 · 工程随手记' : 'Notes · Eng Notes'}</span></span>
                <span class="r1-mock-bar-meta">09:42</span>
              </div>
              <div class="r1-ap-note-body">
                <span class="r1-ap-stamp">${zh ? '2026年12月7日 09:42 · 仅存我的 Mac' : 'Dec 7, 2026 09:42 · On My Mac'}</span>
                <h4>${zh ? '开盖唤醒 Wi-Fi 重传优化' : 'Lid-Wake Wi-Fi Retry Cap'}</h4>
                <p>${zh ? '后台重传撞上 60s 固定退避窗口，导致休眠唤醒后短暂掉线。调整为阶梯重试上限：' : 'Background retry hit the 60s fixed backoff window on wake. Move to stepped backoff:'}</p>
                <div class="r1-ap-code">retryBackoff: [3s, 7s, 15s]</div>
                <ul class="r1-ap-note-bullets">
                  <li>${zh ? '仅修改开盖重连退避，不影响正常在线心跳' : 'Applies only to lid-wake reconnect; steady heartbeat unchanged'}</li>
                  <li>${zh ? '下午跑完 20 次合盖唤醒压测后合并' : 'Merge after 20x lid-wake stress pass this afternoon'}</li>
                </ul>
                <div class="r1-ap-local-foot">${zh ? '仅存本机 Mac · 零云端同步' : 'Stored strictly on Mac · Zero cloud sync'}</div>
              </div>
            </div>

            <div class="r1-mock r1-mock-land">
              <div class="r1-mock-bar">
                <span class="r1-mock-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="r1-mock-bar-title"><span>${zh ? '提醒事项' : 'Reminders'}</span></span>
                <span class="r1-mock-bar-meta">${zh ? '本机' : 'Local'}</span>
              </div>
              <div class="r1-ap-rem-body">
                <div class="r1-ap-rem-head">
                  <strong>${zh ? '今日行动' : 'Today'}</strong>
                  <span>1</span>
                </div>
                <div>
                  <div class="r1-ap-rem-item">
                    <span class="r1-ap-ring" aria-hidden="true"></span>
                    <div>
                      <strong>${zh ? '续费 rutta-dev 测试域名' : 'Renew rutta-dev test domain'}</strong>
                      <span class="r1-ap-due">${zh ? '周五 18:00 前' : 'Before Fri 6:00 PM'}</span>
                    </div>
                  </div>
                  <div class="r1-ap-rem-done">
                    <span class="r1-ap-check" aria-hidden="true">✓</span>
                    <div>
                      <strong>${zh ? '确认固件 v1.4.2 声纹门禁 0.86' : 'Verify v1.4.2 voiceprint gate 0.86'}</strong>
                      <small>${zh ? '昨日已完成 · 本机记录' : 'Completed yesterday · Local'}</small>
                    </div>
                  </div>
                </div>
                <div class="r1-ap-local-foot">${zh ? '团队空间与管理员不可见' : 'Invisible to team & admins'}</div>
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'notion',
      scope: 'team',
      backdrop: '/rutta-hardware/versions/apps-preview/assets/media/value-tools-editorial.webp?v=v17',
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
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-maya.webp?v=v15',
          name: 'Maya',
          role: { zh: '16:40 会议室白板', en: '16:40 Whiteboard' },
          html: {
            zh: '“把公开上线从 <span class="r1-ac-hl">12 月 3 日顺延到 12 月 10 日</span>，给休眠回归多留一周测试。”',
            en: '“Let’s move launch from <span class="r1-ac-hl">Dec 3 to Dec 10</span> so QA has a full week for sleep-wake testing.”'
          }
        },
        {
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-sam.webp?v=v15',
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
          <div class="r1-mock r1-mock--notion">
            <div class="r1-mock-bar">
              <span class="r1-mock-dots" aria-hidden="true"><i></i><i></i><i></i></span>
              <span class="r1-mock-bar-title">${BRAND_SVGS.notion}<span>Teamspace / Q4 Launch Roadmap</span></span>
              <span class="r1-mock-bar-meta">${zh ? '原位更新' : 'Edited in place'}</span>
            </div>
            <div class="r1-nt-body">
              <h4>${zh ? 'Q4 公开上线排期与待办' : 'Q4 Launch Roadmap & Tasks'}</h4>
              <div class="r1-nt-views" aria-hidden="true">
                <span class="is-on">${zh ? '排期表' : 'Table'}</span>
                <span>${zh ? '看板' : 'Board'}</span>
                <span>${zh ? '时间轴' : 'Timeline'}</span>
              </div>
              <table class="r1-nt-table r1-mock-land">
                <thead>
                  <tr>
                    <th>${zh ? '里程碑 / 任务' : 'Milestone / Task'}</th>
                    <th>${zh ? '目标时间' : 'Target Date'}</th>
                    <th>${zh ? '负责人' : 'Owner'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="r1-nt-row-hi">
                    <td><strong>${zh ? 'R1 公开上线里程碑' : 'R1 Public Launch'}</strong></td>
                    <td><span class="r1-nt-del">${zh ? '12 月 3 日' : 'Dec 3'}</span><span class="r1-nt-new">${zh ? '12 月 10 日' : 'Dec 10'}</span></td>
                    <td><span class="r1-nt-person"><img src="/rutta-hardware/versions/apps-preview/assets/media/av-maya.webp?v=v15" width="40" height="40" alt="Maya">Maya</span></td>
                  </tr>
                  <tr>
                    <td>${zh ? '同步最新排期给首批试点客户' : 'Share new date with pilot teams'}</td>
                    <td>${zh ? '周一 10:00' : 'Mon 10:00'}</td>
                    <td><span class="r1-nt-person"><img src="/rutta-hardware/versions/apps-preview/assets/media/av-sam.webp?v=v15" width="40" height="40" alt="Sam">Sam</span></td>
                  </tr>
                  <tr>
                    <td>${zh ? '合盖休眠唤醒压测回归' : 'Lid-closed wakeup QA pass'}</td>
                    <td>${zh ? '本周五' : 'This Fri'}</td>
                    <td><span class="r1-nt-person"><img src="/rutta-hardware/versions/apps-preview/assets/media/av-alex.webp?v=v16" width="40" height="40" alt="Leo">Leo</span></td>
                  </tr>
                </tbody>
              </table>
              <div class="r1-nt-callout r1-mock-land">
                <strong>${zh ? '出处：' : 'Source:'}</strong> ${zh ? '周二 16:40 白板讨论 · Maya & Sam 已确认（原因：预留 1 周休眠回归测试）' : 'Tue 16:40 whiteboard · Confirmed by Maya & Sam (+1 week QA buffer)'}
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'hubspot',
      scope: 'team',
      backdrop: '/rutta-hardware/versions/apps-preview/assets/media/value-decisions-editorial.webp?v=v14',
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
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-sam.webp?v=v15',
          name: 'Sam',
          role: { zh: '15:04 刚挂 Zoom', en: '15:04 Post-Zoom' },
          html: {
            zh: '“刚电话里他们客套说再评估，但看 CTO 表情，<span class="r1-ac-hl">他真正怕的是原始录音上传云端</span>。”',
            en: '“On Zoom they said they need time, but I could tell <span class="r1-ac-hl">the CTO’s real worry is raw audio going to the cloud</span>.”'
          }
        },
        {
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-maya.webp?v=v15',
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
          <div class="r1-mock r1-mock--hubspot">
            <div class="r1-hs-topbar">
              <span class="r1-hs-tb-left">${BRAND_SVGS.hubspot}<span>Deals / Acme Corp</span></span>
              <span class="r1-hs-tb-meta">15:08</span>
            </div>
            <div class="r1-hs-grid">
              <div class="r1-hs-side">
                <div>
                  <div class="r1-hs-deal-name">Acme Corp · 10-Seat Pilot</div>
                  <div class="r1-hs-stage-bars" aria-hidden="true">
                    <i class="is-fill"></i><i class="is-fill"></i><i class="is-fill"></i><i></i>
                  </div>
                </div>
                <div class="r1-hs-prop">
                  <span>${zh ? '当前阶段 Stage' : 'Stage'}</span>
                  <strong>${zh ? '技术合规评估' : 'Security Evaluation'}</strong>
                </div>
                <div class="r1-hs-prop">
                  <span>${zh ? '商机金额 Amount' : 'Deal Amount'}</span>
                  <strong>$1,330</strong>
                  <span class="r1-hs-lock">${zh ? '已锁定 · 不自动修改' : 'Locked · Read-only'}</span>
                </div>
                <div class="r1-hs-prop">
                  <span>${zh ? '下一步 Next Step' : 'Next Step'}</span>
                  <strong>${zh ? '下周二演示本机处理' : 'Tue local-audio demo'}</strong>
                </div>
              </div>
              <div class="r1-hs-main">
                <div class="r1-hs-tabs" aria-hidden="true">
                  <span>Activity</span>
                  <span class="is-on">Notes (1)</span>
                  <span>Emails</span>
                  <span>Calls</span>
                </div>
                <div class="r1-hs-note r1-mock-land">
                  <div class="r1-hs-note-head">
                    <span>${zh ? '商机复盘备注 · Post-Zoom 桌边' : 'Deal Note · Post-Zoom Debrief'}</span>
                    <span class="r1-hs-avs">
                      <img src="/rutta-hardware/versions/apps-preview/assets/media/av-sam.webp?v=v15" width="40" height="40" alt="Sam">
                      <img src="/rutta-hardware/versions/apps-preview/assets/media/av-maya.webp?v=v15" width="40" height="40" alt="Maya">
                    </span>
                  </div>
                  <ul>
                    <li><strong>${zh ? '真实卡点：' : 'Real Blocker:'}</strong> ${zh ? 'CTO 担忧云端存原声，需现场演示 R1 本机处理 + 物理静音橙标。' : 'CTO concern on cloud audio — lead with local Mac processing + hardware mute.'}</li>
                    <li><strong>${zh ? '策略调整：' : 'Strategy:'}</strong> ${zh ? '暂停推年付长约，改用 1 台赠机 + 前 3 个月早鸟 6 折试点切入。' : 'Skip annual pitch; offer 1 free R1 + 3-month early-bird pilot.'}</li>
                  </ul>
                  <div class="r1-hs-next">
                    <span>${zh ? '自动归档至 Acme Corp 时间线' : 'Filed to Acme Corp timeline'}</span>
                    <span>15:08</span>
                  </div>
                </div>
                <div class="r1-hs-prev">
                  <span><strong>Zoom ${zh ? '通话已结束' : 'Call Ended'}</strong> · ${zh ? '会议机器人已于 15:02 退出' : 'Meeting bot left at 15:02'}</span>
                  <span>14:30 – 15:02</span>
                </div>
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'slack',
      scope: 'team',
      backdrop: '/rutta-hardware/versions/apps-preview/assets/media/stage-sync-moment.webp?v=v16',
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
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-maya.webp?v=v15',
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
          <div class="r1-mock r1-mock--slack">
            <div class="r1-sl-shell">
              <aside class="r1-sl-rail" aria-hidden="true">
                <div class="r1-sl-ws">Rutta Team</div>
                <ul class="r1-sl-chlist">
                  <li class="is-on"># product</li>
                  <li># deals-war-room</li>
                  <li># firmware-r1</li>
                  <li># general</li>
                </ul>
              </aside>
              <div class="r1-sl-main">
                <div class="r1-sl-chhead">
                  <span># product</span>
                  <span class="r1-hs-avs">
                    <img src="/rutta-hardware/versions/apps-preview/assets/media/av-maya.webp?v=v15" width="40" height="40" alt="">
                    <img src="/rutta-hardware/versions/apps-preview/assets/media/av-sam.webp?v=v15" width="40" height="40" alt="">
                    <img src="/rutta-hardware/versions/apps-preview/assets/media/av-alex.webp?v=v16" width="40" height="40" alt="">
                  </span>
                </div>
                <div class="r1-sl-body">
                  <div class="r1-sl-msg r1-mock-land">
                    <span class="r1-sl-bot-ico">R</span>
                    <div>
                      <div class="r1-sl-head">
                        <strong>Rutta Bar R1</strong>
                        <span class="r1-sl-app-tag">APP</span>
                        <time>16:42</time>
                      </div>
                      <p class="r1-sl-intro">${zh ? '白板 2 分钟排期变更（Maya · Leo · Sam 已确认）：' : '2-min whiteboard schedule update (confirmed by Maya, Leo & Sam):'}</p>
                      <div class="r1-sl-attach">
                        <div><strong>${zh ? '结论：' : 'Decision:'}</strong> ${zh ? 'Q4 上线顺延至 12 月 10 日（原 12/03），留出 1 周回归测试。' : 'Q4 launch moved to Dec 10 (was Dec 3) for 1 extra QA week.'}</div>
                        <div><strong>${zh ? '跟进：' : 'Next:'}</strong> ${zh ? 'Sam 周一通知试点客户；Notion 排期与 3 条任务已顺延。' : 'Sam notifies pilots Mon AM; Notion & 3 tasks shifted.'}</div>
                        <div><strong>${zh ? '出处：' : 'Source:'}</strong> ${zh ? '查看 Notion Q4 Roadmap ↗ · 原声留当事人本机' : 'Open Notion Roadmap ↗ · Raw audio kept local'}</div>
                      </div>
                      <div class="r1-sl-reactions">
                        <span class="r1-sl-react">👀 3</span>
                        <span class="r1-sl-react">✅ 2</span>
                        <span class="r1-sl-remote-note">${zh ? '免开 30 分钟对齐会' : 'Saved 30-min sync'}</span>
                      </div>
                    </div>
                  </div>
                  <div class="r1-sl-reply">
                    <img src="/rutta-hardware/versions/apps-preview/assets/media/av-alex.webp?v=v16" width="64" height="64" loading="lazy" alt="Alex">
                    <div>
                      <div class="r1-sl-head">
                        <strong>Alex</strong>
                        <time>16:44</time>
                      </div>
                      <p>${zh ? '收到，我远程直接按 12 月 10 日同步发布稿，不用再拉会了。' : 'Got it — updating launch copy for Dec 10 from remote, no sync needed.'}</p>
                    </div>
                  </div>
                </div>
                <div class="r1-sl-input" aria-hidden="true">${zh ? '发消息给 #product' : 'Message #product'}</div>
              </div>
            </div>
          </div>`;
      }
    },
    {
      id: 'cursor',
      scope: 'team',
      backdrop: '/rutta-hardware/versions/apps-preview/assets/media/hero-r1-twilight-wide.webp?v=v21',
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
          avatar: '/rutta-hardware/versions/apps-preview/assets/media/av-alex.webp?v=v16',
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
          <div class="r1-dev-stack">
            <div class="r1-mock r1-mock--cursor">
              <div class="r1-mock-bar">
                <span class="r1-mock-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="r1-mock-bar-title">${BRAND_SVGS.cursor}<span>Cursor · r1-firmware</span></span>
                <span class="r1-mock-bar-meta">Local MCP</span>
              </div>
              <div class="r1-cu-tabs" aria-hidden="true">
                <span class="is-on">voiceprint_gate.ts</span>
                <span>acoustic_profile.json</span>
              </div>
              <div class="r1-cu-body">
                <div class="r1-cu-prompt r1-mock-land">
                  <span class="r1-cu-mcp">@rutta-r1</span>
                  <span>${zh ? '按刚才工位评审定下的声纹门禁阈值更新固件配置。' : 'Update firmware config using the voiceprint threshold we just agreed on.'}</span>
                </div>
                <div class="r1-cu-code r1-mock-land">
                  <span class="r1-cu-dim">// Local RAM voiceprint matching gate (v1.4.2)</span>
                  <span class="r1-cu-del">- export const VOICEPRINT_GATE = 0.78;</span>
                  <span class="r1-cu-add">+ export const VOICEPRINT_GATE = 0.86; // Leo · 17:15 desk review</span>
                  <span class="r1-cu-dim">  export const DISCARD_UNMATCHED_IN_RAM = true;</span>
                  <span class="r1-cu-dim">  export const DUAL_MIC_BASELINE_MM = 15.7;</span>
                </div>
                <div class="r1-cu-foot">
                  <span>voiceprint_gate.ts · UTF-8</span>
                  <span>@rutta-r1 Local MCP · 12ms</span>
                </div>
              </div>
            </div>

            <div class="r1-linear-row r1-mock-land">
              <div class="r1-cu-lin-left">
                ${BRAND_SVGS.linear}
                <div>
                  <strong>R1-108 · ${zh ? '固件 v1.4.2 声纹门禁阈值锁定' : 'Firmware v1.4.2 Voiceprint Gate'}</strong>
                  <span>${zh ? 'Linear · 口头确认“合入 v1.4.2”后自动结单' : 'Linear · Auto-completed on spoken merge confirmation'}</span>
                </div>
              </div>
              <span class="r1-cu-done">Done ✓</span>
            </div>
          </div>`;
      }
    }
  ];

  const DAY_ORDER = ['apple', 'gmail', 'claude', 'hubspot', 'notion', 'slack', 'cursor'];
  const PERSONAL_IDS = ['claude', 'gmail', 'apple'];
  const TEAM_IDS = ['notion', 'hubspot', 'slack', 'cursor'];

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

  function buildLeftColumn(c, zh, { showReplay = true, nextCase = null } = {}) {
    const turnsHtml = c.turns.map(turn => `
      <li class="r1-ac-turn">
        <img class="r1-ac-avatar" src="${turn.avatar}" width="60" height="60" loading="lazy" alt="${turn.name}">
        <div class="r1-ac-turn-body">
          <strong>${turn.name} <em>${pick(turn.role, zh)}</em></strong>
          <p>${pick(turn.html, zh)}</p>
        </div>
      </li>`).join('');

    const footerHtml = (showReplay || nextCase) ? `
      <div class="r1-ac-left-foot">
        ${showReplay ? `<button type="button" class="r1-ac-replay" data-ac-replay>${BRAND_SVGS.replay}<span>${zh ? '重播同步过程' : 'Replay sync'}</span></button>` : '<span></span>'}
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
        <img class="r1-ac-right-bg" src="${c.backdrop}" alt="" aria-hidden="true" decoding="sync">
        <div class="r1-ac-sync-rail" aria-hidden="true"></div>
        <div class="r1-ac-right-inner">
          ${c.renderMock(zh)}
        </div>
      </div>`;
  }

  /* Preload all 7 editorial studio backdrops once so tab switching never flashes */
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
  let activeId = 'claude';
  let replayTimers = [];

  function clearReplay(stage) {
    replayTimers.forEach(t => clearTimeout(t));
    replayTimers = [];
    if (stage) stage.classList.remove('is-replaying-1', 'is-replaying-2', 'is-replaying-3');
  }

  function runReplay(stage) {
    if (!stage) return;
    clearReplay(stage);
    stage.classList.add('is-replaying-1');
    replayTimers.push(setTimeout(() => {
      stage.classList.remove('is-replaying-1');
      stage.classList.add('is-replaying-2');
    }, 620));
    replayTimers.push(setTimeout(() => {
      stage.classList.remove('is-replaying-2');
      stage.classList.add('is-replaying-3');
    }, 1220));
    replayTimers.push(setTimeout(() => {
      stage.classList.remove('is-replaying-3');
    }, 1950));
  }

  function renderHomepageShowcase(animate = false) {
    const dock = document.querySelector('[data-appcases-dock]');
    const stage = document.querySelector('[data-appcases-stage]');
    if (!dock || !stage) return;

    const zh = isZh();
    const renderBtn = id => {
      const c = getCase(id);
      const selected = c.id === activeId;
      return `
        <button type="button" class="r1-ac-tab" role="tab" aria-selected="${selected}" data-ac-tab="${c.id}">
          <span class="r1-ac-tab-ico">${BRAND_SVGS[c.id]}</span>
          <span>${pick(c.dockName, zh)}</span>
        </button>`;
    };

    dock.innerHTML = `
      <div class="r1-ac-group" aria-label="${zh ? '个人常用 App' : 'Personal apps'}">
        ${PERSONAL_IDS.map(renderBtn).join('')}
      </div>
      <span class="r1-ac-divider" aria-hidden="true"></span>
      <div class="r1-ac-group" aria-label="${zh ? '团队协作 App' : 'Team apps'}">
        ${TEAM_IDS.map(renderBtn).join('')}
      </div>`;

    const order = [...PERSONAL_IDS, ...TEAM_IDS];
    const nextId = order[(order.indexOf(activeId) + 1) % order.length];
    const nextCase = getCase(nextId);

    const c = getCase(activeId);
    clearReplay(stage);
    stage.innerHTML = `
      ${buildLeftColumn(c, zh, { showReplay: true, nextCase })}
      ${buildRightColumn(c, zh)}`;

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

    const replayBtn = stage.querySelector('[data-ac-replay]');
    if (replayBtn) replayBtn.addEventListener('click', () => runReplay(stage));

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
          ${buildLeftColumn(c, zh, { showReplay: true, nextCase: null })}
          ${buildRightColumn(c, zh)}
        </article>`;
    }).join('');

    timeline.querySelectorAll('.ap-spread').forEach(spread => {
      const btn = spread.querySelector('[data-ac-replay]');
      if (btn) {
        btn.addEventListener('click', () => {
          spread.classList.remove('is-replaying-1', 'is-replaying-2', 'is-replaying-3');
          spread.classList.add('is-replaying-1');
          setTimeout(() => {
            spread.classList.remove('is-replaying-1');
            spread.classList.add('is-replaying-2');
          }, 600);
          setTimeout(() => {
            spread.classList.remove('is-replaying-2');
            spread.classList.add('is-replaying-3');
          }, 1180);
          setTimeout(() => {
            spread.classList.remove('is-replaying-3');
          }, 1900);
        });
      }
    });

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

  function renderAll() {
    preloadBackdrops();
    renderHomepageShowcase(false);
    renderAppsSubpage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderAll, { once: true });
  } else {
    renderAll();
  }
  document.addEventListener('ruttalang', renderAll);
})();
