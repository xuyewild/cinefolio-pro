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

  function cover(background, artwork, width = 960, height = 540) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="${background}"/>${artwork}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const portraits = {
    director: cover("#23252a", `
      <defs><radialGradient id="amber"><stop stop-color="#d79a63"/><stop offset="1" stop-color="#49343b"/></radialGradient><linearGradient id="skin"><stop stop-color="#9a554d"/><stop offset="1" stop-color="#f4bd86"/></linearGradient><pattern id="lines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 4 0" stroke="#fff" opacity=".13"/></pattern></defs>
      <circle cx="162" cy="123" r="99" fill="url(#amber)"/><circle cx="162" cy="123" r="111" fill="none" stroke="#a38262" stroke-width=".7"/>
      <path d="M0 286 44 241l72-29 18-41 55-15 17 56 68 30 46 45v33H0Z" fill="#171c26"/><path d="M116 210 167 257l39-45 35 19-55 89h-35l-63-91Z" fill="#333b46"/>
      <path d="M133 162c-9-35 1-77 27-85 53-18 75 19 68 51l-8 14 13 18-15 9-2 21-11 13-30 4-31-30-10 18-12-14Z" fill="url(#skin)"/>
      <path d="M121 172c-17-31-5-67 9-84 16-19 59-29 85-9l16 22-24-7 8 22-31-15-8 25-20 6-12 32-10-15Z" fill="#211a24"/>
      <path d="m195 139 22-5m-16 7 11 1m-9 38 13-3m-69 87 21 55m21-58-9 58" fill="none" stroke="#452b38" stroke-width="3"/>
      <path d="M21 49V21h28m222 0h28v28M21 271v28h28m222 0h28v-28" fill="none" stroke="#c7a879" opacity=".72"/><path d="M0 0h320v320H0z" fill="url(#lines)" opacity=".5"/>`, 320, 320),
    engineer: cover("#152342", `
      <defs><linearGradient id="metal" x2="1" y2="1"><stop stop-color="#d1ecff"/><stop offset=".52" stop-color="#839bff"/><stop offset="1" stop-color="#6ae6d7"/></linearGradient><pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h16v16" fill="none" stroke="#8aaaff" opacity=".18"/></pattern></defs>
      <rect width="320" height="320" fill="url(#grid)"/><circle cx="160" cy="160" r="116" fill="#263764" stroke="#80a1e9"/>
      <g fill="none" stroke="#8da6db"><path d="M160 37v246M37 160h246M75 75l170 170M245 75 75 245"/><circle cx="160" cy="160" r="99"/></g>
      <path d="m160 75 80 45v80l-80 45-80-45v-80Z" fill="#5e74ba"/><path d="m160 75 80 45-80 45-80-45Z" fill="url(#metal)"/><path d="M160 165v80l80-45v-80Z" fill="#354c88"/><path d="m160 101 34 19-34 19-34-19Z" fill="#1f2b54" stroke="#cfe7ff" stroke-width="2"/>
      <path d="M100 146v43l42 24m35 3 42-24v-37" fill="none" stroke="#c2e0ff" stroke-width="2"/><g fill="#b9f9eb"><circle cx="160" cy="38" r="5"/><circle cx="282" cy="160" r="5"/><circle cx="39" cy="160" r="3"/><circle cx="100" cy="146" r="4"/><circle cx="219" cy="155" r="4"/></g>`, 320, 320),
    designer: cover("#e0d9c7", `
      <defs><pattern id="paper" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="#4c3c2b" opacity=".4"/></pattern></defs>
      <rect x="20" y="20" width="280" height="280" fill="#eee8d8" stroke="#3b433d"/><path d="M20 90h280M20 230h280M90 20v280M230 20v280" stroke="#4d594e" opacity=".7"/>
      <circle cx="159" cy="160" r="112" fill="#bd4e36"/><path d="M159 48A112 112 0 0 1 271 160H159Z" fill="#273d36"/>
      <path d="M51 225c26-34 72-38 79-63-24-29-17-79 13-91 43-17 75 14 70 47-2 12-10 19 2 30l11 11-17 5-6 24-34 1-5 29 69 23 20 30H55Z" fill="#202a28"/>
      <path d="M149 143c-8-7-14 2-8 12l13 7m12 56-28 22 21 30m13-136 24-5m-3 7h7" fill="none" stroke="#cfb894" stroke-width="3"/>
      <rect width="320" height="320" fill="url(#paper)" opacity=".5"/>`, 320, 320),
    creator: cover("#291b54", `
      <defs><linearGradient id="glow" x2="1" y2="1"><stop stop-color="#ffceb3"/><stop offset=".5" stop-color="#ef77a6"/><stop offset="1" stop-color="#7468ed"/></linearGradient></defs>
      <path d="M0 243C91 58 132 280 320 70v250H0Z" fill="#6b51bc"/><circle cx="160" cy="153" r="103" fill="url(#glow)"/>
      <path d="M64 293c2-43 22-66 60-73l13-26-1-33-20-40 18-36 56-10 37 28 5 38-22 39-4 36c39 7 64 35 67 77Z" fill="#292344"/>
      <path d="M135 140c0-35 16-53 51-46 26 5 39 28 36 52l-16 42-27 20-33-16-13-23Z" fill="#ffc392"/>
      <path d="M128 164c-26-24-30-59-8-79 26-24 83-23 110 13 21 28 10 78-4 97l-27 8 12-34 4-40c-34 13-54 1-67-10l-8 33-1 24Z" fill="#352446"/>
      <path d="M148 146q13-7 25 0m19 0q11-7 20 0m-34 35q9 7 18-2" fill="none" stroke="#653847" stroke-width="3"/><path d="m121 223 47 34 41-39 24 7 22 68H83l16-55Z" fill="#db566f"/>
      <path d="M52 91v25m-13-13h26m195 112v24m-12-12h24m-9-154v31m-15-16h30" stroke="#ffe5ba" stroke-width="2"/>`, 320, 320),
    studio: cover("#f4da6f", `
      <defs><pattern id="weave" width="13" height="13" patternUnits="userSpaceOnUse"><path d="M0 13 13 0" stroke="#574017" opacity=".15"/></pattern></defs>
      <path d="M0 0h320v320H0z" fill="url(#weave)"/><circle cx="160" cy="160" r="121" fill="#222b27"/><circle cx="160" cy="160" r="104" fill="none" stroke="#f8e6ab" stroke-dasharray="2 5"/>
      <path d="m160 73 87 87-87 87-87-87Z" fill="#df6e4a"/><path d="m160 73 46 87-46 87-46-87Z" fill="#f4d982"/><path d="m73 160 87-38 87 38-87 38Z" fill="#8da88f"/>
      <path d="m160 105 17 38 38 17-38 17-17 38-17-38-38-17 38-17Z" fill="#222b27"/><circle cx="160" cy="160" r="9" fill="#fef1be"/>
      <path d="M160 24v29m0 214v29M24 160h29m214 0h29" stroke="#343931"/>`, 320, 320),
  };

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
    "field-notes": cover("#272152", `
      <defs><linearGradient id="sky" y2="1"><stop stop-color="#b38cf5"/><stop offset="1" stop-color="#f6aac4"/></linearGradient><pattern id="dot" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#fff" opacity=".35"/></pattern></defs>
      <rect width="960" height="540" fill="url(#dot)"/><path d="M556 0h404v540H619L468 379Z" fill="url(#sky)"/>
      <path d="M515 477c88-168 172-285 445-269v332H542Z" fill="#624cab"/><path d="M555 540 960 255m-340 285 340-219m-205 219 205-157" stroke="#dfa7ec" opacity=".5"/>
      <circle cx="733" cy="181" r="95" fill="#f9ca9d"/><path d="m744 94-88 87h67l-13 87 99-109h-63l13-65Z" fill="#7044ab"/>
      <g font-family="sans-serif" fill="#f7e8ff"><text x="77" y="116" font-size="17" letter-spacing="5">FIELD NOTES / VOL. 12</text><text x="72" y="236" font-size="90" font-weight="800">Tiny tools.</text><text x="72" y="327" font-size="87" font-weight="800">Real work.</text><text x="78" y="445" font-size="18" letter-spacing="2">A PRACTICAL AI NEWSLETTER</text></g>`),
    "prompt-cards": cover("#eac69a", `
      <defs><filter id="shadow"><feDropShadow dx="5" dy="15" stdDeviation="14" flood-color="#6c3f40" flood-opacity=".36"/></filter><pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M0 0h42v42" fill="none" stroke="#754850" opacity=".2"/></pattern></defs>
      <rect width="960" height="540" fill="url(#grid)"/>
      <g transform="translate(229 83) rotate(-13 130 172)" filter="url(#shadow)"><rect width="270" height="373" rx="20" fill="#243c3f"/><circle cx="135" cy="195" r="88" fill="none" stroke="#eaaa7a"/><circle cx="135" cy="195" r="68" fill="none" stroke="#eaaa7a"/><path d="M47 195h176m-88-88v176" stroke="#eaaa7a"/><text x="24" y="46" fill="#f4e0a9" font-family="monospace" font-size="23">01 / FRAME</text></g>
      <g transform="translate(467 76) rotate(11 130 178)" filter="url(#shadow)"><rect width="270" height="373" rx="20" fill="#eee6cf"/><path d="M24 74h222v225H24z" fill="#c55145"/><path d="M44 272V107h182v165zM62 237h146m-126-45h106m-77-44h48" fill="none" stroke="#f9dfbb" stroke-width="3"/><circle cx="135" cy="191" r="62" fill="none" stroke="#f9dfbb"/><text x="24" y="47" fill="#4e3435" font-family="monospace" font-size="23">02 / CRITIQUE</text><text x="24" y="339" fill="#4e3435" font-family="monospace" font-size="17">PROMPT DECK</text></g>`),
    "workflow-live": cover("#182d30", `
      <defs><linearGradient id="screen" x2="1" y2="1"><stop stop-color="#172c33"/><stop offset="1" stop-color="#0c191f"/></linearGradient><pattern id="floor" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M0 0h34v34" fill="none" stroke="#799e96" opacity=".18"/></pattern></defs>
      <rect width="960" height="540" fill="url(#floor)"/><rect x="92" y="68" width="776" height="404" rx="11" fill="#bd8359"/><rect x="108" y="84" width="744" height="372" rx="5" fill="url(#screen)"/>
      <g fill="#d9eee1" font-family="monospace"><text x="139" y="134" font-size="19">WORKFLOW LIVE / SESSION 04</text><text x="157" y="238" font-size="22">READ</text><text x="401" y="238" font-size="22">REVIEW</text><text x="663" y="238" font-size="22">RELEASE</text><text x="139" y="408" font-size="15">STREAMING · OPEN CAPTIONS</text></g>
      <g stroke="#8bd6bb" fill="none"><rect x="139" y="191" width="153" height="85" rx="8"/><rect x="382" y="191" width="172" height="85" rx="8"/><rect x="645" y="191" width="177" height="85" rx="8"/><path d="M292 231h90m-15-7 15 7-15 7m187-7h91m-15-7 15 7-15 7M139 334h683"/></g><circle cx="807" cy="126" r="9" fill="#f58166"/><path d="M145 334h382" stroke="#f58166" stroke-width="5"/>`),
    "small-launch": cover("#dce8a7", `
      <defs><pattern id="lines" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 32 32 0" stroke="#496343" opacity=".13"/></pattern></defs>
      <rect width="960" height="540" fill="url(#lines)"/><circle cx="753" cy="298" r="170" fill="#edf2c9" stroke="#466452"/>
      <g transform="translate(95 105)"><path d="M0 0h490v320H0z" fill="#f6f3db" stroke="#354b3e"/><path d="M0 52h490M0 116h490m-158 0v204" stroke="#354b3e"/><text x="30" y="34" font-family="monospace" font-size="19" fill="#344942">SMALL LAUNCH / WORKBOOK</text><text x="30" y="95" font-family="Georgia" font-size="33" fill="#344942">From idea to first order.</text><g fill="none" stroke="#577665" stroke-width="2"><path d="M35 159h23v23H35zm0 49h23v23H35zm0 49h23v23H35zM72 170h195M72 219h148M72 269h173m95-87 28 26 59-55m-85 117h83"/></g></g>
      <path d="m672 346 142-172 33 188-62-33-37 48-8-62Z" fill="#eb765c" stroke="#552e35" stroke-width="2"/><path d="m740 315 74-141-29 155" fill="none" stroke="#552e35" stroke-width="2"/>`),
    "frameflow": cover("#202723", `
      <defs><pattern id="dot" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#c0c1a3" opacity=".3"/></pattern><linearGradient id="film" x2="1" y2="1"><stop stop-color="#e2a45e"/><stop offset="1" stop-color="#632d3f"/></linearGradient></defs>
      <rect width="960" height="540" fill="url(#dot)"/><rect x="90" y="61" width="780" height="418" rx="16" fill="#121714" stroke="#889485"/>
      <path d="M91 113h778M289 114v364" stroke="#535e56"/><path d="M118 143h145v42H118zM118 206h145v42H118zM118 269h145v42H118z" fill="#2a3732"/>
      <rect x="318" y="141" width="523" height="224" rx="9" fill="url(#film)"/><circle cx="694" cy="222" r="45" fill="#fcd08a"/><path d="M318 332 436 255l117 52 85-34 74 28 50-39 79 43v60H318Z" fill="#4f3038"/><path d="m318 351 142-54 109 42 114-55 158 57v24H318Z" fill="#242829"/>
      <path d="M318 398h511m-511 27h511m-511 25h511" stroke="#52574d"/><path d="M321 398h168m12 0h79m6 0h217M345 425h160m20 0h241" stroke="#bba274" stroke-width="8"/><path d="M619 384v79" stroke="#faad78" stroke-width="2"/>
      <text x="119" y="93" font-family="monospace" font-size="19" fill="#e4e9cc">FRAMEFLOW / EDIT DAILIES</text>`),
    "paper-bridge": cover("#abc0d7", `
      <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#cfdfef"/><stop offset="1" stop-color="#718aab"/></linearGradient><filter id="s"><feDropShadow dx="1" dy="12" stdDeviation="15" flood-color="#333c58" flood-opacity=".35"/></filter></defs>
      <rect width="960" height="540" fill="url(#g)"/><circle cx="732" cy="297" r="187" fill="none" stroke="#dfedf9"/><circle cx="732" cy="297" r="157" fill="none" stroke="#dfedf9"/>
      <g transform="translate(158 89) rotate(-8 200 180)" filter="url(#s)"><path d="M0 0h306l66 66v276H0Z" fill="#f3eddf"/><path d="M306 0v66h66" fill="#d8c9b1"/><path d="M35 91h258m-258 37h194m-194 62h273m-273 32h273m-273 32h235m-235 32h159" stroke="#738396" stroke-width="4"/><path d="M33 171h277v99H33z" fill="none" stroke="#e38264" stroke-width="2"/><text x="35" y="62" font-family="monospace" font-size="23" fill="#35465f">SOURCE RECORD</text></g>
      <g transform="translate(562 177) rotate(8 128 110)" filter="url(#s)"><rect width="263" height="231" rx="13" fill="#273957"/><path d="M22 56h219m-219 40h219m-219 40h219m-219 40h219m-80-120v120" stroke="#8daace" fill="none"/><path d="m180 118 9 9 19-20m-28 52 9 9 19-20" stroke="#f1ab7a" stroke-width="3" fill="none"/><text x="25" y="37" font-family="monospace" font-size="17" fill="#e1eaf7">VERIFIED FIELDS</text></g>`),
    "lobby-light": cover("#392740", `
      <defs><linearGradient id="hall" x2="0" y2="1"><stop stop-color="#251d3c"/><stop offset="1" stop-color="#814e59"/></linearGradient><radialGradient id="flare"><stop stop-color="#ffd383"/><stop offset="1" stop-color="#ffd383" stop-opacity="0"/></radialGradient></defs>
      <rect width="960" height="540" fill="url(#hall)"/><ellipse cx="496" cy="293" rx="380" ry="223" fill="url(#flare)" opacity=".65"/>
      <path d="M0 0 394 182v154L0 540Zm960 0L566 182v154l394 204Z" fill="#2a243d"/><g fill="none" stroke="#a16d74" opacity=".62"><path d="M0 97 394 220M0 240l394 26M0 419l394-111M960 97 566 220m394 20-394 26m394 153L566 308M158 540l290-212m359 212L514 327m-264 98h462M145 500h670"/></g>
      <path d="M392 180h176v158H392z" fill="#f7af72"/><path d="m410 306 52-85 41 58 25-28 26 56Z" fill="#a75462"/><circle cx="522" cy="224" r="20" fill="#ffe2ac"/>
      <g fill="#211e33"><path d="M344 540v-103q8-31 42-21 16 7 18 25v99m134 0v-117q11-27 36-21 20 7 24 30v108"/><circle cx="375" cy="392" r="27"/><circle cx="568" cy="377" r="24"/></g>`),
    "handoff-grid": cover("#d8e3cb", `
      <defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 0h28v28" fill="none" stroke="#537257" opacity=".24"/></pattern></defs>
      <rect width="960" height="540" fill="url(#grid)"/><rect x="83" y="72" width="794" height="396" rx="15" fill="#eaf0d9" stroke="#416354"/><path d="M83 137h794m-542 0v331m270-331v331" stroke="#74937e"/>
      <g font-family="monospace" fill="#284d43"><text x="113" y="112" font-size="22">HANDOFF GRID / DELIVERY BOARD</text><text x="113" y="176" font-size="17">IN PRODUCTION</text><text x="365" y="176" font-size="17">IN REVIEW</text><text x="635" y="176" font-size="17">APPROVED</text></g>
      <g fill="#fbf5e4" stroke="#789783"><rect x="112" y="198" width="194" height="93" rx="9"/><rect x="112" y="308" width="194" height="97" rx="9"/><rect x="365" y="198" width="207" height="93" rx="9"/><rect x="635" y="198" width="210" height="93" rx="9"/><rect x="635" y="308" width="210" height="97" rx="9"/></g>
      <path d="M130 223h108m-108 110h135m118-110h138m130 0h137m-137 110h137" stroke="#48695b" stroke-width="5"/><path d="M131 259h60m-60 110h49m203-110h66m203 0h66m-66 110h66" stroke="#acb89a" stroke-width="9"/><path d="m797 254 8 8 17-16m-25 118 8 8 17-16" stroke="#4d8b70" stroke-width="3" fill="none"/>`),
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
      id: "director", labelZh: "AI 视觉导演", labelEn: "AI Visual Director", recommendedTheme: "cinema-reel",
      data: {
        theme: "cinema-reel", defaultLang: "zh", accentColor: "#d5b88e", avatarDataUrl: portraits.director, availableForWork: true,
        availabilityText: pair("开放品牌短片与影像装置合作", "Available for films and installations"),
        name: pair("林映川", "Adrian Lin"),
        role: pair("AI 视觉导演 / 互动影像导演", "AI visual director / interactive film director"),
        tagline: pair("在实拍与生成之间，找到故事的画面。", "Finding the image between live action and generative film."),
        bio: pair("从广告片现场进入生成影像。负责概念、导演与后期交付，常与美术、摄影及互动工程团队一起，把视觉原型推进到可以放映的成片。", "I came to generative filmmaking through commercial sets. I lead concept, direction and post, working with production designers, cinematographers and creative engineers to take visual prototypes to the screen."),
        location: pair("上海 · 可远程合作", "Shanghai · Working globally"),
        metrics: [metric("17", "执导及联合执导", "Films directed or co-directed"), metric("6", "互动及沉浸式项目", "Interactive installations"), metric("4K", "品牌影片交付", "Commercial film delivery"), metric("21", "最长展厅运行天数", "Longest installation run (days)")],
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
      id: "engineer", labelZh: "全栈系统工程师", labelEn: "Full-stack Systems Engineer", recommendedTheme: "macos-desktop",
      data: {
        theme: "macos-desktop", defaultLang: "en", accentColor: "#3655c7", avatarDataUrl: portraits.engineer, availableForWork: true,
        availabilityText: pair("开放全栈与独立产品合作", "Available for product engineering work"),
        name: pair("陈昱", "Evan Chen"),
        role: pair("全栈系统工程师 / AI 工具架构师", "Full-stack systems engineer / AI tooling architect"),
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
      id: "designer", labelZh: "跨境产品设计师", labelEn: "Cross-border Product Designer", recommendedTheme: "gallery-horizon",
      data: {
        theme: "gallery-horizon", defaultLang: "zh", accentColor: "#943c2e", avatarDataUrl: portraits.designer, availableForWork: true,
        availabilityText: pair("考虑产品设计岗位与研究合作", "Open to product design roles and research"),
        name: pair("周而雅", "Mira Zhou"),
        role: pair("跨境产品设计师 / 品牌交互体验负责人", "Cross-border product designer / brand experience lead"),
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
          roleAt("2024–", "经纬跨境", "Meridian Commerce", "产品设计与品牌体验负责人", "Product design & brand experience lead", "负责国际结账、运营管理端体验与跨市场品牌交互规范。", "Lead international checkout UX, commerce operations design and brand interaction guidelines across markets."),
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
    {
      id: "creator", labelZh: "科技自媒体主理人", labelEn: "Independent Tech Creator", recommendedTheme: "link-bio",
      data: {
        theme: "link-bio", defaultLang: "zh", accentColor: "#7045c9", avatarDataUrl: portraits.creator, availableForWork: true,
        availabilityText: pair("开放内容合作与工作坊邀约", "Open to collaborations and workshops"),
        name: pair("许小满", "Nina Xu"),
        role: pair("科技自媒体主理人 / 独立数字产品作者", "Tech creator / independent digital product maker"),
        tagline: pair("每周拆解一个可以马上动手的 AI 工作流。", "One practical AI workflow you can try each week."),
        bio: pair("写《工具田野》，做可复制的模板和直播实操。每次从一个具体任务出发，给出素材、步骤和失败时能用的替代方案。", "I write Field Notes, make reusable templates and run live workshops. Each piece starts with a specific task and includes the inputs, steps and a fallback you can use."),
        location: pair("广州 · 可远程", "Guangzhou · Remote"),
        metrics: [metric("12.8k", "简报订阅", "Newsletter subscribers"), metric("36", "公开工作流", "Public walkthroughs"), metric("14", "实操工作坊", "Hands-on workshops")],
        projects: [
          project("field-notes", "2026", pair("订阅简报", "Newsletter"), pair("《工具田野》", "Field Notes"),
            pair("一份帮独立创作者省下重复劳动的每周简报。", "A weekly newsletter that helps independent creators reclaim time from repetitive tasks."),
            pair("每期以一次实际测试为主，附输入素材、完整的操作步骤和复用成本。将读者反馈归档到下一期的测试清单。", "Each issue starts with a hands-on test and includes source material, every step and the cost of repeating it. Reader feedback feeds the next testing backlog."),
            pair("发布 36 期，形成可检索的案例索引。", "Published 36 issues and built a searchable case index."),
            ["Writing", "Workflow Testing", "Newsletter"], "", "linear-gradient(135deg,#272152,#a987ed,#f6aac4)"),
          project("prompt-cards", "2026", pair("数字产品", "Digital products"), pair("提示词练习卡", "Prompt Deck"),
            pair("一套训练创意拆题、图像描述与迭代判断的双语卡片。", "Bilingual cards for framing a creative brief, describing images and reviewing iterations."),
            pair("每张卡含任务、输入范例、相应提示和追问。把同一任务拆成目标、约束、样例三个层级，让读者能复用到自己的素材。", "Each card contains a task, an example input, a prompt and a follow-up. Goals, constraints and examples are separated so readers can adapt them to their own material."),
            pair("交付可打印卡片、可编辑文档和五套练习样例。", "Delivered printable cards, editable documents and five practice sets."),
            ["Learning Design", "Templates", "Bilingual Copy"], "", "linear-gradient(135deg,#eac69a,#c55145)"),
          project("workflow-live", "2025", pair("直播教学", "Live education"), pair("工作流开麦", "Workflow Live"),
            pair("从空白工程跑到可交付文件的线上实操直播。", "Live sessions that start from a blank project and end with a file you can hand over."),
            pair("课前发练习包，直播中实跑两条典型路径并解释故障恢复。课后整理时间戳、字幕与可继续试验的作业。", "A starter pack goes out before each session. The live walkthrough runs two common paths and explains recovery steps. Follow-up materials include timestamps, captions and exercises."),
            pair("完成 14 场直播与 14 份配套资料。", "Completed 14 live sessions and their accompanying files."),
            ["Live Production", "Captions", "Facilitation"], "", "linear-gradient(135deg,#182d30,#496e65,#c08356)"),
          project("small-launch", "2025", pair("数字产品", "Digital products"), pair("小步发布手册", "Small Launch"),
            pair("帮助第一次做数字产品的人走完定价、交付与反馈。", "A practical workbook for pricing, delivering and gathering feedback on a first digital product."),
            pair("将上架准备拆成目录验证、样品测试、支付回读和售后检查。每步附一个可填写表格和一条完成判定。", "The launch is broken into offer validation, sample testing, payment confirmation and after-sales checks. Each step includes a worksheet and a completion criterion."),
            pair("发布可填写 PDF、文档模板和上架检查表。", "Released a fillable PDF, editable templates and a launch checklist."),
            ["Product Writing", "Education", "Publishing"], "", "linear-gradient(135deg,#dce8a7,#79a18d)"),
        ],
        experience: [
          roleAt("2024–", "工具田野", "Field Notes", "主理人", "Editor and creator", "负责选题、实测、视频与简报发布。", "Own research, testing, video production and editorial publishing."),
          roleAt("2022–2024", "云雀课堂", "Lark Workshop", "内容制作人", "Content producer", "设计创意技术系列课与直播实操。", "Designed creative technology courses and live workshops."),
          roleAt("2019–2022", "慢屏媒体", "Slow Screen Media", "编辑", "Editor", "制作应用评测和创作者访谈。", "Produced software reviews and creator interviews."),
        ],
        education: [study("2015–2019", "暨南大学", "Jinan University", "新闻传播学学士", "BA, Journalism and Communication")],
        skills: [
          skill("内容制作", "Publishing", ["Editorial", "DaVinci Resolve", "OBS"]),
          skill("数字产品", "Digital products", ["Notion", "Figma", "Gumroad"]),
          skill("课程与社群", "Learning & community", ["Workshop Design", "User Interviews", "Documentation"]),
        ],
        contact: { email: "hello@ninaxu.example", wechat: "ninaxu-demo", github: "https://example.com/nina/tools", xiaohongshu: "https://example.com/nina/notes", linkedin: "https://example.com/nina/profile", website: "https://example.com/nina" },
        footerNote: pair("人物、项目及联系方式均为示范。", "Sample profile with fictional projects and contact information."),
        watermarkEnabled: false,
      },
    },
    {
      id: "studio", labelZh: "独立创意工程工作室", labelEn: "Independent Creative Engineering Studio", recommendedTheme: "saas-launch",
      data: {
        theme: "saas-launch", defaultLang: "zh", accentColor: "#34765b", avatarDataUrl: portraits.studio, availableForWork: true,
        availabilityText: pair("接受 AI 工具、品牌网站与互动体验委托", "Taking on AI tools, brand sites and interactive experiences"),
        name: pair("峦点工作室", "Ridgepoint Studio"),
        role: pair("独立 AI 创意工程工作室", "Independent AI and creative engineering studio"),
        tagline: pair("把难以演示的创意，做成可以交付的产品。", "We turn ideas that are hard to demo into products you can ship."),
        bio: pair("我们是一支结合产品设计、全栈工程与现场影像的跨职能团队。从可交互试验到源码、部署和培训，用明确的交付检查贯穿整个合作。", "We combine product design, full-stack engineering and installation work. Clear acceptance criteria guide each engagement, from a working experiment to source, deployment and training."),
        location: pair("上海 / 成都 · 远程优先", "Shanghai / Chengdu · Remote first"),
        metrics: [metric("14", "上线交付", "Shipped projects"), metric("5", "长期合作团队", "Returning teams"), metric("2–6", "典型交付周数", "Typical delivery (weeks)")],
        projects: [
          project("frameflow", "2026", pair("影像工具", "Film tooling"), pair("Frameflow 审片台", "Frameflow Review"),
            pair("面向短片制作团队的素材、时间线与批注管理工具。", "A workspace for footage, timelines and review notes on short-form film."),
            pair("让每条批注绑定到文件版本、镜头和时间位置。项目导出时附媒体清单和审片记录，以便交给制片或后期继续。", "Every note is tied to a file version, shot and time position. Exports include the media manifest and review history for the producer or post team."),
            pair("两支制作团队在三个项目中完成审片与版本交接。", "Two production teams piloted review and version handoff across three projects."),
            ["Media Tooling", "TypeScript", "Offline Exports"], "", "linear-gradient(135deg,#202723,#633b41,#d19c68)"),
          project("paper-bridge", "2026", pair("AI 自动化", "AI automation"), pair("Paper Bridge", "Paper Bridge"),
            pair("把供应商 PDF 转成可追溯、可人工确认的报价记录。", "Turns supplier PDFs into traceable quote records ready for human confirmation."),
            pair("输出字段带页码定位和置信信息。复核界面保留对照原稿，导入与导出支持断点续作。", "Extracted fields carry page references and confidence. Reviewers see the source side by side, and both import and export can resume after interruptions."),
            pair("完成三个模板族的实样测试与交接培训。", "Tested samples from three template families and trained the handoff team."),
            ["Document AI", "Review UX", "Data Pipelines"], "", "linear-gradient(135deg,#abc0d7,#526e91)"),
          project("lobby-light", "2025", pair("现场体验", "Installation"), pair("大厅的光", "Lobby Light"),
            pair("为共享空间设计一段随过往人流缓慢变化的投影。", "A projection for a shared space that slowly responds to passing visitors."),
            pair("现场采集区域人数，不记录身份。依据白天与夜间亮度做两套色调，并加入设备断电后的自动恢复。", "On-site sensing counts occupancy without recording identities. We graded separate day and night looks and added automatic recovery after power interruptions."),
            pair("交付可本地运行的放映程序、维护手册和两组视觉主题。", "Delivered a locally running player, a maintenance manual and two visual themes."),
            ["Projection", "TouchDesigner", "Installation"], "", "linear-gradient(135deg,#392740,#986167,#dfab71)"),
          project("handoff-grid", "2025", pair("业务系统", "Internal tools"), pair("交付看板", "Handoff Grid"),
            pair("为创意外包团队串联需求确认、样稿、审批与最终交付。", "Connects briefs, proofs, approval and final delivery for creative vendors."),
            pair("把确认记录按客户、项目与版本绑定。交付包从已批准资源生成，并附来源和授权说明。", "Approval records are attached to a client, project and version. Delivery packages are assembled from approved assets with provenance and license notes."),
            pair("覆盖五种订单类型，交付可按版本回查。", "Covered five order types and enabled versioned delivery lookup."),
            ["Service Design", "Workflow Automation", "Audit Trails"], "", "linear-gradient(135deg,#d8e3cb,#6b9783)"),
        ],
        experience: [
          roleAt("2024–", "峦点工作室", "Ridgepoint Studio", "联合创办 / 项目交付", "Founding team / delivery", "为客户交付创意工具、业务系统与现场体验。", "Ship creative tooling, business systems and installations for clients."),
          roleAt("2021–2024", "双向制作", "Duplex Production", "创意技术团队", "Creative technology team", "负责展览交互、影像工具和现场实施。", "Built exhibition interaction, film tooling and on-site systems."),
          roleAt("2019–2021", "折枝设计", "Foldline Design", "产品工程团队", "Product engineering team", "设计并实现运营平台与视觉原型。", "Designed and implemented operations platforms and visual prototypes."),
        ],
        education: [study("2015–2019", "工作室联合创办人教育背景", "Founders’ academic background", "数字媒体艺术 / 软件工程", "Digital Media Arts / Software Engineering")],
        skills: [
          skill("AI 工具与自动化", "AI tooling and automation", ["Python", "Computer Vision", "Workflow Design"]),
          skill("产品与网站", "Products and websites", ["TypeScript", "React", "Figma"]),
          skill("影像与互动", "Film and interaction", ["TouchDesigner", "Canvas", "Projection Mapping"]),
        ],
        contact: { email: "work@ridgepoint.example", wechat: "ridgepoint-demo", github: "https://example.com/ridgepoint/code", xiaohongshu: "https://example.com/ridgepoint/notes", linkedin: "https://example.com/ridgepoint/profile", website: "https://example.com/ridgepoint" },
        footerNote: pair("工作室、项目与联系方式均为示范。", "Sample studio with fictional projects and contact information."),
        watermarkEnabled: false,
      },
    },
  ];

  if (root) root.CINEFOLIO_PRESETS = presets;
  if (typeof module !== "undefined" && module.exports) module.exports = presets;
})(typeof window !== "undefined" ? window : null);
