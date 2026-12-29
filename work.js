// The working pieces of the main page: engine demo, return calculator, invoice line.
{
  const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const eur = (n, d = 0) => '€' + n.toLocaleString('en-GB', { minimumFractionDigits: d, maximumFractionDigits: d });
  const whileSeen = (el, fn) => {
    let on = false, last = 0;
    const f = t => { if (!on) return; requestAnimationFrame(f); fn(Math.min(60, t - last || 16)); last = t; };
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = performance.now(); requestAnimationFrame(f); } }, { threshold: .15 }).observe(el);
  };

  /* ---------- Omnichannel-to-Cash: one sample order, nine steps ---------- */
  {
    const CHANNELS = ['Email', 'WhatsApp', 'Instagram', 'Web'], ERPS = ['Oracle', 'Dynamics 365', 'Odoo', 'TallyPrime'];
    let channel = CHANNELS[1], erp = ERPS[0], at = 0, playing = !calm, clock = 0, approved = false;
    const row = (a, b, c = '') => `<div class="r1 ${c}"><span>${a}</span><b>${b}</b></div>`, tick = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>';
    const bill = extra => row('40 desk lamps × €32.00', '€1,280.00') + row('VAT 25%', '€320.00') + row('Total', '€1,600.00', 'sum') + extra;
    const STEPS = [
      ['Enquiry', 'Capture the enquiry', 'Email, WhatsApp, Instagram and web enquiries arrive in one place.', 'AI', () => `<p class="from">${channel}, 09:14</p><p class="msg">Hi, can you send a price for 40 desk lamps? We need them by 14 March.</p>`],
      ['Intent', 'Understand the intent', 'AI reads the message and picks out what the customer wants.', 'AI', () => `<p class="msg">Hi, can you send a <mark>price</mark> for <mark>40</mark> <mark>desk lamps</mark>? We need them by <mark>14 March</mark>.</p><div class="tags"><span>Wants a quotation</span><span>Quantity 40</span><span>Product: desk lamp</span><span>Due 14 March</span></div>`],
      ['Price, stock', 'Check price and stock', 'The engine asks the company’s own ERP for the current price and stock.', 'ERP', () => `<h4>Answer from ${erp}</h4>${row('Unit price', '€32.00')}${row('In stock', '120')}${row('Can deliver', '12 March')}`],
      ['Quotation', 'Generate the quotation', 'The quotation is drafted automatically. A person approves it before it goes out.', 'Person', () => `<h4>Quotation</h4>${bill(`<button type="button" class="btn" id="approve" ${approved ? 'disabled' : ''}>${approved ? 'Approved' : 'Approve quotation'}</button>`)}`],
      ['Order', 'Confirm the order', 'The customer accepts, and the quotation becomes a sales order.', 'AI', () => `<p class="from">${channel}, 11:02</p><p class="msg">Looks good, please go ahead.</p><div class="done">${tick}Sales order created, 40 desk lamps</div>`],
      ['Fulfilment', 'Fulfil', 'Stock is reserved and the warehouse gets the order.', 'ERP', () => `<h4>Stock of desk lamps</h4><div class="stock"><i></i></div>${row('Before', '120')}${row('Reserved for this order', '40')}${row('Left', '80', 'sum')}`],
      ['Invoice', 'Generate the sales invoice', 'The invoice is created as an electronic invoice and checked before posting.', 'AI', () => `<h4>Sales invoice</h4>${bill(row('Delivered 12 March', 'Due 11 April'))}`],
      ['ERP sync', 'Synchronise the ERP', 'Order, invoice and stock are written back, so the ERP stays the record.', 'ERP', () => `<h4>Written to ${erp}</h4>${['Sales order', 'Sales invoice', 'Stock movement'].map((x, i) => `<div class="done" style="--n:${i}">${tick}${x}</div>`).join('')}`],
      ['Forecast', 'Report and forecast', 'Dashboards update revenue, cash flow and expected demand.', 'AI', () => `<h4>Cash expected from orders</h4><div class="bars">${[34, 42, 38, 55, 61, 70, 82].map((h, i) => `<i class="${i > 3 ? 'next' : ''}" style="--h:${h}%;--n:${i}"></i>`).join('')}</div>${row('This order', '€1,600.00 on 11 April')}`]
    ];
    $('line').innerHTML = STEPS.map(([a], i) => `<li><button type="button" id="step-${i}">${a}</button></li>`).join('');
    const items = [...$('line').children], group = (id, list, get, set) => { $(id).innerHTML = list.map(x => `<button type="button" aria-pressed="${x === get()}">${x}</button>`).join(''); $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; set(b.textContent); for (const o of $(id).children) o.setAttribute('aria-pressed', o === b); show(at); }); };
    const show = i => {
      at = i; clock = 0; const [, title, text, who, draw] = STEPS[i];
      items.forEach((li, j) => { li.className = j < i ? 'past' : j === i ? 'now' : ''; li.firstChild.toggleAttribute('aria-current', j === i); });
      $('line').style.setProperty('--at', i / (STEPS.length - 1)); $('sheet').innerHTML = draw(); $('note').innerHTML = `<h3>${title}</h3><p>${text}</p><p class="who">${{ AI: 'Handled by AI', ERP: 'Handled with the ERP', Person: 'Decided by a person' }[who]}</p>`;
      const l = $('line'), b = items[i]; if (l.scrollWidth > l.clientWidth) l.scrollTo({ left: b.offsetLeft - l.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' });
    };
    // On phones the card keeps the height of its tallest step, so the page below never jumps
    const steady = () => {
      const a = $('sheet'), b = $('note'); a.style.minHeight = b.style.minHeight = ''; if (innerWidth > 820 || !a.offsetWidth) return;
      let ha = 0, hb = 0; STEPS.forEach(([, title, text, , draw]) => { a.innerHTML = draw(); b.innerHTML = `<h3>${title}</h3><p>${text}</p><p class="who">.</p>`; ha = Math.max(ha, a.offsetHeight); hb = Math.max(hb, b.offsetHeight); });
      a.style.minHeight = ha + 'px'; b.style.minHeight = hb + 'px'; show(at);
    };
    const state = v => { playing = v; $('run').textContent = v ? 'Pause' : at === STEPS.length - 1 ? 'Run again' : 'Run'; };
    group('channels', CHANNELS, () => channel, v => channel = v); group('erps', ERPS, () => erp, v => erp = v);
    $('line').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { show(+b.id.slice(5)); state(false); } });
    $('run').addEventListener('click', () => { if (!playing && at === STEPS.length - 1) { approved = false; show(0); } state(!playing); });
    $('sheet').addEventListener('click', e => { if (e.target.id !== 'approve') return; approved = true; show(3); clock = 2300; state(true); });
    show(0); state(playing); steady();
    let wide = innerWidth; const again = () => { if (innerWidth !== wide) { wide = innerWidth; steady(); } }; addEventListener('resize', again); addEventListener('view', steady); document.fonts?.ready.then(steady);
    whileSeen($('demo'), dt => {
      if (!playing) return; clock += dt;
      if (at === 3 && !approved) { if (clock > 4200) { approved = true; show(3); clock = 1900; } return; }
      if (clock > 3300) { if (at < STEPS.length - 1) { show(at + 1); if (at === STEPS.length - 1) state(false); } }
    });
  }

  /* ---------- Three ways to measure a return, with the real formulas ---------- */
  {
    const START = 100000, R = [-3, -4, -2, 1, 3, 4, 2, -1, 3, 4, 2, 3].map(x => x / 100), svg = $('chart'), pct = x => (x * 100).toFixed(1).replace('-', '−') + '%';
    const draw = () => {
      const F = +$('deposit').value, m = +$('month').value, V = [START]; let v = START, twr = 1;
      R.forEach((r, i) => { if (i === m) v += F; v *= 1 + r; twr *= 1 + r; V.push(v); });
      const w = (12 - m) / 12, dietz = (v - START - F) / (START + w * F); let lo = -.9, hi = 3; for (let i = 0; i < 60; i++) { const r = (lo + hi) / 2; START * (1 + r) + F * (1 + r) ** w > v ? hi = r : lo = r; }
      $('twr').textContent = pct(twr - 1); $('irr').textContent = pct(lo); $('dietz').textContent = pct(dietz); $('depositOut').textContent = eur(F); $('monthOut').textContent = `after month ${m}`;
      const W = svg.clientWidth, H = 250, x = i => 8 + i / 12 * (W - 16), y = n => H - 34 - (n - 80000) / 150000 * (H - 60); if (!W) return;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); let d = ''; V.forEach((n, i) => { d += `${i ? 'L' : 'M'}${x(i)} ${y(n).toFixed(1)}`; if (i === m && F) d += `L${x(i)} ${y(n + F).toFixed(1)}`; });
      const top = y(V[m] + F), left = m > 8, over = y(Math.max(V[m] + F, ...V.slice(m, m + 5)));
      svg.innerHTML = `<path d="${d}L${x(12)} ${H - 30}L${x(0)} ${H - 30}Z" fill="#fff"/><path d="${d}" fill="none" stroke="#42194f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 ${H - 30}H${W - 8}" stroke="#42194f" stroke-width="1.5"/>${F ? `<path d="M${x(m)} ${y(V[m])}V${top}" stroke="#f2604a" stroke-width="6" stroke-linecap="round"/><circle cx="${x(m)}" cy="${top}" r="8" fill="#f2604a"/><text x="${x(m) + (left ? -14 : 0)}" y="${over - 16}" text-anchor="${left ? 'end' : m < 3 ? 'start' : 'middle'}">Deposit ${eur(F)}</text>` : ''}<text x="8" y="${H - 8}">Start ${eur(START)}</text><text x="${W - 8}" y="${H - 8}" text-anchor="end">Month 12, ${eur(v)}</text>`;
    };
    for (const id of ['deposit', 'month']) $(id).addEventListener('input', draw); new ResizeObserver(draw).observe(svg); draw();
  }

  /* ---------- Invoices run through reading, extraction and a confidence check. Unsure ones go to a person ---------- */
  {
    const cv = $('invoices'), c = cv.getContext('2d'); let W = 0, H = 0, docs = [], n = 0; const gap = () => W < 560 ? .19 : .11;
    const stops = () => [[.1, 'Read', 'OCR'], [.36, 'Extract', 'machine learning'], [.62, 'Confident?', '']], Y = 84, LOW = 196;
    const size = () => { W = cv.clientWidth; H = cv.clientHeight; if (!W) return; const q = Math.min(2, devicePixelRatio || 1); cv.width = W * q; cv.height = H * q; c.setTransform(q, 0, 0, q, 0, 0); if (W && (calm || !docs.length)) { docs = []; n = 0; for (let p = .98; p > 0; p -= gap()) docs.push({ p, s: n, low: n++ % 5 === 2 }); } paint(); };
    const pos = d => { const p = d.p; if (!d.low || p < .62 || p > .9) return [p * W, Y]; const t = (p - .62) / .28; const s = t < .25 ? t * 4 : t > .75 ? (1 - t) * 4 : 1; return [p * W, Y + (LOW - Y) * s * s * (3 - 2 * s)]; };
    const paint = () => {
      c.clearRect(0, 0, W, H); const small = W < 560; c.lineCap = 'round'; c.lineWidth = 3; c.strokeStyle = '#42194f'; c.beginPath(); c.moveTo(0, Y + 30); c.lineTo(W, Y + 30); c.stroke();
      c.setLineDash([2, 9]); c.beginPath(); for (let p = .62; p <= .901; p += .01) { const [x, y] = pos({ p, low: true }); p === .62 ? c.moveTo(x, y + 30) : c.lineTo(x, y + 30); } c.stroke(); c.setLineDash([]);
      docs.forEach(d => { const [x, y] = pos(d), read = d.p > .1, found = d.p > .36, ok = d.p > (d.low ? .8 : .64); c.save(); c.globalAlpha = Math.max(0, Math.min(1, x / 34, (W - x) / 34)); c.translate(x, y); c.rotate(Math.sin(d.p * 40 + d.s) * .03); c.fillStyle = d.low && d.p > .62 && !ok ? '#fbdcd3' : '#fff'; c.strokeStyle = '#42194f'; c.lineWidth = 2; c.beginPath(); c.roundRect(-17, -24, 34, 48, 4); c.fill(); c.stroke(); c.lineWidth = 3; c.strokeStyle = found ? '#f2604a' : read ? '#42194f' : '#c3b3c9'; for (const [i, w] of [16, 20, 12].entries()) { c.beginPath(); c.moveTo(-10, -12 + i * 9); c.lineTo(-10 + w, -12 + i * 9); c.stroke(); } if (ok) { c.fillStyle = '#42194f'; c.beginPath(); c.arc(13, 18, 10, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(8, 18); c.lineTo(12, 22); c.lineTo(18, 14); c.stroke(); } c.restore(); });
      c.fillStyle = '#271230'; c.textAlign = 'center'; const label = (x, y, a, b) => { c.font = `700 ${small ? 15 : 19}px "Albert Sans",Arial,sans-serif`; c.fillText(a, x, y); if (b && !small) { c.font = '400 16px "Albert Sans",Arial,sans-serif'; c.fillText(b, x, y + 21); } };
      stops().forEach(([p, a, b]) => { c.fillStyle = '#f2604a'; c.beginPath(); c.arc(p * W, Y + 30, 8, 0, 7); c.fill(); c.fillStyle = '#271230'; label(Math.max(p * W, 30), Y + 62 + (p === .62 ? -108 : 0), a, b); });
      label(W * .93 - (small ? 4 : 0), Y - 46, 'Posted'); label(Math.min(W * .76, W - (small ? 74 : 100)), H - 8, 'Checked by a person');
    };
    new ResizeObserver(size).observe(cv); document.fonts?.ready.then(paint);
    if (!calm) whileSeen(cv, dt => { const tail = docs[docs.length - 1]; if (!tail || tail.p > gap() - .04) docs.push({ p: tail ? tail.p - gap() : -.04, s: n, low: n++ % 5 === 2 }); docs.forEach(d => d.p += dt / 11500); docs = docs.filter(d => d.p < 1.05); paint(); });
  }
}
