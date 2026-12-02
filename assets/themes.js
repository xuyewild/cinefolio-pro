(function (root) {
  "use strict";

  const list = [
    { id: "noir", nameZh: "曜黑片场", nameEn: "Noir Studio", badgeZh: "电影质感", summaryZh: "宽银幕作品与胶片质感，适合导演、制片与视觉创作者。", defaultAccent: "#d5b88e" },
    { id: "bento", nameZh: "模块工作台", nameEn: "Bento OS", badgeZh: "模块网格", summaryZh: "可筛选的作品卡片与深浅外观，适合工程师与独立开发者。", defaultAccent: "#3655c7" },
    { id: "editorial", nameZh: "编辑工坊", nameEn: "Editorial Atelier", badgeZh: "杂志版式", summaryZh: "纸张色、细线与编号案例，适合产品设计、研究与申请。", defaultAccent: "#943c2e" },
  ];

  function escapeHtml(value) {
    const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(value ?? "").replace(/[&<>"']/g, character => entities[character]);
  }

  function safeJsonForScript(value) {
    const entities = { "<": "\\u003c", ">": "\\u003e", "&": "\\u0026", "\u2028": "\\u2028", "\u2029": "\\u2029" };
    return (JSON.stringify(value) ?? "null").replace(/[<>&\u2028\u2029]/g, character => entities[character]);
  }

  const sharedCss = `
  *,*::before,*::after{box-sizing:border-box}
  :root{--sans:"Avenir Next","PingFang SC",-apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;--serif:"Iowan Old Style","Baskerville",Georgia,"Songti SC","Noto Serif CJK SC",serif;--mono:"SFMono-Regular",Consolas,monospace;--wrap:1184px;--gutter:clamp(20px,5.6vw,80px)}
  html{scroll-behavior:smooth;scroll-padding-top:28px}
  body{margin:0;background:var(--bg);color:var(--ink);font:400 16px/1.55 var(--sans);min-width:0}
  button,a{-webkit-tap-highlight-color:transparent}
  button{font:inherit;color:inherit;cursor:pointer}
  a{color:inherit;text-decoration:none}
  a:hover{text-decoration:underline;text-underline-offset:.25em}
  :focus-visible{outline:2px solid var(--focus);outline-offset:5px}
  h1,h2,h3,p,dl,dd,ul,figure{margin:0}
  p,dd,h1,h2,h3,a,button,li{overflow-wrap:anywhere}
  svg,img{display:block;max-width:100%}
  [hidden]{display:none!important}
  .wrap{width:min(calc(100% - var(--gutter) * 2),var(--wrap));margin-inline:auto}
  .skip{position:fixed;z-index:5;inset:8px auto auto 8px;transform:translateY(-150%);padding:8px 14px;background:var(--surface);border:1px solid var(--line)}
  .skip:focus{transform:none}
  .site-header{position:relative;z-index:1}
  .topbar{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:76px}
  .brand{display:inline-flex;align-items:center;gap:8px;font-size:.83rem;font-weight:700;line-height:1.1;min-width:0}
  .brand-mark{width:28px;height:28px;display:grid;flex:none;place-items:center;border:1px solid var(--line);font-size:.62rem;letter-spacing:.015em}
  .navigation,.toolbar,.action-row,.contact-list,.tag-list,.filter-bar{display:flex;align-items:center;flex-wrap:wrap;gap:9px;min-width:0}
  .navigation{gap:clamp(13px,2.3vw,31px);font-size:.81rem;color:var(--muted)}
  .toolbar{justify-content:flex-end;gap:6px;flex:none}
  .ctrl,.action,.contact-chip,.filter{min-height:38px;border:1px solid var(--line);background:var(--surface);display:inline-flex;align-items:center;justify-content:center;gap:7px;font-size:.79rem;font-weight:650;line-height:1.25;padding:8px 12px;transition:background-color .18s,border-color .18s,color .18s;text-decoration:none}
  .ctrl:hover,.action:hover,.contact-chip:hover,.filter:hover{background:var(--hover);border-color:var(--focus);text-decoration:none}
  .ctrl-icon{padding-inline:10px}
  .i{width:16px;height:16px;flex:none}
  .action.primary{background:var(--ink);color:var(--bg);border-color:var(--ink)}
  .action.primary:hover{opacity:.83}
  .hero{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(200px,.56fr);align-items:center;gap:clamp(22px,6vw,94px)}
  .hero-main,.profile-frame,.project-copy{min-width:0}
  .hero h1{font:600 clamp(3.8rem,8.85vw,8rem)/.93 var(--display);letter-spacing:-.067em}
  html[lang="zh-CN"] .hero h1{letter-spacing:-.085em}
  .role{margin-top:20px;font-size:clamp(.91rem,1.55vw,1.17rem);font-weight:650;color:var(--role)}
  .tagline{margin-top:26px;max-width:31ch;font-size:clamp(1.29rem,2.42vw,2.02rem);line-height:1.26;letter-spacing:-.028em}
  .bio{max-width:62ch;margin-top:14px;color:var(--muted);font-size:.98rem}
  .hero .action-row{margin-top:27px}
  .profile-frame{position:relative}
  .portrait{position:relative;aspect-ratio:1.16;isolation:isolate;display:grid;place-items:center;overflow:hidden}
  .portrait img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover}
  .portrait-monogram{z-index:1;font:500 clamp(3.4rem,9vw,8.2rem)/1 var(--display);letter-spacing:-.075em}
  .profile-meta{display:grid;gap:5px;padding-top:13px;font-size:.76rem;color:var(--muted)}
  .profile-meta>span{display:flex;align-items:baseline;gap:7px;min-width:0}
  .availability::before{content:"";width:6px;height:6px;flex:none;border-radius:50%;background:var(--muted);align-self:center}
  .availability.is-open::before{background:var(--signal);box-shadow:0 0 9px color-mix(in srgb,var(--signal) 40%,transparent)}
  .metric-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,126px),1fr))}
  .metric{display:grid;grid-template-areas:"value" "label";align-content:start;gap:4px;min-width:0;padding:19px 16px 17px 0}
  .metric dt{grid-area:label;color:var(--muted);font-size:.75rem;line-height:1.3}
  .metric dd{grid-area:value;font:600 clamp(1.68rem,3.5vw,3rem)/1 var(--display);letter-spacing:-.06em;font-variant-numeric:tabular-nums}
  .section{margin-top:clamp(56px,8vw,110px)}
  .section-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:18px}
  .section-head h2,.resume h2,.contact h2{font:550 clamp(1.7rem,3.8vw,3.3rem)/1.04 var(--display);letter-spacing:-.05em}
  .section-head p{color:var(--muted);font-size:.76rem;flex:none;font-variant-numeric:tabular-nums}
  .projects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
  .project{min-width:0;background:var(--surface);position:relative}
  .project-button{display:grid;grid-template-columns:minmax(0,1fr);width:100%;height:100%;padding:0;border:0;background:transparent;text-align:start;color:inherit;overflow:hidden}
  .project-button:focus-visible{outline-offset:-3px;z-index:1}
  .project-cover{position:relative;display:block;min-width:0;aspect-ratio:16/9;overflow:hidden;background:var(--cover,var(--cover-fallback));isolation:isolate}
  .project-cover img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0;transition:transform .45s cubic-bezier(.2,.7,.25,1)}
  .project-cover.no-image::after{content:"";position:absolute;inset:14%;border:1px solid #ffffff65;border-radius:50%;transform:rotate(-19deg);box-shadow:0 0 0 13px #ffffff12,0 0 0 31px #ffffff11}
  @media(hover:hover){.project-button:hover .project-cover img{transform:scale(1.035)}}
  .project-body{display:flex;justify-content:space-between;gap:11px;min-width:0;padding:18px 19px 20px}
  .project-meta,.detail-meta{display:flex;flex-wrap:wrap;gap:5px 12px;align-items:baseline;color:var(--muted);font-size:.76rem;font-variant-numeric:tabular-nums}
  .project-title{display:block;margin-top:6px;font:650 clamp(1.16rem,2.55vw,1.75rem)/1.17 var(--display);letter-spacing:-.036em}
  .project-summary{display:block;margin-top:6px;color:var(--muted);font-size:.83rem;line-height:1.46}
  .project-icon{align-self:flex-start;display:grid;place-items:center;width:31px;height:31px;flex:none;border:1px solid var(--line);color:var(--ink);transition:background-color .18s,color .18s}
  .project-button:hover .project-icon{background:var(--ink);color:var(--bg)}
  .project-icon .i{width:14px;height:14px}
  .project-impact,.project-number{display:none}
  .filter-bar{margin:0 0 16px}
  .filter{max-width:100%;min-height:34px;overflow-wrap:anywhere}
  .filter[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
  .resume{display:grid;grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:clamp(25px,5vw,72px)}
  .resume h2{margin-bottom:17px}
  .stack{display:grid;gap:34px;align-content:start;min-width:0}
  .timeline,.skill-groups,.contact-list,.tag-list{list-style:none;padding:0}
  .timeline li{display:grid;grid-template-columns:minmax(64px,.32fr) minmax(0,1fr);gap:12px;border-top:1px solid var(--line);padding:13px 0}
  .timeline .period{font:500 .74rem/1.4 var(--mono);color:var(--muted);padding-top:3px;font-variant-numeric:tabular-nums}
  .timeline h3,.skill-groups h3{font-size:.94rem;line-height:1.35;font-weight:700}
  .timeline p{font-size:.85rem;color:var(--muted);margin-top:3px}
  .timeline .organization{color:var(--role);font-size:.82rem}
  .skill-groups li{padding:10px 0;border-top:1px solid var(--line)}
  .tag-list{margin-top:7px;gap:5px}
  .tag-list li{color:var(--muted);font-size:.72rem;line-height:1.2;padding:4px 8px;border:1px solid var(--line);border-radius:3px}
  .contact{display:grid;gap:15px;padding:clamp(18px,3.5vw,38px);border:1px solid var(--line);background:var(--surface)}
  .contact-list>li{max-width:100%;min-width:0}
  .contact-chip{justify-content:flex-start;text-align:start;max-width:100%}
  .contact-chip span{min-width:0}
  .contact-id{color:var(--muted);font-weight:500}
  .site-footer{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:8px 24px;margin-top:clamp(36px,6vw,74px);padding:16px 0 25px;border-top:1px solid var(--line);color:var(--muted);font-size:.72rem}
  .watermark{font-weight:600}
  .toast{position:fixed;z-index:5;bottom:clamp(15px,4vw,30px);left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 32px);margin:0;padding:11px 16px;border:1px solid var(--line);border-radius:7px;background:var(--ink);color:var(--bg);font-size:.83rem;box-shadow:0 8px 30px #0003}
  .copy-fallback{position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none}
  dialog{color:var(--ink);background:var(--surface);border:1px solid var(--line);padding:0;overscroll-behavior:contain;width:min(680px,calc(100% - 28px));max-width:none;max-height:calc(100% - 28px);overflow:auto}
  dialog[open]{animation:dialog-in .24s cubic-bezier(.2,.75,.3,1) both}
  dialog::backdrop{background:var(--scrim);backdrop-filter:blur(5px)}
  @keyframes dialog-in{from{opacity:0;transform:translateY(13px)}to{opacity:1;transform:translateY(0)}}
  body:has(dialog[open]){overflow:hidden}
  .drawer-top{position:sticky;z-index:2;top:0;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px clamp(17px,4.5vw,35px);border-bottom:1px solid var(--line);background:var(--surface);color:var(--muted);font-size:.78rem}
  .drawer-top .ctrl{min-height:33px}
  .detail{padding:clamp(17px,4.5vw,35px)}
  .detail .project-cover{aspect-ratio:2.05;margin-bottom:22px}
  .detail h2{font:620 clamp(1.7rem,4.5vw,3.9rem)/1.02 var(--display);letter-spacing:-.052em;margin:6px 0 8px}
  .detail-summary{color:var(--muted);font-size:1rem}
  .detail-part{margin-top:19px;padding-top:12px;border-top:1px solid var(--line)}
  .detail-part h3{font-size:.84rem;margin-bottom:5px}
  .detail-part p{color:var(--muted);font-size:.93rem;white-space:pre-line}
  .detail .tag-list,.detail .action{margin-top:18px}
  .detail .tag-list:empty{display:none}
  .drawer-actions{display:flex;align-items:center;gap:6px}
  @media(max-width:800px){.navigation{display:none}.hero{gap:24px}.section{margin-top:54px}}
  @media(max-width:590px){
    .topbar{min-height:62px;gap:8px}.brand{gap:5px;font-size:.74rem}.brand-mark{width:24px;height:24px}.toolbar .ctrl{min-height:34px;padding:6px 8px}
    .hero{grid-template-columns:minmax(0,1fr);align-items:start;gap:24px}.hero h1{font-size:clamp(3.2rem,14vw,5.35rem)}
    .hero .role{margin-top:15px}.tagline{margin-top:18px}.hero .action-row{margin-top:20px}.bio{font-size:.92rem}
    .profile-frame{width:100%}.profile-meta{padding-top:8px}
    .metric-row{grid-template-columns:repeat(2,minmax(0,1fr))}
    .metric-row:has(>.metric:nth-child(3):last-child){grid-template-columns:repeat(3,minmax(0,1fr))}
    body:is([data-theme="noir"],[data-theme="editorial"]) .metric-row:has(>.metric:nth-child(3):last-child)>.metric:nth-child(3){padding-left:8px;border-left:1px solid var(--line);border-top:0}
    .projects,.resume{grid-template-columns:minmax(0,1fr)}.stack{gap:26px}.project-body{padding:13px 13px 15px}
    .section-head{margin-bottom:11px}.section{margin-top:46px}
  }
  @media(max-width:430px){.brand-label{display:none}.brand-mark{width:29px;height:29px}.toolbar{gap:4px}}
  @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.001ms!important;transition-duration:.001ms!important}}
  `;

  const themeCss = {
    noir: `
    body{--bg:#101112;--surface:#161718;--ink:#f3efe6;--muted:#aca9a2;--role:#d6c5ac;--line:#3b3733;--focus:#dfb983;--hover:#262323;--scrim:#020305c2;--signal:#d3b381;--display:"Avenir Next","PingFang SC","Helvetica Neue","Microsoft YaHei",sans-serif;--cover-fallback:linear-gradient(145deg,#131720,#483b31)}
    .glow{position:fixed;z-index:-1;inset:0;pointer-events:none;background:radial-gradient(500px circle at var(--pointer-x,72%) var(--pointer-y,22%),#8a6d4a24,transparent 85%);background-color:var(--bg)}
    .glow::after{content:"";position:absolute;inset:0;opacity:.18;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath d='M0 0h160v160H0z' filter='url(%23g)' opacity='.35'/%3E%3C/svg%3E")}
    .topbar{border-bottom:1px solid var(--line)}
    .brand-mark{color:var(--accent);border-radius:2px}
    .hero{padding:clamp(45px,7.2vw,105px) 0 35px}
    .hero h1{font-weight:650;text-wrap:balance}
    .hero .tagline{font-weight:500}
    .hero .action,.contact-chip,.ctrl{border-radius:3px}
    .portrait{color:#ecd4ad;background:radial-gradient(ellipse at 50% 40%,#503b30,#1e2329 63%,#17181a);border:1px solid #605344}
    .portrait::after{content:"";position:absolute;z-index:2;inset:9px;border:1px solid #dbc4a148;pointer-events:none}
    .portrait-art{position:absolute;inset:0;width:100%;height:100%;color:var(--accent);opacity:.73}
    .portrait-monogram{font-family:var(--serif);font-style:italic;text-shadow:0 10px 22px #161317}
    .profile-meta{display:flex;flex-wrap:wrap;justify-content:space-between}
    .site-footer .watermark{color:var(--role)}
    .metric-row{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
    .metric{padding:22px 16px 20px 19px;border-left:1px solid var(--line)}
    .metric:first-child{padding-left:0;border-left:0}
    .metric dd{color:#ddc4a1}
    .section-head{align-items:end;border-bottom:1px solid var(--line);padding-bottom:12px}
    .projects{gap:19px}
    .project{border:1px solid var(--line)}
    .project-cover{aspect-ratio:2.32}
    .project-cover::before{content:"";position:absolute;z-index:1;inset:8px;border:1px solid #f7e0ba2b;pointer-events:none}
    .project-icon{border-radius:50%}
    .contact{background:linear-gradient(108deg,var(--surface),#201d19)}
    dialog{border-color:#6a5943;border-radius:3px}
    @media(max-width:590px){
      .hero{padding-top:38px;padding-bottom:25px}.hero .profile-frame{max-width:none}.portrait{aspect-ratio:1.9}
      .metric{padding:13px 9px}.metric:nth-child(odd){padding-left:0;border-left:0}.metric:nth-child(n+3){border-top:1px solid var(--line)}
    }
    `,
    bento: `
    body{--bg:#eef0f7;--surface:#fcfcff;--ink:#181f34;--muted:#586176;--role:#3e51a4;--line:#d6dcef;--focus:#344fce;--hover:#e8edff;--scrim:#131c3f82;--signal:#167047;--display:"Avenir Next","Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;--cover-fallback:linear-gradient(145deg,#e3e7ff,#8b9edc);color-scheme:light}
    body[data-appearance="dark"]{--bg:#142037;--surface:#1e2b44;--ink:#f4f6ff;--muted:#b9c4de;--role:#aebfff;--line:#3a4968;--focus:#b2c0ff;--hover:#28395c;--scrim:#040812b7;--signal:#84daa8;--cover-fallback:linear-gradient(145deg,#222f55,#415da0);color-scheme:dark}
    .topbar{min-height:76px}
    .brand-mark{border-radius:9px;background:var(--ink);color:var(--bg)}
    .ctrl,.action,.filter,.contact-chip{border-radius:999px}
    .hero{grid-template-columns:minmax(0,1.65fr) minmax(0,1fr);gap:12px;align-items:stretch}
    .hero-main{padding:clamp(24px,4.65vw,69px);border-radius:28px;border:1px solid var(--line);background:linear-gradient(142deg,var(--surface) 48%,color-mix(in srgb,var(--accent) 9%,var(--surface)));box-shadow:inset 0 1px 0 #ffffff67}
    .hero h1{font-size:clamp(3.2rem,6.7vw,6.9rem);font-weight:720}
    .hero .tagline{font-weight:550}
    .profile-frame{border-radius:28px;padding:9px;background:var(--surface);border:1px solid var(--line);display:grid;grid-template-rows:minmax(0,1fr) auto}
    .portrait{aspect-ratio:auto;min-height:213px;border-radius:20px;background:radial-gradient(circle at 76% 8%,#99b4ff 0,transparent 46%),linear-gradient(133deg,#4755d9,#252c9d 65%,#172277);color:#f1edff}
    .portrait-art{position:absolute;inset:0;width:100%;height:100%;opacity:.68}
    .portrait-monogram{font-weight:700;text-shadow:0 8px 32px #161b8655}
    .profile-meta{min-width:0;padding:12px 8px 4px}
    .metric-row{gap:9px;margin-top:10px}
    .metric{padding:17px 15px 15px;border-radius:15px;background:var(--surface);border:1px solid var(--line);box-shadow:inset 0 1px 0 #ffffff42}
    .metric dd{font-size:clamp(1.45rem,3.4vw,2.6rem);color:var(--role)}
    .projects{grid-template-columns:repeat(12,minmax(0,1fr));gap:13px}
    .project{grid-column:span 6;border:1px solid var(--line);border-radius:18px;overflow:hidden}
    .project:nth-child(4n+1){grid-column:span 7}.project:nth-child(4n+2){grid-column:span 5}
    .projects.is-filtered .project{grid-column:span 6}
    .project-cover{aspect-ratio:auto;height:clamp(125px,18vw,247px);margin:7px 7px 0;border-radius:12px}
    .project-body{padding:13px 15px 17px}
    .project-icon{border-radius:50%}
    .project-meta{color:var(--role)}
    .section-head h2,.resume h2,.contact h2{font-weight:680}
    .contact{border-radius:23px;box-shadow:inset 0 1px 0 #ffffff50}
    .tag-list li{border-radius:999px}
    dialog{border-radius:25px}
    .detail .project-cover{height:auto;margin-inline:0}
    @media(max-width:590px){
      .hero{grid-template-columns:minmax(0,1fr);gap:8px}.hero-main,.profile-frame{border-radius:21px}.hero h1{font-size:clamp(3.15rem,12.5vw,5.25rem)}
      .hero-main{padding:23px 18px}.portrait{min-height:145px;border-radius:14px}.profile-meta{padding:8px 5px 2px}.projects{gap:10px}
      .projects .project,.projects.is-filtered .project{grid-column:1/-1}.project-cover{height:auto;aspect-ratio:1.9}.metric{padding:12px 10px}
    }
    `,
    editorial: `
    body{--bg:#f6f3ea;--surface:#f6f3ea;--ink:#28231f;--muted:#5f554b;--role:#8c392d;--line:#a49a89;--focus:#8c392d;--hover:#efe8d9;--scrim:#28231f82;--signal:#885342;--display:var(--serif);--cover-fallback:linear-gradient(145deg,#d7d5c1,#9c7862)}
    .topbar{border-top:3px solid var(--ink);border-bottom:1px solid var(--line);min-height:64px;margin-top:19px}
    .brand{font-family:var(--serif);font-size:1.09rem;letter-spacing:-.04em}
    .brand-mark{border-radius:50%;font-size:.76rem;border-color:var(--ink);color:var(--role)}
    .navigation{color:var(--ink)}
    .ctrl,.contact-chip,.action{border-color:var(--line)}
    .hero{padding:clamp(36px,6.5vw,82px) 0 33px;grid-template-columns:minmax(0,1fr) minmax(190px,.33fr);gap:clamp(23px,6.7vw,106px)}
    .hero h1{font-weight:600;font-size:clamp(4rem,10.2vw,9.4rem);letter-spacing:-.07em}
    .hero .role{font-weight:650;margin-top:14px;color:var(--role)}
    .tagline{font:500 clamp(1.64rem,3.75vw,3.05rem)/1.13 var(--serif);letter-spacing:-.051em}
    .portrait{aspect-ratio:.91;color:#793628;background:#e8dfc9;border:1px solid var(--line)}
    .portrait-art{position:absolute;inset:0;width:100%;height:100%;color:var(--accent);opacity:.63}
    .portrait-monogram{font-style:italic;text-shadow:0 0 16px #e8dfc9}
    .metric-row{border-top:1px solid var(--ink);border-bottom:1px solid var(--line)}
    .metric{padding:17px 14px 15px 18px;border-left:1px solid var(--line)}
    .metric:first-child{padding-left:0;border-left:0}
    .metric dd{font-weight:500;color:var(--role)}
    .section-head{border-bottom:1px solid var(--ink);padding-bottom:12px;margin-bottom:0}
    .projects{display:block}
    .project{border-bottom:1px solid var(--line)}
    .project-button{grid-template-columns:minmax(50px,.16fr) minmax(0,1fr) minmax(160px,.9fr);grid-template-areas:"number text art";align-items:center;gap:clamp(12px,3.3vw,49px);padding:16px 0}
    .project-button .project-cover{grid-area:art;aspect-ratio:1.95}
    .project-button .project-body{grid-area:text;padding:0;align-items:start}
    .project-title{font-size:clamp(1.48rem,3.55vw,3rem);font-weight:550}
    .project-number{display:block;grid-area:number;align-self:center;font:italic 500 clamp(1.55rem,4vw,3rem)/1 var(--serif);color:var(--role)}
    .project-icon{border-radius:50%;margin-top:4px}
    .project-summary{line-height:1.5}
    .timeline li{border-top-color:var(--line)}
    .contact{background:var(--surface);border-inline:0;border-top-color:var(--ink);padding-inline:0}
    .site-footer{margin-top:15px;border-top:0}
    dialog{position:fixed;inset:0 0 0 auto;margin:0;width:min(635px,100%);height:100%;max-height:100%;border-width:0 0 0 1px}
    dialog[open]{animation:drawer-in .31s cubic-bezier(.18,.76,.27,1) both}
    @keyframes drawer-in{from{transform:translateX(100%)}to{transform:translateX(0)}}
    .detail h2{font-weight:500}
    @media(max-width:800px){.hero{gap:19px}}
    @media(max-width:590px){
      .topbar{margin-top:10px;min-height:54px}.hero{grid-template-columns:minmax(0,1fr);padding:33px 0 22px}
      .hero h1{font-size:clamp(3.4rem,15vw,6.75rem)}.portrait{aspect-ratio:2.05}.profile-meta{gap:4px}
      .metric{padding:12px 8px}.metric:nth-child(odd){padding-left:0;border-left:0}.metric:nth-child(n+3){border-top:1px solid var(--line)}
      .project-button{grid-template-columns:33px minmax(0,1fr);grid-template-areas:"number text" ". art";gap:10px;padding:12px 0}
      .project-number{align-self:start;margin-top:4px}.project-title{font-size:1.53rem}.project-button .project-cover{aspect-ratio:2.12}
      dialog{inset:auto 0 0;width:100%;height:auto;max-height:92%;border-width:1px 0 0}
      @keyframes drawer-in{from{transform:translateY(100%)}to{transform:translateY(0)}}
    }
    `,
  };

  const printCss = `
  @page{size:A4;margin:13mm 15mm}
  @media print{
    html,body{background:#fff!important;color:#181818!important;overflow:visible!important;font:10pt/1.4 Arial,"PingFang SC","Microsoft YaHei",sans-serif}
    body *{color:#181818!important;background:transparent!important;box-shadow:none!important;text-shadow:none!important;animation:none!important}
    .site-header,.skip,.glow,.hero .action-row,.profile-frame .portrait,.filter-bar,.project-cover,.project-icon,.toast,dialog,.contact-chip .i{display:none!important}
    .wrap{width:100%;max-width:none;margin:0}
    .hero,.metric-row,.resume,.projects,.contact,.site-footer{margin:0;border:0;padding:0;display:block}
    .hero-main,.profile-frame{padding:0;border:0;margin:0}
    .hero h1{font:700 26pt/1.12 Arial,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:0!important}
    .hero .role{font-size:11pt;margin:3pt 0 0}
    .tagline{font:600 11pt/1.3 Arial,"PingFang SC","Microsoft YaHei",sans-serif;margin:6pt 0 0;max-width:none}
    .bio{font-size:9.5pt;max-width:none;margin-top:5pt}
    .profile-meta{display:flex;justify-content:flex-start;gap:8pt;font-size:8pt;padding:4pt 0 0}
    .availability::before{display:none}
    .metric-row{display:flex;gap:14pt;flex-wrap:wrap;border-top:.6pt solid #b8b8b8;margin-top:7pt;padding-top:4pt}
    .metric,.metric:first-child{display:flex;flex-direction:column-reverse;gap:1pt;padding:0;border:0!important}
    .metric dd{font:700 14pt/1.12 Arial,sans-serif;letter-spacing:0}
    .metric dt{font-size:8pt}
    .section,.stack>section,.contact{margin-top:10pt}
    .section-head,.resume h2,.contact h2{padding:0 0 3pt;margin:0;border-bottom:.7pt solid #999;break-after:avoid}
    .section-head h2,.resume h2,.contact h2{font:700 13pt/1.2 Arial,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:0}
    .section-head h2{border:0;padding:0}
    .section-head p,.project-number{display:none}
    .project,.project[hidden]{display:block!important;border:0;border-bottom:.4pt solid #ccc;border-radius:0;padding:4pt 0;break-inside:avoid;page-break-inside:avoid}
    .project-button,.project-body{display:block;width:auto;height:auto;padding:0;border:0;overflow:visible}
    .project-meta{font-size:8pt}
    .project-title{font:700 10pt/1.25 Arial,"PingFang SC","Microsoft YaHei",sans-serif;letter-spacing:0;margin-top:1pt}
    .project-summary,.project-impact{display:block;font-size:9pt;margin-top:1pt}
    .resume{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14pt;align-items:start}
    .resume:has(>.stack:only-child){display:block}
    .stack{display:block}
    .stack>section:first-child{margin-top:0}
    .timeline li,.skill-groups>li{padding:3pt 0;break-inside:avoid}
    .timeline li{grid-template-columns:minmax(52px,.34fr) minmax(0,1fr);gap:5pt}
    .timeline h3,.skill-groups h3{font-size:9.5pt}
    .timeline p,.timeline .organization,.timeline .period{font-size:8.5pt;margin-top:1pt}
    .tag-list{margin-top:1pt}
    .tag-list li{padding:0 4pt 0 0;border:0;font-size:8pt}
    .contact{display:block;break-inside:avoid}
    .contact-list{margin-top:3pt;gap:2pt 8pt}
    .contact-chip{min-height:0;border:0;padding:0;font-size:8.5pt}
    .site-footer{margin-top:6pt;font-size:7.5pt}
  }
  `;

  function runPortfolio(config, escapeHtml) {
    "use strict";

    const { profile, theme, watermark } = config;
    const page = document.getElementById("portfolio");
    const dialog = document.getElementById("project-dialog");
    const toast = document.getElementById("copy-toast");
    const projects = Array.isArray(profile.projects) ? profile.projects : [];
    const contact = profile.contact || {};
    let language = config.language;
    let appearance = "light";
    let activeFilter = -1;
    let activeProject = -1;
    let toastTimer = 0;
    let copyResult = null;

    const labels = {
      zh: {
        portfolio: "作品集", work: "精选作品", resume: "个人履历", contact: "合作联系", print: "打印 / PDF",
        language: "Switch to English", nextLanguage: "EN", dark: "切换深色外观", light: "切换浅色外观",
        all: "全部", filter: "按分类筛选作品", caseStudy: "作品详情", close: "关闭详情", details: "项目过程",
        impact: "结果与交付", visit: "访问项目", experience: "工作经历", education: "教育背景", skills: "专业技能",
        email: "邮箱", wechat: "微信", xiaohongshu: "小红书", website: "个人网站", copy: "复制",
        copied: "已复制", copyFailed: "无法自动复制，请手动复制", skip: "跳转到内容",
      },
      en: {
        portfolio: "Portfolio", work: "Selected work", resume: "Résumé", contact: "Get in touch", print: "Print / PDF",
        language: "切换至中文", nextLanguage: "中文", dark: "Switch to dark appearance", light: "Switch to light appearance",
        all: "All", filter: "Filter work by category", caseStudy: "Project details", close: "Close project", details: "Process",
        impact: "Outcome", visit: "Visit project", experience: "Experience", education: "Education", skills: "Skills",
        email: "Email", wechat: "WeChat", xiaohongshu: "Xiaohongshu", website: "Website", copy: "Copy",
        copied: "Copied", copyFailed: "Automatic copy unavailable. Copy manually", skip: "Skip to content",
      },
    };

    const icons = {
      language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
      print: '<path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-4a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v4a2 2 0 0 1-2 2h-2M6 14h12v7H6zM6 11h.01"/>',
      moon: '<path d="M21 13.2A9 9 0 0 1 10.8 3 9 9 0 1 0 21 13.2Z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
      east: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
      external: '<path d="M7 17 18 6m-8 0h8v8"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      location: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    };

    const art = {
      noir: '<svg class="portrait-art" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><g stroke="currentColor"><circle cx="200" cy="160" r="103" opacity=".57"/><circle cx="200" cy="160" r="111" opacity=".24"/><circle cx="200" cy="160" r="127" opacity=".55"/><circle cx="200" cy="160" r="138" opacity=".18"/><circle cx="200" cy="160" r="118" pathLength="120" stroke-width="3" stroke-dasharray=".12 .88" opacity=".55"/><path d="M200 17v28m0 230v28M58 160h28m228 0h28M25 56V25h32m285 0h32v31M25 264v31h32m285 0h32v-31" opacity=".7"/><path d="m122 79 22 24m112 115 22 23m0-162-22 24M144 218l-22 23" opacity=".24"/></g></svg>',
      bento: '<svg class="portrait-art" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="portrait-grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#e8ebff"/></pattern></defs><rect width="400" height="320" fill="url(#portrait-grid)" opacity=".32"/><g stroke="#e4eaff"><path d="M-14 271C65 164 111 8 232 41s152 106 190 5" opacity=".66"/><path d="M-22 299C94 183 107 58 233 75s165 97 197-5" opacity=".47"/><path d="M-17 320C95 234 141 84 234 115s170 70 196 1" opacity=".27"/><path d="M31 65V30h35m268 0h35v35M31 255v35h35m268 0h35v-35" opacity=".75"/></g><circle cx="312" cy="90" r="5" fill="#eef0ff"/><circle cx="74" cy="181" r="4" fill="#eef0ff"/></svg>',
      editorial: '<svg class="portrait-art" viewBox="0 0 340 375" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true"><defs><pattern id="portrait-lines" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(21)"><path d="M0 0v7" stroke="currentColor" opacity=".22"/></pattern></defs><path d="M0 0h340v375H0z" fill="url(#portrait-lines)"/><g stroke="currentColor"><path d="M20 19h300v337H20zM28 27h284v321H28z" opacity=".55"/><circle cx="170" cy="187" r="113"/><circle cx="170" cy="187" r="103" opacity=".55"/><path d="M169 28v45m0 226v48M29 187h28m226 0h28M62 79l31 31m154 154 31 31m0-216-31 31M93 264l-31 31" opacity=".6"/></g></svg>',
    };

    const t = key => labels[language][key];
    const langValue = (value, fallback = "") => value?.[language] || value?.[language === "zh" ? "en" : "zh"] || fallback;
    const local = (object, field) => langValue({ zh: object?.[field + "Zh"], en: object?.[field + "En"] });
    const escape = escapeHtml;

    function icon(name) {
      return `<svg class="i" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
    }

    function imageUrl(value) {
      const url = typeof value === "string" ? value.trim() : "";
      return /^data:image\/(?:png|jpe?g|gif|webp|avif|bmp|ico|x-icon|svg\+xml)(?:;charset=[a-z0-9-]+)?(?:;base64)?,\S+$/i.test(url) ? url : "";
    }

    function linkUrl(value) {
      if (typeof value !== "string") return "";
      try {
        const url = new URL(value.trim());
        return (url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password ? url.href : "";
      } catch {
        return "";
      }
    }

    function gradient(value) {
      if (typeof value !== "string") return "";
      const css = value.trim();
      const isGradient = /^(?:repeating-)?(?:linear|radial|conic)-gradient\([\w\s#.,%()+/\-]+\)$/i.test(css);
      const canLoadResource = /\b(?:url|image|image-set|var|attr|paint|element|cross-fade|src)\s*\(/i.test(css);
      return isGradient && !canLoadResource ? css : "";
    }

    function initials() {
      const name = String(profile.name?.en || profile.name?.zh || "").trim();
      const words = name.split(/\s+/).filter(Boolean);
      if (words.length > 1) return (Array.from(words[0])[0] + Array.from(words[words.length - 1])[0]).toUpperCase();
      return Array.from(name).slice(0, 2).join("").toUpperCase() || "CF";
    }

    const categories = [];
    const projectCategories = projects.map(project => {
      const zh = project?.categoryZh || "";
      const en = project?.categoryEn || "";
      if (!zh && !en) return -1;
      const existing = categories.findIndex(category => category.zh === zh && category.en === en);
      if (existing !== -1) return existing;
      return categories.push({ zh, en }) - 1;
    });

    function toolbarControl(action, iconName, label, text = "", extraClass = "") {
      return `<button type="button" class="ctrl ${extraClass}" data-action="${action}" aria-label="${escape(label)}" title="${escape(label)}">${icon(iconName)}${text}</button>`;
    }

    function languageControl() {
      return toolbarControl("language", "language", t("language"), escape(t("nextLanguage")));
    }

    function printControl() {
      return toolbarControl("print", "print", t("print"), `<span class="print-label">${escape(t("print"))}</span>`);
    }

    function header(name, badge, hasRésumé, hasContact) {
      const appearanceIcon = appearance === "light" ? "moon" : "sun";
      const appearanceButton = theme === "bento" ? toolbarControl("appearance", appearanceIcon, t(appearance === "light" ? "dark" : "light"), "", "ctrl-icon") : "";
      const nav = [
        projects.length && `<a href="#work">${escape(t("work"))}</a>`,
        hasRésumé && `<a href="#resume">${escape(t("resume"))}</a>`,
        hasContact && `<a href="#contact">${escape(t("contact"))}</a>`,
      ].filter(Boolean).join("");
      return `<a class="skip" href="#main">${escape(t("skip"))}</a>
        <header class="site-header"><div class="wrap topbar">
          <a class="brand" href="#main" aria-label="${escape(name)}"><span class="brand-mark" aria-hidden="true">${escape(badge)}</span><span class="brand-label">${escape(name)}</span></a>
          ${nav ? `<nav class="navigation" aria-label="${escape(t("portfolio"))}">${nav}</nav>` : ""}
          <div class="toolbar">${appearanceButton}${languageControl()}${printControl()}</div>
        </div></header>`;
    }

    function hero(name, badge, hasContact) {
      const avatar = imageUrl(profile.avatarDataUrl);
      const role = langValue(profile.role);
      const tagline = langValue(profile.tagline);
      const bio = langValue(profile.bio);
      const location = langValue(profile.location);
      const availability = profile.availableForWork && langValue(profile.availabilityText);
      return `<section class="hero">
        <div class="hero-main">
          <h1>${escape(name)}</h1>
          ${role ? `<p class="role">${escape(role)}</p>` : ""}
          ${tagline ? `<p class="tagline">${escape(tagline)}</p>` : ""}
          ${bio ? `<p class="bio">${escape(bio)}</p>` : ""}
          ${projects.length || hasContact ? `<div class="action-row">
            ${projects.length ? `<a class="action primary" href="#work">${escape(t("work"))}${icon("east")}</a>` : ""}
            ${hasContact ? `<a class="action" href="#contact">${escape(t("contact"))}</a>` : ""}
          </div>` : ""}
        </div>
        <div class="profile-frame">
          <div class="portrait" aria-hidden="true">${art[theme]}<span class="portrait-monogram">${escape(badge)}</span>${avatar ? `<img data-portrait src="${escape(avatar)}" alt="">` : ""}</div>
          ${availability || location ? `<div class="profile-meta">
            ${availability ? `<span class="availability is-open">${escape(availability)}</span>` : ""}
            ${location ? `<span>${icon("location")}${escape(location)}</span>` : ""}
          </div>` : ""}
        </div>
      </section>`;
    }

    function metricList() {
      if (!Array.isArray(profile.metrics) || !profile.metrics.length) return "";
      return `<dl class="metric-row">${profile.metrics.map(entry =>
        `<div class="metric"><dt>${escape(local(entry, "label"))}</dt><dd>${escape(entry?.value)}</dd></div>`).join("")}</dl>`;
    }

    function cover(project) {
      const background = gradient(project?.coverGradient);
      const source = imageUrl(project?.coverDataUrl);
      return `<span class="project-cover${source ? "" : " no-image"}" aria-hidden="true"${background ? ` style="--cover:${escape(background)}"` : ""}>
        ${source ? `<img src="${escape(source)}" alt="">` : ""}
      </span>`;
    }

    function projectCard(project, index) {
      const title = local(project, "title");
      const summary = local(project, "summary");
      const outcome = local(project, "impact");
      const hidden = activeFilter !== -1 && projectCategories[index] !== activeFilter;
      return `<article class="project"${hidden ? " hidden" : ""}>
        <button type="button" class="project-button" data-project="${index}" aria-haspopup="dialog" aria-label="${escape(title || t("caseStudy"))}">
          ${theme === "editorial" ? `<span class="project-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>` : ""}
          ${cover(project)}
          <span class="project-body">
            <span class="project-copy">
              <span class="project-meta"><span>${escape(local(project, "category"))}</span><span>${escape(project?.year)}</span></span>
              <span class="project-title">${escape(title)}</span>
              ${summary ? `<span class="project-summary">${escape(summary)}</span>` : ""}
              ${outcome ? `<span class="project-impact">${escape(outcome)}</span>` : ""}
            </span>
            <span class="project-icon">${icon("external")}</span>
          </span>
        </button>
      </article>`;
    }

    function work() {
      if (!projects.length) return "";
      const filter = (index, label) => `<button type="button" class="filter" data-filter="${index}" aria-pressed="${index === activeFilter}">${escape(label)}</button>`;
      const filters = theme === "bento" && categories.length ?
        `<div class="filter-bar" role="group" aria-label="${escape(t("filter"))}">${filter(-1, t("all"))}${categories.map((category, index) => filter(index, langValue(category))).join("")}</div>` : "";
      const count = activeFilter === -1 ? projects.length : projectCategories.filter(category => category === activeFilter).length;
      return `<section class="section works" id="work" aria-labelledby="work-title">
        <div class="section-head"><h2 id="work-title">${escape(t("work"))}</h2><p>${String(count).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}</p></div>
        ${filters}<div class="projects${activeFilter !== -1 ? " is-filtered" : ""}">${projects.map(projectCard).join("")}</div>
      </section>`;
    }

    function tags(items, className = "tag-list") {
      return Array.isArray(items) && items.length ?
        `<ul class="${className}">${items.map(item => `<li>${escape(item)}</li>`).join("")}</ul>` : "";
    }

    function history(entries, heading, titleKey, orgKey) {
      return `<section><h2>${escape(t(heading))}</h2><ul class="timeline">${entries.map(entry => {
        const description = local(entry, "desc");
        return `<li><p class="period">${escape(entry?.period)}</p><div><h3>${escape(local(entry, titleKey))}</h3>
          <p class="organization">${escape(local(entry, orgKey))}</p>${description ? `<p>${escape(description)}</p>` : ""}</div></li>`;
      }).join("")}</ul></section>`;
    }

    function resume(experience, education, skills) {
      if (!experience.length && !education.length && !skills.length) return "";
      const experienceSection = experience.length ? history(experience, "experience", "title", "org") : "";
      const educationSection = education.length ? history(education, "education", "degree", "school") : "";
      const skillsSection = skills.length ? `<section><h2>${escape(t("skills"))}</h2><ul class="skill-groups">${skills.map(group =>
        `<li><h3>${escape(local(group, "group"))}</h3>${tags(group?.items)}</li>`).join("")}</ul></section>` : "";
      return `<div class="section resume" id="resume">${experienceSection}<div class="stack">${educationSection}${skillsSection}</div></div>`;
    }

    function contactItems() {
      const copy = ["email", "wechat"].filter(key => typeof contact[key] === "string" && contact[key].trim()).map(key => {
        const label = t(key);
        return `<li><button type="button" class="contact-chip" data-copy="${key}" aria-label="${escape(t("copy") + " " + label + " " + contact[key])}">
          ${icon("copy")}<span>${escape(label)}</span><span class="contact-id">${escape(contact[key])}</span>
        </button></li>`;
      });
      const links = Object.entries({ github: "GitHub", xiaohongshu: t("xiaohongshu"), linkedin: "LinkedIn", website: t("website") })
        .map(([key, label]) => {
          const url = linkUrl(contact[key]);
          return url ? `<li><a class="contact-chip" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}${icon("external")}</a></li>` : "";
        });
      return copy.concat(links).join("");
    }

    function render(focusSelector) {
      const name = langValue(profile.name, t("portfolio"));
      const badge = initials();
      const experience = Array.isArray(profile.experience) ? profile.experience : [];
      const education = Array.isArray(profile.education) ? profile.education : [];
      const skills = Array.isArray(profile.skills) ? profile.skills : [];
      const contacts = contactItems();
      const footer = langValue(profile.footerNote);
      document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
      const role = langValue(profile.role);
      document.title = role ? name + " · " + role : name;
      document.body.dataset.appearance = appearance;
      page.innerHTML = `${theme === "noir" ? '<div class="glow" aria-hidden="true"></div>' : ""}
        ${header(name, badge, experience.length || education.length || skills.length, contacts)}
        <main class="wrap" id="main" tabindex="-1">
          ${hero(name, badge, contacts)}${metricList()}${work()}${resume(experience, education, skills)}
          ${contacts ? `<section id="contact" class="section contact"><h2>${escape(t("contact"))}</h2><ul class="contact-list">${contacts}</ul></section>` : ""}
          ${footer || watermark ? `<footer class="site-footer">${footer ? `<p>${escape(footer)}</p>` : ""}${watermark ? `<p class="watermark">${escape(langValue(watermark))}</p>` : ""}</footer>` : ""}
        </main>`;

      const portrait = page.querySelector("[data-portrait]");
      if (portrait) {
        const monogram = page.querySelector(".portrait-monogram");
        function revealImage() { monogram.hidden = true; }
        portrait.addEventListener("load", revealImage, { once: true });
        portrait.addEventListener("error", () => portrait.remove(), { once: true });
        if (portrait.complete && portrait.naturalWidth) revealImage();
      }
      if (focusSelector) page.querySelector(focusSelector)?.focus({ preventScroll: true });
    }

    function renderDetails() {
      const project = projects[activeProject];
      const url = linkUrl(project?.link);
      const detail = local(project, "detail");
      const impact = local(project, "impact");
      const summary = local(project, "summary");
      const section = (label, value) => value ?
        `<section class="detail-part"><h3>${escape(label)}</h3><p>${escape(value)}</p></section>` : "";

      dialog.innerHTML = `<div class="drawer-top">
        <span>${escape(t("caseStudy"))}</span><div class="drawer-actions">
          ${languageControl()}${toolbarControl("close", "close", t("close"), "", "ctrl-icon")}
        </div>
      </div>
      <div class="detail">
        ${cover(project)}
        <p class="detail-meta"><span>${escape(local(project, "category"))}</span><span>${escape(project?.year)}</span></p>
        <h2 id="detail-title">${escape(local(project, "title") || t("caseStudy"))}</h2>
        ${summary ? `<p class="detail-summary">${escape(summary)}</p>` : ""}
        ${section(t("details"), detail)}${section(t("impact"), impact)}${tags(project?.tags)}
        ${url ? `<a class="action" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(t("visit"))}${icon("external")}</a>` : ""}
      </div>`;
    }

    function showCopyResult() {
      if (!copyResult) return;
      toast.textContent = t(copyResult.success ? "copied" : "copyFailed") + " · " + copyResult.value;
      toast.hidden = false;
    }

    async function copyContact(value) {
      let success = false;
      try {
        await navigator.clipboard.writeText(value);
        success = true;
      } catch {
        const previousFocus = document.activeElement;
        const field = document.createElement("textarea");
        field.className = "copy-fallback";
        field.value = value;
        field.setAttribute("readonly", "");
        document.body.append(field);
        field.select();
        field.setSelectionRange(0, value.length);
        try {
          success = document.execCommand("copy");
        } catch {
          success = false;
        } finally {
          field.remove();
          previousFocus?.focus({ preventScroll: true });
        }
      }
      window.clearTimeout(toastTimer);
      copyResult = { value, success };
      showCopyResult();
      toastTimer = window.setTimeout(() => {
        toast.hidden = true;
        copyResult = null;
      }, 3200);
    }

    function changeLanguage(fromDialog) {
      language = language === "zh" ? "en" : "zh";
      render(fromDialog ? "" : '[data-action="language"]');
      if (dialog.open) {
        renderDetails();
        dialog.querySelector('[data-action="language"]').focus({ preventScroll: true });
      }
      showCopyResult();
    }

    function handleToolbar(action, fromDialog) {
      switch (action) {
        case "language":
          changeLanguage(fromDialog);
          break;
        case "appearance":
          appearance = appearance === "light" ? "dark" : "light";
          render('[data-action="appearance"]');
          break;
        case "print":
          window.print();
          break;
        case "close":
          dialog.close();
          break;
      }
    }

    page.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.action) {
        handleToolbar(button.dataset.action, false);
      } else if (button.dataset.project !== undefined) {
        activeProject = Number(button.dataset.project);
        renderDetails();
        dialog.showModal();
        dialog.scrollTop = 0;
        dialog.querySelector('[data-action="close"]').focus({ preventScroll: true });
      } else if (button.dataset.filter !== undefined) {
        activeFilter = Number(button.dataset.filter);
        render(`[data-filter="${activeFilter}"]`);
      } else if (button.dataset.copy) {
        void copyContact(contact[button.dataset.copy]);
      }
    });

    let pointerStartedOnBackdrop = false;
    dialog.addEventListener("pointerdown", event => { pointerStartedOnBackdrop = event.target === dialog; });
    dialog.addEventListener("click", event => {
      if (event.target === dialog && pointerStartedOnBackdrop) {
        dialog.close();
        return;
      }
      const action = event.target.closest("[data-action]")?.dataset.action;
      if (action) handleToolbar(action, true);
    });
    dialog.addEventListener("close", () => {
      page.querySelector(`[data-project="${activeProject}"]`)?.focus({ preventScroll: true });
      activeProject = -1;
    });

    if (theme === "noir" && window.matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) {
      let frame = 0;
      window.addEventListener("pointermove", event => {
        window.cancelAnimationFrame(frame);
        frame = window.requestAnimationFrame(() => {
          document.body.style.setProperty("--pointer-x", event.clientX + "px");
          document.body.style.setProperty("--pointer-y", event.clientY + "px");
        });
      }, { passive: true });
    }

    render();
  }

  function renderStandaloneHtml(profileData, options = {}) {
    const profile = profileData && typeof profileData === "object" ? profileData : {};
    const settings = options || {};
    const theme = list.find(entry => entry.id === profile.theme) || list[0];
    const language = profile.defaultLang === "en" ? "en" : "zh";
    const accent = typeof profile.accentColor === "string" && /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(profile.accentColor)
      ? profile.accentColor : theme.defaultAccent;
    const watermark = settings.forceWatermark || profile.watermarkEnabled ? {
      zh: settings.watermarkTextZh ?? "由 CineFolio 制作",
      en: settings.watermarkTextEn ?? "Made with CineFolio",
    } : null;
    const input = safeJsonForScript({ profile, theme: theme.id, language, watermark });
    const name = profile.name?.[language] || profile.name?.[language === "zh" ? "en" : "zh"] || (language === "en" ? "Portfolio" : "作品集");
    const role = profile.role?.[language] || profile.role?.[language === "zh" ? "en" : "zh"] || "";
    const title = role ? name + " · " + role : name;
    let description = profile.tagline?.[language] || profile.bio?.[language] || role;
    if (typeof description !== "string") description = "";

    return `<!DOCTYPE html>
<html lang="${language === "zh" ? "zh-CN" : "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="description" content="${escapeHtml(description)}">
<title>${escapeHtml(title)}</title>
<style>
  body{--accent:${accent}}
  body[data-theme="noir"]{isolation:isolate}
  .portrait img{z-index:1}
${sharedCss}
${themeCss[theme.id]}
${printCss}
</style>
</head>
<body data-theme="${theme.id}" data-appearance="light">
<div id="portfolio"></div>
<dialog id="project-dialog" aria-labelledby="detail-title"></dialog>
<div id="copy-toast" class="toast" role="status" aria-live="polite" hidden></div>
<script>
(${runPortfolio.toString()})(${input}, ${escapeHtml.toString()});
</script>
</body>
</html>
`;
  }

  const themes = { list, escapeHtml, safeJsonForScript, renderStandaloneHtml };
  if (root) root.CINEFOLIO_THEMES = themes;
  if (typeof module !== "undefined" && module.exports) module.exports = themes;
})(typeof window !== "undefined" ? window : null);
