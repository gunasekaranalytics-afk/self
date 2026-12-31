// Used by the skills hub as well
const SKILLS = [
  ['Generative and agentic AI', ['LLMs', 'RAG', 'Agent orchestration', 'Tool calling', 'Human handoffs', 'LLM as judge', 'Prompt design']],
  ['Finance and ERP', ['Accounts payable', 'E-invoicing', 'VAT', 'General ledger', 'Time-weighted return', 'IRR', 'ERP integration']],
  ['Engineering', ['Python', 'SQL', 'R', 'C', 'REST APIs', 'CI/CD', 'MLOps', 'Computer vision', 'OCR']],
  ['Data and cloud', ['Microsoft Fabric', 'Power BI', 'Copilot Studio', 'Azure', 'BigQuery', 'Vertex AI', 'LangChain', 'Hugging Face']],
  ['AI assurance', ['Risk assessment', 'Evaluation sets', 'Regression tests', 'Pydantic', 'Presidio', 'Tracing', 'Monitoring']],
  ['Leadership', ['Business cases', 'ROI', 'Roadmaps', 'C-level advisory', 'Hiring', 'AI workshops']]
];
{
  const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), doi = d => `https://doi.org/${d}`;

  $('fonts').media = 'all'; // fonts load without holding up the first view

  /* ---------- Hero: [name, drawing, position, width, pointer drift]. Lines carry data between them, behind the portrait ---------- */
  const DRAW = [
    ['chat', FIG.chat(), 'left:2%;top:15%', '8.6vw', 16], ['editor', FIG.editor(), 'left:2.2%;bottom:7%', '17.5vw', 10], ['scan', FIG.scan(), 'left:22.6%;bottom:7.5%', '6vw', 14],
    ['chip', FIG.chip(), 'right:1.6%;top:14%', '9vw', 18], ['systems', FIG.erp(), 'right:12%;bottom:8%', '14vw', 10], ['growth', FIG.growth(), 'right:1.6%;bottom:8%', '9vw', 14],
    ['tag t-ai', '<i></i>AI agents', 'left:34.6%;top:17%', '', 24], ['tag t-erp', '<i></i>ERP systems', 'left:57.6%;top:17%', '', 24],
    ['m p-chip', FIG.chip(), '', '', 6], ['m p-scan', FIG.scan(), '', '', 6], ['m tag p-ai', '<i></i>AI agents', '', '', 6], ['m tag p-erp', '<i></i>ERP systems', '', '', 6]
  ];
  const SCIENCE = [
    [FIG.crystal(), 'left:2.4%;top:16%', '8.4vw', 22, 0], [FIG.cell(), 'left:3.6%;bottom:9%', '9vw', 14, 0],
    [FIG.triazine(), 'right:2.4%;top:16%', '8vw', 24, 0], [FIG.impedance(), 'right:3%;bottom:9%', '9.6vw', 15, 0],
    [FIG.wave(), 'left:18%;bottom:7%', '13vw', 20, 0], [FIG.polymer(4), 'right:15%;bottom:9%', '15vw', 18, 0],
    ['Ĥψ = Eψ', 'left:35%;top:17%', '', 26, 0], ['θ ← θ − α∇L', 'left:57.6%;top:17%', '', 28, 0],
    ['Ĥψ = Eψ', 'left:5%;top:74px', '', 8, 1], ['θ ← θ − α∇L', 'right:5%;top:74px', '', 8, 1]
  ];
  $('drawings').innerHTML = '<div class="w"><svg id="wires"></svg>' + DRAW.map(([n, h, p, w, m]) => `<div class="d ${n}" style="${p};${w ? `--w:${w};` : ''}--m:${m}px">${h}</div>`).join('') + '</div><div class="r">' + SCIENCE.map(([h, p, w, m, phone]) => `<div class="d ${h[0] === '<' ? '' : 'eq'} ${phone ? 'm' : ''}" style="${p};${w ? `--w:${w};` : ''}--m:${m}px">${h}</div>`).join('') + '</div>';
  const wire = () => {
    if (document.body.className !== 'work') return;
    const box = $('stage'), W = box.clientWidth, H = box.clientHeight, q = n => { const e = document.querySelector('#drawings .' + n); return e?.offsetWidth ? { x: e.offsetLeft + e.offsetWidth / 2, y: e.offsetTop + e.offsetHeight / 2, w: e.offsetWidth } : null; };
    const across = (a, b) => `M${a.x} ${a.y}C${(a.x + b.x) / 2} ${a.y} ${(a.x + b.x) / 2} ${b.y} ${b.x} ${b.y}`, down = (a, b) => `M${a.x} ${a.y}C${a.x} ${(a.y + b.y) / 2} ${b.x} ${(a.y + b.y) / 2} ${b.x} ${b.y}`;
    const [chat, editor, scan, chip, erp, growth, pc, ps] = ['chat', 'editor', 'scan', 'chip', 'systems', 'growth', 'p-chip', 'p-scan'].map(q), L = [];
    const add = (f, a, b, t) => a && b && L.push([f(a, b), t]);
    add(down, chat, editor && { ...editor, x: chat?.x }, 4.5); add(across, editor, scan || erp, 3.6); add(across, scan, erp, 6); add(down, chip, growth || erp, 4.5); add(across, erp, growth, 3.6); add(across, chat, chip, 9); add(across, pc, ps, 6);
    $('wires').setAttribute('viewBox', `0 0 ${W} ${H}`);
    $('wires').innerHTML = L.map(([d, t], i) => `<path d="${d}"/>${calm ? '' : [0, .5].map(k => `<rect x="-7" y="-5" width="14" height="10" rx="2.5" fill="${(i + k * 2) % 2 ? '#42194f' : '#f2604a'}"><animateMotion dur="${t}s" begin="${-t * k - i * .7}s" repeatCount="indefinite" path="${d}"/></rect>`).join('')}`).join('');
  };
  addEventListener('view', wire);

  /* ---------- Products built ---------- */
  $('built').innerHTML = [
    ['Accounts payable platform', FIG.scan, '--blush', 'Simteq, Head of AI Product', 'A software service that reads invoices with OCR, computer vision and machine learning. When it is unsure, it falls back to a person.', 'Over 500,000 invoices a year.'],
    ['Agents for accounting', FIG.net, '--glass', 'Simteq', 'LLM agents, RAG and APIs that take on parts of general ledger account mapping and the reading of VAT information.', 'Extended the invoice platform.'],
    ['Accounting automation', FIG.ledger, '--lilac', 'Findroids, a startup', 'An AI accounting product taken from concept to production. I turned customer needs into requirements, OCR features and delivery plans.', 'Led 15+ engineers and data scientists.'],
    ['ArcSense', FIG.sensor, '--glass', 'Independent, in development', 'A multi-sensor device with built-in decision logic, designed to give an early warning of electrical fires.', 'Patent application filed.'],
    ['Hospitality analytics', FIG.dash, '--blush', 'Simteq', 'Answers and dashboards for hospitality, built with Copilot Studio, Microsoft Fabric and Power BI.', 'Part of the Fabric data foundations I led.'],
    ['Return calculation engines', FIG.growth, '--lilac', 'BNY Mellon / Inautix', 'Daily time-weighted return, IRR and Modified Dietz, written from the ground up for investment performance reporting.', 'Built for Albridge Wealth Reporting.']
  ].map(([t, fig, bg, who, p, res]) => `<article><figure style="background:var(${bg})" aria-hidden="true">${fig()}</figure><h3>${t}</h3><p class="by">${who}</p><p>${p}</p><p><b>${res}</b></p></article>`).join('');
  $('loop').innerHTML = FIG.loop(); $('doorfigs').innerHTML = FIG.scan() + FIG.crystal();

  /* ---------- Research ---------- */
  const AREAS = [
    ['Perovskite solar cells', FIG.crystal(), '--blush', 'New polymers and small molecules that carry charge out of the cell, chosen for efficiency and for long-term stability.', 'Most cited paper, Advanced Materials', '10.1002/adma.201503729'],
    ['Organic solar cells', FIG.polymer(4), '--glass', 'Conjugated polymers that absorb light and separate charge, including all-polymer cells with more than 7% efficiency.', 'Advanced Materials, 2016', '10.1002/adma.201602298'],
    ['Interface engineering', FIG.levels(), '--lilac', 'Thin interlayers of triazine and phenylquinoline molecules that help charge cross from one layer to the next.', 'Energy & Environmental Science, 2016', '10.1039/c6ee00292g'],
    ['Light-emitting diodes', FIG.oled(), '--glass', 'Deep-blue emitters for solution-processed OLEDs, and later a machine learning model to predict OLED stability.', 'Advanced Optical Materials, 2016', '10.1002/adom.201600217'],
    ['Quantum simulation', FIG.wave(), '--lilac', 'Density functional theory to explain and predict how molecules behave. I introduced quantum simulation software to the laboratory.', '', ''],
    ['Impedance spectroscopy', FIG.impedance(), '--blush', 'Reading what happens inside a working cell from its electrical response. I started these measurements, and contact-angle studies, in the group.', '', '']
  ];
  $('areas').innerHTML = AREAS.map(([t, fig, bg, p, l, d]) => `<article><figure style="background:var(${bg})" aria-hidden="true">${fig}</figure><h3>${t}</h3><p>${p}</p>${d ? `<p><a href="${doi(d)}">${esc(l)}</a></p>` : ''}</article>`).join('') + '<article class="lab"><h3>Laboratory techniques</h3><ul>' + ['Device fabrication', 'High-vacuum and wet processing', 'Transmission and scanning electron microscopy', 'Photoelectron spectroscopy', 'Atomic force microscopy', 'Ellipsometry', 'Contact engineering'].map(t => `<li>${t}</li>`).join('') + '</ul></article>';

  /* ---------- Patent sketch ---------- */
  $('signal').innerHTML = `<g fill="none" stroke-linecap="round"><path d="M30 20V252H540" stroke="#e9d5ef" stroke-width="2"/>
    <path id="chem" pathLength="1" d="M34 236C120 234 160 228 200 196S280 96 350 76S480 58 534 54" stroke="#ff8b77" stroke-width="5"/>
    <path id="smoke" pathLength="1" d="M34 242C200 242 320 242 380 230S470 150 534 112" stroke="#cfe6e4" stroke-width="5"/>
    <path d="M216 252V178M396 252V226" stroke="#fff" stroke-width="2" stroke-dasharray="4 6"/></g>
    <g fill="#fff" font-family="Albert Sans,Arial,sans-serif" font-size="17" font-weight="600"><text x="216" y="276" text-anchor="middle">Early insight</text><text x="396" y="276" text-anchor="middle">Visible smoke</text><text x="288" y="58" text-anchor="middle" fill="#ffb4a5">Chemical signal</text><text x="540" y="192" text-anchor="end" fill="#cfe6e4">Smoke</text><text x="540" y="296" text-anchor="end" font-weight="400" font-size="15">Time</text></g>`;

  /* ---------- Publications ---------- */
  const topics = ['All', 'Perovskite', 'Polymers', 'Interlayers', 'OLED']; let topic = 'All';
  $('filter').innerHTML = topics.map(t => `<button type="button" id="f-${t}" aria-pressed="${t === 'All'}">${t} (${t === 'All' ? PUBS.length : PUBS.filter(p => p.k === t).length})</button>`).join('');
  const list = () => {
    const L = PUBS.filter(p => topic === 'All' || p.k === topic), years = [...new Set(L.map(p => p.y))].sort((a, b) => b - a);
    const card = p => `<a class="paper k-${p.k}" href="${esc(doi(p.doi))}"><b>${esc(p.t)}</b><span>${esc(p.j)}, ${p.y}</span><span class="cite"><strong>${p.c}</strong> citation${p.c === 1 ? '' : 's'}<em>Impact factor <i>${p.f}</i></em></span></a>`;
    const rows = topic === 'All' ? [L.filter((_, i) => i % 2 === 0), L.filter((_, i) => i % 2)] : [L];
    $('belts').innerHTML = rows.map(r => `<div class="belt"><div class="run"><div class="set">${r.map(card).join('')}</div></div></div>`).join(''); dispatchEvent(new Event('papers'));
    $('pubs').innerHTML = years.map(y => `<div class="year"><h3>${y}</h3><ol>${L.filter(p => p.y === y).map(p => `<li><div><a href="${esc(doi(p.doi))}">${esc(p.t)}</a><p>${esc(p.j)}. Impact factor ${p.f}.</p><p class="by">${esc(p.a).replace('Gunasekar Kumarasamy', '<b>Gunasekar Kumarasamy</b>')}</p></div><span><b>${p.c}</b>citation${p.c === 1 ? '' : 's'}</span></li>`).join('')}</ol></div>`).join('');
  };
  $('filter').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; topic = b.id.slice(2); for (const x of $('filter').children) x.setAttribute('aria-pressed', x === b); list(); });
  list();
  $('talklist').innerHTML = TALKS.map(([t, w]) => `<li>${esc(t)}<span>${esc(w)}</span></li>`).join('');

  /* ---------- Experience and skills ---------- */
  $('jobs').innerHTML = [
    ['Sep 2026 to now', 'Independent work', 'Denmark', ['Designed, developed and piloted the Omnichannel-to-Cash engine.', 'Designed ArcSense and filed its patent application.']],
    ['2022 to 2026', 'Head of AI Product & Data Science', 'Simteq A/S, Denmark', ['Owned a €2M+ AI portfolio, ranking ideas by value, ROI, feasibility and risk with C-level leaders.', 'Led the accounts payable platform: 500,000+ invoices a year and about €1.5M saved annually.', 'Added LLM agents and RAG for ledger mapping and VAT.', 'Led data foundations on Microsoft Fabric, OneLake and Power BI.', 'Set evaluation, risk, privacy and release controls with Legal, Security and Compliance.']],
    ['2020 to 2022', 'Senior Data Scientist / Technical Lead', 'Simteq A/S', ['Led document-intelligence products from experiment to production.', 'Built ML platforms with computer vision, deep learning, OCR and graph neural networks.', 'Developed risk scoring and suspicious-behaviour detection.']],
    ['2018 to 2020', 'Data Scientist / Project Manager', 'Findroids ApS, Chennai', ['Led 15+ engineers and data scientists.', 'Took an AI accounting product from concept to production.']],
    ['2016 to 2017', 'Research Scientist', 'Pusan National University and University of Madras', ['Used machine learning and statistical modelling to pick promising candidates with less trial and error.']],
    ['2012 to 2016', 'PhD', 'Pusan National University, Busan', ['Four years of forming an idea, testing it and measuring the result.']],
    ['2006 to 2012', 'Software Engineering and QA Automation Lead', 'BNY Mellon / Inautix, IBM, Cognizant, Chennai', ['Built return calculation engines for Albridge Wealth Reporting: daily time-weighted return, IRR and Modified Dietz.', 'Led 30+ test automation projects for banks and insurers.', 'Cut a 90-minute validation to under a minute, worth the work of 12 full-time testers.']]
  ].reverse().map(([d, r, o, l], i) => `<li class="${l.length > 4 ? 'widest' : l.length > 2 ? 'wide' : ''}"><div class="pic" aria-hidden="true">${[FIG.growth, FIG.dash, FIG.code, FIG.invoice, FIG.net, FIG.team, FIG.chain][i]()}</div><button type="button" class="stop" aria-label="${r}, ${d}"></button><div class="job"><time>${d}</time><h3>${r}</h3><p>${o}</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div></li>`).join('');
  $('groups').innerHTML = SKILLS.map(([a, l]) => `<button type="button" aria-pressed="false"><b>${a}</b><span>${l.join(', ')}</span></button>`).join('');

  /* ---------- Header, menu, copy ---------- */
  const bar = $('bar'), links = $('links');
  const head = () => bar.classList.toggle('on', scrollY > innerHeight - 90); addEventListener('scroll', head, { passive: true }); head();
  const open = v => { links.classList.toggle('open', v); $('menu').setAttribute('aria-expanded', v); $('menu').textContent = v ? 'Close' : 'Menu'; };
  $('menu').addEventListener('click', () => open(!links.classList.contains('open')));
  links.addEventListener('click', () => open(false)); document.addEventListener('click', e => { if (!bar.contains(e.target)) open(false); }); addEventListener('keydown', e => e.key === 'Escape' && open(false));
  // On a computer the address opens a new message in Gmail, since many have no mail program set up. Phones open their mail app
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) { for (const a of document.querySelectorAll('.write')) { a.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=gunasekar.analytics@gmail.com'; a.target = '_blank'; a.rel = 'noopener'; } $('other').hidden = false; }
  // Inside claude.ai a page may only save files through the host. Everywhere else the plain download link does the work
  if (window.claude?.use) claude.use('downloads').then(async save => { if (!save) return; const a = document.querySelector('a[download]'), data = await (await fetch(a.href)).blob(); a.addEventListener('click', e => { e.preventDefault(); save.save({ filename: a.download, data }).catch(() => {}); }); }).catch(() => {});
  const inView = new Set(), parts = [...document.querySelectorAll('main>section')];
  const spy = new IntersectionObserver(es => { es.forEach(e => inView[e.isIntersecting ? 'add' : 'delete'](e.target)); const at = parts.find(s => inView.has(s)); if (at) for (const a of links.children) a.classList.toggle('now', a.hash === '#' + at.id && at.id !== 'home'); }, { rootMargin: '-40% 0px -55%' });
  parts.forEach(s => spy.observe(s));
  $('copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText('gunasekar.analytics@gmail.com'); $('said').textContent = 'Email address copied.'; } catch { $('said').textContent = 'Copying is blocked here. Select the address above.'; } });

  /* ---------- Two pages in one: the main portfolio and the Research page. The address decides which one shows ---------- */
  const goTo = first => {
    const id = location.hash.slice(1), el = $(id), was = document.body.className;
    const page = id === 'research-page' || el?.classList.contains('r') ? 'research' : id === 'contact' ? was : 'work';
    if (page !== was) { document.body.className = page; dispatchEvent(new Event('view')); }
    document.title = page === 'research' ? 'Research | Gunasekar Kumarasamy' : 'Gunasekar Kumarasamy portfolio';
    const top = !el || id === 'home' ? 0 : scrollY + el.getBoundingClientRect().top - 67, far = innerWidth <= 820 && Math.abs(top - scrollY) > innerHeight * 2;
    scrollTo({ top, behavior: first || calm || far || page !== was ? 'instant' : 'smooth' });
  };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; e.preventDefault(); if (location.hash !== a.hash) history.pushState(null, '', a.hash); goTo(); });
  addEventListener('popstate', () => goTo(true));
  // The sideways sections change the page height, so a direct link is placed again once all is measured
  if (location.hash) { goTo(true); addEventListener('load', () => { goTo(true); document.fonts?.ready.then(() => requestAnimationFrame(() => goTo(true))); }); }
  wire(); new ResizeObserver(wire).observe($('stage'));

  /* ---------- Quiet motion inside the drawings ---------- */
  const crystals = [...document.querySelectorAll('[data-crystal]')], waves = [...document.querySelectorAll('[data-wave]')], seen = new Set();
  const V = [], E = []; for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) V.push([x, y, z]);
  V.forEach((a, i) => V.forEach((b, j) => { if (i < j && a.filter((v, k) => v !== b[k]).length === 1) E.push([a, b]); }));
  const drawCrystal = (s, t) => {
    const c = Math.cos(t), n = Math.sin(t), tilt = .42, ct = Math.cos(tilt), st = Math.sin(tilt);
    const P = ([x, y, z]) => { const X = x * c + z * n, Z = z * c - x * n, Y = y * ct - Z * st, D = y * st + Z * ct, k = 34 * (1 + D * .1); return [X * k, Y * k, D]; };
    s.firstChild.setAttribute('d', E.map(([a, b]) => { const p = P(a), q = P(b); return `M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }).join(''));
    const A = [[P([0, 0, 0]), 13, '#f2604a'], ...V.map(v => [P(v), 6.5, '#42194f']), ...E.map(([a, b]) => [P(a.map((v, i) => (v + b[i]) / 2)), 4.6, '#fff'])].sort((a, b) => a[0][2] - b[0][2]);
    s.lastChild.innerHTML = A.map(([p, r, f]) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(r * (1 + p[2] * .12)).toFixed(1)}" fill="${f}" stroke="#42194f" stroke-width="1.8"/>`).join('');
  };
  crystals.forEach(s => drawCrystal(s, .5)); waves.forEach(w => w.setAttribute('d', FIG.wavePath(0)));
  if (calm) document.querySelectorAll('svg').forEach(s => { s.setCurrentTime?.(8); s.pauseAnimations?.(); });
  else {
    const io = new IntersectionObserver(es => es.forEach(e => seen[e.isIntersecting ? 'add' : 'delete'](e.target)));
    [...crystals, ...waves.map(w => w.ownerSVGElement)].forEach(s => io.observe(s));
    let last = 0; const loop = t => { requestAnimationFrame(loop); if (t - last < 32) return; last = t; for (const s of seen) s.dataset.crystal !== undefined ? drawCrystal(s, .5 + t / 5200) : s.querySelector('[data-wave]').setAttribute('d', FIG.wavePath(t / 1000)); };
    requestAnimationFrame(loop);

    // Letters and drawings shift a little with the pointer. The portrait stays still.
    const stage = $('stage'); let tx = 0, ty = 0, x = 0, y = 0, on = false;
    const ease = () => { x += (tx - x) * .08; y += (ty - y) * .08; stage.style.setProperty('--px', x.toFixed(3)); stage.style.setProperty('--py', y.toFixed(3)); on = Math.abs(tx - x) + Math.abs(ty - y) > .004; if (on) requestAnimationFrame(ease); };
    $('home').addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; if (!on) { on = true; requestAnimationFrame(ease); } });

    // The patent sketch draws itself the first time it is seen
    const sig = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; sig.disconnect(); for (const [id, delay] of [['chem', 0], ['smoke', 500]]) $(id).animate([{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: 1700, delay, easing: 'ease-in-out', fill: 'backwards' }); }, { threshold: .4 });
    sig.observe($('signal'));
  }

  /* ---------- Opening: G and K fall, land, then part to make room for the portrait ---------- */
  const intro = () => {
    const G = document.querySelector('.G'), K = document.querySelector('.K'), W = innerWidth, H = innerHeight, s = G.offsetWidth;
    const z = Math.min(1.5, W * .4 / s), mid = H * .5, all = [];
    const go = (el, frames, o) => all.push(el.animate(frames, { fill: 'backwards', ...o }));
    const drop = (el, side, delay) => {
      const r = el.getBoundingClientRect(), dx = W / 2 + side * s * z * .53 - (r.left + s / 2), dy = mid - (r.top + s / 2);
      const at = (y, rot, sx = 1, sy = 1) => `translate(${dx}px,${dy + y}px) rotate(${rot}deg) scale(${z * sx},${z * sy})`;
      el.style.transformOrigin = '50% 50%'; const q = s * z * .04, T = 2750 - delay, o = ms => (ms - delay) / T;
      go(el, [
        { transform: at(-H, side * 38), offset: 0, easing: 'cubic-bezier(.5,0,.9,.6)' },
        { transform: at(0, side * -7), offset: o(delay + 520), easing: 'ease-out' },
        { transform: at(q, side * -7, 1.07, .9), offset: o(delay + 580), easing: 'cubic-bezier(.2,.7,.4,1)' },
        { transform: at(-H * .1, side * 9), offset: o(delay + 800), easing: 'cubic-bezier(.6,0,.8,.4)' },
        { transform: at(0, side * 5), offset: o(delay + 1000), easing: 'ease-out' },
        { transform: at(-H * .018, side * -3), offset: o(delay + 1110), easing: 'ease-in' },
        { transform: at(0, 0), offset: o(delay + 1220) },
        { transform: at(0, 0), offset: o(1850), easing: 'cubic-bezier(.7,0,.15,1)' },
        { transform: 'none', offset: 1 }
      ], { duration: T, delay });
    };
    drop(G, -1, 80); drop(K, 1, 330);
    // The landing throws the drawings out to their places
    [...document.querySelectorAll('.d')].filter(d => d.offsetWidth).forEach((d, i) => {
      const r = d.getBoundingClientRect(), dx = W / 2 - (r.left + r.width / 2), dy = mid + s * z * .45 - (r.top + r.height / 2);
      go(d, [{ transform: `translate(${dx}px,${dy}px) scale(.1) rotate(${i % 2 ? 160 : -160}deg)`, opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'none', opacity: 1 }], { duration: 1250, delay: 640 + (i % 4) * 70, easing: 'cubic-bezier(.12,.75,.2,1)' });
    });
    go($('wires'), [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: 1900 });
    go($('science'), [{ opacity: 0 }, {}], { duration: 1400, delay: 2500 });
    go($('me'), [{ transform: `translate(-50%,${H}px)` }, { transform: 'translate(-50%,0)' }], { duration: 1050, delay: 2050, easing: 'cubic-bezier(.16,.8,.24,1)' });
    go($('band'), [{ transform: 'translateY(101%)' }, { transform: 'none' }], { duration: 750, delay: 2050, easing: 'cubic-bezier(.16,.8,.24,1)' });
    go(bar, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 2500 });
    const skip = () => { all.forEach(a => a.finish()); ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(t => removeEventListener(t, skip)); };
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(t => addEventListener(t, skip, { passive: true }));
  };
  if (!calm && !location.hash && scrollY < 10 && document.body.animate) intro();
}
