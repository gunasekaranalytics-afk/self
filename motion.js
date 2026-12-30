// Sideways rails, the career path and the skills hub.
{
  const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), BAR = 68, SVG = 'http://www.w3.org/2000/svg';
  // Run a frame callback only while its element is on screen
  const whileSeen = (el, fn) => {
    let on = false, last = 0;
    const f = t => { if (!on) return; requestAnimationFrame(f); fn(Math.min(50, t - last || 16), t); last = t; };
    new IntersectionObserver(([e]) => { const was = on; on = e.isIntersecting; if (on && !was) { last = performance.now(); requestAnimationFrame(f); } }).observe(el);
  };
  // Horizontal drag for mouse and touch. A drag never counts as a click on a link.
  const drag = (el, move, end = () => {}, skip = () => false) => {
    let id = null, x = 0, sum = 0, live = false, swallow = false;
    el.addEventListener('pointerdown', e => { if (e.button || skip(e)) return; id = e.pointerId; x = e.clientX; sum = 0; live = swallow = false; });
    el.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const d = e.clientX - x; x = e.clientX; sum += d; if (!live && Math.abs(sum) > 6) { live = swallow = true; el.setPointerCapture(id); el.classList.add('held'); } if (live) move(d); });
    const up = e => { if (e.pointerId !== id) return; id = null; if (live) end(); live = false; el.classList.remove('held'); setTimeout(() => swallow = false); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('click', e => { if (swallow) { e.preventDefault(); e.stopPropagation(); } }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
  };

  /* ---------- A rail: on larger screens page scrolling moves it sideways, on phones it is a swipe ---------- */
  const rail = (sec, getStops, onMove, onSize = () => {}) => {
    const pin = sec.querySelector('.pin'), view = sec.querySelector('.view'), track = view.firstElementChild, [prev, next] = sec.querySelectorAll('.arrows button');
    let pinned = false, max = 1, now = -1, stops = [], aim = null, gliding = 0;
    const want = () => pinned ? clamp((BAR - sec.getBoundingClientRect().top) / max) : clamp(view.scrollLeft / max);
    const paint = p => { now = p; track.style.transform = pinned ? `translate3d(${-p * max}px,0,0)` : ''; prev.disabled = p < .004; next.disabled = p > .996; onMove(p); };
    const size = () => {
      if (!sec.offsetWidth) return;
      const keep = pinned ? null : want();
      pinned = !calm && innerWidth > 820 && innerHeight >= 600; sec.style.height = ''; sec.classList.toggle('pinned', pinned);
      onSize(); if (pinned && (pin.scrollHeight > pin.clientHeight + 1 || track.scrollHeight > view.clientHeight + 2)) { pinned = false; sec.classList.remove('pinned'); }
      onSize(); max = Math.max(1, track.offsetWidth - view.clientWidth); if (pinned) { sec.style.height = `${pin.offsetHeight + max}px`; view.scrollLeft = 0; } else if (keep) view.scrollLeft = keep * max;
      stops = getStops(max, pinned); paint(want());
    };
    const halt = () => { cancelAnimationFrame(gliding); aim = null; view.style.scrollSnapType = ''; };
    const glide = p => {
      halt(); const from = view.scrollLeft, to = p * max; if (calm) { view.scrollLeft = to; return; }
      aim = p; view.style.scrollSnapType = 'none'; let t0 = 0;
      const step = t => { t0 ||= t; const k = Math.min(1, (t - t0) / 420); view.scrollLeft = from + (to - from) * (1 - (1 - k) ** 3); if (k < 1) gliding = requestAnimationFrame(step); else halt(); };
      gliding = requestAnimationFrame(step);
    };
    view.addEventListener('touchstart', halt, { passive: true });
    const go = p => pinned ? scrollTo({ top: scrollY + sec.getBoundingClientRect().top - BAR + p * max + 1, behavior: calm ? 'auto' : 'smooth' }) : glide(p);
    prev.addEventListener('click', () => go(stops.filter(s => s < (aim ?? want()) - .012).pop() ?? 0)); next.addEventListener('click', () => go(stops.find(s => s > (aim ?? want()) + .012) ?? 1));
    view.addEventListener('scroll', () => { if (pinned) view.scrollLeft = 0; else paint(want()); }, { passive: true });
    view.addEventListener('focusin', e => { if (!pinned || !e.target.matches(':focus-visible')) return; view.scrollLeft = 0; const r = e.target.getBoundingClientRect(); if (r.left < 0 || r.right > innerWidth) go(clamp((r.left + now * max - innerWidth * .3) / max)); });
    view.addEventListener('wheel', e => { if (pinned && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); scrollBy({ top: e.deltaX, behavior: 'instant' }); } }, { passive: false });
    drag(view, d => { if (pinned) scrollBy({ top: -d * 1.15, behavior: 'instant' }); else view.scrollLeft -= d; }, undefined, e => !pinned && e.pointerType !== 'mouse'); // a finger scrolls the row natively
    if (!calm) whileSeen(sec, dt => { if (!pinned) return; const w = want(), n = now + (w - now) * (1 - Math.exp(-dt / 80)); if (Math.abs(w - now) > .00005) paint(Math.abs(w - n) < .0002 ? w : n); });
    size(); let t, wide = innerWidth; addEventListener('resize', () => { if (!pinned && innerWidth === wide && wide <= 820) return; wide = innerWidth; clearTimeout(t); t = setTimeout(size, 120); }); // a phone's address bar sliding away is not a new size
    addEventListener('view', size); document.fonts?.ready.then(size);
    return { go };
  };

  /* ---------- Products: the line under the cards fills up as you travel ---------- */
  for (const [id, list, shape] of [['research', 'areas', (x, w, f) => 30 + 17 * Math.sin(x * .021 - f) * (.45 + .55 * Math.sin(x * .0042 + 1) ** 2)], ['products', 'built', (x, w, f) => 48 - 34 * (x / w) ** 1.5 + 5 * Math.sin(x * .017 - f) * (1 - x / w * .5)]]) {
    const beam = $(id).querySelector('.beam'), [base, lit] = beam.querySelectorAll('path'), cut = beam.querySelector('rect'), dot = beam.querySelector('circle'), cards = $(list); let p = 0, phase = 0;
    const draw = () => { const w = beam.clientWidth; if (!w) return; let d = ''; for (let x = 0; x <= w + 8; x += 8) d += `${x ? 'L' : 'M'}${x} ${shape(x, w, phase).toFixed(1)}`; base.setAttribute('d', d); lit.setAttribute('d', d); const at = 24 + Math.min(1, Math.max(0, p)) * (w - 48); cut.setAttribute('width', at); dot.setAttribute('cx', at); dot.setAttribute('cy', shape(at, w, phase)); };
    rail($(id), (max, pinned) => [...cards.children].map(c => clamp((pinned ? c.offsetLeft - cards.firstElementChild.offsetLeft : c.offsetLeft + (c.offsetWidth - cards.parentElement.clientWidth) / 2) / max)), v => { p = v; draw(); });
    if (!calm) whileSeen(beam, dt => { phase += dt * .0022; draw(); });
  }

  /* ---------- Experience: the GK mark travels along the road ---------- */
  {
    const list = $('jobs'), items = [...list.children], road = $('road'), me = $('traveller'), lanes = road.querySelectorAll('.lane'), cut = $('roadcut'), H0 = [168, 134, 172, 138, 168, 134, 170, 134];
    let X = [], H = H0, active = -1; const stop = i => (X[i] - X[0]) / (X[X.length - 1] - X[0]);
    const yAt = x => { if (x <= X[0]) return H[0]; for (let i = 1; i < X.length; i++) if (x <= X[i]) { const t = (x - X[i - 1]) / (X[i] - X[i - 1]); return H[i - 1] + (H[i] - H[i - 1]) * t * t * (3 - 2 * t); } return H[X.length - 1]; };
    const place = () => {
      H = innerWidth > 820 && innerHeight < 780 ? H0.map(h => h > 150 ? 120 : 98) : H0;
      X = items.map(li => li.offsetLeft + li.offsetWidth / 2); const w = list.offsetWidth; road.setAttribute('width', w); road.setAttribute('viewBox', `0 0 ${w} 230`);
      let d = ''; for (let x = 0; x <= w; x += 10) d += `${x ? 'L' : 'M'}${x} ${yAt(x).toFixed(1)}`; lanes.forEach(l => l.setAttribute('d', d)); items.forEach((li, i) => li.style.setProperty('--y', H[i] + 'px'));
    };
    const move = p => {
      const x = X[0] + (X[X.length - 1] - X[0]) * p, i = X.reduce((b, v, j) => Math.abs(v - x) < Math.abs(X[b] - x) ? j : b, 0); me.setAttribute('transform', `translate(${x.toFixed(1)} ${(yAt(x) - 4).toFixed(1)})`); cut.setAttribute('width', Math.max(0, x));
      if (i !== active) { active = i; items.forEach((li, j) => { li.classList.toggle('now', j === i); li.classList.toggle('past', j < i); }); }
    };
    const r = rail($('experience'), () => items.map((_, i) => stop(i)), move, place);
    items.forEach((li, i) => li.addEventListener('click', () => r.go(stop(i)))); $('latest').addEventListener('click', () => r.go(1));
  }

  /* ---------- Publications: cards run past, slow down under the pointer, and can be thrown ---------- */
  {
    const box = $('belts'), hold = $('hold'); let belts = [], paused = calm; if (calm) { hold.hidden = true; box.classList.add('still'); }
    const build = () => {
      belts = [...box.children].map((el, i) => {
        const run = el.firstElementChild, set = run.firstElementChild, b = { el, run, x: 0, v: 0, dir: i % 2 ? 1 : -1, w: 0, busy: false };
        const fit = () => { if (!el.clientWidth) return; b.w = set.offsetWidth; while (run.children.length > 1) run.lastChild.remove(); b.on = !calm && b.w > el.clientWidth * .98; el.classList.toggle('fits', !b.on && !calm); if (b.on) { const c = set.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('a').forEach(a => a.tabIndex = -1); run.append(c); if (b.dir > 0 && !b.x) b.x = -b.w; } else { b.x = 0; run.style.transform = ''; } };
        b.fit = fit; fit();
        el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') b.busy = true; }); el.addEventListener('pointerleave', () => b.busy = false);
        el.addEventListener('focusin', e => { if (!b.on || !e.target.matches(':focus-visible')) return; b.focus = true; el.scrollLeft = 0; b.x = -(e.target.offsetLeft - 20); }); el.addEventListener('focusout', () => b.focus = false);
        el.addEventListener('scroll', () => { if (b.on) el.scrollLeft = 0; });
        if (!calm) drag(el, d => { if (!b.on) return; b.drag = true; b.x += d; b.v = b.v * .6 + d * 24; }, () => { b.drag = false; b.v = clamp(b.v, -1400, 1400); });
        return b;
      });
    };
    addEventListener('papers', build); addEventListener('view', () => belts.forEach(b => b.fit())); build(); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => belts.forEach(b => b.fit()), 150); }); document.fonts?.ready.then(() => belts.forEach(b => b.fit()));
    hold.addEventListener('click', () => { paused = !paused; hold.textContent = paused ? 'Run the cards' : 'Pause the cards'; });
    if (!calm) whileSeen(box, dt => { for (const b of belts) { if (!b.on) continue; if (!b.drag) { const goal = paused || b.busy || b.focus ? 0 : b.dir * 46; b.v += (goal - b.v) * (1 - Math.exp(-dt / 260)); b.x += b.v * dt / 1000; } while (b.x <= -b.w) b.x += b.w; while (b.x > 0) b.x -= b.w; b.run.style.transform = `translate3d(${b.x.toFixed(2)}px,0,0)`; } });
  }

  /* ---------- Education: a tree that draws itself down to its roots ---------- */
  {
    const tree = $('tree'), art = $('treeart'), items = [...tree.children].filter(x => x.tagName === 'LI'); let H = 0, grown = calm ? 1 : 0, parts = [];
    const leafs = ['#f2604a', '#6fb1a8', '#b98acb', '#6fb1a8'], leaf = (x, y, a, s, i) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)}) scale(${s})"><path class="leaf" style="--d:${(i % 5) * .09 + .25}s" d="M0 0C7-13 24-14 36 0C24 14 7 13 0 0Z" fill="${leafs[i % 4]}"/></g>`;
    const draw = () => {
      const W = tree.clientWidth; if (!W) return; const small = innerWidth <= 820, cx = small ? 26 : W / 2; H = tree.clientHeight; const sway = y => small ? 0 : Math.sin(y / 150) * 13, wide = y => (small ? 3 : 4) + (y / H) ** 1.2 * (small ? 9 : 19);
      let L = '', R = ''; const foot = H - 64; for (let y = 30; y <= foot; y += 12) { L += `${y > 30 ? 'L' : 'M'}${(cx + sway(y) - wide(y)).toFixed(1)} ${y}`; R = `L${(cx + sway(y) + wide(y)).toFixed(1)} ${y}` + R; }
      const fx = cx + sway(foot), fw = wide(foot), roots = (small ? [-20, 6, 40, 84] : [-190, -105, -34, 40, 118, 200]).map(d => `<path d="M${fx + Math.sign(d) * fw * .45} ${foot - 26}C${fx + d * .2} ${foot + 14} ${fx + d * .6} ${foot + 20} ${fx + d} ${foot + 44 - Math.abs(d) * .06}" stroke-width="${small ? 6 : 9}"/>`).join('');
      let crown = ''; for (let i = 0; i < 46; i++) { const a = -200 + (i * 136) % 220, r = Math.sqrt((i + 1) / 46), q = a * Math.PI / 180; crown += leaf(cx + sway(30) + Math.cos(q) * r * (small ? 13 : 96), (small ? 40 : 52) + Math.sin(q) * r * (small ? 22 : 62), a, small ? .4 : .8 + (i % 3) * .12, i * 3 + (i % 5)); }
      let out = `<defs><clipPath id="treecut"><rect width="${W}" height="0"/></clipPath></defs><g clip-path="url(#treecut)"><path d="${L}${R}Z" fill="#42194f"/><g fill="none" stroke="#42194f" stroke-linecap="round">${roots}</g></g><g class="limb crown" data-y="20">${crown}</g>`;
      items.forEach((li, k) => {
        const left = !small && k % 2 === 0, ey = li.offsetTop + (small ? 40 : 52), ex = small ? li.offsetLeft : left ? li.offsetLeft + li.offsetWidth : li.offsetLeft, sy = Math.min(foot - 10, ey + (small ? 34 : 84)), sx = cx + sway(sy);
        const P = [[sx, sy], [sx + (ex - sx) * .12, sy - 46], [ex - (ex - sx) * .5, ey + 6], [ex, ey]], at = t => [0, 1].map(c => (1 - t) ** 3 * P[0][c] + 3 * (1 - t) ** 2 * t * P[1][c] + 3 * (1 - t) * t * t * P[2][c] + t ** 3 * P[3][c]);
        let g = `<path class="twig" pathLength="1" d="M${P[0]}C${P[1]} ${P[2]} ${P[3]}" fill="none" stroke="#42194f" stroke-linecap="round" stroke-width="${small ? 5 : 8}"/>`;
        (small ? [.5] : [.34, .52, .7, .86]).forEach((t, i) => { const a = at(t), b = at(t + .03), dir = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; g += leaf(...a, dir - 48, small ? .5 : .95, i + k) + leaf(...a, dir + 52, small ? .5 : .8, i + k + 2); });
        out += `<g class="limb" data-y="${sy}">${g}</g>`;
      });
      art.setAttribute('viewBox', `0 0 ${W} ${H}`); art.innerHTML = out; parts = [...art.querySelectorAll('.limb')]; grow();
    };
    const grow = () => { if (!H || !tree.clientWidth) return; const r = tree.getBoundingClientRect(); grown = Math.max(grown, clamp((innerHeight * .88 - r.top) / H)); art.querySelector('rect')?.setAttribute('height', grown * H); parts.forEach(g => g.classList.toggle('on', grown * H >= +g.dataset.y - 2)); };
    draw(); addEventListener('view', draw); addEventListener('scroll', grow, { passive: true }); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 150); }); document.fonts?.ready.then(draw);
  }

  /* ---------- Skills: a data cube joined to every skill. Data runs out along the lines of the chosen group ---------- */
  {
    const box = $('hub'), cv = box.querySelector('canvas'), ctx = cv.getContext('2d'), buttons = [...$('groups').querySelectorAll('button')], { sin, cos, PI, hypot } = Math; let W = 0, H = 0, small = false, spin = 0, vel = 0, pick = 0, touched = calm, clock = 0, beat = 900;
    const rings = SKILLS.map(([, list], i) => ({ w: +(i === 0), tx: .3 + (i % 3) * .34, tz: -1.25 + i * .5, ty: i * .5, r: .62 + (i % 3) * .11, tags: list.map(s => { const e = document.createElement('span'); e.textContent = s; box.append(e); return e; }) }));
    // 27 small blocks, outer faces only: [corners, colour]
    const K = []; for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) [x, y, z].forEach((v, ax) => { if (!v) return; const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const p = [x, y, z].map(n => n * 1.08), o = [0, 1, 2].filter(n => n !== ax); p[ax] += v * .5; p[o[0]] += a * .5; p[o[1]] += b * .5; return p; }); K.push([c, ax, v, (x * 5 + y * 3 + z * 7 + 30) % 4]); });
    const turn = ([x, y, z], tx, tz, ty) => { let a = y * cos(tx) - z * sin(tx); z = y * sin(tx) + z * cos(tx); y = a; a = x * cos(tz) - y * sin(tz); y = x * sin(tz) + y * cos(tz); x = a; return [x * cos(ty) + z * sin(ty), y, z * cos(ty) - x * sin(ty)]; };
    const fit = () => { W = box.clientWidth; H = box.clientHeight; if (!W) return; small = W < 480; const q = Math.min(2, devicePixelRatio || 1); cv.width = W * q; cv.height = H * q; ctx.setTransform(q, 0, 0, q, 0, 0); if (calm) draw(0); };
    const draw = dt => {
      beat += dt; vel *= Math.exp(-dt / 900); spin += (dt * .00026 + vel * dt); ctx.clearRect(0, 0, W, H); const D = [], F = 900, S = small ? H * .43 : Math.min(W * .4, H * .44), cx = W / 2 - (small ? W * .1 : 0), cy = H / 2, front = small ? [0, PI / 2, .62] : [-1.0, 0, 0], put = p => { const k = F / (F - p[2]); return [cx + p[0] * k, cy + p[1] * k, p[2], k]; };
      rings.forEach((g, i) => {
        g.w += ((i === pick ? 1 : 0) - g.w) * (1 - Math.exp(-dt / 230)); if (calm) g.w = +(i === pick);
        const e = g.w * g.w * (3 - 2 * g.w), o = [g.tx, g.tz, g.ty].map((v, j) => v + (front[j] - v) * e), R = S * (small ? .8 : 1) * (g.r + (1 - g.r) * e) * (small ? 1 + e * .25 : 1), pt = a => put(turn([cos(a) * R, 0, sin(a) * R], ...o));
        g.tags.forEach((tag, j) => {
          const a = spin * (i === pick ? 1 : 1.6 + i * .2) * (i % 2 && i !== pick ? -1 : 1) + j / g.tags.length * 2 * PI + i, p = pt(a), z = p[2] / R, show = clamp(e * 2.4 - 1.4) * (small ? clamp(z * 3.2 + .35) : clamp(.93 + z * .1));
          D.push([Math.min(p[2], 0) - .01, () => { ctx.strokeStyle = i === pick ? '#ff9c8b' : '#cfa9dc'; ctx.globalAlpha = .16 + .5 * e; ctx.lineWidth = 1.2 + e * 1.4; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p[0], p[1]); ctx.stroke(); }]);
          if (e > .3) for (const k of [0, .5]) { const t = (beat / 2100 + j * .23 + k) % 1; if (t > .16) D.push([p[2] * t, () => { const s = 9 * p[3]; ctx.globalAlpha = e * Math.min(1, (1 - t) * 6); ctx.fillStyle = k ? '#cfe6e4' : '#f2604a'; ctx.fillRect(cx + (p[0] - cx) * t - s / 2, cy + (p[1] - cy) * t - s / 2, s, s); }]); }
          tag.style.opacity = show.toFixed(2); tag.style.visibility = show < .03 ? 'hidden' : 'visible';
          if (show >= .03) { const half = tag.offsetWidth / 2 + 4; tag.style.transform = `translate(${clamp(p[0], half, W - half).toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,-50%) scale(${(small ? .94 + z * .08 : .9 + z * .14).toFixed(3)})`; tag.style.zIndex = Math.round(50 + z * 40); }
          if (show < .9 && (e > .5 || j < 4)) D.push([p[2], () => { const r = 4.6 * p[3] * (1 + z * .25); ctx.globalAlpha = 1 - show; ctx.fillStyle = e > .5 ? '#ff9c8b' : i % 2 ? '#a8d5cf' : '#b98acb'; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }]);
        });
      });
      const u = S * .125, pose = p => turn(turn(p, 0, 0, spin * 1.8 + .6), .5, .08, 0), shade = [['#8a4aa0', '#a45fbb', '#74398a', '#8a4aa0'], ['#cfe6e4', '#ffffff', '#a8d5cf', '#cfe6e4'], ['#f2604a', '#ff8b77', '#e04f3a', '#f2604a']];
      K.forEach(([c, ax, v, tone]) => { const n = pose([0, 1, 2].map(i => i === ax ? v : 0)); if (n[2] <= .02) return; const q = c.map(p => put(pose(p.map(x => x * u)))), z = q.reduce((s, p) => s + p[2], 0) / 4; D.push([z + S * .05, () => { ctx.globalAlpha = 1; ctx.fillStyle = shade[ax][tone]; ctx.strokeStyle = '#42194f'; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fill(); ctx.stroke(); }]); });
      D.sort((a, c) => a[0] - c[0]).forEach(d => d[1]()); ctx.globalAlpha = 1;
    };
    const choose = i => { pick = i; buttons.forEach((b, j) => b.setAttribute('aria-pressed', j === i)); if (calm) draw(0); };
    buttons.forEach((b, i) => b.addEventListener('click', () => { touched = true; choose(i); })); drag(box, d => { touched = true; vel = clamp(vel - d * .00022, -.006, .006); });
    fit(); choose(0); new ResizeObserver(fit).observe(box);
    if (!calm) whileSeen(box, dt => { clock += dt; if (!touched && clock > 5200) { clock = 0; choose((pick + 1) % rings.length); } draw(dt); });
  }
}
