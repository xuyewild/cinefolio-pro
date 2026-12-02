(function (root) {
  "use strict";

  const list = [
    { id: "cinema-reel", nameZh: "银幕放映厅", nameEn: "Cinema Reel", badgeZh: "宽银幕", summaryZh: "实时场记与可切换胶片索引，把精选影片放上宽银幕。", defaultAccent: "#d5b88e" },
    { id: "macos-desktop", nameZh: "交互桌面", nameEn: "Portfolio Desktop", badgeZh: "可拖拽窗口", summaryZh: "在极光桌面上打开、拖动和收起四个个人应用。", defaultAccent: "#5275df" },
    { id: "cyber-terminal", nameZh: "荧幕终端", nameEn: "Cyber Terminal", badgeZh: "命令行", summaryZh: "输入命令浏览作品、阅读履历，或转到传统索引。", defaultAccent: "#a9f785" },
    { id: "gallery-horizon", nameZh: "地平线画廊", nameEn: "Gallery Horizon", badgeZh: "横向策展", summaryZh: "跟随展厅标尺，在可横移的画廊里逐幅看作品。", defaultAccent: "#a64c39" },
    { id: "bento-glass", nameZh: "玻璃拼图", nameEn: "Bento Glass", badgeZh: "玻璃网格", summaryZh: "不对称磁贴、交互波形和可即时筛选的项目墙。", defaultAccent: "#506be2" },
    { id: "neon-3d", nameZh: "霓虹星场", nameEn: "Neon 3D", badgeZh: "空间视差", summaryZh: "立体粒子、反向字带与光标驱动的倾斜反光。", defaultAccent: "#e394ff" },
    { id: "editorial-poster", nameZh: "先锋目录", nameEn: "Editorial Poster", badgeZh: "悬停预览", summaryZh: "满幅字体海报，悬停看大图，点击从侧边阅读。", defaultAccent: "#943c2e" },
    { id: "link-bio", nameZh: "创作者名片", nameEn: "Link Bio", badgeZh: "移动优先", summaryZh: "给个人主页的一页名片，集中展示产品和合作方式。", defaultAccent: "#7045c9" },
    { id: "saas-launch", nameZh: "独立发射台", nameEn: "SaaS Launch", badgeZh: "项目样机", summaryZh: "在浏览器样机里切换案例，并直达服务和合作信息。", defaultAccent: "#34765b" },
    { id: "film-darkroom", nameZh: "三十五毫米暗房", nameEn: "Film Darkroom", badgeZh: "胶片光桌", summaryZh: "从带齿孔的底片到手写相纸，在光桌上放大查看。", defaultAccent: "#e9b16a" },
  ];

  function resolveThemeId(id) {
    switch (id) {
      case "noir": return "cinema-reel";
      case "bento": return "bento-glass";
      case "editorial": return "editorial-poster";
      default: return list.find(theme => theme.id === id)?.id || list[0].id;
    }
  }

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
  :root{--sans:"Avenir Next","PingFang SC",system-ui,"Microsoft YaHei",sans-serif;--serif:"Iowan Old Style","Baskerville","Songti SC",Georgia,serif;--mono:"SFMono-Regular",Consolas,"Liberation Mono",monospace;--edge:clamp(18px,4.6vw,68px);--width:1280px}
  html{scroll-behavior:smooth;scroll-padding-top:20px}
  body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 var(--sans);--bg:#f5f4f1;--ink:#1d211f;--muted:#585f58;--surface:#fff;--line:#d1d5cc;--focus:var(--accent);--soft:color-mix(in srgb,var(--ink) 6%,var(--surface));--scrim:#101417bd}
  h1,h2,h3,h4,p,ul,ol,dl,dd,figure,pre{margin:0}
  p,h1,h2,h3,h4,dd,a,button,li,summary{overflow-wrap:anywhere}
  img,svg,canvas{display:block;max-width:100%}
  a{color:inherit;text-decoration:none} a:hover{text-decoration:underline;text-underline-offset:.24em}
  button,input,textarea{font:inherit;color:inherit}
  button{cursor:pointer} a,button{-webkit-tap-highlight-color:transparent}
  button:disabled{cursor:default;opacity:.42}
  :focus-visible{outline:2px solid var(--focus);outline-offset:3px}
  [hidden]{display:none!important}
  .wrap{width:min(calc(100% - var(--edge)*2),var(--width));margin-inline:auto}
  .skip{position:fixed;z-index:10;top:8px;left:8px;transform:translateY(-180%);padding:8px 13px;background:var(--surface);border:1px solid var(--line)}
  .skip:focus{transform:none}
  .toolset,.nav,.actions,.chips,.contact-items{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
  .toolset{justify-content:flex-end;flex-shrink:0}
  .btn{display:inline-flex;position:relative;align-items:center;justify-content:center;gap:7px;padding:8px 13px;min-height:40px;max-width:100%;border:1px solid var(--line);background:var(--surface);color:var(--ink);text-align:left;font-size:.79rem;font-weight:680;line-height:1.2;text-decoration:none;transition:background .18s,border-color .18s,transform .18s}
  .btn:hover{background:var(--soft);border-color:var(--focus);text-decoration:none}
  .btn.primary{background:var(--ink);color:var(--bg);border-color:var(--ink)}
  .btn.primary:hover{opacity:.88}
  .icon{width:17px;height:17px;flex:0 0 17px}
  .mast{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:70px}
  .brand{display:inline-flex;align-items:center;gap:9px;min-width:0;font-size:.88rem;font-weight:760;line-height:1.17}
  .brand .avatar{width:31px;border-radius:4px;flex:none}
  .nav{gap:clamp(12px,2.3vw,30px);font-size:.82rem}
  .avatar,.cover{display:block;position:relative;overflow:hidden;isolation:isolate;min-width:0}
  .avatar{aspect-ratio:1;width:112px;background:radial-gradient(circle,#8da6a7,#414b62)}
  .avatar img,.cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .avatar.fallback::before{content:"";position:absolute;inset:15%;border:1px solid #ffffffa0;transform:rotate(45deg);box-shadow:inset 0 0 0 9px #ffffff24,0 0 0 7px #ffffff27}
  .cover{aspect-ratio:16/9;background:var(--cover,linear-gradient(135deg,#23304f,#6d5f77))}
  .cover.empty::after{content:"";position:absolute;inset:17% 22%;border:1px solid #ffffff90;border-radius:50%;transform:rotate(-15deg);box-shadow:0 0 0 15px #ffffff25,0 0 0 28px #ffffff18}
  .availability{display:inline-flex;align-items:center;gap:7px;font-size:.78rem}
  .availability::before{content:"";flex:0 0 7px;height:7px;border-radius:50%;background:#68cc93;box-shadow:0 0 8px #69d99886}
  .muted,.bio,.role,.location,.caption,.timeline p,.timeline time{color:var(--muted)}
  .meta,.caption{font-size:.76rem}
  .meta{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 11px;color:var(--muted)}
  .tagline,.bio{max-width:64ch}
  .bio{font-size:.91rem}
  .intro>*+*{margin-top:.72rem}
  .intro .role{font-size:.9rem;font-weight:660}
  .intro .location{font-size:.76rem}
  .section-title{font-size:clamp(1.55rem,3.2vw,2.85rem);line-height:1.13;letter-spacing:-.045em}
  .section-heading{display:flex;gap:12px;align-items:baseline;justify-content:space-between;margin-bottom:16px}
  .section-heading>span{font-size:.76rem;color:var(--muted);white-space:nowrap}
  .metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,105px),1fr));gap:10px}
  .metric{min-width:0;display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:5px}
  .metric dd{font-size:clamp(1.52rem,3.2vw,2.8rem);font-weight:730;line-height:1;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
  .metric dt{font-size:.73rem;line-height:1.35;color:var(--muted)}
  .chips,.timeline,.groups,.contact-items{list-style:none;padding:0}
  .chips li{font-size:.75rem;color:var(--muted);border:1px solid var(--line);padding:3px 7px}
  .resume{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:clamp(22px,4vw,52px)}
  .resume>*,.resume-stack>*{min-width:0}
  .resume-stack{display:grid;align-content:start;gap:18px}
  .resume h2{font-size:1.07rem;margin-bottom:8px}
  .timeline li,.groups>li{border-top:1px solid var(--line);padding:10px 0}
  .timeline li{display:grid;grid-template-columns:minmax(70px,.29fr) minmax(0,1fr);gap:8px}
  .timeline h3,.groups h3{font-size:.91rem;line-height:1.3}
  .timeline p,.timeline time{font-size:.81rem;margin-top:4px}
  .groups .chips{margin-top:6px}
  .contact-items>li{min-width:0;max-width:100%}
  .contact-id{font-weight:500;color:var(--muted)}
  .closing{padding-block:clamp(25px,5vw,58px)}
  .closing .contact-items{margin-top:14px}
  .site-footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 22px;padding:15px 0 20px;color:var(--muted);font-size:.72rem;border-top:1px solid var(--line)}
  .watermark{font-weight:700}
  .project-button{display:block;width:100%;min-width:0;border:0;padding:0;background:transparent;text-align:left}
  .project-info{display:block;padding:12px 0}
  .project-info strong{display:block;margin:4px 0;font-size:1.17rem;line-height:1.17}
  .project-info .summary{display:block;color:var(--muted);font-size:.82rem;line-height:1.45}
  .project-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
  .print-sheet{display:none}
  .toast{position:fixed;z-index:20;inset:auto auto max(16px,env(safe-area-inset-bottom)) 50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 28px);padding:10px 15px;border-radius:8px;background:#152019;color:#fff;border:1px solid #adbbaf;box-shadow:0 8px 30px #0004;font-size:.82rem;overflow-wrap:anywhere}
  .copy-fallback{position:fixed;inset:0 auto auto 0;width:1px;height:1px;opacity:0;pointer-events:none}
  dialog{width:min(710px,calc(100% - 26px));max-width:none;max-height:calc(100% - 26px);padding:0;color:var(--ink);background:var(--surface);border:1px solid var(--line);overscroll-behavior:contain}
  dialog[open]{animation:detail-in .22s ease-out both}
  @keyframes detail-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  dialog::backdrop{background:var(--scrim);backdrop-filter:blur(5px)}
  body:has(dialog[open]){overflow:hidden}
  .drawer-top{position:sticky;z-index:2;top:0;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px clamp(15px,4vw,30px);border-bottom:1px solid var(--line);background:var(--surface);font-size:.8rem}
  .drawer-top .btn{min-height:36px}
  .detail{padding:clamp(15px,4vw,30px)}
  .detail .cover{margin-bottom:20px}
  .detail h2{font-size:clamp(1.55rem,5vw,3.35rem);letter-spacing:-.045em;line-height:1.01;margin:7px 0 12px}
  .detail-part{padding-top:12px;margin-top:15px;border-top:1px solid var(--line)}
  .detail-part h3{font-size:.88rem;margin-bottom:4px}
  .detail-part p{color:var(--muted);white-space:pre-line}
  .detail .chips,.detail .btn{margin-top:13px}
  .dialog-status{min-height:1.3em;margin-top:12px;color:var(--muted);font-size:.8rem}
  @media(max-width:660px){.mast{min-height:60px}.mast .nav{display:none}.toolset{gap:5px}.toolset .btn{padding-inline:8px}.print-label{display:none}.resume{grid-template-columns:minmax(0,1fr)}.timeline li{grid-template-columns:minmax(64px,.23fr) minmax(0,1fr)}}
  @media(max-width:460px){.project-grid{grid-template-columns:minmax(0,1fr);gap:14px}}
  @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.001ms!important;transition-duration:.001ms!important}}
  `;

  const printCss = `
  @page{size:A4;margin:13mm 15mm}
  @media print{
    html,body{height:auto!important;overflow:visible!important;background:#fff!important;color:#151515!important;font:10pt/1.34 Arial,"PingFang SC","Microsoft YaHei",sans-serif}
    #portfolio,dialog,.toast,.copy-fallback{display:none!important}
    .print-sheet{display:block;color:#151515;--muted:#414141;--line:#c4c4c4}
    .print-sheet h1{font-size:25pt;line-height:1.08;margin-bottom:4pt}
    .print-sheet h2{font-size:12pt;margin:10pt 0 3pt;border-bottom:.6pt solid #777;break-after:avoid}
    .print-sheet h3{font-size:9.5pt}
    .print-sheet .resume{grid-template-columns:1.4fr 1fr;gap:14pt}
    .print-sheet .resume-stack{gap:0}
    .print-sheet .bio{max-width:none;margin-top:4pt;font-size:9pt}
    .print-sheet ul{padding-left:0;list-style:none}
    .print-sheet .timeline li,.print-project{padding:3pt 0;break-inside:avoid}
    .print-sheet .timeline li{grid-template-columns:56pt 1fr;gap:4pt}
    .print-sheet .timeline p,.print-sheet .timeline time,.print-sheet .groups .chips li{font-size:8.5pt}
    .print-sheet .groups>li{padding:3pt 0;break-inside:avoid}
    .print-sheet .groups .chips li{border:0;padding:0 4pt 0 0}
    .print-sheet .site-footer{border:0;padding:6pt 0 0}
    .print-project+ .print-project{border-top:.4pt solid #ccc}
  }
  `;

  const themeCss = {};
  const layouts = {};

  themeCss["cinema-reel"] = `
  body{--bg:#11100e;--surface:#1d1a17;--ink:#faf0df;--muted:#b6ab9a;--line:#40382f;--focus:color-mix(in srgb,#ecc591 74%,var(--accent));--scrim:#0e0a08da;color-scheme:dark}
  .cinema-mast{border-bottom:1px solid var(--line);min-height:58px}
  .cinema-mast .brand .avatar{border-radius:50%;border:1px solid #706557}
  .cinema-mast .nav{font:12px var(--mono);color:var(--muted)}
  .cinema-mast .btn{background:transparent}
  .reel-stage{position:relative;aspect-ratio:2.39;isolation:isolate;overflow:hidden;background:#17171a;color:#fff3df}
  .reel-image,.reel-dust,.reel-shade{position:absolute;inset:0;width:100%;height:100%}
  .reel-shade{background:linear-gradient(92deg,#100c0de8 1%,#100c0d7d 38%,transparent 76%),linear-gradient(0deg,#100c0dd8,transparent 57%);pointer-events:none}
  .reel-dust{pointer-events:none}
  .reel-stage::after{content:"";position:absolute;inset:11px;border:1px solid #f4dfb554;pointer-events:none}
  .reel-hud{position:absolute;inset:clamp(20px,3vw,45px) clamp(22px,4.8vw,72px) auto;display:flex;justify-content:space-between;align-items:center;gap:8px;font:clamp(9px,1.15vw,14px)/1.25 var(--mono);letter-spacing:.13em}
  .reel-hud span:first-child::before{content:"";display:inline-block;vertical-align:1px;width:6px;height:6px;margin-right:8px;border-radius:50%;background:#ff925f;box-shadow:0 0 9px #e76d45}
  .reel-caption{position:absolute;inset:auto auto clamp(26px,5vw,74px) clamp(23px,5vw,76px);max-width:min(80%,650px)}
  .reel-caption .credit{font:12px var(--mono);color:#f3d0a2;letter-spacing:.12em}
  .reel-caption h1{font:500 clamp(2.05rem,7vw,6.95rem)/.95 var(--serif);letter-spacing:-.052em;margin:10px 0 14px;text-wrap:balance}
  .reel-caption .btn{background:#f2dfc8;color:#211810;border-color:#f2dfc8;border-radius:2px}
  .film-index{display:grid;grid-template-columns:minmax(132px,.54fr) minmax(0,3fr);gap:14px;padding:15px 0;border-bottom:1px solid var(--line);align-items:center}
  .film-index h2{font:500 1.4rem var(--serif)}.film-index p{font-size:.72rem;color:var(--muted)}
  .filmstrip{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(96px,1fr);gap:7px;overflow:auto;padding:4px;scrollbar-width:thin}
  .filmstrip button{min-width:0;padding:4px;border:1px solid #4e463b;background:#1a1815;color:var(--muted);text-align:left}
  .filmstrip button[aria-pressed="true"]{border-color:var(--focus);color:#ffdcaa}
  .filmstrip button span:last-child{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:4px 3px 1px;font:10px var(--mono)}
  .filmstrip .cover{aspect-ratio:2.25}.filmstrip button:focus-visible{outline-offset:-2px}
  .reel-wall{padding:clamp(32px,6vw,84px) 0 30px}.reel-wall .section-title{font:500 clamp(2.1rem,5vw,4.7rem)/1 var(--serif);letter-spacing:-.05em}
  .reel-wall .cover{aspect-ratio:2.39}.reel-wall .project-info{border-bottom:1px solid var(--line);padding-bottom:16px}
  .cinema-bio{display:grid;grid-template-columns:100px minmax(0,1fr);gap:22px;padding-block:27px;border-top:1px solid var(--line)}
  .cinema-bio .avatar{width:100%;border-radius:50%}.cinema-bio .metrics{grid-column:1/-1;border-top:1px solid var(--line);padding-top:20px}
  @media(max-width:700px){.film-index{display:block}.filmstrip{margin-top:9px;grid-auto-columns:minmax(94px,1fr)}.reel-caption .credit{font-size:10px}.reel-caption h1{margin:5px 0 7px}.reel-caption .btn{min-height:32px;padding:5px 7px;font-size:11px}.reel-image img{object-position:60% 45%}}
  @media(max-width:460px){.reel-stage::after{inset:6px}.reel-hud{inset:13px 13px auto}.reel-caption{left:14px;bottom:13px;max-width:calc(100% - 28px)}.reel-caption h1{font-size:clamp(1.35rem,6vw,2rem);line-height:1}.cinema-bio{grid-template-columns:64px minmax(0,1fr);gap:12px}.cinema-bio .metrics{grid-template-columns:1fr 1fr}}
  `;

  layouts["cinema-reel"] = function cinema(ui) {
    const { state, projects, text, t, cover, avatar, controls, brand, sectionTitle, card, intro, metrics, resume, closing, footer, projectButton, position, name } = ui;
    state.reel ??= 0;
    const reelContent = () => projects.length ? `
      ${cover(projects[state.reel], "reel-image")}<div class="reel-shade"></div>
      <div class="reel-caption"><p class="credit">${text(projects[state.reel], "category")} / ${position(state.reel)}</p>
      <h1>${text(projects[state.reel], "title") || name()}</h1>${projectButton(state.reel, t("view"))}</div>`
      : `<div class="reel-shade"></div><div class="reel-caption"><h1>${name()}</h1></div>`;
    return {
      render: () => `<header class="wrap mast cinema-mast">${brand()}<nav class="nav">${projects.length ? `<a href="#work">${t("work")}</a>` : ""}<a href="#about">${t("about")}</a></nav>${controls()}</header>
        <main id="main" tabindex="-1"><section class="reel-stage" aria-label="${t("screening")}">
          <div data-reel-panel aria-live="polite">${reelContent()}</div><canvas class="reel-dust" data-dust aria-hidden="true"></canvas>
          <div class="reel-hud" aria-hidden="true"><span>2.39:1 / 24 FPS</span><span data-timecode>TC 00:01:24:18</span></div>
        </section><div class="wrap">
          ${projects.length ? `<section class="film-index" aria-label="${t("filmstrip")}"><div><h2>${t("filmstrip")}</h2><p>${t("chooseFrame")}</p></div>
            <div class="filmstrip">${projects.map((project, i) => `<button type="button" data-reel="${i}" aria-pressed="${i === state.reel}">${cover(project)}<span>${position(i)} / ${text(project, "title")}</span></button>`).join("")}</div></section>
            <section class="reel-wall" id="work">${sectionTitle(t("stills"), projects.length)}<div class="project-grid">${projects.map((project, i) => card(project, i)).join("")}</div></section>` : ""}
          <section class="cinema-bio" id="about">${avatar()}${intro(2)}${metrics()}</section>${resume()}${closing()}${footer()}
        </div></main>`,
      mount({ find, all, listen, click, animate, canvas }) {
        const panel = find("[data-reel-panel]");
        click("[data-reel]", button => {
          state.reel = Number(button.dataset.reel);
          panel.innerHTML = reelContent();
          all("[data-reel]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
        });
        listen(find(".filmstrip"), "keydown", event => {
          const direction = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
          if (!direction || !event.target.matches("[data-reel]")) return;
          event.preventDefault();
          const index = (Number(event.target.dataset.reel) + direction + projects.length) % projects.length;
          const button = find(`[data-reel="${index}"]`);
          button.focus();
          button.click();
        });
        const framecode = find("[data-timecode]");
        const pixels = canvas(find("[data-dust]"));
        const dust = Array.from({ length: 42 }, () => [Math.random(), Math.random(), Math.random(), Math.random()]);
        animate(time => {
          const frame = 84 * 24 + 18 + Math.floor(time * .024);
          const values = [Math.floor(frame / 86400), Math.floor(frame / 1440) % 60, Math.floor(frame / 24) % 60, frame % 24];
          framecode.textContent = "TC " + values.map(value => String(value).padStart(2, "0")).join(":");
          if (!pixels) return;
          const { ctx, w, h } = pixels();
          ctx.clearRect(0, 0, w, h);
          for (const [x, y, size, phase] of dust) {
            ctx.fillStyle = `rgba(255,211,151,${.11 + phase * .33})`;
            ctx.beginPath();
            ctx.arc((x * w + time * (.004 + phase * .012)) % w, ((1 + y - (time * .009 / h) % 1) % 1) * h, .45 + size * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      },
    };
  };

  themeCss["macos-desktop"] = `
  body{--bg:#141d43;--surface:#f9f8ff;--ink:#18213b;--muted:#565d79;--line:#cfcee1;--focus:#405bdf;--scrim:#171637ba;--edge:16px}
  #portfolio{min-height:100svh}
  .desktop-shell{height:100svh;min-height:0;position:relative;display:grid;grid-template-rows:auto minmax(0,1fr) auto auto;isolation:isolate;overflow:hidden}
  .desktop-wallpaper{position:absolute;z-index:-1;inset:-25%;background:radial-gradient(ellipse at 49% 61%,#ddbafd 0,transparent 27%),radial-gradient(ellipse at 56% 39%,color-mix(in srgb,#5158c2 65%,var(--accent)) 0,transparent 36%),radial-gradient(ellipse at 31% 50%,#9c52ac 0,transparent 27%),radial-gradient(ellipse at 70% 49%,#215b8c 0,transparent 30%),linear-gradient(122deg,#121b36 22%,#262548 54%,#131f44 76%);filter:saturate(1.28);animation:aurora-shift 17s ease-in-out infinite alternate}
  @keyframes aurora-shift{to{transform:translate(6%,3%) rotate(7deg) scale(1.08)}}
  .desktop-menu{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px max(16px,3vw);background:#181a35bd;color:white;border-bottom:1px solid #fff3;backdrop-filter:blur(18px);font-size:.78rem;z-index:11}
  .desktop-menu .brand .avatar{width:24px}.desktop-menu .btn{min-height:30px;color:#f6f2ff;background:#d3cbff20;border-color:#d6cbfa55}
  .desk-status{display:flex;gap:11px;align-items:center;white-space:nowrap;color:#e5def8}.desk-status::before{content:"";width:7px;height:7px;border-radius:50%;background:#8de8ce;box-shadow:0 0 9px #8de8ce}
  .desk-workspace{position:relative;margin:0 max(16px,3vw);min-height:0}
  .desk-hint{position:absolute;right:5px;bottom:8px;color:#f7f0ff;font-size:.73rem;background:#292447b0;border:1px solid #f0e8ff44;border-radius:15px;padding:5px 10px}
  .desk-window{position:absolute;z-index:var(--z);left:var(--x);top:var(--y);width:var(--w);max-width:100%;max-height:min(72%,calc(100% - var(--y) - 10px));display:grid;grid-template-rows:auto minmax(0,1fr);border-radius:16px;background:#f9f8ffed;border:1px solid #fff9;box-shadow:0 18px 55px #0c09234e,inset 0 1px #fff;backdrop-filter:blur(22px);overflow:hidden}
  .desk-window:focus-within{box-shadow:0 23px 60px #09051a80,inset 0 1px #fff}
  .window-bar{touch-action:none;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:9px;min-height:39px;padding:5px 11px;background:linear-gradient(98deg,#e9e2f8,#f7f1ff);border-bottom:1px solid #ccc3e3;cursor:grab;user-select:none}
  .window-bar:active{cursor:grabbing}.window-title{min-width:0;display:flex;align-items:center;gap:9px;font:700 .76rem var(--mono)}.window-title span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .window-min{display:grid;place-items:center;width:30px;height:26px;border:1px solid #b8a9dd;border-radius:6px;background:#f5ecff;color:#554780}
  .window-min:hover{background:#e6d8ff}.window-body{overflow:auto;overscroll-behavior:contain;padding:clamp(13px,2vw,23px);min-width:0}
  .window-body h1{font-size:clamp(1.7rem,4vw,3.35rem);line-height:.97;letter-spacing:-.065em}.desk-about{display:grid;grid-template-columns:67px minmax(0,1fr);gap:15px;align-items:start}.desk-about .avatar{width:100%;border-radius:12px}.desk-about .metrics{grid-column:1/-1}
  .desk-window .metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
  .desk-window .metric{padding:7px 0;border-top:1px solid var(--line)}.desk-window .metric dd{font-size:1.41rem}
  .desk-window .resume{display:block}.desk-window .resume-stack{margin-top:13px}.desk-window .project-grid{gap:9px}.desk-window .cover{border-radius:8px}.desk-window .project-info{padding:6px 0}.desk-window .project-info strong{font-size:.95rem}.desk-window .project-info .summary{display:none}
  .desk-window .closing{padding:0}.desk-window .section-title{font-size:1.3rem}.desk-window .contact-items{gap:5px}
  .dock{z-index:10;justify-self:center;display:flex;gap:8px;align-items:end;margin:8px 0 3px;padding:7px 9px;border-radius:16px;background:#f2ebff38;border:1px solid #fff6;backdrop-filter:blur(16px)}
  .dock-button{min-width:0;width:75px;color:#fff9ff;border:0;border-radius:11px;background:transparent;display:grid;justify-items:center;gap:3px;font-size:.69rem;padding:5px 4px 2px;transition:transform .18s ease}
  .dock-button:hover{transform:translateY(-10px) scale(1.12)}.dock-button[aria-expanded="true"]::after{background:#f6e7ff}
  .dock-button::after{content:"";width:4px;height:4px;background:transparent;border-radius:50%}
  .dock-icon{display:grid;place-items:center;width:37px;height:37px;border-radius:11px;box-shadow:inset 0 1px #fff8,0 4px 9px #12142762;background:linear-gradient(140deg,#9b8dff,#4c448e)}
  .dock-button:nth-child(2) .dock-icon{background:linear-gradient(140deg,#6edcf0,#2b579d)}.dock-button:nth-child(3) .dock-icon{background:linear-gradient(140deg,#ffa0bd,#944c7e)}.dock-button:nth-child(4) .dock-icon{background:linear-gradient(140deg,#b7e9a2,#377a72)}
  .desktop-shell .site-footer{color:#faf2ff;border:0;justify-content:center;text-align:center;padding:5px 12px 8px;background:#141b38c7}
  @media(max-width:740px){.desktop-shell{height:auto;min-height:100svh;grid-template-rows:auto auto minmax(0,1fr) auto}.desktop-menu{padding-inline:13px}.desktop-menu .brand .avatar{display:none}.desktop-menu .desk-status{display:none}.desk-workspace{grid-row:3;margin:0 13px 13px}.desk-hint{display:none}.dock{grid-row:2;align-items:stretch;margin:10px 0;border-radius:12px}.dock-button{width:clamp(58px,19vw,85px)}.dock-button:hover{transform:none}.dock-button[aria-expanded="true"]{background:#fff2}.window-bar{cursor:default;touch-action:auto}.desk-window{position:relative;inset:auto;width:100%;max-height:none}.desk-window:not(.mobile-active){display:none}.window-min{display:none}.desk-window .project-grid{grid-template-columns:1fr 1fr}.desk-about .bio{font-size:.83rem}}
  `;

  layouts["macos-desktop"] = function desktop(ui) {
    const { state, projects, t, brand, controls, avatar, intro, metrics, card, resume, closing, footer, icon } = ui;
    const apps = [
      { id: "about", label: "about", icon: "person", x: 2, y: 6, w: 34 },
      { id: "projects", label: "work", icon: "grid", x: 39, y: 5, w: 47 },
      { id: "resume", label: "resume", icon: "file", x: 30, y: 15, w: 43 },
      { id: "contact", label: "contact", icon: "mail", x: 56, y: 21, w: 36 },
    ];
    state.desk ??= { open: { about: true, projects: true }, positions: {}, z: { about: 1, projects: 2 }, highest: 2, mobile: "about" };
    const desk = state.desk;
    const appTitle = id => id[0].toUpperCase() + id.slice(1) + ".app";
    const panes = {
      about: () => `<div class="desk-about">${avatar()}${intro(1)}${metrics()}</div>`,
      projects: () => `<div class="project-grid">${projects.map((project, i) => card(project, i, true)).join("")}</div>`,
      resume: () => resume(),
      contact: () => closing(),
    };

    return {
      render: () => `<div class="desktop-shell"><div class="desktop-wallpaper" aria-hidden="true"></div>
        <header class="desktop-menu">${brand("div")}<span class="desk-status"><time data-clock></time></span>${controls()}</header>
        <main class="desk-workspace" id="main" tabindex="-1"><p class="desk-hint">${t("dragHint")}</p>
          ${apps.map(app => {
            const { id, x, y, w } = app;
            const pos = desk.positions[id] || { x, y };
            return `<section class="desk-window${desk.mobile === id ? " mobile-active" : ""}" id="app-${id}" data-window="${id}" aria-labelledby="label-${id}" style="--x:${pos.x}%;--y:${pos.y}%;--w:${w}%;--z:${desk.z[id] || 1}"${desk.open[id] || desk.mobile === id ? "" : " hidden"}>
              <div class="window-bar" data-drag><h2 class="window-title" id="label-${id}">${icon(app.icon)}<span>${appTitle(id)}</span></h2>
                <button type="button" class="window-min" data-min="${id}" aria-label="${t("minimize")} ${appTitle(id)}">${icon("minus")}</button></div>
              <div class="window-body" tabindex="0">${panes[id]()}</div></section>`;
          }).join("")}
        </main><nav class="dock" aria-label="${t("apps")}">${apps.map(app => `<button type="button" class="dock-button" data-app="${app.id}" aria-controls="app-${app.id}" aria-expanded="${Boolean(desk.open[app.id])}"><span class="dock-icon">${icon(app.icon)}</span><span>${t(app.label)}</span></button>`).join("")}</nav>${footer()}</div>`,
      mount({ find, all, listen, click, timer }) {
        const workspace = find(".desk-workspace");
        const mode = window.matchMedia("(max-width:740px)");
        const appElement = id => find(`[data-window="${id}"]`);
        const dockElement = id => find(`[data-app="${id}"]`);
        const bring = panel => {
          desk.z[panel.dataset.window] = ++desk.highest;
          panel.style.setProperty("--z", desk.highest);
        };
        const update = () => apps.forEach(({ id }) => {
          const visible = mode.matches ? desk.mobile === id : Boolean(desk.open[id]);
          const panel = appElement(id);
          panel.hidden = !visible;
          panel.classList.toggle("mobile-active", desk.mobile === id);
          dockElement(id).setAttribute("aria-expanded", String(visible));
        });
        update();
        listen(mode, "change", update);
        click("[data-app]", (button, event) => {
          const id = button.dataset.app;
          desk.open[id] = true;
          desk.mobile = id;
          const panel = appElement(id);
          bring(panel);
          update();
          if (event.detail === 0 || !mode.matches) panel.querySelector(".window-body").focus({ preventScroll: true });
        });
        click("[data-min]", button => {
          desk.open[button.dataset.min] = false;
          update();
          dockElement(button.dataset.min).focus();
        });
        for (const panel of all("[data-window]")) {
          const bar = panel.querySelector("[data-drag]");
          listen(panel, "focusin", () => { if (!mode.matches) bring(panel); });
          listen(panel, "pointerdown", () => { if (!mode.matches) bring(panel); });
          let drag;
          listen(bar, "pointerdown", event => {
            if (mode.matches || event.button !== 0 || event.target.closest("button")) return;
            drag = { x: event.clientX - panel.offsetLeft, y: event.clientY - panel.offsetTop };
            bar.setPointerCapture(event.pointerId);
          });
          listen(bar, "pointermove", event => {
            if (!drag) return;
            const w = workspace.clientWidth;
            const h = workspace.clientHeight;
            const x = Math.max(0, Math.min(w - panel.offsetWidth, event.clientX - drag.x));
            const y = Math.max(0, Math.min(h - panel.offsetHeight, event.clientY - drag.y));
            const pos = { x: 100 * x / w, y: 100 * y / h };
            desk.positions[panel.dataset.window] = pos;
            panel.style.setProperty("--x", pos.x + "%");
            panel.style.setProperty("--y", pos.y + "%");
          });
          listen(bar, "lostpointercapture", () => { drag = null; });
        }
        const clock = find("[data-clock]");
        timer(() => {
          clock.textContent = new Intl.DateTimeFormat(ui.language === "zh" ? "zh-CN" : "en", { hour: "2-digit", minute: "2-digit" }).format(new Date());
        }, 1000);
      },
    };
  };

  themeCss["cyber-terminal"] = `
  body{--bg:#0c130e;--surface:#121c15;--ink:#b8f3a5;--muted:#94ae90;--line:#33533a;--focus:color-mix(in srgb,#c8ffa2 72%,var(--accent));--edge:clamp(13px,5vw,69px);font-family:var(--mono);color-scheme:dark}
  body::before{content:"";position:fixed;z-index:3;inset:0;background:repeating-linear-gradient(0deg,transparent 0 3px,#050b061b 4px 5px);pointer-events:none}
  .terminal-mast{border-bottom:1px solid var(--line);color:#dbad62;min-height:61px}.terminal-mast .btn{background:#18251b}
  .ascii-head{padding:clamp(24px,5vw,52px) 0 20px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px;align-items:end}
  .ascii-head .glyphs{font-size:clamp(.43rem,1.4vw,1.05rem);line-height:1.09;color:#a5e48e;text-shadow:0 0 13px #73e06b77}
  .ascii-head h1{font-size:clamp(1.55rem,4vw,3.5rem);line-height:1.05;letter-spacing:-.05em;margin-top:12px}
  .ascii-head .role{font-size:.78rem;margin-top:6px}.ascii-head .availability{color:#d8b880;text-align:right}
  .terminal{border:1px solid #537953;background:#08130c;box-shadow:0 0 28px #49833e2f,inset 0 0 31px #46764a20}
  .terminal-title{display:flex;justify-content:space-between;gap:10px;padding:8px 14px;background:#1d3424;border-bottom:1px solid #3d6741;font-size:.72rem}
  .terminal-title span:first-child{color:#ebc27d}.terminal-log{height:clamp(175px,35vh,320px);overflow:auto;overscroll-behavior:contain;padding:13px 15px;scrollbar-color:#4c7452 #111d13;font-size:clamp(.76rem,1.4vw,.91rem)}
  .terminal-log>div{margin-bottom:8px}.terminal-log pre{white-space:pre-wrap;overflow-wrap:anywhere}.terminal-log .typed{color:#efbd71}
  .terminal-form{display:flex;align-items:center;gap:8px;min-width:0;border-top:1px solid var(--line);padding:5px 10px 5px 14px;background:#162b1a}
  .terminal-form label{flex:none;font-size:clamp(.66rem,1.6vw,.86rem);color:#d7ab6a}.terminal-form input{flex:1;min-width:0;border:0;outline:none;background:none;padding:7px 0;caret-color:#edc77d}
  .terminal-form:focus-within{box-shadow:inset 0 -2px #d6efb7}.terminal-form .btn{flex:none;min-height:32px;padding:4px 8px}
  .terminal-commands{display:flex;flex-wrap:wrap;gap:6px;padding:13px 0}.terminal-commands .btn{min-height:32px;padding:4px 8px}.terminal-commands .btn[aria-pressed="true"]{border-color:#dbad62;color:#dbad62}
  .terminal-work{border:1px dashed var(--line);padding:15px;margin:4px 0 24px}.terminal-work .project-info strong{font-size:1rem}
  .terminal-bio{display:grid;grid-template-columns:60px minmax(0,1fr);gap:12px;padding:25px 0;border-top:1px dashed var(--line);margin-top:20px}.terminal-bio .avatar{width:100%;border:1px solid var(--line)}.terminal-bio .metrics{grid-column:1/-1;margin-top:5px}
  @media(max-width:610px){.ascii-head{display:block}.ascii-head .availability{margin-top:8px}.terminal-bio .metrics{grid-template-columns:1fr 1fr}.terminal-title{padding-inline:9px}.terminal-form{padding-left:8px}.terminal-log{padding-inline:9px}}
  `;

  layouts["cyber-terminal"] = function terminal(ui) {
    const { state, t, raw, name, projects, profile, text, controls, press, availability, sectionTitle, card, avatar, intro, metrics, resume, closing, footer, position } = ui;
    const prompt = "guest@cinefolio:~$";
    const common = ["help", "ls", "about", "skills", "contact", "lang", "pdf", "clear"];
    const numbered = projects.slice(0, 4).map((_, i) => "open " + (i + 1));
    const art = `┌─┐ ┬ ┌┐┌ ┌─┐ ┌─┐ ┌─┐ ┬   ┬ ┌─┐
│   │ │││ ├┤  ├┤  │ │ │   │ │ │
└─┘ ┴ ┘└┘ └─┘ └   └─┘ ┴─┘ ┴ └─┘`;
    state.log ??= projects.length ? [{ command: "", args: ["welcome"] }, { command: "ls", args: ["ls"] }] : [{ command: "", args: ["welcome"] }];
    state.terminalCards ??= false;

    function response([type, argument]) {
      switch (type) {
        case "welcome": return t("terminalWelcome");
        case "help": return [
          ["ls", "cmdLs"], ["about", "cmdAbout"], ["open 1…N", "cmdOpen"], ["skills", "skills"],
          ["contact", "contact"], ["lang", "cmdLang"], ["pdf", "print"], ["clear", "cmdClear"],
        ].map(([cmd, label]) => cmd.padEnd(12) + t(label)).join("\n");
        case "ls": return projects.map((project, i) => `${position(i)}  ${raw(project, "title")} / ${raw(project, "category")}`).join("\n") || t("noProjects");
        case "about": return [raw(profile, "@name"), raw(profile, "@role"), raw(profile, "@bio"), raw(profile, "@location")].filter(Boolean).join("\n");
        case "skills": return (Array.isArray(profile.skills) ? profile.skills : []).map(group => raw(group, "group") + "  " + (Array.isArray(group?.items) ? group.items.join(" / ") : "")).join("\n") || t("noResults");
        case "contact": return ["email", "wechat"].filter(key => profile.contact?.[key]).map(key => t(key) + "  " + profile.contact[key]).join("\n") || t("noResults");
        case "open": return t("opening") + " " + raw(projects[argument], "title");
        case "usage": return projects.length ? "open 1–" + projects.length : t("noProjects");
        case "missing": return t("unknownCommand") + " " + argument;
        default: return t("commandReady");
      }
    }

    const output = () => state.log.map(({ command, args }) =>
      `<div>${command ? `<pre class="typed">${prompt} ${ui.escape(command)}</pre>` : ""}<pre>${ui.escape(response(args))}</pre></div>`).join("");

    return {
      render: () => `<header class="wrap mast terminal-mast"><span>~/portfolio</span>${controls()}</header><main class="wrap" id="main" tabindex="-1">
        <div class="ascii-head"><div><pre class="glyphs" aria-hidden="true">${art}</pre><h1>${name()}</h1><p class="role">${text(profile, "@role")}</p></div>${availability()}</div>
        <section class="terminal" aria-label="${t("terminal")}"><div class="terminal-title"><span>01 / console</span><span>UTF-8</span></div>
          <div class="terminal-log" data-terminal-log role="log" tabindex="0" aria-live="polite">${output()}</div>
          <form class="terminal-form" data-cli><label for="cli-input">${prompt}</label><input id="cli-input" type="text" autocomplete="off" spellcheck="false" maxlength="120" aria-label="${t("command")}"><button class="btn">${t("run")}</button></form>
        </section>
        <div class="terminal-commands" aria-label="${t("shortcuts")}">${[...common, ...numbered].map(cmd => press("cmd", cmd, cmd)).join("")}
        ${projects.length ? press("terminal-cards", "toggle", t("cardView"), state.terminalCards) : ""}</div>
        ${projects.length ? `<section class="terminal-work" id="work"${state.terminalCards ? "" : " hidden"}>${sectionTitle(t("work"), projects.length)}<div class="project-grid">${projects.map((project, i) => card(project, i)).join("")}</div></section>` : ""}
        <section class="terminal-bio">${avatar()}${intro(2)}${metrics()}</section>${resume()}${closing()}${footer()}
      </main>`,
      mount({ find, listen, click, openProject, changeLanguage, print }) {
        const log = find("[data-terminal-log]");
        const input = find("#cli-input");
        const refresh = () => { log.innerHTML = output(); log.scrollTop = log.scrollHeight; };
        const focusInput = () => input.focus({ preventScroll: true });
        function run(inputValue) {
          const typed = inputValue.trim().slice(0, 120);
          if (!typed) return;
          const command = typed.toLowerCase();
          const open = command.match(/^open\s+(\d+)$/);
          const index = open ? Number(open[1]) - 1 : -1;
          if (command === "clear") {
            state.log = [];
            refresh();
            return;
          }
          const args = common.includes(command) ? [command] : index >= 0 && index < projects.length ? ["open", index]
            : /^open(?:\s|$)/.test(command) ? ["usage"] : ["missing", typed];
          state.log.push({ command: typed, args });
          if (state.log.length > 72) state.log.shift();
          refresh();
          if (args[0] === "open") openProject(index, input);
          if (command === "lang") changeLanguage("#cli-input");
          if (command === "pdf") print();
        }
        listen(find("[data-cli]"), "submit", event => {
          event.preventDefault();
          const typed = input.value;
          input.value = "";
          run(typed);
        });
        click("[data-cmd]", button => { focusInput(); run(button.dataset.cmd); });
        click("[data-terminal-cards]", button => {
          state.terminalCards = !state.terminalCards;
          find("#work").hidden = !state.terminalCards;
          button.setAttribute("aria-pressed", String(state.terminalCards));
        });
        log.scrollTop = log.scrollHeight;
      },
    };
  };

  themeCss["gallery-horizon"] = `
  body{--bg:#ece9e2;--surface:#f4f0e8;--ink:#222722;--muted:#555a52;--line:#b1b4aa;--focus:color-mix(in srgb,#864636 62%,var(--accent));--edge:clamp(18px,5.2vw,76px)}
  .gallery-mast{border-bottom:1px solid var(--line)}.gallery-mast .brand .avatar{border-radius:50%}
  .gallery-intro{display:grid;grid-template-columns:minmax(0,2fr) minmax(180px,1fr);align-items:end;gap:18px;padding:clamp(26px,5vw,66px) 0 24px}
  .gallery-intro h1{font:500 clamp(2.9rem,8vw,8.4rem)/.9 var(--serif);letter-spacing:-.065em}
  .gallery-intro p{max-width:38ch;color:#514c45;font-size:.86rem}.gallery-intro p+p{margin-top:7px}
  .exhibition{--frame:min(76vw,1040px);--hall-gap:clamp(14px,3vw,42px);background:#262c28;color:#f2eee3;--muted:#c1c9b8;--line:#576052}
  .exhibition-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;padding-block:10px;font-size:.76rem;color:var(--muted)}
  .exhibition-bar h2{font-size:.9rem;font-weight:640;color:#f4ecda}
  .exhibition-controls{display:flex;align-items:center;gap:6px;white-space:nowrap}
  .exhibition .btn{min-height:33px;padding:5px 9px;background:#333b34;color:#f7eddb;border-color:#697169}.exhibition .btn:focus-visible{outline-color:#ebcba3}
  .gallery-track{display:flex;align-items:stretch;gap:var(--hall-gap);padding:18px var(--edge) 17px;overflow:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;scroll-padding-inline-start:var(--edge)}
  .gallery-track::-webkit-scrollbar{display:none}
  .gallery-track::after{content:"";flex:0 0 max(0px,calc(100vw - var(--edge)*2 - var(--frame) - var(--hall-gap)))}
  .gallery-item{flex:0 0 var(--frame);min-width:0;scroll-snap-align:start;display:grid;grid-template-columns:minmax(0,1fr) minmax(130px,.29fr);gap:clamp(11px,2vw,26px);align-items:end}
  .gallery-item .cover{border:1px solid #afaa93;box-shadow:0 13px 25px #0005;aspect-ratio:1.82}
  .gallery-label{display:grid;gap:9px;align-content:end;min-width:0;border-block:1px solid var(--line);padding:14px 0}
  .gallery-label h3{font:500 clamp(1.19rem,2.65vw,2.5rem)/1.07 var(--serif)}.gallery-label p{font-size:.79rem;color:var(--muted)}.gallery-label .btn{justify-self:start}
  .gallery-number{font:12px var(--mono);color:#e5c392}
  .gallery-ruler{display:flex;align-items:center;gap:11px;padding-bottom:16px;font:12px var(--mono);color:#dddad0}
  .gallery-ruler progress{width:100%;min-width:0;height:4px;appearance:none;background:#535e52;border:0;border-radius:0}
  .gallery-ruler progress::-webkit-progress-bar{background:#535e52}.gallery-ruler progress::-webkit-progress-value{background:#dbc39e}.gallery-ruler progress::-moz-progress-bar{background:#dbc39e}
  .gallery-about{display:grid;grid-template-columns:90px minmax(0,1fr);gap:14px 22px;padding:30px 0;border-bottom:1px solid var(--line);margin-bottom:24px}.gallery-about .avatar{width:100%}.gallery-about .metrics{grid-column:1/-1}
  @media(max-width:770px){.exhibition{--frame:81vw}.gallery-item{grid-template-columns:minmax(0,1fr);gap:5px}.gallery-label{border-top:0}.gallery-intro h1{font-size:clamp(2.8rem,10vw,6rem)}}
  @media(max-width:500px){.gallery-intro{grid-template-columns:minmax(0,1fr);gap:10px}.gallery-intro p{font-size:.8rem}.gallery-track{padding-top:7px}.gallery-about{grid-template-columns:60px minmax(0,1fr)}.gallery-about .metrics{grid-template-columns:1fr 1fr}}
  `;

  layouts["gallery-horizon"] = function gallery(ui) {
    const { state, projects, profile, name, text, t, cover, avatar, brand, controls, press, position, pad, projectButton, intro, metrics, resume, closing, footer } = ui;
    state.exhibit ??= 0;
    return {
      render: () => `<header class="wrap mast gallery-mast">${brand()}<nav class="nav"><a href="#resume">${t("resume")}</a><a href="#contact">${t("contact")}</a></nav>${controls()}</header>
        <main id="main" tabindex="-1"><div class="wrap gallery-intro"><h1>${name()}</h1><div><p>${text(profile, "@role")}</p><p>${text(profile, "@tagline")}</p></div></div>
          ${projects.length ? `<section class="exhibition" id="work"><div class="wrap exhibition-bar"><h2>${t("exhibition")}</h2>
            <div class="exhibition-controls">${press("gallery-step", -1, "", undefined, "left", t("previous"))}<span data-current aria-live="polite">${position(state.exhibit)} / ${pad(projects.length)}</span>${press("gallery-step", 1, "", undefined, "east", t("next"))}</div></div>
            <div class="gallery-track" tabindex="0" aria-label="${t("exhibition")}">${projects.map((project, i) => `<article class="gallery-item">
              ${cover(project)}<div class="gallery-label"><span class="gallery-number">${position(i)} / ${text(project, "year")}</span><h3>${text(project, "title")}</h3><p>${text(project, "summary")}</p>${projectButton(i, t("inspect"), "zoom")}</div></article>`).join("")}</div>
            <div class="wrap gallery-ruler"><span>01</span><progress data-progress value="${state.exhibit + 1}" max="${projects.length}" aria-label="${t("galleryProgress")}"></progress><span>${pad(projects.length)}</span></div>
          </section>` : ""}
          <div class="wrap"><section class="gallery-about">${avatar()}${intro(2)}${metrics()}</section>${resume()}${closing()}${footer()}</div></main>`,
      mount({ find, all, listen, click, reduced }) {
        const track = find(".gallery-track");
        if (!track) return;
        const items = all(".gallery-item");
        const label = find("[data-current]");
        const progress = find("[data-progress]");
        const previous = find('[data-gallery-step="-1"]');
        const next = find('[data-gallery-step="1"]');
        let target = state.exhibit;
        let pending = false;
        let lastWheel = -500;
        const offset = index => items[index].offsetLeft - items[0].offsetLeft;
        const update = () => {
          const left = track.scrollLeft;
          state.exhibit = items.reduce((best, item, i) => Math.abs(offset(i) - left) < Math.abs(offset(best) - left) ? i : best, 0);
          label.textContent = position(state.exhibit) + " / " + pad(items.length);
          const step = items.length > 1 ? offset(1) : 0;
          progress.value = Math.min(items.length, 1 + (step ? left / step : 0));
          if (Math.abs(offset(target) - left) < 2) pending = false;
          if (!pending) target = state.exhibit;
          previous.disabled = target === 0;
          next.disabled = target === items.length - 1;
        };
        const go = (index, instant = false) => {
          target = Math.min(items.length - 1, Math.max(0, index));
          pending = true;
          if (instant || reduced) track.scrollLeft = offset(target);
          else track.scrollTo({ left: offset(target), behavior: "smooth" });
          update();
        };
        go(target, true);
        listen(track, "scroll", update, { passive: true });
        listen(track, "pointerdown", () => { pending = false; });
        listen(window, "resize", () => go(target, true));
        listen(track, "wheel", event => {
          if (event.ctrlKey) return;
          if (window.matchMedia("(pointer:coarse)").matches || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
            pending = false;
            return;
          }
          const direction = Math.sign(event.deltaY);
          const edge = direction < 0 ? track.scrollLeft <= 1 : track.scrollLeft >= track.scrollWidth - track.clientWidth - 1;
          if (edge) return;
          event.preventDefault();
          const now = performance.now();
          if (now - lastWheel < 370) return;
          lastWheel = now;
          go(target + direction);
        }, { passive: false });
        listen(track, "keydown", event => {
          const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
          if (!direction) return;
          event.preventDefault();
          go(target + direction);
        });
        click("[data-gallery-step]", button => go(target + Number(button.dataset.galleryStep)));
      },
    };
  };

  themeCss["bento-glass"] = `
  body{--bg:#e6ecfa;--surface:#f0f4ff;--ink:#182448;--muted:#485874;--line:#b8c6e2;--focus:color-mix(in srgb,#435dd6 62%,var(--accent));--glass:#eff4ffb8;--edge:clamp(13px,4vw,57px);background:radial-gradient(at 9% 4%,#b7aff6 0,transparent 35%),radial-gradient(at 92% 4%,#9cdbe7 0,transparent 40%),radial-gradient(at 64% 63%,#bdc8fb 0,transparent 45%),var(--bg);background-attachment:fixed}
  body[data-appearance="dark"]{--bg:#131b34;--surface:#1f2b49;--ink:#f2f7ff;--muted:#becae5;--line:#566584;--focus:#bec7ff;--glass:#263351b9;background:radial-gradient(at 12% 5%,#433677 0,transparent 45%),radial-gradient(at 94% 5%,#1c5768 0,transparent 45%),var(--bg);background-attachment:fixed;color-scheme:dark}
  .bento-mast{min-height:64px}.bento-mast .brand .avatar{border-radius:9px}
  .bento-mast .btn,.bento-filters .btn,.bento-social .btn{border-radius:999px;background:var(--glass)}
  .bento-board{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-auto-rows:minmax(104px,auto);gap:11px}
  .tile{min-width:0;overflow:hidden;border:1px solid color-mix(in srgb,#fff 62%,var(--line));background:var(--glass);border-radius:23px;box-shadow:0 9px 20px #34437b1a,inset 0 1px #fff8;backdrop-filter:blur(17px);padding:clamp(13px,2vw,24px)}
  [data-appearance="dark"] .tile{border-color:#c6d5ff48;box-shadow:0 9px 20px #06091952,inset 0 1px #d4dfff23}
  .bento-id{grid-column:span 4;grid-row:span 2;display:grid;align-content:space-between;gap:15px}
  .bento-id .avatar{width:62px;border-radius:17px;border:1px solid #e9f3ff}.bento-id h1{font-size:clamp(1.55rem,3.15vw,3.95rem);line-height:.96;letter-spacing:-.055em}.bento-id .tagline{font-size:.82rem;line-height:1.3}
  .bento-feature{grid-column:span 5;grid-row:span 3;min-height:310px;padding:5px;display:grid;position:relative;background:#2b3860}
  .bento-feature button{position:relative;height:100%;color:white;text-align:left}.bento-feature .cover{height:100%;min-height:100%;aspect-ratio:auto;border-radius:18px}
  .bento-feature .cover::before{content:"";position:absolute;z-index:1;inset:0;background:linear-gradient(0deg,#111731f5,transparent 58%)}
  .feature-copy{position:absolute;z-index:2;inset:auto 14px 15px;display:grid;gap:3px}
  .feature-copy strong{font-size:clamp(1.35rem,3.2vw,3rem);line-height:1.02;letter-spacing:-.04em}.feature-copy small{color:#dfe9ff}
  .bento-metric{grid-column:span 3;display:grid;align-content:center}.bento-metric .metrics{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 7px}.bento-metric .metric dd{font-size:clamp(1.02rem,2vw,2rem)}.bento-metric .metric dt{font-size:.66rem}
  .bento-wave{grid-column:span 3;grid-row:span 2;position:relative;display:grid;align-content:space-between;gap:8px;background:linear-gradient(160deg,var(--glass),color-mix(in srgb,var(--accent) 21%,var(--glass)))}
  .bento-wave canvas{width:100%;height:107px}.wave-head{display:flex;align-items:center;justify-content:space-between;gap:7px}.wave-head h2,.bento-skills h2,.bento-social h2{font-size:.86rem}.wave-head .btn{min-height:29px;padding:3px 7px;border-radius:15px}.bento-wave p{font-size:.68rem;color:var(--muted)}
  .bento-skills{grid-column:span 4}.bento-skills .chips,.bento-social .contact-items{margin-top:9px}.bento-skills .chips li{border-radius:20px}
  .bento-social{grid-column:span 7}.bento-social .btn{min-height:33px;padding:5px 9px}
  .bento-note{grid-column:span 5;display:flex;align-items:center;font-size:.88rem;color:var(--muted)}
  .bento-work{padding:35px 0 32px}.bento-filters{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
  .bento-filters .btn[aria-pressed="true"]{background:var(--ink);color:var(--bg)}
  .bento-work .project-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}.bento-work article{padding:6px 6px 0;border-radius:15px;border:1px solid var(--line);background:var(--glass)}.bento-work .project-info{padding:8px}.bento-work .cover{border-radius:10px}
  .bento-end{padding-bottom:26px}
  @media(max-width:900px){.bento-id{grid-column:span 5}.bento-feature{grid-column:span 7;grid-row:span 3}.bento-metric{grid-column:span 5}.bento-wave{grid-column:span 5;grid-row:span 1}.bento-skills{grid-column:span 7}.bento-social{grid-column:span 7}.bento-note{grid-column:span 5}.bento-work .project-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(max-width:570px){.bento-board{grid-template-columns:repeat(6,minmax(0,1fr));grid-auto-rows:minmax(78px,auto);gap:7px}.tile{border-radius:15px}.bento-id{grid-column:span 6;grid-row:span 1;grid-template-columns:49px minmax(0,1fr);gap:9px;align-items:center}.bento-id .avatar{width:49px}.bento-id .availability{grid-column:1/-1}.bento-feature{grid-column:span 6;grid-row:span 2;min-height:205px}.bento-feature .cover{border-radius:11px}.bento-metric,.bento-wave,.bento-skills,.bento-social,.bento-note{grid-column:span 6}.bento-metric .metrics{grid-template-columns:repeat(4,minmax(0,1fr))}.bento-wave canvas{height:74px}.bento-work .project-grid{grid-template-columns:1fr}}
  `;

  layouts["bento-glass"] = function bento(ui) {
    const { state, profile, projects, text, t, cover, name, avatar, availability, brand, controls, press, tags, metrics, categories, categoryIndices, localize, sectionTitle, card, resume, contacts, footer } = ui;
    state.filter ??= -1;
    state.wave ??= true;
    const featured = projects[0];
    const skillItems = (Array.isArray(profile.skills) ? profile.skills : []).flatMap(group => Array.isArray(group?.items) ? group.items : []).slice(0, 12);

    return {
      render: () => `<header class="wrap mast bento-mast">${brand("div")}<nav class="nav">${projects.length ? `<a href="#work">${t("work")}</a>` : ""}<a href="#resume">${t("resume")}</a></nav>${controls(true)}</header>
        <main class="wrap" id="main" tabindex="-1"><div class="bento-board">
          <section class="tile bento-id">${avatar()}<div><h1>${name()}</h1><p class="role">${text(profile, "@role")}</p></div>${availability()}</section>
          ${featured ? `<section class="tile bento-feature"><button class="project-button" type="button" data-project="0" aria-haspopup="dialog">${cover(featured)}<span class="feature-copy"><small>${t("featured")}</small><strong>${text(featured, "title")}</strong><small>${text(featured, "summary")}</small></span></button></section>` : ""}
          <div class="tile bento-metric">${metrics()}</div>
          <section class="tile bento-wave"><div class="wave-head"><h2>${t("signal")}</h2>${press("wave", "toggle", state.wave ? t("pause") : t("play"), state.wave)}</div>
            <canvas data-wave-canvas aria-hidden="true"></canvas><p>${t("signalCaption")}</p></section>
          ${skillItems.length ? `<section class="tile bento-skills"><h2>${t("skills")}</h2>${tags(skillItems)}</section>` : ""}
          <section class="tile bento-social" id="contact"><h2>${t("contact")}</h2>${contacts()}</section>
          <div class="tile bento-note">${text(profile, "@tagline") || text(profile, "@bio")}</div></div>
          ${projects.length ? `<section class="bento-work" id="work">${sectionTitle(t("work"), projects.length)}
            ${categories.length ? `<div class="bento-filters" role="group" aria-label="${t("filter")}">${press("filter", -1, t("all"), state.filter === -1)}${categories.map((cat, i) => press("filter", i, ui.escape(localize(cat)), state.filter === i)).join("")}</div>` : ""}
            <div class="project-grid">${projects.map((project, i) => `<article data-category="${categoryIndices[i]}"${state.filter < 0 || categoryIndices[i] === state.filter ? "" : " hidden"}>${card(project, i, true)}</article>`).join("")}</div></section>` : ""}
          <div class="bento-end">${resume()}</div>${footer()}</main>`,
      mount({ find, all, listen, click, animate, canvas }) {
        const wave = find("[data-wave-canvas]");
        const pixels = canvas(wave);
        let intensity = 0;
        let phase = 0;
        let last = 0;
        click("[data-wave='toggle']", button => {
          state.wave = !state.wave;
          button.textContent = state.wave ? t("pause") : t("play");
          button.setAttribute("aria-pressed", String(state.wave));
        });
        click("[data-filter]", selected => {
          state.filter = Number(selected.dataset.filter);
          all("[data-filter]").forEach(button => button.setAttribute("aria-pressed", String(button === selected)));
          all("[data-category]").forEach(card => { card.hidden = state.filter !== -1 && Number(card.dataset.category) !== state.filter; });
        });
        listen(wave, "pointermove", event => {
          const bounds = wave.getBoundingClientRect();
          intensity = (event.clientX - bounds.left) / bounds.width;
        });
        listen(wave, "pointerleave", () => { intensity = 0; });
        if (!pixels) return;
        animate(time => {
          if (state.wave) phase += Math.min(time - last, 40) * .003;
          last = time;
          const { ctx, w, h } = pixels();
          const dark = document.body.dataset.appearance === "dark";
          ctx.clearRect(0, 0, w, h);
          ctx.lineWidth = 1;
          ctx.strokeStyle = dark ? "#d0e9ff44" : "#3957a638";
          ctx.beginPath();
          for (let y = 0; y < h; y += h / 5) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
          for (let x = 0; x < w; x += w / 8) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
          ctx.stroke();
          for (let line = 0; line < 3; line++) {
            ctx.beginPath();
            for (let i = 0; i <= 48; i++) {
              const x = i / 48;
              const signal = Math.sin(x * 14 + phase + line * .7) * .68 + Math.sin(x * 25 - phase * .65) * .32;
              const y = h * (.52 + signal * (.22 + intensity * .1) * Math.sin(x * Math.PI) + (line - 1) * .07);
              if (!i) ctx.moveTo(0, y);
              else ctx.lineTo(x * w, y);
            }
            ctx.lineWidth = line === 1 ? 2 : 1;
            ctx.strokeStyle = dark ? ["#c68aff88", "#a3e8fb", "#7b95ff88"][line] : ["#7a56c8ad", "#3159c6", "#188a92a0"][line];
            ctx.stroke();
          }
        });
      },
    };
  };

  themeCss["neon-3d"] = `
  body{--bg:#130c23;--surface:#231439;--ink:#fff0ff;--muted:#cdbbdf;--line:#684980;--focus:#f2a5ff;--edge:clamp(17px,6vw,85px);color-scheme:dark}
  .neon-sky{position:fixed;inset:0;width:100%;height:100%;z-index:-1;background:radial-gradient(ellipse at 85% 28%,color-mix(in srgb,#46255a 86%,var(--accent)) 0,transparent 53%),radial-gradient(at 15% 52%,#171b4d 0,#140d26 72%);pointer-events:none}
  .neon-shell{isolation:isolate;overflow:clip}.neon-mast .brand .avatar{border-radius:50%}.neon-mast .btn{border-radius:25px;background:#6d3b8766;border-color:#c284e778}
  .neon-hero{position:relative;display:grid;justify-items:center;text-align:center;padding:clamp(30px,6.5vw,98px) 0 clamp(35px,7vw,93px)}
  .neon-hero .availability{color:#f1caf7}.neon-hero h1{max-width:100%;font-size:clamp(3rem,11vw,10.8rem);font-weight:850;line-height:.89;letter-spacing:-.082em;text-shadow:0 0 48px #df72e9a6;margin:13px 0;overflow-wrap:anywhere}
  .neon-hero .tagline{color:#e8cce9;font-size:clamp(.83rem,2.1vw,1.28rem)}.neon-hero .actions{justify-content:center;margin-top:17px}.neon-hero .btn{border-radius:25px}
  .marquee-tapes{position:relative;display:grid;gap:9px;margin-top:-9px;isolation:isolate;padding:10px 0;pointer-events:none}
  .marquee{transform:rotate(-4deg) scale(1.05);overflow:hidden;background:#eec1fd;color:#38204a;font-size:clamp(1.25rem,4.2vw,4rem);font-weight:810;line-height:1.07;letter-spacing:-.045em;white-space:nowrap;border-block:1px solid #f8e0ff}
  .marquee:last-child{transform:rotate(3deg) scale(1.05);background:#382c6c;color:#f8ddff;border-color:#8870d8;z-index:-1}
  .marquee-inner{width:max-content;display:flex;animation:marquee-drift 34s linear infinite}
  .marquee:last-child .marquee-inner{animation:marquee-drift 39s linear infinite reverse}.marquee-inner span{padding:5px 17px}
  @keyframes marquee-drift{to{transform:translateX(-50%)}}
  .neon-work{padding:clamp(40px,7vw,96px) 0 32px}.neon-work .section-title{font-size:clamp(1.9rem,4.3vw,3.8rem)}
  .neon-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(13px,2.6vw,32px)}
  .tilt-card{min-width:0;position:relative;padding:7px;background:linear-gradient(150deg,#715f9d8c,#201432e6);border:1px solid #cd9af789;border-radius:18px;transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .26s ease-out;will-change:auto}
  .tilt-card:hover{transition:transform .09s linear;will-change:transform}.tilt-card .cover{border-radius:12px}.tilt-card .project-info{padding:11px 9px 7px}
  .tilt-card::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(circle at var(--mx,50%) var(--my,50%),#e3a4fb90,transparent 48%);mix-blend-mode:screen;opacity:0;transition:opacity .16s}
  .tilt-card:hover::after{opacity:.74}
  .neon-about{padding-bottom:30px;border-bottom:1px solid var(--line);margin-bottom:26px;display:grid;grid-template-columns:80px minmax(0,1fr);gap:16px}.neon-about .avatar{width:100%;border-radius:50%}.neon-about .metrics{grid-column:1/-1}
  @media(max-width:550px){.neon-grid{grid-template-columns:minmax(0,1fr)}.neon-about .metrics{grid-template-columns:1fr 1fr}.neon-about{grid-template-columns:58px minmax(0,1fr)}}
  @media(prefers-reduced-motion:reduce){.tilt-card{transform:none}.marquee-inner,.marquee:last-child .marquee-inner{animation:none}}
  `;

  layouts["neon-3d"] = function neon(ui) {
    const { projects, profile, text, name, t, avatar, brand, controls, availability, sectionTitle, card, metrics, intro, resume, closing, footer } = ui;
    const bands = (word, other) => `<div class="marquee"><div class="marquee-inner">${Array.from({ length: 2 }, () => `<span>${Array.from({ length: 6 }, () => word + " ◇ " + other + " ◇ ").join("")}</span>`).join("")}</div></div>`;
    return {
      render: () => `<div class="neon-shell"><canvas class="neon-sky" aria-hidden="true"></canvas><header class="wrap mast neon-mast">${brand()}<nav class="nav"><a href="#about">${t("about")}</a></nav>${controls()}</header>
        <main id="main" tabindex="-1"><section class="wrap neon-hero">${availability()}<h1>${name()}</h1>
        <p class="tagline">${text(profile, "@tagline") || text(profile, "@role")}</p><div class="actions">${projects.length ? `<a class="btn primary" href="#work">${t("work")}</a>` : ""}<a class="btn" href="#contact">${t("contact")}</a></div></section>
        <div class="marquee-tapes" aria-hidden="true">${bands(t("work"), name())}${bands(text(profile, "@role") || t("portfolio"), name())}</div>
        <div class="wrap">${projects.length ? `<section class="neon-work" id="work">${sectionTitle(t("work"), projects.length)}
          <div class="neon-grid">${projects.map((project, i) => `<article class="tilt-card">${card(project, i, true)}</article>`).join("")}</div></section>` : ""}
        <section class="neon-about" id="about">${avatar()}${intro(2)}${metrics()}</section>${resume()}${closing()}${footer()}</div></main></div>`,
      mount({ find, all, listen, animate, canvas, reduced }) {
        const pixels = canvas(find(".neon-sky"));
        const pointer = { x: 0, y: 0 };
        if (!reduced) {
          listen(window, "pointermove", event => {
            pointer.x = (event.clientX / window.innerWidth - .5) * 36;
            pointer.y = (event.clientY / window.innerHeight - .5) * 36;
          }, { passive: true });
          for (const tilt of all(".tilt-card")) {
            listen(tilt, "mousemove", event => {
              const rect = tilt.getBoundingClientRect();
              const x = (event.clientX - rect.left) / rect.width;
              const y = (event.clientY - rect.top) / rect.height;
              tilt.style.setProperty("--rx", ((.5 - y) * 12).toFixed(2) + "deg");
              tilt.style.setProperty("--ry", ((x - .5) * 14).toFixed(2) + "deg");
              tilt.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
              tilt.style.setProperty("--my", (y * 100).toFixed(1) + "%");
            });
            listen(tilt, "mouseleave", () => {
              tilt.style.setProperty("--rx", "0deg");
              tilt.style.setProperty("--ry", "0deg");
            });
          }
        }
        if (!pixels) return;
        const stars = Array.from({ length: 53 }, (_, i) => ({
          theta: Math.random() * Math.PI * 2, radius: .16 + Math.random() * .84, z: Math.random(), phase: i % 4,
        }));
        animate(time => {
          const { ctx, w, h } = pixels();
          ctx.clearRect(0, 0, w, h);
          const projected = stars.map(star => {
            const z = (star.z + time * .000027) % 1;
            const lens = 1 / (1.54 - z);
            const spin = star.theta + time * .000051;
            return { x: w / 2 + Math.cos(spin) * w * .58 * star.radius * lens + pointer.x * lens,
              y: h / 2 + Math.sin(spin) * h * .62 * star.radius * lens + pointer.y * lens, z, phase: star.phase };
          });
          const reach = Math.min(115, w * .19);
          for (let i = 0; i < projected.length; i++) {
            const a = projected[i];
            ctx.fillStyle = a.phase % 2 ? "#f2b3ff" : "#88cbfa";
            ctx.globalAlpha = .33 + a.z * .55;
            ctx.beginPath(); ctx.arc(a.x, a.y, .7 + a.z * 1.6, 0, Math.PI * 2); ctx.fill();
            for (let j = i + 1; j < projected.length; j++) {
              const b = projected[j];
              const distance = Math.hypot(a.x - b.x, a.y - b.y);
              if (distance > reach || Math.abs(a.z - b.z) > .36) continue;
              ctx.globalAlpha = (1 - distance / reach) * .32;
              ctx.strokeStyle = a.phase % 2 ? "#e5a0ef" : "#87b4fd";
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
          }
          ctx.globalAlpha = 1;
        });
      },
    };
  };

  themeCss["editorial-poster"] = `
  body{--bg:#f0eee8;--surface:#f5f2e9;--ink:#252521;--muted:#525149;--line:#77766b;--focus:color-mix(in srgb,#98412c 62%,var(--accent));--edge:clamp(14px,3.7vw,52px);--width:1470px}
  .editorial-mast{border-block:1px solid var(--ink);margin-top:12px;min-height:50px}.editorial-mast .nav{font:12px var(--mono)}
  .editorial-mast .btn{border:0;background:transparent}.editorial-mast .btn:hover{background:var(--soft)}
  .poster{position:relative;isolation:isolate;border-bottom:1px solid var(--ink);padding:clamp(22px,5vw,68px) 0 15px;background:repeating-linear-gradient(90deg,transparent 0 calc(25% - 1px),#51483b25 calc(25% - 1px) 25%)}
  .poster h1{font-size:clamp(3.1rem,var(--poster-size),16.4rem);font-weight:880;line-height:.79;letter-spacing:-.1em;padding:0 .1em .13em 0;text-transform:uppercase;text-wrap:balance}
  html[lang="zh-CN"] .poster h1{font-size:clamp(3.5rem,var(--poster-size),26rem);letter-spacing:-.085em}
  .poster-colophon{display:grid;grid-template-columns:1fr 1fr minmax(52px,.72fr);gap:12px;align-items:end;border-top:1px solid var(--line);padding-top:11px}
  .poster-colophon p{font-size:clamp(.7rem,1.4vw,.94rem);max-width:40ch}.poster-colophon .role{font-weight:750;color:var(--ink)}.poster-colophon .avatar{width:clamp(45px,6vw,83px);justify-self:end}
  .catalog{margin:clamp(28px,5vw,67px) 0 34px}.catalog h2{font:720 clamp(1.05rem,2.4vw,2.21rem)/1 var(--sans);letter-spacing:-.05em}
  .catalog-row{border:0;border-top:1px solid var(--ink);background:none;text-align:left;display:grid;width:100%;grid-template-columns:minmax(29px,.1fr) minmax(0,1fr) minmax(68px,.24fr) 23px;gap:clamp(7px,2vw,26px);padding:clamp(13px,2.2vw,26px) 4px;align-items:center;position:relative}
  .catalog-row:last-child{border-bottom:1px solid var(--ink)}.catalog-row:hover,.catalog-row:focus-visible{background:#e4ded0;color:#8c3826}
  .catalog-row strong{font-size:clamp(1.1rem,3.15vw,3.18rem);line-height:1;letter-spacing:-.045em}.catalog-row>span{font:clamp(.6rem,1.25vw,.79rem)/1.35 var(--mono);color:var(--muted)}
  .catalog-preview{position:fixed;z-index:5;left:0;top:0;width:min(34vw,450px);pointer-events:none;padding:7px;background:#faf6e8;border:1px solid #2d2a23;box-shadow:11px 13px 0 #2d2a2345}
  .catalog-preview small{display:block;padding:5px 1px 1px;font:11px var(--mono)}
  .editorial-notes{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:22px;padding:18px 0 26px;border-block:1px solid var(--line);margin-bottom:23px}.editorial-notes .metrics{align-self:center}
  .editorial-notes h2{font-size:1.12rem}
  #project-dialog{position:fixed;inset:0 0 0 auto;margin:0;width:min(670px,100%);height:100%;max-height:100%;border-width:0 0 0 1px}
  #project-dialog[open]{animation:catalog-drawer .27s cubic-bezier(.2,.72,.3,1) both}
  @keyframes catalog-drawer{from{transform:translateX(100%)}to{transform:translateX(0)}}
  @media(max-width:600px){.poster-colophon{grid-template-columns:1fr 1fr 44px;gap:7px}.poster-colophon .avatar{width:44px}.editorial-notes{grid-template-columns:1fr}.catalog-row{grid-template-columns:26px minmax(0,1fr) 64px 20px}}
  `;

  layouts["editorial-poster"] = function editorial(ui) {
    const { projects, profile, t, name, text, avatar, brand, controls, sectionTitle, position, cover, icon, metrics, resume, closing, footer } = ui;
    const title = ui.raw(profile, "@name");
    const units = Array.from(title).reduce((width, glyph) => width + (/[^\x00-\x7F]/.test(glyph) ? 1 : .57), 0);
    const scale = 96 / Math.max(ui.language === "zh" ? 3.1 : 4.8, units);
    return {
      render: () => `<header class="wrap mast editorial-mast">${brand()}<nav class="nav"><a href="#work">${t("index")}</a><a href="#contact">${t("contact")}</a></nav>${controls()}</header>
        <main class="wrap" id="main" tabindex="-1"><div class="poster" style="--poster-size:${scale.toFixed(2)}vw"><h1>${name()}</h1><div class="poster-colophon"><p class="role">${text(profile, "@role")}</p><p>${text(profile, "@tagline")}</p>${avatar()}</div></div>
        ${projects.length ? `<section class="catalog" id="work">${sectionTitle(t("index"), projects.length)}<div>${projects.map((project, i) =>
          `<button type="button" class="catalog-row" data-project="${i}" aria-haspopup="dialog"><span>${position(i)}.</span><strong>${text(project, "title")}</strong><span>${text(project, "category")}<br>${text(project, "year")}</span>${icon("external")}</button>`).join("")}</div>
          <figure class="catalog-preview" aria-hidden="true" hidden></figure></section>` : ""}
        <div class="editorial-notes"><div><h2>${t("about")}</h2><p class="bio">${text(profile, "@bio")}</p></div>${metrics()}</div>${resume()}${closing()}${footer()}</main>`,
      mount({ find, all, listen, openDialog }) {
        const preview = find(".catalog-preview");
        if (!preview || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
        let displayed = -1;
        const hide = () => { preview.hidden = true; };
        for (const row of all(".catalog-row")) {
          listen(row, "mousemove", event => {
            if (openDialog()) return;
            const index = Number(row.dataset.project);
            if (displayed !== index) {
              displayed = index;
              preview.innerHTML = cover(projects[index]) + `<small>${position(index)} / ${text(projects[index], "title")}</small>`;
            }
            preview.hidden = false;
            const offset = 21;
            const rect = preview.getBoundingClientRect();
            const x = event.clientX + rect.width + offset > window.innerWidth - 8 ? event.clientX - rect.width - offset : event.clientX + offset;
            const y = Math.min(window.innerHeight - rect.height - 8, event.clientY + 16);
            preview.style.transform = `translate(${Math.max(8, x)}px,${Math.max(8, y)}px)`;
          });
          listen(row, "mouseleave", hide);
          listen(row, "click", hide);
        }
        listen(window, "scroll", hide, { passive: true });
      },
    };
  };

  themeCss["link-bio"] = `
  body{--bg:#eee9fb;--surface:#fdfaff;--ink:#2b174c;--muted:#65547c;--line:#d8c8eb;--focus:#6630bd;--edge:13px;--width:550px;background:radial-gradient(at 45% 1%,#e0bafa,transparent 42%),#eee9fb}
  .bio-phone{margin-block:clamp(10px,4vw,40px);border:1px solid #e0ccf0;border-radius:31px;overflow:hidden;background:#fbf7ff;box-shadow:0 19px 64px #54309624}
  .phone-cover{position:relative;height:clamp(138px,32vw,198px);isolation:isolate;overflow:hidden;background:#503584}
  .phone-aurora{position:absolute;inset:-40%;z-index:-1;background:radial-gradient(ellipse at 39% 43%,#faa7b7 0,transparent 28%),radial-gradient(ellipse at 67% 36%,#e6a2fe 0,transparent 38%),radial-gradient(ellipse at 43% 67%,#6773ed 0,transparent 43%),linear-gradient(132deg,#302165,color-mix(in srgb,#773cb1 58%,var(--accent)) 54%,#392576);animation:bio-aurora 11s ease-in-out infinite alternate}
  @keyframes bio-aurora{to{transform:translate(-6%,9%) rotate(15deg) scale(1.12)}}
  .phone-cover::after{content:"";position:absolute;z-index:-1;inset:0;background:repeating-linear-gradient(118deg,#fbebff33 0 1px,transparent 1px 24px);mask-image:linear-gradient(to bottom,#0008,transparent 76%)}
  .phone-cover .toolset{padding:12px}.phone-cover .btn{background:#2f21599c;color:#fff;border-color:#f0d0ff8f;border-radius:30px}
  .phone-main{padding:0 clamp(13px,5vw,35px) 12px}
  .bio-identity{display:grid;justify-items:center;text-align:center;position:relative;margin-top:-46px;padding:0 0 20px}
  .bio-identity .avatar{width:92px;border:4px solid #fff7ff;border-radius:31%;box-shadow:0 8px 18px #62458f45;margin-bottom:10px;transform:rotate(-4deg)}
  .bio-identity h1{font-size:clamp(2rem,8vw,3.5rem);letter-spacing:-.065em;line-height:1}.bio-identity .role{font-size:.78rem;margin:6px 0 7px}
  .bio-identity .tagline{font-size:.89rem}.bio-identity .availability{font-size:.69rem;background:#e5d7fb;color:#4a2f79;border:1px solid #dbc6f6;border-radius:99px;padding:5px 9px;margin-top:10px}
  .bio-phone .section-title{font-size:1.2rem}
  .bio-product{display:grid;width:100%;grid-template-columns:97px minmax(0,1fr) 23px;align-items:center;gap:11px;border:1px solid #c8a8f8;padding:8px;color:#321a52;text-align:left;border-radius:17px;background:linear-gradient(110deg,#e8dafd,#f6ebff);box-shadow:0 6px 15px #5b39a024}
  .bio-product .cover{border-radius:9px;aspect-ratio:1.27}.bio-product strong{display:block;line-height:1.15;margin:4px 0}.bio-product small{display:block;color:#573972;font-size:.69rem;line-height:1.28}
  .bio-quick{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,110px),1fr));gap:6px;margin:9px 0 24px}.bio-quick .btn{border-radius:12px;background:#f1e8fe;font-size:.78rem}
  .bio-reps .project-grid{grid-template-columns:1fr 1fr;gap:8px}.bio-reps article{border:1px solid var(--line);border-radius:11px;overflow:hidden;background:white}.bio-reps .project-button:focus-visible{outline-offset:-2px}.bio-reps .project-info{padding:7px}.bio-reps .project-info strong{font-size:.85rem}.bio-reps .project-info .summary{font-size:.71rem}
  .bio-form{margin:22px 0;padding:14px;border:1px solid var(--line);background:#f5effc;border-radius:16px}.bio-form .contact-items{margin-top:9px}.bio-form .contact-items .btn{min-height:34px;padding:5px 7px;border-radius:8px}
  .bio-form form{display:grid;gap:8px;margin-top:12px}.bio-form label{display:grid;gap:3px;font-size:.77rem;font-weight:650}
  .bio-form input,.bio-form textarea{width:100%;min-width:0;border:1px solid #c9b6e0;border-radius:7px;background:#fffbff;padding:6px 8px;font-size:.84rem}
  .bio-form textarea{min-height:80px;resize:vertical}.bio-form .form-note{color:var(--muted);font-size:.73rem}.bio-form .actions .btn{border-radius:9px}.bio-resume{border-top:1px solid var(--line);padding:10px 0}.bio-resume summary{cursor:pointer;font-weight:670;font-size:.86rem}.bio-resume .resume{margin-top:14px}
  #project-dialog{border-radius:18px}
  @media(max-width:450px){.bio-phone{border-radius:23px}.bio-product{grid-template-columns:78px minmax(0,1fr) 18px;gap:7px}.bio-product .cover{aspect-ratio:1.02}}
  `;

  layouts["link-bio"] = function bio(ui) {
    const { state, projects, profile, text, name, t, avatar, controls, cover, availability, icon, sectionTitle, card, contacts, copyButton, resume, footer, press } = ui;
    const main = projects[0];
    state.brief ??= { sender: "", brief: "" };
    return {
      render: () => `<div class="wrap bio-phone"><header class="phone-cover"><div class="phone-aurora" aria-hidden="true"></div>${controls()}</header>
        <main class="phone-main" id="main" tabindex="-1"><section class="bio-identity">${avatar()}<h1>${name()}</h1><p class="role">${text(profile, "@role")}</p>
        <p class="tagline">${text(profile, "@tagline")}</p>${availability()}</section>
        ${main ? `<button type="button" class="bio-product" data-project="0" aria-haspopup="dialog">${cover(main)}<span><small>${text(main, "category") || t("featured")}</small><strong>${text(main, "title")}</strong><small>${text(main, "summary")}</small></span>${icon("external")}</button>` : ""}
        <div class="bio-quick">${profile.contact?.wechat ? press("wechat-card", "open", t("wechat"), undefined, "chat") : ""}${copyButton("email", false)}<a href="#contact" class="btn">${icon("mail")}${t("enquire")}</a></div>
        ${projects.length > 1 ? `<section class="bio-reps" id="work">${sectionTitle(t("work"), projects.length - 1)}<div class="project-grid">${projects.slice(1).map((project, i) => card(project, i + 1)).join("")}</div></section>` : ""}
        <section class="bio-form" id="contact"><h2 class="section-title">${t("enquire")}</h2><p class="bio">${text(profile, "@bio")}</p>${contacts()}
          <form data-brief><label>${t("sender")}<input name="sender" required maxlength="100" autocomplete="name" value="${ui.escape(state.brief.sender)}"></label>
            <label>${t("brief")}<textarea name="brief" required maxlength="1000">
${ui.escape(state.brief.brief)}</textarea></label>
            <p class="form-note">${t("draftNote")}</p><div class="actions"><button type="submit" class="btn primary">${t("copyBrief")}</button></div></form></section>
        <details class="bio-resume"><summary>${t("resume")}</summary>${resume()}</details>${footer()}</main></div>`,
      mount({ find, listen, click, openContact, copy }) {
        click("[data-wechat-card]", button => openContact("wechat", button));
        listen(find("[data-brief]"), "submit", event => {
          event.preventDefault();
          const form = event.currentTarget;
          const sender = form.elements.sender.value.trim();
          const brief = form.elements.brief.value.trim();
          const field = sender ? form.elements.brief : form.elements.sender;
          if (!sender || !brief) {
            field.setCustomValidity(t("requiredBrief"));
            field.reportValidity();
            return;
          }
          void copy(t("sender") + ": " + sender + "\n" + t("brief") + ":\n" + brief);
        });
        listen(find("[data-brief]"), "input", event => {
          const field = event.target;
          if (field.name !== "sender" && field.name !== "brief") return;
          state.brief[field.name] = field.value;
          field.setCustomValidity("");
        });
      },
    };
  };

  themeCss["saas-launch"] = `
  body{--bg:#f4f5e9;--surface:#f8f9ef;--ink:#1b3128;--muted:#526357;--line:#becabc;--focus:#3b6c51;--edge:clamp(17px,5.4vw,79px);--width:1230px}
  .saas-mast{min-height:70px;border-bottom:1px solid var(--line)}.saas-mast .avatar{border-radius:7px}.saas-mast .btn{border-radius:7px}
  .launch-hero{display:grid;justify-items:center;text-align:center;padding:clamp(28px,6vw,83px) 0 23px}
  .launch-hero h1{max-width:19ch;font-size:clamp(2.55rem,6.1vw,6.3rem);font-weight:790;line-height:.99;letter-spacing:-.065em;text-wrap:balance}
  html[lang="zh-CN"] .launch-hero h1{max-width:17em;font-size:clamp(2.1rem,5.4vw,5.4rem)}
  .launch-hero .role{margin:11px 0 0;font-weight:730;font-size:.84rem;color:#3f674f}.launch-hero .bio{margin:9px auto 15px;max-width:64ch}.launch-hero .actions{justify-content:center}
  .launch-hero .btn,.launch-cta .btn{border-radius:7px}
  .launch-hero .btn.primary,.launch-cta .btn.primary{background:#223d32;color:#f8f8e9;border-color:#223d32}
  .mock-section{position:relative;padding:clamp(13px,2.5vw,27px);background:radial-gradient(at 50% 2%,#d6e6a9 0,transparent 57%),#e3ead9;border:1px solid #becbbe;border-radius:24px;box-shadow:inset 0 1px #fff}
  .browser-frame{max-width:1070px;margin:auto;border:1px solid #acb6a6;background:#f6f7eb;border-radius:11px;overflow:hidden;box-shadow:0 15px 32px #354d3a28}
  .browser-chrome{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:13px;align-items:center;padding:7px 11px;border-bottom:1px solid #abb9a5;background:#e7eddf;font:11px var(--mono);color:#43584b}
  .browser-dots{display:flex;gap:4px}.browser-dots i{width:7px;height:7px;border-radius:50%;background:#cf866b}.browser-dots i:nth-child(2){background:#d8b058}.browser-dots i:nth-child(3){background:#72a882}
  .browser-address{justify-self:center;width:min(100%,290px);padding:4px 8px;text-align:center;border:1px solid #bcc8b5;border-radius:5px;background:#f2f5e9}
  .browser-tabs{display:flex;overflow:auto;gap:4px;border-bottom:1px solid var(--line);padding:5px 9px;background:#f4f6ed;scrollbar-width:thin}
  .browser-tabs .btn{flex:none;max-width:min(76vw,200px);min-height:33px;padding:5px 9px;border-color:transparent;background:transparent;font-size:.73rem}.browser-tabs .btn[aria-pressed="true"]{background:#e1ecd9;border-color:#cad7c5;color:#224c37}
  .browser-view{display:grid;grid-template-columns:minmax(0,2.4fr) minmax(155px,1fr);min-height:190px;align-items:stretch}
  .browser-view .cover{aspect-ratio:2.08;height:100%}.browser-case{display:grid;align-content:center;justify-items:start;gap:7px;padding:clamp(11px,2.5vw,27px)}
  .browser-case h3{font-size:clamp(1.16rem,2.65vw,2.4rem);letter-spacing:-.048em;line-height:1.07}.browser-case p{font-size:.8rem;color:var(--muted)}
  .launch-services{padding:clamp(29px,5vw,63px) 0 21px}.launch-service-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
  .service{padding:14px;border:1px solid var(--line);border-radius:10px;background:#f9f9ef}.service>svg{color:#3a7454;margin-bottom:8px}.service h3{font-size:1rem}.service p{font-size:.84rem;color:var(--muted);margin-top:4px}
  .launch-proof{padding:16px 0 22px;border-block:1px solid var(--line)}.launch-proof .section-title{font-size:1.15rem;margin-bottom:12px}
  .launch-bottom{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:20px;padding-block:clamp(25px,5vw,61px)}
  .launch-cta{padding:clamp(15px,2vw,22px);border-radius:14px;background:color-mix(in srgb,#dcecae 87%,var(--accent));border:1px solid #c4d28e;align-self:start}.launch-cta .contact-items{margin-top:13px}.launch-cta .availability{margin-top:7px}
  .launch-faq h2{font-size:1.3rem;margin:0 0 8px}.launch-faq details,.launch-resume{border-top:1px solid var(--line);padding:8px 0}.launch-faq summary,.launch-resume summary{cursor:pointer;font-weight:690;font-size:.91rem}.launch-faq p{margin:6px 0;font-size:.83rem;color:var(--muted)}.launch-resume .resume{margin-top:12px}
  @media(max-width:700px){.launch-bottom{grid-template-columns:1fr}.launch-hero{padding-top:29px}.browser-view{grid-template-columns:1fr}.browser-view .cover{height:auto}.browser-case{padding:9px 14px}}
  @media(max-width:525px){.launch-service-grid{grid-template-columns:1fr;gap:6px}.mock-section{padding:7px;border-radius:13px}.browser-chrome{gap:5px}.launch-proof .metrics{grid-template-columns:1fr 1fr}}
  `;

  layouts["saas-launch"] = function launch(ui) {
    const { state, projects, profile, text, t, name, brand, controls, icon, press, cover, projectButton, metrics, availability, contacts, resume, footer } = ui;
    const skills = (Array.isArray(profile.skills) ? profile.skills : []).slice(0, 3);
    const hero = text(profile, "@tagline") || name();
    state.browser ??= 0;
    const tab = () => {
      const project = projects[state.browser];
      return `${cover(project)}<div class="browser-case"><span class="meta">${text(project, "category")}</span><h3>${text(project, "title")}</h3>
        <p>${text(project, "summary")}</p>${projectButton(state.browser, t("caseStudy"), "external")}</div>`;
    };
    const questions = [["faqBrief", "faqBriefA"], ["faqWork", "faqWorkA"], ["faqDelivery", "faqDeliveryA"]];
    return {
      render: () => `<header class="wrap mast saas-mast">${brand()}<nav class="nav">${projects.length ? `<a href="#work">${t("work")}</a>` : ""}${skills.length ? `<a href="#services">${t("services")}</a>` : ""}<a href="#contact">${t("contact")}</a></nav>${controls()}</header>
        <main class="wrap" id="main" tabindex="-1"><section class="launch-hero"><h1>${hero}</h1><p class="role">${text(profile, "@role")}</p><p class="bio">${text(profile, "@bio")}</p>
        <div class="actions"><a class="btn primary" href="#contact">${t("enquire")}${icon("east")}</a>${projects.length ? `<a class="btn" href="#work">${t("work")}</a>` : ""}</div></section>
        ${projects.length ? `<section class="mock-section" id="work" aria-label="${t("projectsPreview")}"><div class="browser-frame"><div class="browser-chrome" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span><span class="browser-address">/work</span><span>↗</span></div>
          <div class="browser-tabs" role="group" aria-label="${t("projectsPreview")}">${projects.map((project, i) => press("browser", i, text(project, "title"), i === state.browser)).join("")}</div>
          <div class="browser-view" data-browser-panel aria-live="polite">${tab()}</div></div></section>` : ""}
        ${skills.length ? `<section class="launch-services" id="services"><h2 class="section-title">${t("services")}</h2><div class="launch-service-grid">${skills.map((group, i) => `<article class="service">
          ${icon(["spark", "grid", "zoom"][i])}<h3>${text(group, "group")}</h3><p>${Array.isArray(group?.items) ? group.items.map(ui.escape).join(" / ") : ""}</p></article>`).join("")}</div></section>` : ""}
        ${Array.isArray(profile.metrics) && profile.metrics.length ? `<section class="launch-proof"><h2 class="section-title">${t("results")}</h2>${metrics()}</section>` : ""}
        <div class="launch-bottom"><section class="launch-cta" id="contact"><h2 class="section-title">${t("enquire")}</h2>${availability()}${contacts()}</section>
          <section class="launch-faq"><h2>${t("faq")}</h2>${questions.map(([question, answer]) => `<details name="launch-faq"><summary>${t(question)}</summary><p>${t(answer)}</p></details>`).join("")}</section></div>
        <details class="launch-resume"><summary>${t("resume")}</summary>${resume()}</details>${footer()}</main>`,
      mount({ find, all, click }) {
        click("[data-browser]", button => {
          state.browser = Number(button.dataset.browser);
          all("[data-browser]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
          find("[data-browser-panel]").innerHTML = tab();
          button.scrollIntoView({ block: "nearest", inline: "nearest" });
        });
      },
    };
  };

  themeCss["film-darkroom"] = `
  body{--bg:#1e1110;--surface:#281917;--ink:#fee9cb;--muted:#c7aa92;--line:#5f3c33;--focus:color-mix(in srgb,#f8ba80 73%,var(--accent));--scrim:#160e0df5;--edge:clamp(16px,5vw,68px);background:radial-gradient(ellipse at 52% 8%,#754138 0,transparent 42%),radial-gradient(at 95% 44%,#50271d 0,transparent 40%),#1e1110;color-scheme:dark}
  .dark-mast{border-bottom:1px solid #885c49;min-height:56px}.dark-mast .brand .avatar{border-radius:50%}.dark-mast .btn{background:#36221e;border-color:#865b43;color:#ffe2b7}
  .dark-mast .nav{color:#e3bd9d;font:11px var(--mono)}
  .dark-title{display:grid;justify-items:center;text-align:center;padding:clamp(23px,5.2vw,70px) 0 21px}
  .dark-title .role{color:#f4ba90;font-size:.83rem;letter-spacing:.08em}
  .dark-title h1{font:italic 500 clamp(3.1rem,9vw,9rem)/.88 var(--serif);letter-spacing:-.06em;text-shadow:0 6px 48px #f3a57580;margin:7px 0 13px}
  .dark-title .tagline{font-size:.87rem;color:#f4c9a9}
  .negative{position:relative;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(133px,1fr);gap:6px;max-width:100%;overflow:auto;isolation:isolate;background:#30231d;border-block:1px solid #91745a;padding:28px 16px;color:#fce1b8;scrollbar-width:thin}
  .negative::before,.negative::after{content:"";position:absolute;left:0;right:0;height:10px;pointer-events:none;background:repeating-linear-gradient(90deg,#fff4cb90 0 9px,transparent 9px 23px);mask-image:repeating-linear-gradient(90deg,#000 0 8px,transparent 8px 23px);opacity:.58}
  .negative::before{top:6px}.negative::after{bottom:6px}
  .negative button{min-width:0;border:0;border-inline:1px solid #bc835a66;background:#181614;padding:3px 5px 4px;text-align:left;color:#e5bc91}
  .negative button:focus-visible{outline-offset:-2px}.negative .cover{aspect-ratio:2.2;filter:sepia(.27) contrast(.92)}.negative button:hover .cover{filter:none}.negative small{display:block;font:9px var(--mono);margin-top:4px}
  .print-table{padding:clamp(25px,4.5vw,56px) 0;margin-bottom:15px}.print-table .section-title{font:italic 500 clamp(1.73rem,4vw,3.3rem)/1 var(--serif)}
  .instant-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(13px,2.8vw,32px);padding:17px 12px}
  .instant{--angle:-3deg;position:relative;min-width:0;transform:rotate(var(--angle));transition:transform .23s,box-shadow .23s;align-self:start;background:#e9ddc2;color:#352c2b;box-shadow:0 11px 22px #090504a3;padding:8px 8px 12px}
  .instant:nth-child(2n){--angle:2deg;translate:0 15px}.instant:nth-child(4n){--angle:4deg;translate:0 9px}.instant:nth-child(3n){--angle:-2deg;translate:0 -6px}
  .instant:hover,.instant:focus-within{z-index:2;transform:rotate(0deg) scale(1.055);box-shadow:0 0 32px #ffb5687a,0 13px 18px #120907}
  .instant .project-info{padding:10px 3px 2px}.instant .project-info strong{font:italic 600 clamp(1rem,2.15vw,1.8rem)/1.08 var(--serif)}.instant .meta,.instant .summary{color:#66554a}.instant .cover{aspect-ratio:1.12}
  .dark-profile{display:grid;grid-template-columns:75px minmax(0,1fr);gap:14px;padding:25px 0;margin-bottom:21px;border-block:1px solid var(--line)}
  .dark-profile .metrics{grid-column:1/-1}.dark-profile .avatar{width:100%;border:3px solid #d6ae8c}.dark-profile h2{font:500 1.7rem var(--serif)}
  #project-dialog{border-color:#aa7350;box-shadow:0 0 70px #c783514a}
  #project-dialog .detail .cover{border:clamp(5px,1.8vw,13px) solid #e9dcc0;box-shadow:0 0 28px #f6b1673b}
  #project-dialog[open]{animation:lightbox-in .32s ease-out both}
  @keyframes lightbox-in{from{opacity:0;transform:scale(.92) rotateX(15deg);filter:brightness(.5)}to{opacity:1;transform:none;filter:none}}
  @media(max-width:850px){.instant-grid{grid-template-columns:repeat(2,minmax(0,1fr));padding-inline:9px}.instant .cover{aspect-ratio:1.47}}
  @media(max-width:540px){.instant-grid{gap:9px;padding-inline:5px}.instant{padding:5px 5px 6px}.instant .summary{display:none}.dark-profile{grid-template-columns:58px minmax(0,1fr)}.dark-profile .metrics{grid-template-columns:1fr 1fr}}
  `;

  layouts["film-darkroom"] = function darkroom(ui) {
    const { projects, profile, name, text, t, brand, controls, cover, position, sectionTitle, card, avatar, intro, metrics, resume, closing, footer } = ui;
    return {
      render: () => `<header class="wrap mast dark-mast">${brand()}<nav class="nav">${projects.length ? `<a href="#work">35mm / ${t("work")}</a>` : ""}</nav>${controls()}</header>
        <main id="main" tabindex="-1"><section class="wrap dark-title"><p class="role">${text(profile, "@role")}</p><h1>${name()}</h1><p class="tagline">${text(profile, "@tagline")}</p></section>
        ${projects.length ? `<div class="negative" aria-label="${t("negative")}">${projects.map((project, i) => `<button type="button" data-project="${i}" aria-haspopup="dialog" aria-label="${text(project, "title") || t("view")}">${cover(project)}<small>KODAK PORTRA 400 &nbsp; ${position(i)} ▷</small></button>`).join("")}</div>` : ""}
        <div class="wrap">${projects.length ? `<section class="print-table" id="work">${sectionTitle(t("lightTable"), projects.length)}<div class="instant-grid">
          ${projects.map((project, i) => `<article class="instant">${card(project, i, true)}</article>`).join("")}</div></section>` : ""}
          <section class="dark-profile">${avatar()}${intro(2)}${metrics()}</section>${resume()}${closing()}${footer()}</div></main>`,
    };
  };

  function runPortfolio(config, makeLayout, escape) {
    "use strict";

    const { profile, watermark } = config;
    const page = document.getElementById("portfolio");
    const printSheet = document.getElementById("print-sheet");
    const dialog = document.getElementById("project-dialog");
    const toast = document.getElementById("copy-toast");
    const array = value => Array.isArray(value) ? value : [];
    const string = value => typeof value === "string" ? value : "";
    const projects = array(profile.projects);
    const contact = profile.contact || {};
    const state = {};
    const labels = {
      zh: {
        portfolio: "作品集", work: "精选作品", resume: "履历", about: "关于", contact: "合作联系", print: "打印 / PDF",
        language: "Switch to English", nextLanguage: "EN", dark: "切换深色外观", light: "切换浅色外观",
        all: "全部", filter: "按分类筛选作品", caseStudy: "项目详情", close: "关闭", details: "制作过程", impact: "结果与交付",
        visit: "访问项目", experience: "工作经历", education: "教育背景", skills: "专业技能",
        email: "邮箱", wechat: "微信", xiaohongshu: "小红书", website: "个人网站", copy: "复制",
        copied: "已复制", copyFailed: "自动复制不可用", manualCopy: "请手动复制", skip: "跳转到内容",
        screening: "宽银幕放映", view: "查看作品", filmstrip: "放映索引", chooseFrame: "选择胶片，切换主画面", stills: "银幕剧照",
        apps: "作品集应用", dragHint: "拖动标题栏排列窗口", minimize: "最小化",
        terminal: "交互终端", command: "输入命令", run: "执行", shortcuts: "快捷命令", cardView: "作品卡片",
        terminalWelcome: "已连接个人作品集。输入 help 查看可用命令。", cmdLs: "列出项目", cmdAbout: "读取个人简介",
        cmdOpen: "按编号查看项目", cmdLang: "切换语言", cmdClear: "清空输出", opening: "正在打开",
        noProjects: "当前没有项目", noResults: "暂无记录", unknownCommand: "未知命令：", commandReady: "已执行",
        exhibition: "作品展厅", next: "下一件作品", previous: "上一件作品", galleryProgress: "展厅进度", inspect: "放大展品",
        featured: "主推作品", signal: "信号示波器", signalCaption: "实时绘制的合成信号", pause: "暂停", play: "播放",
        index: "项目目录", enquire: "咨询合作", sender: "怎么称呼你", brief: "合作需求",
        draftNote: "在本页整理需求，复制后可通过邮箱或微信发送。", copyBrief: "复制合作需求", requiredBrief: "请填写内容。",
        services: "合作方向", projectsPreview: "项目预览", results: "成果一览", faq: "常见问题",
        faqBrief: "初次联系需要提供什么？", faqBriefA: "请带上项目目标、计划时间和现有素材。已有原型或参考案例也可以一并附上。",
        faqWork: "还在验证想法，可以先沟通吗？", faqWorkA: "可以在联系时说明想要验证的部分，再一起确定适合的原型范围与验收方式。",
        faqDelivery: "怎样确认交付范围？", faqDeliveryA: "合作前可确认交付清单，包括源文件、文档、部署或培训，以及需要由双方复核的事项。",
        negative: "三十五毫米底片", lightTable: "相纸光桌",
      },
      en: {
        portfolio: "Portfolio", work: "Selected work", resume: "Résumé", about: "About", contact: "Contact", print: "Print / PDF",
        language: "切换至中文", nextLanguage: "中文", dark: "Switch to dark appearance", light: "Switch to light appearance",
        all: "All", filter: "Filter by category", caseStudy: "Project details", close: "Close", details: "Process", impact: "Outcome",
        visit: "Visit project", experience: "Experience", education: "Education", skills: "Skills",
        email: "Email", wechat: "WeChat", xiaohongshu: "Xiaohongshu", website: "Website", copy: "Copy",
        copied: "Copied", copyFailed: "Automatic copy unavailable", manualCopy: "Copy manually", skip: "Skip to content",
        screening: "Widescreen screening", view: "View project", filmstrip: "Screening index", chooseFrame: "Choose a frame to change the screen", stills: "Screening stills",
        apps: "Portfolio apps", dragHint: "Drag title bars to arrange windows", minimize: "Minimize",
        terminal: "Interactive terminal", command: "Enter a command", run: "Run", shortcuts: "Command shortcuts", cardView: "Project cards",
        terminalWelcome: "Connected to the portfolio. Type help to list commands.", cmdLs: "List projects", cmdAbout: "Read the profile",
        cmdOpen: "Open a numbered project", cmdLang: "Switch language", cmdClear: "Clear the output", opening: "Opening",
        noProjects: "No projects yet", noResults: "No entries yet", unknownCommand: "Unknown command:", commandReady: "Done",
        exhibition: "The exhibition", next: "Next exhibit", previous: "Previous exhibit", galleryProgress: "Gallery progress", inspect: "View exhibit",
        featured: "Featured work", signal: "Signal scope", signalCaption: "Synthetic waveform drawn in real time", pause: "Pause", play: "Play",
        index: "Work index", enquire: "Discuss a project", sender: "Your name", brief: "Project brief",
        draftNote: "Draft your brief here and copy it to send by email or WeChat.", copyBrief: "Copy project brief", requiredBrief: "Enter a value.",
        services: "Services", projectsPreview: "Project preview", results: "In numbers", faq: "Common questions",
        faqBrief: "What should I include in my first message?", faqBriefA: "Share your goal, timeline and existing materials. A prototype or a reference is welcome.",
        faqWork: "Can we talk while I am still testing the idea?", faqWorkA: "Yes. Tell us what you need to learn so we can agree on a prototype scope and how to evaluate it.",
        faqDelivery: "How do we agree on deliverables?", faqDeliveryA: "Before kickoff, agree on the scope for source files, documentation, deployment or training, and decide what to review together.",
        negative: "35mm negatives", lightTable: "The light table",
      },
    };
    const icons = {
      language: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18Z"/>',
      print: '<path d="M6 8V3h12v5M6 17H4a2 2 0 0 1-2-2v-4a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v4a2 2 0 0 1-2 2h-2M6 14h12v7H6zM6 11h.01"/>',
      moon: '<path d="M21 13.2A9 9 0 0 1 10.8 3 9 9 0 1 0 21 13.2Z"/>',
      sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
      east: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
      left: '<path d="M20 12H5m6-6-6 6 6 6"/>',
      external: '<path d="M7 17 18 6m-8 0h8v8"/>',
      close: '<path d="m6 6 12 12M18 6 6 18"/>',
      copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
      person: '<circle cx="12" cy="8" r="3.2"/><path d="M4.5 20c0-4 3.4-6.3 7.5-6.3s7.5 2.3 7.5 6.3"/>',
      file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
      grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
      minus: '<path d="M5 12h14"/>',
      zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4M8 10.5h5m-2.5-2.5v5"/>',
      chat: '<path d="M20 11.5c0 4-3.7 7-8 7H9l-4 2 1-4C4 15 3.5 13 3.5 11.5c0-4 3.6-7 8.3-7s8.2 3 8.2 7Z"/><path d="M8 11h.01m4 0h.01m4 0h.01"/>',
      spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
    };

    let language = config.language;
    let appearance = "light";
    let mounted;
    let detail = null;
    let restoreFocus;
    let copyResult;
    let toastTimer;
    const t = key => labels[language][key];
    const localize = value => string(value?.[language]) || string(value?.[language === "zh" ? "en" : "zh"]);
    const raw = (entry, field) => field.startsWith("@") ? localize(entry?.[field.slice(1)])
      : localize({ zh: entry?.[field + "Zh"], en: entry?.[field + "En"] }) || string(entry?.[field]);
    const text = (entry, field) => escape(raw(entry, field));
    const name = () => escape(localize(profile.name) || t("portfolio"));
    const pad = value => String(value).padStart(2, "0");
    const position = i => pad(i + 1);
    const categories = [];
    const categoryIndices = projects.map(project => {
      const zh = string(project?.categoryZh);
      const en = string(project?.categoryEn);
      if (!zh && !en) return -1;
      const existing = categories.findIndex(category => category.zh === zh && category.en === en);
      return existing >= 0 ? existing : categories.push({ zh, en }) - 1;
    });

    function icon(id) {
      return id ? `<svg class="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>` : "";
    }

    function safeImage(value) {
      const url = string(value).trim();
      const match = url.match(/^data:image\/(png|jpe?g|gif|webp|avif|bmp|ico|x-icon|svg\+xml)(?:;charset=[a-z0-9-]+)?(;base64)?,(\S+)$/i);
      if (!match) return "";
      if (match[1].toLowerCase() !== "svg+xml") return url;
      try {
        const svg = match[2] ? atob(decodeURIComponent(match[3])) : decodeURIComponent(match[3]);
        if (!/^\s*(?:<\?xml[^>]*\?>\s*)?<svg\b/i.test(svg)) return "";
        if (/<\s*\/?\s*(?:script|foreignObject|iframe|object|embed|image|use|a|animate\w*|set|style)\b|<!\s*(?:DOCTYPE|ENTITY)|\son[\w:-]*\s*=|\b(?:href|src)\s*=|@import|url\(\s*[^#\s]/i.test(svg)) return "";
        return url;
      } catch {
        return "";
      }
    }

    function safeLink(value) {
      try {
        const url = new URL(string(value).trim());
        return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.href : "";
      } catch {
        return "";
      }
    }

    function safeGradient(value) {
      const css = string(value).trim();
      if (!/^(?:repeating-)?(?:linear|radial|conic)-gradient\([\w\s#.,%()+/\-]+\)$/i.test(css)) return "";
      const functions = [...css.matchAll(/([\w-]+)\s*\(/g)].map(([, fn]) => fn.toLowerCase());
      const valid = new Set(["rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch", "color"]);
      return functions.slice(1).every(fn => valid.has(fn)) ? css : "";
    }

    const image = (source, className, style = "") => `<span class="${className}" aria-hidden="true"${style}>${source ? `<img src="${escape(source)}" alt="">` : ""}</span>`;
    const avatar = () => {
      const source = safeImage(profile.avatarDataUrl);
      return image(source, "avatar" + (source ? "" : " fallback"));
    };
    const cover = (project, extra = "") => {
      const source = safeImage(project?.coverDataUrl);
      const gradient = safeGradient(project?.coverGradient);
      return image(source, ["cover", extra, source ? "" : "empty"].filter(Boolean).join(" "), gradient ? ` style="--cover:${escape(gradient)}"` : "");
    };

    function press(key, value, label, pressed, iconId, accessibleLabel = "") {
      const aria = pressed === undefined ? "" : ` aria-pressed="${Boolean(pressed)}"`;
      return `<button class="btn" type="button" data-${key}="${escape(value)}"${aria}${accessibleLabel ? ` aria-label="${escape(accessibleLabel)}" title="${escape(accessibleLabel)}"` : ""}>${icon(iconId)}${label}</button>`;
    }

    function controls(includeAppearance = false, inDialog = false) {
      const mode = appearance === "light" ? "dark" : "light";
      return `<div class="toolset">${includeAppearance ? press("action", "appearance", "", undefined, mode === "dark" ? "moon" : "sun", t(mode)) : ""}
        ${press("action", "language", t("nextLanguage"), undefined, "language", t("language"))}
        ${inDialog ? press("action", "close", "", undefined, "close", t("close"))
          : press("action", "print", `<span class="print-label">${t("print")}</span>`, undefined, "print", t("print"))}</div>`;
    }

    function brand(tag = "a") {
      return `<${tag} class="brand"${tag === "a" ? ' href="#main"' : ""}>${avatar()}<span>${name()}</span></${tag}>`;
    }

    function availability() {
      const value = localize(profile.availabilityText);
      return profile.availableForWork && value ? `<p class="availability">${escape(value)}</p>` : "";
    }

    function intro(level) {
      const field = (key, className) => {
        const value = text(profile, "@" + key);
        return value ? `<p class="${className}">${value}</p>` : "";
      };
      return `<div class="intro"><h${level}>${name()}</h${level}>${field("role", "role")}${field("tagline", "tagline")}${field("bio", "bio")}${field("location", "location")}${availability()}</div>`;
    }

    function metrics() {
      const entries = array(profile.metrics);
      return entries.length ? `<dl class="metrics">${entries.map(entry =>
        `<div class="metric"><dt>${text(entry, "label")}</dt><dd>${escape(entry?.value)}</dd></div>`).join("")}</dl>` : "";
    }

    function projectButton(index, label, iconId = "east") {
      return `<button type="button" class="btn" data-project="${index}" aria-haspopup="dialog">${label}${icon(iconId)}</button>`;
    }

    function projectInfo(project) {
      return `<span class="project-info"><span class="meta"><span>${text(project, "category")}</span><span>${text(project, "year")}</span></span>
        <strong>${text(project, "title") || t("caseStudy")}</strong><span class="summary">${text(project, "summary")}</span></span>`;
    }

    function card(project, i, bare = false) {
      const button = `<button type="button" class="project-button" data-project="${i}" aria-haspopup="dialog">${cover(project)}${projectInfo(project)}</button>`;
      return bare ? button : `<article>${button}</article>`;
    }

    function sectionTitle(label, count) {
      return `<div class="section-heading"><h2 class="section-title">${label}</h2><span>${pad(count)}</span></div>`;
    }

    function tags(items) {
      const selected = array(items);
      return selected.length ? `<ul class="chips">${selected.map(item => `<li>${escape(item)}</li>`).join("")}</ul>` : "";
    }

    function history(entries, heading, titleKey, organization) {
      return entries.length ? `<section><h2>${t(heading)}</h2><ul class="timeline">${entries.map(entry =>
        `<li><time>${text(entry, "period")}</time><div><h3>${text(entry, titleKey)}</h3><p>${text(entry, organization)}</p>${raw(entry, "desc") ? `<p>${text(entry, "desc")}</p>` : ""}</div></li>`).join("")}</ul></section>` : "";
    }

    function resume(printed = false) {
      const roles = history(array(profile.experience), "experience", "title", "org");
      const education = history(array(profile.education), "education", "degree", "school");
      const entries = array(profile.skills);
      const skills = entries.length ? `<section><h2>${t("skills")}</h2><ul class="groups">${entries.map(entry =>
        `<li><h3>${text(entry, "group")}</h3>${tags(entry?.items)}</li>`).join("")}</ul></section>` : "";
      return roles || education || skills ? `<div class="resume"${printed ? "" : ' id="resume"'}>${roles}${education || skills ? `<div class="resume-stack">${education}${skills}</div>` : ""}</div>` : "";
    }

    function copyButton(key, includeValue = true) {
      const value = string(contact[key]);
      return value.trim() ? `<button type="button" class="btn" data-copy="${key}" aria-label="${t("copy")} ${t(key)}${includeValue ? " " + escape(value) : ""}">${icon("copy")}<span>${t(key)}</span>
          ${includeValue ? `<span class="contact-id">${escape(value)}</span>` : ""}</button>` : "";
    }

    function contacts() {
      const copies = ["email", "wechat"].map(key => copyButton(key)).filter(Boolean);
      const links = Object.entries({ github: "GitHub", xiaohongshu: t("xiaohongshu"), linkedin: "LinkedIn", website: t("website") }).map(([key, label]) => {
        const url = safeLink(contact[key]);
        return url ? `<a class="btn" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${label}${icon("external")}</a>` : "";
      }).filter(Boolean);
      const items = copies.concat(links);
      return items.length ? `<ul class="contact-items">${items.map(item => `<li>${item}</li>`).join("")}</ul>` : "";
    }

    const closing = () => `<section class="closing" id="contact"><h2 class="section-title">${t("contact")}</h2>${contacts()}</section>`;
    const footer = () => localize(profile.footerNote) || watermark ? `<footer class="site-footer">${localize(profile.footerNote) ? `<p>${escape(localize(profile.footerNote))}</p>` : ""}${watermark ? `<p class="watermark">${escape(localize(watermark))}</p>` : ""}</footer>` : "";

    function printContent() {
      const lines = ["email", "wechat", "website"].map(key => {
        const value = key === "website" ? safeLink(contact[key]) : string(contact[key]).trim();
        return value ? t(key) + " " + escape(value) : "";
      }).filter(Boolean);
      return `<h1>${name()}</h1><p><strong>${text(profile, "@role")}</strong> ${text(profile, "@location")}</p>
        ${lines.length ? `<p>${lines.join(" · ")}</p>` : ""}<p class="bio">${text(profile, "@bio")}</p>${resume(true)}
        ${projects.length ? `<section><h2>${t("work")}</h2><ul>${projects.map(project =>
          `<li class="print-project"><h3>${text(project, "title")} <small>${text(project, "year")}</small></h3><p>${text(project, "summary")}</p><p>${text(project, "impact")}</p></li>`).join("")}</ul></section>` : ""}
        ${footer()}`;
    }

    const ui = { state, profile, projects, t, raw, text, name, escape, localize, pad, position, icon, avatar, cover, press, controls, brand,
      intro, availability, metrics, projectButton, card, sectionTitle, tags, resume, copyButton, contacts, closing, footer, categories, categoryIndices,
      get language() { return language; } };

    function mount(layout) {
      if (!layout.mount) return;
      const lifecycle = new AbortController();
      mounted = lifecycle;
      const { signal } = lifecycle;
      const find = selector => page.querySelector(selector);
      const all = selector => Array.from(page.querySelectorAll(selector));
      const reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
      const listen = (target, type, handler, options) => target?.addEventListener(type, handler, { ...options, signal });
      const click = (selector, handler) => listen(page, "click", event => {
        const control = event.target.closest(selector);
        if (control) handler(control, event);
      });
      function animate(draw) {
        draw(0);
        if (reduced) return;
        let frame;
        let start;
        let last = -100;
        const tick = time => {
          start ??= time;
          if (time - last > 30) {
            draw(time - start);
            last = time;
          }
          frame = window.requestAnimationFrame(tick);
        };
        frame = window.requestAnimationFrame(tick);
        signal.addEventListener("abort", () => window.cancelAnimationFrame(frame), { once: true });
      }
      function timer(update, interval) {
        update();
        const timeout = window.setInterval(update, interval);
        signal.addEventListener("abort", () => window.clearInterval(timeout), { once: true });
      }
      function canvas(element) {
        const ctx = element?.getContext?.("2d");
        if (!ctx) return null;
        return () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.max(1, element.clientWidth);
          const h = Math.max(1, element.clientHeight);
          const width = Math.round(w * dpr);
          const height = Math.round(h * dpr);
          if (element.width !== width || element.height !== height) {
            element.width = width;
            element.height = height;
          }
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          return { ctx, w, h };
        };
      }
      layout.mount({ find, all, listen, click, animate, timer, canvas, reduced, openProject, openContact,
        openDialog: () => dialog.open, changeLanguage, copy: copyValue, print: () => window.print() });
    }

    function render(focusSelector = "") {
      mounted?.abort();
      document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
      document.body.dataset.appearance = appearance;
      const role = localize(profile.role);
      document.title = [localize(profile.name) || t("portfolio"), role].filter(Boolean).join(" · ");
      const layout = makeLayout(ui);
      page.innerHTML = `<a class="skip" href="#main">${t("skip")}</a>` + layout.render();
      printSheet.innerHTML = printContent();
      mount(layout);
      if (focusSelector) page.querySelector(focusSelector)?.focus({ preventScroll: true });
    }

    function renderDetails() {
      const [kind, value] = detail;
      const project = projects[value];
      const url = kind === "project" ? safeLink(project?.link) : "";
      const part = (key, field) => raw(project, field)
        ? `<section class="detail-part"><h3>${t(key)}</h3><p>${text(project, field)}</p></section>` : "";
      const content = kind === "contact" ? `<h2 id="detail-title">${t(value)}</h2><p>${escape(contact[value])}</p>${copyButton(value, false)}<p class="dialog-status" data-dialog-status role="status"></p>` :
        `${cover(project)}<p class="meta"><span>${text(project, "category")}</span><span>${text(project, "year")}</span></p>
          <h2 id="detail-title">${text(project, "title") || t("caseStudy")}</h2><p class="muted">${text(project, "summary")}</p>
          ${part("details", "detail")}${part("impact", "impact")}${tags(project?.tags)}
          ${url ? `<a class="btn" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${t("visit")}${icon("external")}</a>` : ""}`;
      dialog.innerHTML = `<div class="drawer-top"><span>${t(kind === "project" ? "caseStudy" : value)}</span>${controls(false, true)}</div><div class="detail">${content}</div>`;
    }

    function openDetails(request, trigger) {
      detail = request;
      restoreFocus = trigger;
      renderDetails();
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      dialog.querySelector('[data-action="close"]')?.focus({ preventScroll: true });
    }

    function openProject(index, trigger) {
      if (Number.isInteger(index) && index >= 0 && index < projects.length) openDetails(["project", index], trigger);
    }

    function openContact(key, trigger) {
      if (["email", "wechat"].includes(key) && string(contact[key]).trim()) openDetails(["contact", key], trigger);
    }

    function showCopyResult() {
      if (!copyResult) return;
      const { value, success, isContact } = copyResult;
      const message = success ? t("copied") : t("copyFailed") + ". " + t("manualCopy");
      toast.textContent = isContact || !success ? message + " · " + value : message;
      toast.hidden = false;
      const status = dialog.open && dialog.querySelector("[data-dialog-status]");
      if (status) status.textContent = message;
    }

    async function copyValue(value, isContact = false) {
      if (!string(value).trim()) return;
      let success = false;
      try {
        await navigator.clipboard.writeText(value);
        success = true;
      } catch {
        const previousFocus = document.activeElement;
        const field = document.createElement("textarea");
        field.className = "copy-fallback";
        field.value = value;
        field.readOnly = true;
        (dialog.open ? dialog : document.body).append(field);
        field.select();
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
      copyResult = { value, success, isContact };
      showCopyResult();
      toastTimer = window.setTimeout(() => {
        toast.hidden = true;
        copyResult = null;
      }, 3900);
    }

    function changeLanguage(focusSelector) {
      const modal = dialog.open;
      const scroll = modal ? dialog.scrollTop : 0;
      language = language === "zh" ? "en" : "zh";
      render(modal ? "" : focusSelector);
      if (modal) {
        renderDetails();
        dialog.scrollTop = scroll;
        dialog.querySelector('[data-action="language"]')?.focus({ preventScroll: true });
      }
      showCopyResult();
    }

    function action(button) {
      switch (button.dataset.action) {
        case "language": changeLanguage('[data-action="language"]'); break;
        case "appearance":
          appearance = appearance === "light" ? "dark" : "light";
          document.body.dataset.appearance = appearance;
          button.innerHTML = icon(appearance === "light" ? "moon" : "sun");
          button.setAttribute("aria-label", t(appearance === "light" ? "dark" : "light"));
          button.title = t(appearance === "light" ? "dark" : "light");
          break;
        case "print": window.print(); break;
        case "close": dialog.close(); break;
      }
    }

    function handleClick(event) {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.action) action(button);
      else if (button.dataset.project !== undefined) openProject(Number(button.dataset.project), button);
      else if (["email", "wechat"].includes(button.dataset.copy)) void copyValue(string(contact[button.dataset.copy]), true);
    }

    page.addEventListener("click", handleClick);
    let fromBackdrop = false;
    dialog.addEventListener("pointerdown", event => { fromBackdrop = event.target === dialog; });
    dialog.addEventListener("click", event => {
      if (event.target === dialog && fromBackdrop) dialog.close();
      else handleClick(event);
    });
    dialog.addEventListener("close", () => {
      if (dialog.open || !detail) return;
      const selector = detail[0] === "project" ? `[data-project="${detail[1]}"]:not([hidden])` : "[data-wechat-card]";
      const replacement = restoreFocus?.id ? document.getElementById(restoreFocus.id) : page.querySelector(selector);
      const opener = restoreFocus?.isConnected ? restoreFocus : replacement;
      (opener || page.querySelector('[data-action="language"]'))?.focus({ preventScroll: true });
      detail = null;
    });
    render();
  }

  function renderStandaloneHtml(profileData, options = {}) {
    const profile = profileData && typeof profileData === "object" ? profileData : {};
    const settings = options || {};
    const id = resolveThemeId(profile.theme);
    const theme = list.find(entry => entry.id === id);
    const language = profile.defaultLang === "en" ? "en" : "zh";
    const htmlLanguage = language === "zh" ? "zh-CN" : "en";
    const localized = value => value?.[language] || value?.[language === "en" ? "zh" : "en"] || "";
    const name = localized(profile.name) || (language === "en" ? "Portfolio" : "作品集");
    const role = localized(profile.role);
    const description = localized(profile.tagline) || localized(profile.bio) || role;
    const validAccent = typeof profile.accentColor === "string" && /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(profile.accentColor);
    const accent = validAccent ? profile.accentColor : theme.defaultAccent;
    const watermark = settings.forceWatermark || profile.watermarkEnabled ? {
      zh: settings.watermarkTextZh ?? "由 CineFolio 制作",
      en: settings.watermarkTextEn ?? "Made with CineFolio",
    } : null;
    const input = safeJsonForScript(JSON.stringify({ profile, language, watermark }));

    return `<!DOCTYPE html>
<html lang="${htmlLanguage}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="description" content="${escapeHtml(description)}">
<title>${escapeHtml(role ? name + " · " + role : name)}</title>
<style>
  body{--accent:${accent}}
${sharedCss}
${themeCss[id]}
${printCss}
</style>
</head>
<body data-theme="${id}" data-appearance="light">
<div id="portfolio"></div>
<article id="print-sheet" class="print-sheet"></article>
<dialog id="project-dialog" aria-labelledby="detail-title"></dialog>
<div id="copy-toast" class="toast" role="status" aria-live="polite" hidden></div>
<script>
(${runPortfolio.toString()})(JSON.parse(${input}), ${layouts[id].toString()}, ${escapeHtml.toString()});
</script>
</body>
</html>
`;
  }

  const themes = { list, resolveThemeId, escapeHtml, safeJsonForScript, renderStandaloneHtml };
  if (root) root.CINEFOLIO_THEMES = themes;
  if (typeof module !== "undefined" && module.exports) module.exports = themes;
})(typeof window !== "undefined" ? window : null);
