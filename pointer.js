// A trail of dots and a ring follow the mouse. Nothing is added on touch screens or when the visitor prefers less motion.
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const canvas = document.body.appendChild(Object.assign(document.createElement('canvas'), { id: 'pointer', ariaHidden: 'true' })), c = canvas.getContext('2d');
  const COLOURS = ['#f2604a', '#42194f', '#b98acb', '#6fb1a8'], TAU = Math.PI * 2, tail = [...Array(16)].map(() => [0, 0]), ring = [0, 0, 20]; let sparks = [], x = 0, y = 0, show = 0, moved = 0, inside = false, over = false, on = false, last = 0;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); canvas.width = innerWidth * d; canvas.height = innerHeight * d; c.setTransform(d, 0, 0, d, 0, 0); };
  // His face is never covered: nothing is drawn inside this oval of the portrait
  const me = document.getElementById('me'); let face = null;
  const findFace = () => { const b = me?.getBoundingClientRect(); face = b?.width && b.bottom > 0 ? [b.left + b.width * .5, b.top + b.height * .24, b.width * .22, b.height * .27] : null; };
  const onFace = (px, py, r) => !!face && ((px - face[0]) / (face[2] + r)) ** 2 + ((py - face[1]) / (face[3] + r)) ** 2 < 1;
  // The white edge keeps every dot visible on the dark and the coral sections
  const dot = (px, py, r, colour, a) => { if (onFace(px, py, r)) return; c.globalAlpha = a; c.beginPath(); c.arc(px, py, r, 0, TAU); c.fillStyle = colour; c.fill(); c.lineWidth = 1.2; c.strokeStyle = '#fff'; c.stroke(); };
  const frame = now => {
    const dt = Math.min(50, Math.max(1, now - last)), k = ms => 1 - Math.exp(-dt / ms); last = now; findFace(); c.clearRect(0, 0, innerWidth, innerHeight);
    const awake = inside && now - moved < (over ? 350 : 700); show += ((awake ? 1 : 0) - show) * k(awake ? 90 : 220);
    tail.forEach((p, i) => { const [tx, ty] = i ? tail[i - 1] : [x, y]; p[0] += (tx - p[0]) * k(i ? 30 : 16); p[1] += (ty - p[1]) * k(i ? 30 : 16); });
    ring[0] += (x - ring[0]) * k(70); ring[1] += (y - ring[1]) * k(70); ring[2] += ((over ? 30 : 20) - ring[2]) * k(90);
    if (show > .01) {
      for (let i = tail.length - 1; i > 0; i--) if (Math.hypot(tail[i][0] - x, tail[i][1] - y) > 9) dot(...tail[i], 6.4 - i * .32, COLOURS[i % 4], show * (1 - i / tail.length * .6)); // dots stay clear of the arrow itself
      if (!onFace(...ring)) { c.beginPath(); c.arc(...ring, 0, TAU); if (over) { c.globalAlpha = show * .16; c.fillStyle = '#f2604a'; c.fill(); }
      c.globalAlpha = show * .9; c.lineWidth = 4; c.strokeStyle = '#fff'; c.stroke(); c.lineWidth = 2; c.strokeStyle = over ? '#f2604a' : '#42194f'; c.stroke(); }
    }
    sparks = sparks.filter(s => (s.t += dt) < 620); for (const s of sparks) { const g = s.t / 620, far = s.v * (1 - (1 - g) ** 3); dot(s.x + Math.cos(s.a) * far, s.y + Math.sin(s.a) * far, s.r * (1 - g), s.c, 1 - g); }
    c.globalAlpha = 1; on = show > .01 || awake || sparks.length > 0; if (on) requestAnimationFrame(frame); else c.clearRect(0, 0, innerWidth, innerHeight);
  };
  const wake = () => { if (!on) { on = true; last = performance.now(); requestAnimationFrame(frame); } };
  const target = e => !!e.target.closest?.('a,button,input,select,label,summary,[role=button],#jobs li');
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (show < .02) { tail.forEach(p => { p[0] = e.clientX; p[1] = e.clientY; }); ring[0] = e.clientX; ring[1] = e.clientY; } x = e.clientX; y = e.clientY; moved = performance.now(); inside = true; over = target(e); wake(); }, { passive: true });
  addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; for (let i = 0; i < 12; i++) sparks.push({ x: e.clientX, y: e.clientY, a: i / 12 * TAU + Math.random() * .3, v: 34 + Math.random() * 30, r: 3 + Math.random() * 3, c: COLOURS[i % 4], t: 0 }); wake(); }, { passive: true });
  addEventListener('scroll', () => { over = false; }, { passive: true }); document.documentElement.addEventListener('pointerleave', () => { inside = false; });
  size(); addEventListener('resize', size);
}
