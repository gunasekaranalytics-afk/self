// Software, AI, ERP and finance drawings.
const FIG = (() => {
  const { sin, cos, PI, exp } = Math, f = n => n.toFixed(1);
  const S = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const T = 'font-family="STIX Two Text,Cambria,Georgia,serif" font-style="italic" fill="currentColor" font-size="15"';
  const svg = (box, body, extra = '') => `<svg viewBox="${box}" ${extra}>${body}</svg>`;
  const run = (path, dur, r = 4.5) => `<circle r="${r}" fill="#f2604a"><animateMotion dur="${dur}s" repeatCount="indefinite" path="${path}" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></circle>`;

  // Research page only
  // Perovskite unit cell. Corners, edge midpoints and the centre are turned in page.js.
  const crystal = () => svg('-64 -64 128 128', `<path ${S} stroke-width="1.8"/><g></g>`, 'data-crystal');
  // Current against voltage, the basic measurement of a solar cell
  const jv = 'M14 26C62 26 82 27 93 45S103 78 104 92';
  const cell = () => svg('0 0 130 112', `<path ${S} d="M14 8V96H122"/><path ${S} stroke-width="3" d="${jv}"/>${run(jv, 7)}<text ${T} x="0" y="12">J</text><text ${T} x="116" y="111">V</text>`);
  // Impedance: a semicircle and a tail
  const nq = 'M20 88A30 30 0 0 1 80 88A24 24 0 0 1 112 66';
  const impedance = () => svg('0 0 140 112', `<path ${S} d="M14 8V94H132"/><path ${S} stroke-width="3" d="${nq}"/>${run(nq, 8)}<text ${T} x="20" y="14">−Z″</text><text ${T} x="122" y="111">Z′</text>`);
  // Triazine: three nitrogens around a ring
  const triazine = () => {
    const p = (r, i) => [r * cos(PI / 3 * i - PI / 2), r * sin(PI / 3 * i - PI / 2)], cut = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    let d = '', t = '';
    for (let i = 0; i < 6; i++) {
      let a = p(32, i), b = p(32, i + 1); if (i % 2) a = cut(a, b, .28); else b = cut(b, a, .28);
      d += `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;
      if (i % 2 === 0) { const c = cut(p(25, i), p(25, i + 1), .12), e = cut(p(25, i + 1), p(25, i), .34); d += `M${f(c[0])} ${f(c[1])}L${f(e[0])} ${f(e[1])}`; const o = p(56, i), q = p(32, i); d += `M${f(q[0])} ${f(q[1])}L${f(o[0])} ${f(o[1])}`; }
      else { const n = p(32, i); t += `<text x="${f(n[0])}" y="${f(n[1] + 5.5)}" text-anchor="middle" font-size="16" font-weight="700" fill="#cf3d29" font-family="Albert Sans,Arial,sans-serif">N</text>`; }
    }
    return svg('-62 -62 124 106', `<path ${S} d="${d}"/>${t}`);
  };
  // A chain of thiophene rings, the backbone of many conjugated polymers
  const polymer = (n = 4) => {
    let d = '', t = ''; const r = 17, gap = 47;
    for (let i = 0; i < n; i++) {
      const up = i % 2 ? 1 : -1, cx = 26 + i * gap, v = [-90, -18, 54, 126, 198].map(a => [cx + r * cos(a * PI / 180), 40 - up * r * sin(a * PI / 180) * 1]);
      const m = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], L = (a, b) => `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`;
      d += L(m(v[0], v[1], .3), v[1]) + L(v[1], v[2]) + L(v[2], v[3]) + L(v[3], v[4]) + L(v[4], m(v[0], v[4], .3));
      const c = [cx, 40]; d += L(m(v[1], c, .24), m(v[2], c, .24)) + L(m(v[3], c, .24), m(v[4], c, .24));
      if (i < n - 1) d += `M${f(v[1][0])} ${f(v[1][1])}L${f(v[4][0] + gap)} ${f(80 - v[4][1])}`;
      t += `<text x="${cx}" y="${f(v[0][1] + 5)}" text-anchor="middle" font-size="14" font-weight="700" fill="#cf3d29" font-family="Albert Sans,Arial,sans-serif">S</text>`;
    }
    return svg(`0 8 ${gap * n + 5} 64`, `<path ${S} d="${d}"/>${t}`);
  };
  // Wave packet, redrawn each frame in page.js
  const wave = () => svg('0 0 200 90', `<path ${S} stroke-width="1.5" d="M4 45H196" opacity=".5"/><path ${S} stroke-width="2.6" data-wave/>`);
  const wavePath = t => { let d = ''; for (let x = 4; x <= 196; x += 1.5) { const u = (x - 100) / 42; d += (d ? 'L' : 'M') + x + ' ' + f(45 - 36 * exp(-u * u) * cos((x - 100) * .23 - t * 2.2)); } return d; };
  // Droplet on a film: the contact angle
  const droplet = () => svg('0 0 130 84', `<path ${S} d="M6 68H124"/><path ${S} stroke-width="3" d="M34 68A33 33 0 1 1 88 68"/><path ${S} stroke-width="1.8" d="M34 68 14 40M56 68A22 22 0 0 0 22 50" stroke-dasharray="4 5"/><text ${T} x="37" y="52">θ</text>`);
  // Energy levels: a charge steps down through the layers
  const levels = () => {
    const L = [[10, 24], [54, 38], [98, 52], [142, 68]], hop = L.map(([x, y], i) => `${i ? 'L' : 'M'}${x + 2} ${y - 7}L${x + 34} ${y - 7}`).join('');
    return svg('0 0 190 150', `<path ${S} stroke-width="3.4" d="${L.map(([x, y]) => `M${x} ${y}h36`).join('')}"/><path ${S} stroke-width="3.4" stroke="#cf3d29" d="${L.map(([x, y], i) => `M${x} ${y + 62 - i * 5}h36`).join('')}"/><circle r="6" fill="#f2604a"><animateMotion dur="5s" repeatCount="indefinite" path="${hop}"/></circle><text ${T} x="146" y="58">e⁻</text><path ${S} stroke-width="1.6" opacity=".6" d="M180 12V140M180 12l-4 7M180 12l4 7"/>`);
  };
  // Light leaving a stack of thin films
  const oled = () => {
    const slab = (y, c) => `<path d="M30 ${y}L62 ${y - 20}H170L138 ${y}Z" fill="${c}" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`;
    return svg('0 0 200 160', slab(112, '#fff') + slab(98, '#a9c4f5') + slab(84, '#fff') + slab(70, '#c7b0d6') + [52, 78, 104, 130].map((x, i) => `<path d="M${x} 120v28" stroke="#3b62d6" stroke-width="3.4" stroke-linecap="round"><animate attributeName="opacity" values=".25;1;.25" dur="2.4s" begin="${i * .3}s" repeatCount="indefinite"/></path>`).join('') + `<text ${T} x="146" y="146">hν</text>`);
  };
  // Small pictures for the career path
  const code = () => svg('0 0 120 90', `<rect x="10" y="8" width="100" height="72" rx="6" fill="#fff" stroke="currentColor" stroke-width="2.6"/><path ${S} d="M10 24H110M26 40l-8 8 8 8M44 40l8 8-8 8"/><path ${S} stroke="#cf3d29" stroke-width="4" d="M66 50l10 10 20-22"/>`);
  const invoice = () => svg('0 0 120 90', `<path d="M34 4H76L92 20V86H34Z" fill="#fff" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path ${S} d="M76 4V20H92M44 32H80M44 44H72M44 56H66"/><circle cx="80" cy="68" r="9" fill="#f2604a"/>`);
  const net = () => { const A = [[16, 45 - 28], [16, 45], [16, 45 + 28]], B = [[60, 12], [60, 34], [60, 56], [60, 78]], C = [[104, 32], [104, 58]]; let d = ''; for (const [p, q] of [[A, B], [B, C]]) p.forEach(a => q.forEach(b => d += `M${a}L${b}`)); return svg('0 0 120 90', `<path ${S} stroke-width="1.2" opacity=".6" d="${d}"/>` + [...A, ...B, ...C].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7" fill="${i > 6 ? '#f2604a' : '#fff'}" stroke="currentColor" stroke-width="2.4"/>`).join('')); };
  const team = () => svg('0 0 120 90', `<path ${S} d="M60 28V48M20 64V48H100V64M60 48V64"/><circle cx="60" cy="18" r="12" fill="#f2604a" stroke="currentColor" stroke-width="2.4"/>${[20, 60, 100].map(x => `<circle cx="${x}" cy="72" r="10" fill="#fff" stroke="currentColor" stroke-width="2.4"/>`).join('')}`);
  const sensor = () => svg('0 0 120 90', `<rect x="38" y="42" width="44" height="40" rx="5" fill="#fff" stroke="currentColor" stroke-width="2.6"/><circle cx="60" cy="62" r="8" fill="#f2604a"/>${[11, 20, 29].map((r, i) => `<path ${S} stroke="#cf3d29" d="M${60 - r} ${36 - i * 2}A${r} ${r} 0 0 1 ${60 + r} ${36 - i * 2}"><animate attributeName="opacity" values=".15;1;.15" dur="2.1s" begin="${i * .35}s" repeatCount="indefinite"/></path>`).join('')}`);
  // Finance and AI drawings for the main page
  const growth = () => { const p = 'M12 84C34 80 40 58 60 62S88 44 104 40S124 20 140 14'; return svg('0 0 150 104', `<path ${S} d="M8 6V96H146"/>${[[20, 22], [44, 30], [68, 40], [92, 52], [116, 66]].map(([x, h]) => `<rect x="${x}" y="${95 - h}" width="13" height="${h}" fill="#fff" stroke="currentColor" stroke-width="2"/>`).join('')}<path ${S} stroke="#cf3d29" stroke-width="3.2" d="${p}"/>${run(p, 7)}`); };
  const scan = () => svg('0 0 100 120', `<path d="M14 6H66L86 26V114H14Z" fill="#fff" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path ${S} d="M66 6V26H86M26 34H54M26 48H74M26 62H74M26 76H60"/><path ${S} stroke-width="3" d="M26 96H48M60 96H74"/><path stroke="#f2604a" stroke-width="4" stroke-linecap="round" d="M4 0H96"><animateTransform attributeName="transform" type="translate" values="0 16;0 106;0 16" keyTimes="0;.5;1" dur="5s" repeatCount="indefinite"/></path>`);
  const chat = () => svg('0 0 130 96', `<path d="M8 8H92V50H36L22 64V50H8Z" fill="#fff" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/><path ${S} d="M22 22H78M22 35H58"/><path d="M52 58H122V84H112V94L100 84H52Z" fill="#f2604a" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>${[72, 87, 102].map((x, i) => `<circle cx="${x}" cy="71" r="3.6" fill="#fff"><animate attributeName="opacity" values=".25;1;.25" dur="1.5s" begin="${i * .25}s" repeatCount="indefinite"/></circle>`).join('')}`);
  const ledger = () => svg('0 0 140 100', `<rect x="6" y="6" width="128" height="88" rx="5" fill="#fff" stroke="currentColor" stroke-width="2.6"/><path ${S} stroke-width="1.8" d="M6 28H134M70 6V94"/>${[0, 1, 2].map(i => `<path ${S} d="M18 ${43 + i * 17}h${34 - i * 7}M88 ${43 + i * 17}h${22 + i * 6}"><animate attributeName="opacity" values="1;.25;1" dur="4s" begin="${i * .6}s" repeatCount="indefinite"/></path>`).join('')}<path ${S} stroke="#cf3d29" stroke-width="3" d="M18 17h22M88 17h22"/>`);
  const chain = () => { const p = 'M16 30H62C84 30 84 66 106 66H160C182 66 182 30 204 30H244'; return svg('0 0 260 96', `<path ${S} d="${p}"/>${[[16, 30], [83, 48], [133, 66], [193, 48], [244, 30]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="10" fill="${i === 4 ? '#f2604a' : '#fff'}" stroke="currentColor" stroke-width="2.6"/>`).join('')}${run(p, 6, 5.5)}`); };
  const dash = () => svg('0 0 140 100', `<rect x="6" y="6" width="128" height="88" rx="5" fill="#fff" stroke="currentColor" stroke-width="2.6"/><circle cx="42" cy="48" r="22" fill="none" stroke="currentColor" stroke-width="9"/><path d="M42 26A22 22 0 0 1 62 57" fill="none" stroke="#f2604a" stroke-width="9"/><path ${S} stroke-width="6" d="M84 74V54M100 74V38M116 74V24"/>`);
  // Hero: a code window that types itself, an AI chip, and the ERP systems taking turns to sync
  const A = 'font-family="Albert Sans,Arial,sans-serif"';
  const editor = () => { const L = [['#cf3d29', 'enquiry', ' = inbox.read()'], ['#cf3d29', 'price', ' = tally.get(item)'], ['#cf3d29', 'quote', ' = agent.write(price)'], ['#8a4aa0', 'if unsure:', ' ask_a_person()']]; return svg('0 0 230 116', `<rect x="2" y="2" width="226" height="112" rx="7" fill="#fff" stroke="currentColor" stroke-width="2.4"/><path d="M2 22H228" stroke="currentColor" stroke-width="2.4"/>${['#f2604a', '#b98acb', '#6fb1a8'].map((c, i) => `<circle cx="${14 + i * 12}" cy="12" r="3.8" fill="${c}"/>`).join('')}${L.map(([c, a, b], i) => { const s = (.04 + i * .15).toFixed(2), e = (.16 + i * .15).toFixed(2); return `<clipPath id="ln${i}"><rect x="0" y="${26 + i * 21}" width="230" height="22"><animate attributeName="width" values="0;0;230;230;0" keyTimes="0;${s};${e};.96;1" dur="9s" repeatCount="indefinite"/></rect></clipPath><text clip-path="url(#ln${i})" x="13" y="${41 + i * 21}" font-family="Consolas,Menlo,monospace" font-size="14.5" fill="#271230"><tspan fill="${c}" font-weight="700">${a}</tspan>${b}</text>`; }).join('')}`); };
  const chip = () => { const N = [[16, 18], [16, 60], [16, 102], [124, 18], [124, 60], [124, 102]], P = N.map(([x, y]) => `M${x} ${y}H${x < 70 ? 32 : 108}L${x < 70 ? 44 : 96} ${60 + (y - 60) * .36}`); return svg('0 0 140 120', `<path ${S} d="${P.join('')}M58 34V20M70 34V20M82 34V20M58 86V100M70 86V100M82 86V100"/>${N.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="8" fill="${i % 2 ? '#f2604a' : '#fff'}" stroke="currentColor" stroke-width="2.4"/>`).join('')}${P.map((p, i) => `<circle r="4" fill="#cf3d29"><animateMotion dur="2.6s" begin="${-i * .55}s" repeatCount="indefinite" path="${p}" ${i > 2 ? 'keyPoints="1;0" keyTimes="0;1" calcMode="linear"' : ''}/></circle>`).join('')}<rect x="42" y="32" width="56" height="56" rx="9" fill="#42194f"/><text ${A} x="70" y="70" text-anchor="middle" font-size="28" font-weight="800" fill="#fff">AI</text>`); };
  const erp = () => svg('0 0 212 100', ['Oracle', 'Dynamics', 'Odoo', 'Tally'].map((n, i) => { const x = 3 + i % 2 * 106, y = 3 + (i >> 1) * 49; return `<rect x="${x}" y="${y}" width="100" height="43" rx="7" fill="#fff" stroke="currentColor" stroke-width="2.4"/><rect x="${x}" y="${y}" width="100" height="43" rx="7" fill="#f2604a" stroke="currentColor" stroke-width="2.4" opacity="0"><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.05;.2;.27;1" dur="8s" begin="${i * 2}s" repeatCount="indefinite"/></rect><text ${A} x="${x + 50}" y="${y + 27}" text-anchor="middle" font-size="17" font-weight="700" fill="#271230">${n}</text>`; }).join(''));
  // Agent loop: plan, use a tool, check, and a way out to a person
  const loop = () => { const L = (x, y, a, f = '#fff', t = '#271230') => `<rect x="${x - 58}" y="${y - 22}" width="116" height="44" rx="8" fill="${f}" stroke="#42194f" stroke-width="2.4"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Albert Sans,Arial,sans-serif" font-weight="700" font-size="17" fill="${t}">${a}</text>`, p = 'M80 40H280C310 40 310 130 280 130H80C50 130 50 40 80 40'; return svg('0 0 360 238', `<path fill="none" stroke="#42194f" stroke-width="2.6" d="${p}"/><path fill="none" stroke="#cf3d29" stroke-width="2.6" stroke-dasharray="3 7" stroke-linecap="round" d="M180 130V196"/><circle r="8" fill="#f2604a"><animateMotion dur="6s" repeatCount="indefinite" path="${p}"/></circle><circle r="6" fill="#cf3d29"><animateMotion dur="3s" repeatCount="indefinite" path="M180 152V180"/></circle>${L(100, 40, 'Plan')}${L(260, 40, 'Use a tool')}${L(180, 130, 'Check')}<rect x="82" y="194" width="196" height="42" rx="8" fill="#42194f"/><text x="180" y="221" text-anchor="middle" font-family="Albert Sans,Arial,sans-serif" font-weight="700" font-size="17" fill="#fff">Hand to a person</text>`); };
  return { growth, scan, chat, ledger, dash, loop, code, invoice, net, team, sensor, chain, editor, chip, erp, crystal, cell, impedance, triazine, polymer, wave, wavePath, levels, oled };
})();
