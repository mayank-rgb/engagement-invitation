(() => {
  const C = window.INVITE, A = window.ART, $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  const body = document.body, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  /* ---- fill in text (always as plain text, never HTML) ---- */
  const get = p => p.split('.').reduce((o, k) => (o || {})[k], C) || '';
  $$('[data-t]').forEach(e => { e.textContent = get(e.dataset.t); e.hidden = !e.textContent; });
  $$('[data-first]').forEach(e => e.textContent = C[e.dataset.first].name.trim().split(/\s+/)[0]);
  $$('[data-last]').forEach(e => e.textContent = C[e.dataset.last].name.trim().split(/\s+/).pop());
  const parents = p => [p.father, p.mother].filter(Boolean).join('\n' + (C.and || '& '));
  $$('[data-relation]').forEach(e => { const p = C[e.dataset.relation]; e.textContent = p.relation; e.hidden = !parents(p); });
  $$('[data-parents]').forEach(e => { e.textContent = parents(C[e.dataset.parents]); e.hidden = !e.textContent; });
  const when = new Date(C.dateTime), fmt = o => new Intl.DateTimeFormat(C.locale || 'en-GB', { timeZone: 'Asia/Kolkata', ...o }).format(when);
  const D = {
    day: fmt({ day: 'numeric' }), month: fmt({ month: 'long', year: 'numeric' }), weekday: fmt({ weekday: 'long' }),
    time: fmt({ hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase()
  };
  // other languages: "evening 6:35" wording and that language's digits
  const num = s => C.locale ? s.replace(/\d/g, n => new Intl.NumberFormat(C.locale).format(n)) : s;
  if (C.dayParts) { const [h, m] = new Date(+when + 198e5).toISOString().slice(11, 16).split(':'); D.time = `${C.dayParts.find(d => h < d[0])[1]} ${num(`${h % 12 || 12}:${m}`)} ${C.oclock}`; }
  D.full = `${D.weekday}, ${D.day} ${D.month}`;
  $$('[data-d]').forEach(e => e.textContent = D[e.dataset.d]);
  $('#map').href = C.venue.mapUrl;

  /* ---- artwork ---- */
  $('#defs').innerHTML = `<svg width="0" height="0" style="position:absolute;width:0;height:0">${A.defs}</svg>`;
  $('#garden').innerHTML = A.garden(); $('#face').innerHTML = A.face; $('#ring').innerHTML = A.ring; $('#bouquet').innerHTML = A.bouquet; $('#music').innerHTML = A.ring;
  $$('[data-art]').forEach(e => e.innerHTML = A[e.dataset.art]);
  for (let i = 0; i < 44; i++) { const d = document.createElement('i'), a = Math.random() * 6.28, r = Math.random() * 120; d.style.cssText = `--x:${r * Math.cos(a) | 0}px;--y:${r * Math.sin(a) | 0}px;--d:${(Math.random() * .7).toFixed(2)}s`; $('#dust').append(d); }

  /* ---- ring box ---- */
  const rig = $('#rig'), hero = $('#hero');
  const fit = () => rig.style.transform = `scale(${Math.min(hero.clientWidth / 400, hero.clientHeight / 640)})`;
  addEventListener('resize', fit); fit();
  const LH = 40, BH = 112, leaves = 13;
  $('#mech').innerHTML = `<path id="pCol" fill="url(#marble)"/><ellipse id="pTop" fill="#fbf7ea" stroke="#d2c498" stroke-width="2"/><ellipse id="shade" fill="#7c6a3a" opacity=".28"/>
    <g id="base"><path id="bSide" fill="url(#ivorySide)"/><ellipse id="bRim" fill="#fbf3dc" stroke="#b48a3a" stroke-width="2"/><ellipse id="bIn" fill="url(#inside)"/><path id="bBand" fill="#d9b766" opacity=".55"/><path id="bL1" class="l"/><path id="bL2" class="l"/><path id="bL3" class="l"/><path id="bP" fill="none" stroke="#fff3cd" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="0 7"/>
    ${Array.from({ length: leaves }, () => `<g class="m">${A.acanthus(30, '#a37a2c')}<g transform="translate(-.8 -1)">${A.acanthus(30, '#fbeec4')}</g></g>`).join('')}</g>`;
  $$('#mech .l').forEach(e => { e.setAttribute('fill', 'none'); e.setAttribute('stroke', '#b48a3a'); e.setAttribute('stroke-width', '2.6'); });
  const ms = $$('#mech .m'), set = (id, o) => { const e = $('#' + id); for (const k in o) e.setAttribute(k, o[k]); };
  const side = (x, y, r, k, h) => `M${x - r} ${y}A${r} ${r * k} 0 0 0 ${x + r} ${y}V${y + h}A${r} ${r * k} 0 0 1 ${x - r} ${y + h}Z`;
  const arc = (x, y, r, k) => `M${x - r} ${y}A${r} ${r * k} 0 0 0 ${x + r} ${y}`;
  const sin = k => Math.sqrt(Math.max(0, 1 - k * k));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const key = (t, ...f) => { for (let i = 1; i < f.length; i++) if (t < f[i][0]) { const [a, v] = f[i - 1], [b, w] = f[i]; return t <= a ? v : v + (w - v) * ease((t - a) / (b - a)); } return f[f.length - 1][1]; };
  const END = 4;
  const draw = t => {
    const kb = key(t, [0, .86], [1.2, .36]), sb = sin(kb);
    const by = key(t, [0, 316], [1.2, 400]) + LH * sb, fade = key(t, [3, 1], [3.9, 0]), R = 166, h = BH * sb, gy = by + h;
    set('pTop', { cx: 200, cy: gy + 2, rx: 232, ry: 232 * kb }); set('pCol', { d: side(200, gy + 2, 222, kb, 420) });
    set('shade', { cx: 200, cy: gy + 7, rx: R + 10, ry: (R + 10) * kb });
    set('bSide', { d: side(200, by, R, kb, h) }); set('bRim', { cx: 200, cy: by, rx: R, ry: R * kb }); set('bIn', { cx: 200, cy: by, rx: R - 9, ry: (R - 9) * kb });
    set('bBand', { d: side(200, by + h * .42, R, kb, h * .46) });
    [['bL1', .16], ['bL2', .42], ['bL3', .88]].forEach(([id, q]) => set(id, { d: arc(200, by + h * q, R, kb) })); set('bP', { d: arc(200, by + h * .96, R, kb) });
    ms.forEach((m, i) => { const a = (i - (leaves - 1) / 2) / leaves * Math.PI, c = Math.cos(a); m.setAttribute('transform', `translate(${200 + R * Math.sin(a)} ${by + R * kb * c + h * .84}) scale(${Math.max(.05, c)} ${sb})`); });
    $('#mech').style.opacity = fade;
    const k = key(t, [0, .86], [1.2, .36], [2, .4], [3.2, 1]), s = sin(k), lr = key(t, [0, 170], [2, 170], [3.2, 180]) / 180;
    const ly = key(t, [0, 316], [1.2, 400], [2.1, 268], [3.2, 262]), lx = key(t, [1.2, 200], [2.1, 190], [3.2, 200]), rot = key(t, [1.2, 0], [2.1, -19], [3.2, 0]);
    $('#lid').style.transform = `translate(${lx}px,${ly}px) rotate(${rot}deg)`; $('#face').style.transform = `scale(${lr},${lr * k})`;
    const r2 = 178 * lr; set('lidSide', { d: side(0, 0, r2, k, LH * s) }); set('lidLine', { d: arc(0, LH * s, r2, k) }); set('lidPearls', { d: arc(0, LH * s * .55, r2, k) });
    $('.lidside').style.opacity = s < .1 ? 0 : 1;
    const off = key(t, [2.1, 0], [3.1, 1]);
    $('#ring').style.transform = `translate(${lx + off * 130}px,${ly + 20 * k - off * 40}px) rotate(${rot + off * 50}deg) scale(${1 - off * .4})`; $('#ring').style.opacity = 1 - off;
  };
  draw(0);
  let started = false, finished = false;
  const finish = () => { if (finished) return; finished = started = true; draw(END); body.classList.add('playing', 'fading', 'opened'); body.classList.remove('locked'); $('#music').hidden = false; };
  const open = () => {
    if (started) return; started = true; body.classList.add('playing');
    if (C.musicOnOpen) music(true);
    if (calm) return finish();
    let t0; const step = now => { if (finished) return; t0 ??= now; const t = (now - t0) / 1000; draw(Math.min(t, END)); if (t > 2.5) body.classList.add('fading'); if (t > 3.1) body.classList.add('opened'); t < END ? requestAnimationFrame(step) : finish(); };
    requestAnimationFrame(step);
  };
  $('#open').onclick = open; $('#skip').onclick = finish;
  scrollTo(0, 0); if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  // scroll cues: glide to the next section without changing the page address
  $$('.next').forEach(e => e.addEventListener('click', ev => { ev.preventDefault(); $(e.getAttribute('href')).scrollIntoView(); }));

  /* ---- sections fade in ---- */
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 }); $$('.reveal').forEach(e => io.observe(e)); }
  else $$('.reveal').forEach(e => e.classList.add('in'));

  /* ---- scratch to reveal ---- */
  const box = $('#scratch'), cv = $('#foil'), cx = cv.getContext('2d', { willReadFrequently: true });
  cv.width = cv.height = 640;
  const reveal = () => { box.classList.add('ready', 'touched', 'revealed'); $('#dateText').removeAttribute('aria-hidden'); $('#hint').hidden = true; $('#revealBtn').hidden = true; };
  const img = new Image();
  img.onload = () => { cx.drawImage(img, 0, 0, 640, 640); box.classList.add('ready'); };
  img.onerror = reveal;
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(A.medallion);
  let last = null, moves = 0;
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 640, (e.clientY - r.top) / r.height * 640]; };
  const rub = e => { if (!last) return; const p = pt(e); cx.globalCompositeOperation = 'destination-out'; cx.lineWidth = 96; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(...last); cx.lineTo(p[0] + .1, p[1]); cx.stroke(); last = p; if (++moves % 8 === 0) check(); };
  const check = () => { const d = cx.getImageData(140, 140, 360, 360).data; let n = 0, c = 0; for (let i = 3; i < d.length; i += 160) { n++; if (d[i] < 60) c++; } if (c / n > .5) reveal(); };
  cv.addEventListener('pointerdown', e => { box.classList.add('touched'); last = pt(e); cv.setPointerCapture(e.pointerId); rub(e); });
  cv.addEventListener('pointermove', rub);
  ['pointerup', 'pointercancel'].forEach(n => cv.addEventListener(n, () => { if (last) check(); last = null; }));
  $('#revealBtn').onclick = reveal;

  /* ---- countdown ---- */
  const pad = n => num(String(n).padStart(2, '0'));
  const tick = () => {
    const s = Math.floor((when - Date.now()) / 1000);
    if (s <= 0) { $('#count').hidden = true; $('#today').hidden = false; $('#today').textContent = s > -6 * 3600 ? C.begun || 'The celebration has begun!' : C.ended || 'Thank you for celebrating with us'; clearInterval(timer); return; }
    $('#cd').textContent = pad(Math.floor(s / 86400)); $('#ch').textContent = pad(Math.floor(s / 3600) % 24); $('#cm').textContent = pad(Math.floor(s / 60) % 60); $('#cs').textContent = pad(s % 60);
  };
  const timer = setInterval(tick, 1000); tick();

  /* ---- music: your file, or a small original music-box tune ---- */
  let audio, ctx, out, loop, bar = 0, next = 0;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const note = (n, t, v, len) => [1, 2.01].forEach((m, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = hz(n) * m; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v / (1 + i * 3), t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + len / (1 + i)); o.connect(g).connect(out); o.start(t); o.stop(t + len + .1); });
  const chords = [[50, 57, 62, 66], [47, 54, 59, 62], [43, 50, 59, 62], [45, 52, 57, 61]], tune = [[78, 0, 76], [74, 0, 78], [79, 78, 74], [76, 0, 73], [81, 0, 78], [74, 76, 78], [79, 0, 76], [74, 0, 0]];
  const schedule = () => { while (next < ctx.currentTime + 1) { const c = chords[bar % 4], m = tune[bar % 8]; for (let i = 0; i < 6; i++) note(c[[0, 2, 3, 1, 3, 2][i]] + (i ? 12 : 0), next + i * .42, .05, 2); m.forEach((n, i) => n && note(n, next + i * .84, .1, 2.6)); next += 2.52; bar++; } };
  function music(on) {
    $('#music').setAttribute('aria-pressed', on); $('#music').setAttribute('aria-label', on ? C.pauseLabel || 'Pause music' : C.playLabel || 'Play music');
    if (C.music) { audio ??= Object.assign(new Audio(C.music), { loop: true, volume: .6 }); on ? audio.play().catch(() => music(false)) : audio.pause(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!ctx) { if (!on) return; ctx = new AC(); out = ctx.createGain(); out.gain.value = .55; const d = ctx.createDelay(), f = ctx.createGain(); d.delayTime.value = .33; f.gain.value = .25; out.connect(ctx.destination); out.connect(d).connect(f).connect(ctx.destination); }
    clearInterval(loop);
    if (on) { ctx.resume(); next = Math.max(next, ctx.currentTime + .1); schedule(); loop = setInterval(schedule, 400); } else ctx.suspend();
  }
  $('#music').onclick = () => music($('#music').getAttribute('aria-pressed') !== 'true');
  let resume = false;
  document.addEventListener('visibilitychange', () => { if (document.hidden) { resume = $('#music').getAttribute('aria-pressed') === 'true'; if (resume) music(false); } else if (resume) music(true); });
})();
