(function (root) {
  "use strict";

  const pair = (zh, en) => ({ zh, en });
  const metric = (value, labelZh, labelEn) => ({ value, labelZh, labelEn });
  const roleAt = (period, orgZh, orgEn, titleZh, titleEn, descZh, descEn) => ({
    period, orgZh, orgEn, titleZh, titleEn, descZh, descEn,
  });
  const study = (period, schoolZh, schoolEn, degreeZh, degreeEn) => ({
    period, schoolZh, schoolEn, degreeZh, degreeEn,
  });
  const skill = (groupZh, groupEn, items) => ({ groupZh, groupEn, items });

  function cover(background, artwork) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540"><rect width="960" height="540" fill="${background}"/>${artwork}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const artwork = {
    "offshore": cover("#101821", `
      <defs><linearGradient id="sky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#0a131f"/><stop offset="1" stop-color="#486a6e"/></linearGradient><radialGradient id="sun"><stop stop-color="#fff5cc" stop-opacity=".7"/><stop offset="1" stop-color="#eca65d" stop-opacity="0"/></radialGradient><filter id="texture"><feTurbulence baseFrequency=".56" numOctaves="3" stitchTiles="stitch"/></filter></defs>
      <rect width="960" height="364" fill="url(#sky)"/><circle cx="654" cy="249" r="192" fill="url(#sun)"/><circle cx="654" cy="249" r="61" fill="#d1a46f"/>
      <path d="M0 321 103 303 188 314 284 293 351 320 464 298 571 320 729 285 812 300 888 284 960 311V540H0Z" fill="#1e343c"/>
      <path d="M0 373 118 348 268 365 362 336 526 370 644 332 764 352 960 323V540H0Z" fill="#101d29"/>
      <path d="M0 445 137 402 290 417 392 389 498 418 682 394 747 381 960 419V540H0Z" fill="#0c141e"/>
      <g fill="none" stroke="#96a7a3" opacity=".45"><path d="m430 371 99-6m48-6 80-4m19 17 100-4m-65 25 81-7m-90 32 87-5m-174 13 48-2m-326-26 70-5m383 57 91-8"/><path d="M595 339h120m-188 8h60m-157 93h93" opacity=".3"/></g>
      <path d="m478 298 8-21 8 21 14 104h-43Z" fill="#101417"/><path d="m479 301 7-24 8 24z" fill="#d2c1a2"/><path d="M483 280v-15" stroke="#d2c1a2"/><circle cx="486" cy="281" r="3" fill="#fff0c4"/>
      <rect width="960" height="540" filter="url(#texture)" opacity=".13" style="mix-blend-mode:soft-light"/>
      <path d="M36 62V36h27m834 0h27v26M36 478v26h27m834 0h27v-26" fill="none" stroke="#e7d6b4" opacity=".38"/>`),
    "echo-room": cover("#111026", `
      <defs><radialGradient id="field"><stop stop-color="#4e3670"/><stop offset=".6" stop-color="#1c1e47"/><stop offset="1" stop-color="#0e142a"/></radialGradient><linearGradient id="signal"><stop stop-color="#9874c8" stop-opacity=".12"/><stop offset=".5" stop-color="#e0bbef"/><stop offset="1" stop-color="#7ad7d4" stop-opacity=".25"/></linearGradient></defs>
      <rect width="960" height="540" fill="url(#field)"/><g fill="none" stroke="#b4adff" opacity=".25"><ellipse cx="480" cy="324" rx="335" ry="118"/><ellipse cx="480" cy="324" rx="255" ry="89"/><ellipse cx="480" cy="324" rx="172" ry="62"/><path d="M480 145v306M117 324h726M185 211l593 229M778 211 185 440"/></g>
      <g fill="none" stroke="url(#signal)" stroke-width="2"><path d="M130 326q75 70 166-59t184-1 191-12 162 65"/><path d="M136 312q77-104 143-17t168 20 183-50 190 24"/><path d="M145 344q78 38 157-15t151-1 187 2 173-11"/><path d="M161 271q75-22 145 38t154-10 202-12 152 29"/></g>
      <g fill="#eedcff"><circle cx="296" cy="267" r="5"/><circle cx="480" cy="266" r="7"/><circle cx="671" cy="254" r="4"/><circle cx="595" cy="323" r="3"/><circle cx="358" cy="199" r="2"/><circle cx="588" cy="175" r="2"/></g><path d="M465 162h30M480 147v30" stroke="#d6c9f6" opacity=".65"/>`),
    "afterlight": cover("#271a1d", `
      <defs><linearGradient id="plum" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#a06872"/><stop offset="1" stop-color="#1b171d"/></linearGradient><linearGradient id="foil"><stop stop-color="#574352"/><stop offset=".5" stop-color="#f4c6a1"/><stop offset="1" stop-color="#864d56"/></linearGradient></defs>
      <path d="M0 0h960v540H0z" fill="url(#plum)"/>
      <circle cx="477" cy="263" r="209" fill="#120f17"/><circle cx="477" cy="263" r="187" fill="none" stroke="#ddaa97" opacity=".51"/>
      <g fill="none" stroke="url(#foil)" transform="translate(477 263) rotate(-32)"><ellipse rx="64" ry="166" stroke-width="2"/><ellipse rx="70" ry="160" transform="rotate(16)"/><ellipse rx="72" ry="150" transform="rotate(35)"/><ellipse rx="72" ry="144" transform="rotate(55)"/><ellipse rx="71" ry="134" transform="rotate(71)"/><ellipse rx="73" ry="124" transform="rotate(89)"/></g>
      <path d="M90 83h111m560 375h110M90 100h69m644 340h68" stroke="#f0c5a7" opacity=".56"/><circle cx="479" cy="262" r="6" fill="#f3c4a4"/>`),
    "relay": cover("#152624", `
      <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" stroke="#9cc5ac" stroke-opacity=".15" fill="none"/></pattern><linearGradient id="lit" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#a9d1ad"/><stop offset="1" stop-color="#4c8e78"/></linearGradient></defs>
      <rect width="960" height="540" fill="url(#grid)"/><g fill="none" stroke="#b1c5aa" opacity=".56"><path d="M115 108h142v74h124m-248 190h144v-72h104m-15 132h148v-72h94m22-188h119V92h95m-216 217h66v78h134m-249-150h246m-97 104h72"/><path d="M393 178h217v130H393zM374 156h255v175H374z"/></g>
      <rect x="410" y="194" width="180" height="98" rx="3" fill="#0d1c1b" stroke="#c7d6ad"/><path d="M437 253h26l17-34 20 54 20-42 15 22h28" fill="none" stroke="url(#lit)" stroke-width="3"/>
      <g fill="#d1dbad"><circle cx="115" cy="108" r="5"/><circle cx="133" cy="372" r="5"/><circle cx="366" cy="432" r="5"/><circle cx="844" cy="92" r="5"/><circle cx="828" cy="387" r="5"/><circle cx="826" cy="237" r="4"/></g>`),
    "loopdesk": cover("#dce5ff", `
      <defs><linearGradient id="g" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#e5ebff"/><stop offset="1" stop-color="#978efa"/></linearGradient><filter id="shadow"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#3c3694" flood-opacity=".28"/></filter></defs>
      <rect width="960" height="540" fill="url(#g)"/><circle cx="737" cy="15" r="218" fill="#b8c5ff"/><circle cx="737" cy="15" r="167" fill="none" stroke="#fff" opacity=".52"/>
      <g filter="url(#shadow)"><rect x="179" y="82" width="602" height="376" rx="21" fill="#fafaff"/><path d="M201 82h558q22 0 22 22v23H179v-23q0-22 22-22" fill="#263254"/><rect x="198" y="145" width="144" height="289" rx="10" fill="#eceeff"/><rect x="366" y="151" width="388" height="78" rx="15" fill="#eee9ff"/><rect x="366" y="245" width="388" height="78" rx="15" fill="#e8f1ff"/><rect x="366" y="339" width="388" height="78" rx="15" fill="#edeafa"/></g>
      <g stroke="#8695b7" stroke-width="5" stroke-linecap="round"><path d="M217 175h82m-82 41h65m-65 41h83m-83 41h54m-54 41h76m124-144h144m-144 94h203m-203 94h169"/></g>
      <g fill="#7487e3"><circle cx="397" cy="195" r="8"/><circle cx="397" cy="289" r="8"/><circle cx="397" cy="383" r="8"/></g><g fill="#efeaff"><circle cx="204" cy="106" r="4"/><circle cx="220" cy="106" r="4"/><circle cx="236" cy="106" r="4"/></g>`),
    "sift": cover("#cbece8", `
      <defs><linearGradient id="g" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#e3f8ee"/><stop offset="1" stop-color="#9ad5da"/></linearGradient><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#165c62" opacity=".22"/></pattern></defs>
      <rect width="960" height="540" fill="url(#g)"/><rect width="960" height="540" fill="url(#dots)"/>
      <g transform="translate(104 116) rotate(-10 240 140)"><rect width="502" height="291" rx="20" fill="#306b70"/><rect x="13" y="13" width="476" height="263" rx="13" fill="#edfbf5"/><path d="M13 59h476" stroke="#7ab7b1"/><circle cx="36" cy="36" r="5" fill="#306b70"/><circle cx="53" cy="36" r="5" fill="#73a49f"/><rect x="39" y="88" width="320" height="44" rx="8" fill="#c4e8e4"/><rect x="39" y="143" width="405" height="46" rx="8" fill="#dcefed"/><rect x="39" y="200" width="352" height="46" rx="8" fill="#dcefed"/></g>
      <g transform="translate(567 128) rotate(10 110 150)"><rect width="265" height="301" rx="21" fill="#173e44"/><rect x="24" y="30" width="216" height="31" rx="8" fill="#4c8588"/><path d="M29 97h146M29 140h171M29 183h128M29 226h160" stroke="#d5f6eb" opacity=".85" stroke-width="8" stroke-linecap="round"/><path d="M29 119h203M29 162h203M29 205h203" stroke="#75a5a4" opacity=".6"/></g>`),
    "meterbase": cover("#111b36", `
      <defs><pattern id="grid" width="55" height="55" patternUnits="userSpaceOnUse"><path d="M55 0H0v55" fill="none" stroke="#667fb7" opacity=".37"/></pattern><linearGradient id="area" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#78a6fc" stop-opacity=".62"/><stop offset="1" stop-color="#78a6fc" stop-opacity="0"/></linearGradient></defs>
      <rect x="81" y="72" width="798" height="392" rx="18" fill="#1b294d" stroke="#435982"/>
      <rect x="155" y="134" width="650" height="277" fill="url(#grid)"/>
      <path d="M155 375 214 351 279 358 336 287 395 310 453 256 511 275 576 204 637 221 697 155 760 165 805 126V411H155Z" fill="url(#area)"/>
      <path d="M155 375 214 351 279 358 336 287 395 310 453 256 511 275 576 204 637 221 697 155 760 165 805 126" fill="none" stroke="#a4c5ff" stroke-width="4"/>
      <path d="M155 395l59 3 65-11 57 7 59-32 58 9 58-21 65 4 61-18 60 13 63-22 45-14" fill="none" stroke="#be9efa" stroke-width="2"/><circle cx="697" cy="155" r="8" fill="#e2ecff"/><path d="M697 167v244" stroke="#a4c5ff" stroke-dasharray="5 8" opacity=".65"/>`),
    "minor-ui": cover("#ecddeb", `
      <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#825c9c" opacity=".17"/></pattern></defs>
      <rect width="960" height="540" fill="url(#grid)"/><g fill="#fcf7fc" stroke="#baa0cc"><rect x="106" y="101" width="358" height="148" rx="18"/><rect x="483" y="101" width="371" height="148" rx="18"/><rect x="106" y="268" width="358" height="171" rx="18"/><rect x="483" y="268" width="371" height="171" rx="18"/></g>
      <g fill="#8a65a8"><rect x="169" y="145" width="229" height="59" rx="29"/><rect x="546" y="147" width="112" height="56" rx="10"/><circle cx="673" cy="354" r="46"/></g><g fill="#e2c9ea"><rect x="674" y="147" width="112" height="56" rx="10"/><rect x="159" y="315" width="196" height="20" rx="10"/><rect x="159" y="354" width="240" height="20" rx="10"/><rect x="159" y="392" width="120" height="11" rx="5"/></g><path d="m652 353 14 14 27-27" fill="none" stroke="white" stroke-width="4"/>`),
    "meridian": cover("#ded9ca", `
      <path d="M73 62h814v416H73z" fill="#f2eee0" stroke="#1e2322"/><path d="M73 121h814m-600 0v357m215-357v357m208-357v357" fill="none" stroke="#1e2322"/>
      <path d="M103 90h157m471 0h125" stroke="#1e2322" stroke-width="3"/><text x="102" y="222" font-family="Georgia,serif" font-size="77" fill="#263037">Aa</text>
      <circle cx="386" cy="212" r="55" fill="#b24637"/><path d="M331 282h110v110H331z" fill="#4a5247"/><path d="M537 160h142v233H537z" fill="#213943"/><path d="M554 176h108m-108 21h82m-82 21h105" stroke="#e2e6dc"/><path d="M554 259h107v115H554z" fill="#ccba8c"/>
      <path d="m742 376 55-182 55 182z" fill="#b24637"/><path d="M102 286h152m-152 25h114m-114 25h142m-142 25h90m-90 25h126m-126 25h80" stroke="#262d31" stroke-width="3"/>`),
    "harbor-cart": cover("#ebd6b0", `
      <path d="M139 71h683v398H139z" fill="#f9f0dc" stroke="#292723"/><path d="M139 115h683m-299 0v354" fill="none" stroke="#292723"/>
      <rect x="164" y="142" width="333" height="298" fill="#dca467"/><path d="M164 351q85-66 159-17t174 17v89H164z" fill="#c68c51"/><path d="M251 264h161l-24 113H226Z" fill="#7a3426"/><path d="M280 266v-27a53 53 0 0 1 106 0v27" stroke="#7a3426" stroke-width="7" fill="none"/>
      <path d="M556 155h144m-144 26h205m-205 66h91m-91 28h183m-183 28h213" stroke="#493d32" stroke-width="3"/><path d="M555 333h237v47H555z" fill="#81392b"/><path d="M575 357h118m-137 53h130" stroke="#d9ba93" stroke-width="3"/>`),
    "signal-lab": cover("#d9e4d2", `
      <defs><pattern id="grid" width="29" height="29" patternUnits="userSpaceOnUse"><path d="M29 0H0v29" fill="none" stroke="#354c42" opacity=".18"/></pattern></defs>
      <rect width="960" height="540" fill="url(#grid)"/>
      <g fill="#f1f1df" stroke="#3a4d46"><rect x="143" y="112" width="178" height="318" rx="17"/><rect x="390" y="112" width="178" height="318" rx="17"/><rect x="637" y="112" width="178" height="318" rx="17"/></g>
      <g fill="none" stroke="#4f6558"><path d="M163 162h138m109 0h138m109 0h138M170 354h124m123 0h124m123 0h124M321 266h69m178 0h69"/><circle cx="232" cy="259" r="53"/><circle cx="479" cy="259" r="53"/><circle cx="726" cy="259" r="53"/></g>
      <g fill="#9c5140"><circle cx="232" cy="259" r="27"/><circle cx="498" cy="240" r="13"/><circle cx="703" cy="240" r="11"/><circle cx="738" cy="274" r="12"/></g><path d="m456 269 16-25 20 33 18-17m174 13 20-31 18 19 17 13 22-29" fill="none" stroke="#516c5b" stroke-width="3"/>`),
    "current-atlas": cover("#d8e2e1", `
      <defs><pattern id="map" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0v30" fill="none" stroke="#4c6a73" opacity=".28"/></pattern></defs>
      <rect x="92" y="62" width="776" height="416" fill="#e8eddf" stroke="#23383d"/><rect x="112" y="82" width="736" height="376" fill="url(#map)"/>
      <path d="M188 426q-41-70 52-143t11-166m17 324q-46-70 47-134t18-192m15 327q-48-57 50-121t14-205m43 323q-30-67 55-113t27-216m23 328q-17-69 63-115t26-214" fill="none" stroke="#5c8290" stroke-width="2" opacity=".68"/>
      <path d="m194 360 104-32 65-92 131 38 115-86 152-23" fill="none" stroke="#9d3b30" stroke-width="3"/><g fill="#9d3b30" stroke="#e8eddf" stroke-width="2"><circle cx="194" cy="360" r="8"/><circle cx="298" cy="328" r="8"/><circle cx="363" cy="236" r="8"/><circle cx="494" cy="274" r="8"/><circle cx="609" cy="188" r="8"/><circle cx="761" cy="165" r="8"/></g><path d="M717 402h93m-57 14h57" stroke="#23383d"/>`),
  };

  function project(id, year, category, title, summary, detail, impact, tags, link, coverGradient) {
    return {
      id, year, categoryZh: category.zh, categoryEn: category.en, titleZh: title.zh, titleEn: title.en,
      summaryZh: summary.zh, summaryEn: summary.en, detailZh: detail.zh, detailEn: detail.en,
      impactZh: impact.zh, impactEn: impact.en, tags, link, coverDataUrl: artwork[id], coverGradient,
    };
  }

  const presets = [
    {
      id: "director", labelZh: "AI 视觉导演", labelEn: "AI Visual Director", recommendedTheme: "noir",
      data: {
        theme: "noir", defaultLang: "zh", accentColor: "#d5b88e", avatarDataUrl: "", availableForWork: true,
        availabilityText: pair("开放品牌短片与影像装置合作", "Available for films and installations"),
        name: pair("林映川", "Adrian Lin"),
        role: pair("AI 视觉导演 / 互动影像创作者", "AI visual director / interactive filmmaker"),
        tagline: pair("在实拍与生成之间，找到故事的画面。", "Finding the image between live action and generative film."),
        bio: pair("从广告片现场进入生成影像。负责概念、导演与后期交付，常与美术、摄影及互动工程团队一起，把视觉原型推进到可以放映的成片。", "I came to generative filmmaking through commercial sets. I lead concept, direction and post, working with production designers, cinematographers and creative engineers to take visual prototypes to the screen."),
        location: pair("上海 · 可远程合作", "Shanghai · Working globally"),
        metrics: [metric("17", "执导及联合执导", "Films directed or co-directed"), metric("6", "互动及沉浸式项目", "Interactive installations"), metric("4K", "品牌影片交付", "Commercial film delivery")],
        projects: [
          project("offshore", "2026", pair("品牌短片", "Brand film"), pair("离岸之后", "After the Breakwater"),
            pair("一支关于海岸、公路与归途的 60 秒户外品牌影片。", "A 60-second outdoor brand film about the coast, the road and the way home."),
            pair("现场拍摄人物与车内反光，海岸远景用生成底板和实拍前景合成。用同一组海雾厚度与风向参考把六场戏串在一起，并为宽银幕和竖屏版本分别设计入画节奏。", "I shot the performances and reflections in camera, then composited generated coastal plates behind real foregrounds. A shared fog and wind reference kept six scenes consistent. The widescreen and vertical cuts each got their own entrances."),
            pair("交付 60 秒主片、30 秒及两条 15 秒剪辑，并提供无字画面版本。", "Delivered the 60-second master, a 30-second cut, two 15-second edits and textless masters."),
            ["Direction", "Compositing", "Color"], "https://example.com/projects/after-the-breakwater", "linear-gradient(135deg,#101821,#486a6e,#9b7458)"),
          project("echo-room", "2025", pair("互动装置", "Installation"), pair("回声室", "The Echo Room"),
            pair("一组由脚步和停留触发的环幕影像。", "A panoramic installation shaped by footsteps and stillness."),
            pair("与声音艺术家一起把观众走位映射到三组涟漪和声部。将同一动作的短促触发和长时间停留分别编排，避免多人同时进入时画面持续过载。", "A sound artist and I mapped visitor movement to three layers of ripples and sound. Brief triggers and sustained presence were choreographed separately so groups could enter without saturating the image."),
            pair("三路投影联动，展厅连续运行 21 天。", "Three synchronized projection channels ran for a 21-day exhibition."),
            ["TouchDesigner", "Spatial Audio", "Prototyping"], "", "linear-gradient(135deg,#111026,#4e3670,#649baf)"),
          project("afterlight", "2025", pair("品牌视觉", "Visual identity"), pair("余晖档案", "Afterlight Archive"),
            pair("为独立香氛系列建立一套能延展到包装、产品静物和动态广告的视觉语言。", "A visual language for an independent fragrance line, carried through packaging, still life and motion."),
            pair("从压纹和金属箔的物理反光出发，建立调色与合成基准。用实拍产品作比例与高光参照，再为四款香型编排各自的光线运动。", "I used the physical response of embossing and foil as the grade and composite reference. Real product plates anchored scale and highlights, while each of the four fragrances received its own lighting motion."),
            pair("整合四款产品的主视觉、八支动态资产和一套交付规范。", "Delivered key art for four products, eight motion assets and production guidelines."),
            ["Art Direction", "Motion", "Look Development"], "", "linear-gradient(135deg,#271a1d,#a06872,#f4c6a1)"),
          project("relay", "2024", pair("制作研发", "Production R&D"), pair("镜头接力", "Shot Relay"),
            pair("一套用于多镜头生成短片的版本与连续性工作流。", "A versioning and continuity workflow for multi-shot generative films."),
            pair("把光向、角色参照、机位和审批状态放进统一镜头记录。自动生成审片联系表，让导演批注能对应到每一次模型和素材变更。", "The shot record holds lighting direction, character references, camera position and approval state. Generated contact sheets tie every review note to the relevant model and asset version."),
            pair("在两支试制短片中使用，日审准备从约两小时缩至 30 分钟。", "Used on two pilot films and reduced daily review preparation from around two hours to 30 minutes."),
            ["Python", "Continuity", "Pipeline"], "https://example.com/projects/shot-relay", "linear-gradient(135deg,#152624,#4c8e78,#a9d1ad)"),
        ],
        experience: [
          roleAt("2023–", "自由创作", "Independent practice", "导演 / 创意技术", "Director / creative technologist", "为品牌、机构与展览执导影像，负责生成视觉开发和后期交付。", "Direct films for brands, institutions and exhibitions. Lead generative visual development and post."),
          roleAt("2020–2023", "浮标影像工作室", "Buoy Pictures", "资深视觉设计师", "Senior visual designer", "负责产品短片的视觉开发、动态提案与定版监修。", "Led visual development, motion treatments and finishing reviews for product films."),
          roleAt("2018–2020", "合页文化", "Hinge Culture", "影像设计师", "Motion designer", "制作展览屏幕影像、开场动画与视觉物料。", "Created exhibition films, title sequences and exhibition graphics."),
        ],
        education: [study("2014–2018", "中国美术学院", "China Academy of Art", "影视广告学士", "BFA, Film and Advertising")],
        skills: [
          skill("导演与美术", "Direction & art", ["Concept", "Storyboarding", "On-set Direction", "Art Direction"]),
          skill("后期制作", "Post-production", ["DaVinci Resolve", "After Effects", "Compositing"]),
          skill("互动与生成", "Interactive & generative", ["TouchDesigner", "ComfyUI", "Python"]),
        ],
        contact: { email: "hello@adrianlin.example", wechat: "yingchuan-demo", github: "https://example.com/adrian/code", xiaohongshu: "https://example.com/adrian/notes", linkedin: "https://example.com/adrian/profile", website: "https://example.com/adrian" },
        footerNote: pair("示范作品集。人物、联系信息及项目场景为虚构。", "Sample portfolio. The person, contact details and project scenarios are fictional."),
        watermarkEnabled: false,
      },
    },
    {
      id: "engineer", labelZh: "全栈工程师", labelEn: "Full-stack Engineer", recommendedTheme: "bento",
      data: {
        theme: "bento", defaultLang: "en", accentColor: "#3655c7", avatarDataUrl: "", availableForWork: true,
        availabilityText: pair("开放全栈与独立产品合作", "Available for product engineering work"),
        name: pair("陈昱", "Evan Chen"),
        role: pair("全栈工程师 / 独立开发者", "Full-stack engineer / indie developer"),
        tagline: pair("把繁琐的工作流做成轻巧可靠的工具。", "Small, dependable tools for complicated work."),
        bio: pair("做过浏览器插件、B2B 工具和数据服务。习惯跟用户一起定位工作流里的堵点，再把产品、接口和上线运维一起做完。", "I build browser extensions, B2B tools and data services. I start by finding the friction with users, then own the product and APIs through deployment."),
        location: pair("杭州 · UTC+8", "Hangzhou · UTC+8"),
        metrics: [metric("4.2k", "插件周活用户", "Weekly extension users"), metric("180 ms", "计量接口 p95", "Metering API p95"), metric("24", "组件库原语", "UI primitives"), metric("99.95%", "计量服务可用性", "Metering uptime")],
        projects: [
          project("loopdesk", "2026", pair("AI 工具", "AI tools"), pair("Loopdesk", "Loopdesk"),
            pair("把客服工单、内部知识库与一线审核接到同一个 AI 工作台。", "An AI workspace that connects support tickets, internal knowledge and human review."),
            pair("设计带幂等键的任务队列和可回放的工具事件。把写回工单、退款等动作放在人工审批后执行，检索答案保留来源引用。", "Designed idempotent job queues and replayable tool events. Actions such as ticket updates and refunds require human approval, and retrieved answers retain source references."),
            pair("三支团队试用，常见工单的首次处理时间缩短 38%。", "Piloted with three teams, cutting first handling time by 38% for common tickets."),
            ["TypeScript", "PostgreSQL", "Queues"], "https://example.com/products/loopdesk", "linear-gradient(135deg,#e5ebff,#978efa)"),
          project("sift", "2025", pair("浏览器插件", "Browser extensions"), pair("Sift Tabs", "Sift Tabs"),
            pair("支持全文检索、按任务归档和键盘操作的本地优先标签页工具。", "A local-first tab manager with full-text search, task archives and a keyboard-driven workflow."),
            pair("采用 Manifest V3 与 IndexedDB。关闭当前工作组前存下会话快照，并用增量索引保持大批标签页中的搜索响应。", "Built with Manifest V3 and IndexedDB. Closing a workspace snapshots its session, and incremental indexing keeps search responsive across large sets of tabs."),
            pair("周活 4,200，500 个已存标签页的测试集中检索中位数为 24 ms。", "Reached 4,200 weekly active users. Median search time was 24 ms in a test set of 500 saved tabs."),
            ["Manifest V3", "IndexedDB", "React"], "https://example.com/products/sift-tabs", "linear-gradient(135deg,#e3f8ee,#9ad5da)"),
          project("meterbase", "2025", pair("独立 SaaS", "Indie SaaS"), pair("Meterbase", "Meterbase"),
            pair("为小型 SaaS 团队提供用量计量、阈值通知与账单对账。", "Usage metering, threshold alerts and reconciliation for small SaaS teams."),
            pair("按时间分区存储事件，用幂等标识去重。账单支持从原始事件重算，便于复核用量跨周期时的异常。", "Time-partitioned event storage and idempotency keys keep events deduplicated. Invoices can be replayed from raw events to investigate period-boundary anomalies."),
            pair("稳定记录月均 280 万条计量事件，写入接口 p95 为 180 ms。", "Processed 2.8 million metering events per month with a 180 ms p95 ingest time."),
            ["Go", "PostgreSQL", "OpenTelemetry"], "", "linear-gradient(135deg,#111b36,#435e9e)"),
          project("minor-ui", "2024", pair("开源", "Open source"), pair("Minor UI", "Minor UI"),
            pair("面向内部工具的无样式 React 组件原语，含组合式表格与命令菜单。", "Unstyled React primitives for internal tools, including composable tables and command menus."),
            pair("为键盘导航、焦点复位与受控状态定义共用规则，配合可独立运行的用法示例。给组件消费方保留主题与数据层选择。", "Defined shared rules for keyboard navigation, focus restoration and controlled state, with runnable examples. Consumers keep control of their theme and data layer."),
            pair("发布 24 个组件原语，供 7 个内部工具采用。", "Released 24 primitives adopted by seven internal tools."),
            ["React", "ARIA", "Vitest"], "https://example.com/products/minor-ui", "linear-gradient(135deg,#ecddeb,#baa0cc)"),
        ],
        experience: [
          roleAt("2024–", "独立产品研发", "Independent products", "全栈工程师", "Full-stack engineer", "开发 AI 工作台与用量计量产品，负责试用反馈、监控与迭代。", "Build AI tooling and usage metering products. Own pilot feedback, monitoring and iteration."),
          roleAt("2021–2024", "栈桥软件", "Pier Software", "产品工程师", "Product engineer", "研发运营后台、审计日志与工作流集成。", "Built operations dashboards, audit logs and workflow integrations."),
          roleAt("2019–2021", "厘点数据", "Pointgrain Data", "软件工程师", "Software engineer", "维护数据导入、检索接口与后台作业监控。", "Maintained data ingestion, search APIs and background job monitoring."),
        ],
        education: [study("2015–2019", "浙江大学", "Zhejiang University", "软件工程学士", "BEng, Software Engineering")],
        skills: [
          skill("客户端", "Client", ["TypeScript", "React", "WebExtensions", "CSS"]),
          skill("服务端", "Server", ["Go", "Node.js", "PostgreSQL", "Redis"]),
          skill("工程交付", "Delivery", ["Docker", "GitHub Actions", "OpenTelemetry"]),
          skill("产品工程", "Product engineering", ["Instrumentation", "Accessibility", "Prototyping"]),
        ],
        contact: { email: "evan@evanchen.example", wechat: "evanchen-demo", github: "https://example.com/evan/code", xiaohongshu: "https://example.com/evan/notes", linkedin: "https://example.com/evan/profile", website: "https://example.com/evan" },
        footerNote: pair("示范作品集。人物、联系信息及项目场景为虚构。", "Sample portfolio. The person, contact details and project scenarios are fictional."),
        watermarkEnabled: false,
      },
    },
    {
      id: "designer", labelZh: "跨境产品设计师", labelEn: "Cross-border Product Designer", recommendedTheme: "editorial",
      data: {
        theme: "editorial", defaultLang: "zh", accentColor: "#943c2e", avatarDataUrl: "", availableForWork: true,
        availabilityText: pair("考虑产品设计岗位与研究合作", "Open to product design roles and research"),
        name: pair("周而雅", "Mira Zhou"),
        role: pair("跨境产品设计师 / 交互设计研究者", "Cross-border product designer / interaction researcher"),
        tagline: pair("让复杂的系统易读，让跨文化的选择有依据。", "Readable systems for decisions across cultures."),
        bio: pair("关注跨境交易、数字公共服务与包容性设计。把访谈、任务观察和定量反馈放在一起，再用原型与实现规范让团队复核设计假设。", "My work spans cross-border commerce, digital public services and inclusive design. I bring interviews, task observation and quantitative feedback into prototypes and specifications that teams can evaluate."),
        location: pair("深圳 / 伦敦", "Shenzhen / London"),
        metrics: [metric("3", "落地语言市场", "Localized markets"), metric("42", "设计系统组件", "System components"), metric("36", "研究参与者", "Research participants")],
        projects: [
          project("meridian", "2026", pair("设计系统", "Design systems"), pair("Meridian 设计系统", "Meridian Design System"),
            pair("为跨境交易平台整理字段、合规状态和数字格式的界面规范。", "A shared interface language for inputs, compliance states and number formats in cross-border commerce."),
            pair("盘点三个业务端的组件，优先统一表单、错误提示与地址格式。逐项记录可用变体、键盘行为与本地化样例，并与工程一起维护设计令牌。", "Audited three product surfaces and prioritized forms, errors and address formats. Documented variants, keyboard behavior and localization examples, then maintained design tokens with engineering."),
            pair("42 个组件覆盖三个语言市场，新页面的设计与实现对齐时间减少约 30%。", "Forty-two components served three localized markets and reduced design-to-development alignment time for new pages by around 30%."),
            ["Figma", "Design Tokens", "Accessibility"], "https://example.com/cases/meridian", "linear-gradient(135deg,#ded9ca,#b49c78)"),
          project("harbor-cart", "2025", pair("跨境电商", "Cross-border commerce"), pair("Harbor 结账重构", "Harbor Checkout"),
            pair("提前解释运费、税额与送达时间，减少跨境结账最后一步的犹豫。", "Earlier disclosure of shipping, taxes and arrival dates to reduce hesitation at checkout."),
            pair("观察来自英国和新加坡的用户如何理解总价与进口费用。提早显示费用明细，用本地地址格式辅以示例，并重新设计失效的支付与重试状态。", "Observed how shoppers in the UK and Singapore interpreted totals and import charges. Moved the cost breakdown earlier, added examples to localized address fields and redesigned payment failure and retry states."),
            pair("两周 A/B 试验中，支付步骤完成率提升 6.2 个百分点。", "In a two-week A/B test, payment-step completion rose by 6.2 percentage points."),
            ["UX Research", "Experimentation", "Localization"], "", "linear-gradient(135deg,#ebd6b0,#dca467)"),
          project("signal-lab", "2025", pair("交互原型", "Interaction prototypes"), pair("安静的路标", "Quiet Wayfinding"),
            pair("针对听力敏感乘客设计的一组视觉导航与到站提示原型。", "Visual navigation and arrival prompts designed for riders with sound sensitivity."),
            pair("把广播中最容易遗漏的信息抽取成可扫读的视图，用地标、文字和振动节奏提供不同线索。在换乘场景中测试提示时机与恢复路径。", "Turned easily missed announcements into scannable cues supported by landmarks, text and vibration. Tested notification timing and recovery paths during station transfers."),
            pair("完成 12 名参与者的三种交互方案测试，形成四条可用性与无障碍设计准则。", "Tested three patterns with 12 participants and documented four usability and accessibility principles."),
            ["Prototyping", "Co-design", "Field Research"], "https://example.com/cases/quiet-wayfinding", "linear-gradient(135deg,#d9e4d2,#8ba798)"),
          project("current-atlas", "2024", pair("数据可视化", "Data visualization"), pair("河流剖面", "Current Atlas"),
            pair("把流域水位与雨量记录组织为可对照、可追溯的公共数据叙事。", "A public data story that lets readers compare and trace watershed levels and rainfall."),
            pair("统一测站、时间和单位编码。地图和剖面联动高亮同一条观测记录，另以停测标记保留数据空缺的上下文。", "Aligned station, time and unit encodings. Linked map and transect views highlight the same observation, while outage marks preserve context for missing data."),
            pair("梳理 18 个测站、五年观测记录，并交付桌面与手机端原型。", "Organized five years of observations from 18 stations and delivered desktop and mobile prototypes."),
            ["D3", "Information Design", "Data Storytelling"], "", "linear-gradient(135deg,#d8e2e1,#78a2aa)"),
        ],
        experience: [
          roleAt("2024–", "经纬跨境", "Meridian Commerce", "产品设计师", "Product designer", "负责国际结账、运营管理端体验与组件规范。", "Own international checkout UX, commerce operations experiences and component guidelines."),
          roleAt("2023–2024", "开放交通实验室", "Open Transit Lab", "设计研究助理", "Design research assistant", "参与无障碍出行研究、招募访谈与交互原型测试。", "Supported accessible mobility research, interview recruitment and prototype studies."),
          roleAt("2020–2022", "立面设计", "Facade Design", "交互设计师", "Interaction designer", "参与公共数据产品、服务地图与多语言网页设计。", "Designed public data products, service maps and multilingual web experiences."),
        ],
        education: [
          study("2022–2023", "伦敦大学学院", "University College London", "人机交互理学硕士", "MSc, Human–Computer Interaction"),
          study("2016–2020", "同济大学", "Tongji University", "工业设计学士", "BEng, Industrial Design"),
        ],
        skills: [
          skill("产品与系统", "Product & systems", ["Figma", "Design Systems", "Service Blueprints"]),
          skill("研究与验证", "Research & evaluation", ["Interviews", "Usability Testing", "Experiment Design"]),
          skill("原型与信息", "Prototyping & information", ["Framer", "D3", "Information Architecture"]),
        ],
        contact: { email: "mira@mirazhou.example", wechat: "mirazhou-demo", github: "https://example.com/mira/code", xiaohongshu: "https://example.com/mira/notes", linkedin: "https://example.com/mira/profile", website: "https://example.com/mira" },
        footerNote: pair("示范作品集。人物、联系信息及项目场景为虚构。", "Sample portfolio. The person, contact details and project scenarios are fictional."),
        watermarkEnabled: false,
      },
    },
  ];

  if (root) root.CINEFOLIO_PRESETS = presets;
  if (typeof module !== "undefined" && module.exports) module.exports = presets;
})(typeof window !== "undefined" ? window : null);
