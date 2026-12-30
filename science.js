// Behind the main hero: maths, physics, chemistry and the ArcSense patent idea as moving line drawings, running past in two rows.
// Every drawing works in a box from -100 to 100. The rows fade out around the hero's own drawings, so nothing on top gets harder to read.
{
  const canvas = document.getElementById('science'), stage = document.getElementById('stage'), c = canvas.getContext('2d'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const PLUM = '#42194f', CORAL = '#f2604a', WHITE = '#fff', TEAL = '#4f9a90', TAU = Math.PI * 2, { sin, cos, exp, hypot } = Math;
  const line = (pts, colour = PLUM, w = 2.4, close) => { c.beginPath(); for (const p of pts) c.lineTo(p[0], p[1]); if (close) c.closePath(); c.strokeStyle = colour; c.lineWidth = w; c.stroke(); };
  const lines = (sets, colour, w) => { c.beginPath(); for (const pts of sets) pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = colour; c.lineWidth = w; c.stroke(); }; // many lines in one go
  const plot = (f, a, b, colour, w, n = 60) => line(Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; }), colour, w);
  const ball = (x, y, r, fill, edge = PLUM, w = 2.2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (edge) { c.strokeStyle = edge; c.lineWidth = w; c.stroke(); } };
  const say = (t, x, y, size = 24) => { c.font = `italic 500 ${size}px "STIX Two Text",Georgia,serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = PLUM; c.fillText(t, x, y); };
  const turn = ([x, y, z], a, b) => { const X = x * cos(a) + z * sin(a), Z = z * cos(a) - x * sin(a); return [X, y * cos(b) - Z * sin(b), y * sin(b) + Z * cos(b)]; };
  // Balls and rods in three dimensions, far ones first
  const model = (atoms, bonds, a, b) => {
    const A = atoms.map(([p, r, f]) => { const q = turn(p, a, b), k = 1 + q[2] / 420; return { x: q[0] * k, y: q[1] * k, z: q[2], r: r * k, f }; });
    [...bonds.map(([i, j]) => ({ z: (A[i].z + A[j].z) / 2 - 3, i, j })), ...A].sort((m, n) => m.z - n.z).forEach(o => o.f ? ball(o.x, o.y, o.r, o.f) : line([[A[o.i].x, A[o.i].y], [A[o.j].x, A[o.j].y]], PLUM, 3));
  };

  // Triazine core with three phenyl rings, the family of molecules in his papers
  const MOL = [[], []], ring = (x, y, r, a0, pick) => { const s = MOL[0].length; for (let i = 0; i < 6; i++) { const a = a0 + i * TAU / 6; MOL[0].push([[x + r * cos(a), y + r * sin(a), 0], ...pick(i)]); MOL[1].push([s + i, s + (i + 1) % 6]); } return s; };
  ring(0, 0, 25, -TAU / 4, i => i % 2 ? [8.5, CORAL] : [6, PLUM]);
  for (let i = 0; i < 3; i++) { const a = -TAU / 4 + i * TAU / 3, s = ring(cos(a) * 70, sin(a) * 70, 22, a + Math.PI, () => [5, WHITE]); MOL[1].push([i * 2, s]); }
  // Perovskite unit cell
  const CUBE = [[], []]; for (let i = 0; i < 8; i++) CUBE[0].push([[i & 1 ? 52 : -52, i & 2 ? 52 : -52, i & 4 ? 52 : -52], 8, PLUM]); for (let i = 0; i < 8; i++) for (const b of [1, 2, 4]) if (!(i & b)) CUBE[1].push([i, i | b]);
  for (const p of [[52, 0, 0], [-52, 0, 0], [0, 52, 0], [0, -52, 0], [0, 0, 52], [0, 0, -52]]) { CUBE[1].push([14, CUBE[0].length]); CUBE[0].push([p, 6, WHITE]); } CUBE[0].push([[0, 0, 0], 14, CORAL]);

  const fourier = t => { // circles turning on circles draw a square wave
    let x = -52, y = 0; for (const n of [1, 3, 5, 7]) { const r = 36 / n; ball(x, y, r, null, PLUM, 1.6); const X = x + r * cos(n * t), Y = y + r * sin(n * t); line([[x, y], [X, Y]], PLUM, 2); x = X; y = Y; }
    const f = u => [1, 3, 5, 7].reduce((s, n) => s + 36 / n * sin(n * u), 0); line([[x, y], [6, f(t)]], CORAL, 1.4); plot(X => f(t - (X - 6) / 15), 6, 98, CORAL, 3.2, 90); ball(6, f(t), 4.5, CORAL, WHITE, 1.5);
  };
  const surface = t => { // a wave running out over a surface
    const q = (i, j) => { const u = i / 6 - 1, v = j / 6 - 1, r = hypot(u, v) * 7, a = .6 + t * .12; return [(u * cos(a) - v * sin(a)) * 72, (u * sin(a) + v * cos(a)) * 34 - sin(r - t * 1.8) / (1 + r * .4) * 34]; };
    const R = [...Array(13).keys()], net = R.map(i => R.map(j => q(i, j))); lines([...net, ...R.map(j => net.map(row => row[j]))], PLUM, 1.6); line(net.map(row => row[6]), CORAL, 2.8);
  };
  const integral = t => { // more and thinner bars, until they are the area
    const f = x => 44 - 58 * exp(-((x + 26) ** 2) / 900) - 84 * exp(-((x - 34) ** 2) / 1300), n = [5, 9, 16, 28][Math.floor(t / 1.6) % 4], w = 164 / n;
    for (let i = 0; i < n; i++) { const x = -82 + i * w, y = f(x + w / 2); c.fillStyle = i % 2 ? '#f7a897' : CORAL; c.fillRect(x, y, w, 56 - y); } plot(f, -84, 84, PLUM, 3.2); line([[-90, 56], [92, 56]]); line([[-82, 64], [-82, -62]]); say('∫ f(x) dx', -28, -66, 27);
  };
  const atom = t => { // electrons on turning orbits
    for (let i = 0; i < 3; i++) { const q = a => { const p = turn([84 * cos(a), 0, 84 * sin(a)], 0, .35 + .1 * sin(t * .5)), r = i * TAU / 6 + t * .16; return [p[0] * cos(r) - p[1] * sin(r), p[0] * sin(r) + p[1] * cos(r)]; }; line(Array.from({ length: 49 }, (_, k) => q(k * TAU / 48)), PLUM, 2.2); ball(...q(t * (1.5 + i * .35) + i * 2), 7, [CORAL, TEAL, WHITE][i]); }
    for (const [x, y, f] of [[-6, -5, PLUM], [7, -4, CORAL], [0, 7, WHITE]]) ball(x, y, 9, f);
  };
  const packet = t => { // a quantum wave packet moving through its envelope
    const mid = 34 * sin(t * .45), g = x => 52 * exp(-((x - mid) ** 2) / 1100); c.setLineDash([5, 6]); plot(x => -8 - g(x), -96, 96, PLUM, 1.6); plot(x => -8 + g(x), -96, 96, PLUM, 1.6); c.setLineDash([]);
    plot(x => -8 - g(x) * cos((x - mid) * .3 - t * 2.4), -96, 96, CORAL, 3.4, 130); say('Ĥψ = Eψ', 0, 74, 28);
  };
  const slits = t => { // two openings, one pattern
    const k = t * 9 % 13; c.save(); c.beginPath(); c.rect(-42, -86, 100, 172); c.clip(); c.beginPath(); for (const y of [-24, 24]) for (let r = k; r < 130; r += 13) { c.moveTo(-42, y - r); c.arc(-42, y, r, -TAU / 4, TAU / 4); } c.strokeStyle = PLUM; c.lineWidth = 1.5; c.stroke(); c.restore();
    lines([[[-42, -86], [-42, -31]], [[-42, -17], [-42, 17]], [[-42, 31], [-42, 86]]], PLUM, 5); lines([0, 1, 2, 3].map(i => [[-94 + i * 13 + k, -60], [-94 + i * 13 + k, 60]]), PLUM, 1.5);
    line([[58, -86], [58, 86]], PLUM, 2); line(Array.from({ length: 87 }, (_, i) => { const y = -86 + i * 2; return [60 + 36 * cos(y * .13) ** 2 * exp(-(y * y) / 3600), y]; }), CORAL, 3.2);
  };
  const flask = t => { // a reaction at work
    const L = 18, w = x => L + 3 * sin(x / 11 + t * 2.2), body = [[-16, -84], [-16, -32], [-66, 66], [-58, 78], [58, 78], [66, 66], [16, -32], [16, -84]];
    c.save(); c.beginPath(); body.forEach(p => c.lineTo(...p)); c.closePath(); c.fillStyle = WHITE; c.fill(); c.clip(); c.beginPath(); c.moveTo(-70, 90); for (let x = -70; x <= 70; x += 5) c.lineTo(x, w(x)); c.lineTo(70, 90); c.fillStyle = '#f7a897'; c.fill();
    for (let i = 0; i < 8; i++) { const k = (t * (.2 + i % 3 * .05) + i / 8) % 1; ball((i * 29 % 84 - 42) * (1 - k * .35), 72 - k * 52, 3 + i % 3 * 2, WHITE, CORAL, 2); } c.restore();
    line(body, PLUM, 3.2, false); line([[-23, -84], [23, -84]], PLUM, 5); for (let i = 0; i < 3; i++) { const k = (t * .28 + i / 3) % 1; ball(6 * sin(k * 7 + i), -52 - k * 58, 2 + k * 5, null, CORAL, 2 * (1 - k)); }
  };
  const sensor = t => { // ArcSense: a device that notices a cable before it burns
    c.setLineDash([9, 7]); c.strokeStyle = PLUM; c.lineWidth = 1.5; c.strokeRect(-94, -94, 188, 188); c.setLineDash([]);
    c.beginPath(); c.roundRect(-44, -76, 88, 54, 9); c.fillStyle = WHITE; c.fill(); c.lineWidth = 3; c.stroke(); for (let i = 0; i < 3; i++) ball(-26 + i * 26, -49, 8, Math.floor(t * 1.6) % 3 === i ? CORAL : WHITE);
    for (let i = 0; i < 4; i++) { const k = (t * .4 + i / 4) % 1; c.globalAlpha = sin(k * Math.PI); c.beginPath(); c.arc(0, 40, 62 - k * 50, TAU * .62, TAU * .88); c.strokeStyle = CORAL; c.lineWidth = 3; c.stroke(); } c.globalAlpha = 1;
    plot(x => 46 + 5 * sin(x / 22), -94, 94, PLUM, 9); plot(x => 46 + 5 * sin(x / 22), -15, 15, CORAL, 9, 10); for (let i = 0; i < 5; i++) { const a = TAU * (.55 + i * .1), r = 13 + 5 * sin(t * 9 + i * 2); line([[cos(a) * 9, 44 + sin(a) * 9], [cos(a) * r, 44 + sin(a) * r]], CORAL, 2.6); }
    say('ArcSense, patent filed', 0, 76, 18);
  };
  const early = t => { // the chemical signal rises long before the smoke does
    const k = Math.min(1, t % 7 / 5), end = -84 + 172 * k, s = (m, w, h) => x => 56 - h / (1 + exp(-(x - m) / w)); line([[-84, -76], [-84, 60], [94, 60]], PLUM, 2.8); plot(s(-28, 11, 112), -84, end, CORAL, 4); plot(s(58, 9, 96), -84, end, TEAL, 4); ball(end, s(-28, 11, 112)(end), 5.5, CORAL, WHITE);
    c.setLineDash([4, 5]); if (k > .4) line([[-28, 60], [-28, 0]], PLUM, 1.6); if (k > .85) line([[58, 60], [58, 8]], PLUM, 1.6); c.setLineDash([]); say('signal', -28, 76, 19); say('smoke', 58, 76, 19);
  };
  const ROWS = [[[fourier, t => model(...MOL, t * .5, .35), sensor, atom, surface], -15], [[flask, packet, early, integral, t => model(...CUBE, t * .4, .45), slits], 12]];

  let W = 0, H = 0, S = 0, tops = [], mask, on = false, frame = 0;
  const measure = () => {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return; const d = Math.min(W < 821 ? 2 : 1.5, devicePixelRatio || 1), bar = 68, room = H - bar;
    canvas.width = W * d; canvas.height = H * d; S = Math.max(104, Math.min(W < 821 ? 150 : 270, room * .4)) / 200; tops = [bar + room * .27, bar + room * .75];
    // What is erased from every frame: soft edges around the hero's own drawings and the menu
    mask = Object.assign(document.createElement('canvas'), { width: canvas.width, height: canvas.height }); const m = mask.getContext('2d'); m.scale(d, d); m.fillStyle = 'rgba(0,0,0,.17)';
    for (const e of document.querySelectorAll('#drawings .w .d')) if (e.offsetWidth) for (let g = 24; g >= 0; g -= 2) { m.beginPath(); m.roundRect(e.offsetLeft - g, e.offsetTop - g, e.offsetWidth + g * 2, e.offsetHeight + g * 2, 10 + g); m.fill(); }
    for (let g = 30; g >= 0; g -= 2) m.fillRect(0, 0, W, bar - 12 + g);
    c.setTransform(d, 0, 0, d, 0, 0); paint(frame);
  };
  const paint = t => {
    if (!mask) return; c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round'; const gap = S * 200 * 1.42;
    ROWS.forEach(([set, speed], r) => { const run = t * speed * Math.max(.6, S) + gap * (r ? .1 : .6); for (let j = Math.ceil((-gap / 2 - run) / gap), x; (x = j * gap + run) < W + gap / 2; j++) { c.save(); c.translate(x, tops[r]); c.scale(S, S); set[(j % set.length + set.length) % set.length](t + r * 3); c.restore(); } });
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'destination-out'; c.drawImage(mask, 0, 0); c.restore();
  };
  // About 30 pictures a second, fewer when the computer is busy, and none while the opening still hides the canvas
  let last = 0, before = 0, beat = 17; const loop = now => {
    if (!on) return; beat += (Math.min(100, now - before) - beat) * .05; before = now;
    if (now - last > (beat > 24 ? 62 : 30)) { frame += Math.min(.1, (now - last) / 1000); last = now; if (W && (now > 6000 || getComputedStyle(canvas).opacity > 0)) paint(frame); }
    requestAnimationFrame(loop);
  };
  frame = 20; new ResizeObserver(measure).observe(canvas); addEventListener('view', measure); document.fonts?.ready.then(measure);
  if (!still) new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = before = performance.now(); beat = 17; requestAnimationFrame(loop); } }).observe(stage);
}
