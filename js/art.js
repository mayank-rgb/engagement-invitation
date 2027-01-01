/* All illustrations are drawn here as SVG. Original artwork, no image files. */
window.ART = (() => {
  const f = n => +n.toFixed(2), rad = a => a * Math.PI / 180;
  const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const svg = (vb, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" ${extra}>${body}</svg>`;
  const g = (t, body, extra = '') => `<g transform="${t}" ${extra}>${body}</g>`;
  const stops = a => a.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('');
  const lin = (id, a, v = 'x1="0" y1="0" x2="1" y2="1"') => `<linearGradient id="${id}" ${v}>${stops(a)}</linearGradient>`;
  const rg = (id, a, v = '') => `<radialGradient id="${id}" ${v}>${stops(a)}</radialGradient>`;
  const V = 'x1="0" y1="0" x2="0" y2="1"', H = 'x1="0" y1="0" x2="1" y2="0"';

  const defs = '<defs>' +
    lin('gold', [[0, '#a87a28'], [.28, '#f0d88f'], [.5, '#c2923a'], [.72, '#fdeebb'], [1, '#9c6f22']]) +
    lin('goldSoft', [[0, '#d9bd78'], [.35, '#fbf0cb'], [.6, '#d8b96c'], [1, '#b8924a']]) +
    rg('goldDeep', [[0, '#c99a3c'], [.6, '#a87826'], [1, '#7c5615']]) +
    lin('ivorySide', [[0, '#c9ad70'], [.16, '#f3e6c4'], [.42, '#fffaea'], [.75, '#ecdcb2'], [1, '#b89a5c']], H) +
    rg('ivory', [[0, '#fffdf6'], [.75, '#fbf4e2'], [1, '#efe2c2']]) +
    lin('inside', [[0, '#8d6e36'], [.6, '#cdb077'], [1, '#f0e2bd']], V) +
    lin('marble', [[0, '#d8cfb8'], [.3, '#faf6ea'], [.6, '#f2ebd8'], [1, '#cfc4a6']], H) +
    lin('petal', [[0, '#fffefa'], [.45, '#faf1dc'], [1, '#cfb37c']], V) +
    lin('blush', [[0, '#fff6f2'], [.5, '#f7ddd4'], [1, '#d9a796']], V) +
    lin('leaf', [[0, '#587534'], [1, '#a8bd76']], H) +
    lin('leafD', [[0, '#3f5c2a'], [1, '#7f9a52']], H) +
    lin('leafL', [[0, '#9db272'], [1, '#d3deb0']], H) +
    lin('ribbon', [[0, '#e9dab4'], [.3, '#fffbee'], [.6, '#ead9b0'], [1, '#fdf6e2']], H) +
    lin('gem', [[0, '#ffffff'], [.5, '#cfe6ec'], [1, '#8fb7c4']]) +
    rg('glow', [[0, '#fffbe3', .95], [.5, '#fff3c4', .5], [1, '#fff3c4', 0]]) +
    '<filter id="b4" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>' +
    '<filter id="b9" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter></defs>';

  /* ---------- botanicals ---------- */
  const leaf = (x, y, L, a, fill = 'leaf', w = .3) => g(`translate(${f(x)} ${f(y)}) rotate(${f(a)})`,
    `<path d="M0 0C${f(L * .2)} ${f(-L * w)} ${f(L * .7)} ${f(-L * w)} ${L} 0C${f(L * .7)} ${f(L * w)} ${f(L * .2)} ${f(L * w)} 0 0Z" fill="url(#${fill})"/><path d="M0 0L${f(L * .85)} 0" stroke="#fff" stroke-opacity=".4" stroke-width="${f(Math.max(.4, L * .025))}"/>`);
  const petal = (w, h, a, fill) => `<path transform="rotate(${f(a)})" d="M0 0C${f(-w * 1.25)} ${f(-h * .25)} ${f(-w * 1.05)} ${f(-h * 1.02)} 0 ${f(-h * .95)}C${f(w * 1.05)} ${f(-h * 1.02)} ${f(w * 1.25)} ${f(-h * .25)} 0 0Z" fill="url(#${fill})" stroke="#c9ad74" stroke-opacity=".55" stroke-width="${f(Math.max(.25, h * .012))}"/>`;
  const rose = (x, y, r, rot = 0, fill = 'petal') => {
    let s = '';
    [[1, 6, .62], [.8, 5, .66], [.6, 5, .68], [.42, 4, .74], [.27, 3, .85]].forEach(([k, n, w], i) => {
      for (let j = 0; j < n; j++) s += petal(r * k * w, r * k, i * 37 + j * 360 / n, fill);
    });
    s += `<path d="M${f(-r * .1)} 0C${f(-r * .1)} ${f(-r * .15)} ${f(r * .13)} ${f(-r * .13)} ${f(r * .1)} ${f(r * .02)}C${f(r * .07)} ${f(r * .11)} ${f(-r * .05)} ${f(r * .09)} ${f(-r * .03)} 0" fill="none" stroke="#b8975a" stroke-width="${f(r * .03)}"/>`;
    return g(`translate(${f(x)} ${f(y)}) rotate(${rot})`, s);
  };
  const blossom = (x, y, r, rot = 0, fill = 'petal') => {
    let s = '';
    for (let j = 0; j < 5; j++) s += petal(r * .48, r, j * 72, fill);
    return g(`translate(${f(x)} ${f(y)}) rotate(${f(rot)})`, s + `<circle r="${f(r * .2)}" fill="#d8ae4c"/>`);
  };
  const baby = (x, y, r, n, seed) => { // baby's breath
    const R = rng(seed); let s = '';
    for (let i = 0; i < n; i++) { const a = R() * 360, d = r * Math.sqrt(R()), px = d * Math.cos(rad(a)), py = d * Math.sin(rad(a)); s += `<path d="M0 ${f(r * .9)}L${f(px)} ${f(py)}" stroke="#a9b985" stroke-width=".5" opacity=".6"/><circle cx="${f(px)}" cy="${f(py)}" r="${f(1.6 + R() * 1.8)}" fill="#fffdf4" stroke="#dccb9d" stroke-width=".4"/>`; }
    return g(`translate(${x} ${y})`, s);
  };
  const cluster = (x, y, s, flip = 1) => g(`translate(${x} ${y}) scale(${s * flip} ${s})`,
    leaf(-8, 10, 66, 155, 'leafD') + leaf(-4, 20, 60, 115) + leaf(10, 20, 58, 62, 'leafD') + leaf(12, -10, 56, -25) + leaf(-12, -14, 54, 215) + leaf(0, -18, 48, -80, 'leafD') +
    baby(44, 12, 20, 22, 7) + rose(0, 0, 40, 12) + rose(33, 30, 21, 40) + blossom(-34, 28, 13, 10) + blossom(36, -20, 10, 30));
  const along = (pts, step, fn) => { let n = 0; for (let i = step; i < pts.length - 1; i += step) { const [x, y] = pts[i], [x2, y2] = pts[i + 1]; fn(x, y, Math.atan2(y2 - y, x2 - x) * 180 / Math.PI, n++); } };
  const poly = p => 'M' + p.map(q => `${f(q[0])} ${f(q[1])}`).join('L');

  /* ---------- gold ornament ---------- */
  const half = [[-.1, -.1, -.28, -.08, -.3, -.22], [-.2, -.24, -.17, -.28, -.2, -.34], [-.34, -.38, -.36, -.52, -.3, -.6], [-.2, -.58, -.16, -.6, -.15, -.68], [-.16, -.8, -.08, -.92, 0, -1]];
  const acanthus = (L, c, w = 1) => {
    let d = 'M0 0'; half.forEach(p => d += 'C' + p.map((v, i) => f(v * L * (i % 2 ? 1 : w))).join(' '));
    for (let i = 4; i >= 0; i--) { const p = half[i], e = i ? half[i - 1].slice(4) : [0, 0]; d += 'C' + [-p[2], p[3], -p[0], p[1], -e[0], e[1]].map((v, j) => f(v * L * (j % 2 ? 1 : w))).join(' '); }
    return `<path d="${d}Z" fill="${c}"/>`;
  };
  const scroll = (s, c, sw = 2.6) => `<path transform="scale(${s})" d="M0 0C6 -20 34 -26 38 -6C40 8 20 12 20 0C20 -7 30 -8 30 -1" fill="none" stroke="${c}" stroke-width="${f(sw / Math.abs(s))}" stroke-linecap="round"/>`;
  const emboss = (fn, dark, light, mid, o = 1) => g(`translate(${o} ${f(o * 1.3)})`, fn(dark)) + g(`translate(${-.8 * o} ${-o})`, fn(light)) + fn(mid);
  const spin = (n, fn, off = 0) => { let s = ''; for (let i = 0; i < n; i++) s += g(`rotate(${f(off + i * 360 / n)})`, fn(i)); return s; };
  const pearls = (r, c, w, gap) => `<circle r="${r}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="0 ${f(2 * Math.PI * r / Math.round(2 * Math.PI * r / gap))}"/>`;
  const mini = (r, c) => { let s = ''; for (let j = 0; j < 6; j++) s += `<ellipse transform="rotate(${j * 60})" cy="${f(-r * .6)}" rx="${f(r * .3)}" ry="${f(r * .5)}" fill="${c}"/>`; return s + `<circle r="${f(r * .22)}" fill="${c}"/>`; };

  // round carved frame, radius 180
  const frame = (center = 'url(#ivory)') => `<circle r="180" fill="url(#gold)"/><circle r="176" fill="#e6d3a0"/><circle r="176" fill="url(#goldSoft)" opacity=".75"/>` +
    emboss(c => spin(24, i => i % 3 ? g('translate(0 -144)', acanthus(26, c, .9)) : g('translate(0 -160)', mini(13, c))) + spin(24, i => g('translate(0 -148)', scroll(.5, c, 2) + g('scale(-1 1)', scroll(.5, c, 2))), 7.5), '#9b7530', '#fffbe9', '#f5e7bf', .9) +
    pearls(173, '#fff6d8', 3.4, 5) + `<circle r="142" fill="none" stroke="url(#gold)" stroke-width="5"/>` + pearls(137, '#dcc07c', 3, 5) + `<circle r="134" fill="${center}"/><circle r="133" fill="none" stroke="#c9a964" stroke-opacity=".5"/>`;
  const relief = g('translate(0 44)', emboss(c => [1, -1].map(m => g(`scale(${m} 1)`, `<path d="M18 2C50 8 84 -14 92 -58" fill="none" stroke="${c}" stroke-width="2"/>` +
    [[38, 4, 24, 40], [52, -1, 26, -75], [62, -8, 24, 25], [74, -20, 24, -110], [82, -32, 22, 0], [90, -50, 22, -95]].map(([x, y, L, a]) => g(`translate(${x} ${y}) rotate(${a + 90})`, acanthus(L, c, .9))).join(''))).join('') +
    g('translate(0 42)', acanthus(26, c)), '#c7ab6e', '#ffffff', '#f3e7c8', 1) + rose(0, 6, 34, 8));
  const medallion = svg('-180 -180 360 360', defs + spin(36, () => g('translate(0 -158)', `<path d="M-9 4C-12 -10 -3 -16 0 -18C3 -16 12 -10 9 4" fill="none" stroke="#b98a31" stroke-width="2.6"/><circle cy="-9" r="2.6" fill="#e9cb7a"/><circle cy="-19" r="2.3" fill="#c99b3e"/>`)) +
    `<circle r="158" fill="url(#gold)"/><circle r="152" fill="url(#goldDeep)"/>` + pearls(147, '#f3dc98', 4.4, 6.5) + `<circle r="140" fill="none" stroke="#e3c06a" stroke-width="2.5"/>` +
    emboss(c => spin(8, () => g('translate(0 -28)', acanthus(62, c, 1.05)) + g('translate(0 -92)', acanthus(42, c, 1.1))) + spin(8, () => [1, -1].map(m => g(`scale(${m} 1)`, g('translate(2 -40) rotate(-20)', scroll(1.15, c, 4)) + g('translate(3 -92) rotate(-16)', scroll(.95, c, 3.6)) + g('translate(14 -104) rotate(38)', acanthus(28, c, .9)))).join('') + `<path d="M0 -30L0 -94" stroke="${c}" stroke-width="3"/>` + g('translate(0 -122)', mini(12, c)), 22.5), '#5a3c0c', '#fff0b9', 'url(#gold)', 1.3) +
    blossom(0, 0, 30, 0), 'width="720" height="720"');

  const ringBody = `<ellipse cx="50" cy="82" rx="32" ry="36" fill="none" stroke="#8c641d" stroke-width="7.5"/><ellipse cx="50" cy="81" rx="32" ry="36" fill="none" stroke="url(#gold)" stroke-width="6"/><ellipse cx="50" cy="81" rx="30.4" ry="34.4" fill="none" stroke="#fff3c5" stroke-width="1"/><path d="M38 40L44 50H56L62 40" fill="none" stroke="#c2923a" stroke-width="3"/><path d="M36 20H64L74 31L50 50L26 31Z" fill="url(#gem)" stroke="#86aab5" stroke-width=".8"/><path d="M26 31H74M36 20L42 31L50 50L58 31L64 20M42 31L50 20L58 31" fill="none" stroke="#fff" stroke-width="1"/>`;
  const ring = svg('0 0 100 124', ringBody);
  const rings = g('translate(-42 0)', g('scale(.34)', ringBody) + g('translate(22 12) rotate(14) scale(.3)', ringBody));

  /* ---------- garden backdrop ---------- */
  const garden = () => {
    const R = rng(42); let s = `<defs>${lin('sky', [[0, '#e9eed2'], [.4, '#f6f3dc'], [1, '#dfe3bf']], V)}</defs><rect width="400" height="800" fill="url(#sky)"/><circle cx="210" cy="170" r="210" fill="url(#glow)"/><g filter="url(#b9)">`;
    for (let i = 0; i < 46; i++) { const side = i % 2, x = side ? 400 - R() * 120 : R() * 120, y = 60 + R() * 440; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(20 + R() * 34)}" fill="${['#8fa763', '#b5c58a', '#748f4c', '#cdd8a8', '#a3b876'][i % 5]}" opacity=".7"/>`; }
    s += `<path d="M150 330Q205 300 250 330L330 560H70Z" fill="#f4ecd6"/></g><g filter="url(#b4)">`;
    for (let i = 0; i < 44; i++) { const x = i % 2 ? 400 - R() * 105 : R() * 105; s += `<circle cx="${f(x)}" cy="${f(100 + R() * 400)}" r="${f(5 + R() * 10)}" fill="${['#fffdf3', '#fbe6dc', '#fffaf0'][i % 3]}" opacity=".9"/>`; }
    s += '</g>';
    for (let i = 0; i < 46; i++) { const x = R() * 400, e = Math.abs(x - 200) / 200; s += leaf(x, -6 + R() * 34 * e + e * 20, 22 + R() * 24, 40 + R() * 100, ['leaf', 'leafD', 'leafL'][i % 3]); }
    return svg('0 0 400 800', s, 'preserveAspectRatio="xMidYMid slice"');
  };

  /* ---------- bits for the sections ---------- */
  const sprigHalf = c => `<path d="M0 0C14 -12 32 -8 42 0C50 6 60 4 62 -3C63 -9 55 -10 54 -5" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>` + [[14, -6, 15, -40], [26, -7, 15, 35], [36, -3, 13, -50]].map(([x, y, L, a]) => g(`translate(${x} ${y}) rotate(${a + 90})`, acanthus(L, c, .8))).join('');
  const sprig = svg('-70 -26 140 56', [1, -1].map(m => g(`scale(${m} 1)`, sprigHalf('#b8913f'))).join('') + acanthus(24, '#b8913f') + g('rotate(180)', acanthus(24, '#c9a557', .8)));
  const crest = svg('-70 -32 140 64', [1, -1].map(m => g(`scale(${m} 1)`, sprigHalf('#b8913f'))).join('') + acanthus(30, '#b8913f') + g('rotate(180)', acanthus(28, '#b8913f')) + blossom(0, 0, 15, 0));
  const roseTop = svg('-70 -32 140 64', leaf(-8, 4, 52, 172, 'leafD') + leaf(-8, 2, 44, 198) + leaf(8, 4, 52, 8, 'leafD') + leaf(8, 2, 44, -18) + leaf(0, 8, 28, 120) + leaf(0, 8, 28, 60) + rose(0, 0, 27, 15));
  const garland = (() => {
    const p = []; for (let x = 0; x <= 400; x += 2) p.push([x, 34 + Math.sin(x / 400 * Math.PI * 4) * 12 + Math.sin(x / 23) * 2]);
    let s = `<path d="${poly(p)}" fill="none" stroke="#8a7a3c" stroke-width="1.6"/>`;
    along(p, 5, (x, y, a, n) => { s += leaf(x, y, 15 + n % 3 * 3, a + (n % 2 ? 50 : -50), ['leaf', 'leafD', 'leafL'][n % 3]); });
    along(p, 17, (x, y, a, n) => { s += n % 3 === 1 ? rose(x, y, 11, n * 30) : blossom(x, y, 8, n * 25); });
    return svg('0 0 400 70', s);
  })();
  const hanger = (() => {
    const p = []; for (let x = 0; x <= 400; x += 2) p.push([x, 20 + Math.sin(x / 400 * Math.PI * 4 + 1) * 5]);
    let s = `<path d="${poly(p)}" fill="none" stroke="#b8913f" stroke-width="1.8"/>`;
    [50, 150, 250, 350].forEach(x => { s += `<path d="M${x} ${f(p[x / 2][1])}V70" stroke="#b8913f" stroke-width="2.6" stroke-dasharray="0 4" stroke-linecap="round"/>` + leaf(x, 66, 16, 160, 'leafD') + leaf(x, 66, 16, 20); });
    return svg('0 0 400 70', s + leaf(4, 20, 22, -20) + leaf(396, 24, 22, 200) + leaf(196, 20, 30, 170, 'leafD') + leaf(204, 20, 30, 10) + rose(200, 20, 13) + blossom(180, 20, 8) + blossom(221, 20, 8));
  })();
  const vine = (() => {
    const p = []; for (let y = 0; y <= 500; y += 2) p.push([32 + Math.sin(y / 42) * 13, y]);
    let s = `<path d="${poly(p)}" fill="none" stroke="#a3a164" stroke-width="1.5"/>`;
    along(p, 8, (x, y, a, n) => { s += leaf(x, y, 13 + n % 3 * 4, a + (n % 2 ? 60 : -60), ['leaf', 'leafL', 'leafD'][n % 3]); });
    along(p, 31, (x, y, a, n) => { s += n % 2 ? rose(x, y, 12, n * 20) : blossom(x, y, 9, n * 20); });
    return svg('0 0 70 500', s);
  })();
  const dateFrame = svg('-180 -180 360 360', frame());

  /* ---------- swing under a floral arch ---------- */
  const swing = (() => {
    const R = rng(77); let s = '<circle cx="200" cy="215" r="170" fill="url(#glow)"/><g filter="url(#b9)">';
    for (let i = 0; i < 70; i++) { const x = R() * 400, e = Math.abs(x - 200) / 200; s += `<circle cx="${f(x)}" cy="${f(400 - R() * (70 + e * 210))}" r="${f(16 + R() * 22)}" fill="${['#8ba35c', '#adc07d', '#6f8b48', '#cbd8a4'][i % 4]}" opacity=".62"/>`; }
    s += '</g><path d="M60 392Q200 360 340 392L400 440H0Z" fill="#f1e8cd"/>';
    const col = x => `<rect x="${x - 11}" y="150" width="22" height="236" fill="url(#marble)" stroke="#c9b27a" stroke-width=".8"/>${[-5, 0, 5].map(d => `<path d="M${x + d} 156V380" stroke="#c9b98c" stroke-opacity=".7"/>`).join('')}<rect x="${x - 16}" y="142" width="32" height="11" rx="2" fill="url(#gold)"/><rect x="${x - 17}" y="380" width="34" height="13" rx="2" fill="url(#marble)" stroke="#c9b27a"/>`;
    s += col(92) + col(308) + '<path d="M92 146A108 100 0 0 1 308 146" fill="none" stroke="#a87c2c" stroke-width="13"/><path d="M92 146A108 100 0 0 1 308 146" fill="none" stroke="#f0d88f" stroke-width="8" stroke-dasharray="4 4"/>';
    s += '<g class="sway"><path d="M140 84V318M260 84V318" stroke="#b8913f" stroke-width="3.4" stroke-dasharray="5 2.5"/><path d="M132 300Q130 262 158 264Q172 238 200 238Q228 238 242 264Q270 262 268 300Z" fill="#f8f1de" stroke="#c9ad6c" stroke-width="2"/>' +
      '<path d="M170 262V298M200 250V298M230 262V298" stroke="#dfd0a6"/><rect x="130" y="296" width="140" height="18" rx="9" fill="#fffaec" stroke="#c9ad6c"/><circle cx="138" cy="290" r="12" fill="#fdf7e6" stroke="#c9ad6c"/><circle cx="262" cy="290" r="12" fill="#fdf7e6" stroke="#c9ad6c"/><rect x="126" y="314" width="148" height="9" rx="3" fill="url(#gold)"/>' + g('translate(203 268) scale(.9)', rings) + '</g>';
    for (let i = 0; i <= 44; i++) { const t = Math.PI * (1 - i / 44), x = 200 + 110 * Math.cos(t), y = 144 - 102 * Math.sin(t); s += leaf(x, y, 20 + R() * 12, R() * 360, ['leaf', 'leafD', 'leafL'][i % 3]); if (i % 4 === 0) s += rose(x + R() * 8 - 4, y + R() * 8 - 4, 13 + R() * 6, i * 20); else if (i % 4 === 2) s += blossom(x, y, 9, i * 9); }
    [92, 308].forEach(x => { for (let i = 0; i < 24; i++) { const y = 150 + i * 10, px = x + Math.sin(i * .9) * 13; s += leaf(px, y, 15 + R() * 8, R() * 360, ['leaf', 'leafD', 'leafL'][i % 3]); if (i % 6 === 3) s += rose(px, y, 11, i * 11); } });
    [44, 356].forEach(x => s += g(`translate(${x} 352)`, '<circle r="44" fill="url(#glow)"/><path d="M-12 -16H12L15 24H-15Z" fill="#fff3c0" stroke="#a87c2c" stroke-width="2"/><path d="M-14 -16L0 -30L14 -16Z" fill="url(#gold)"/><circle cy="-34" r="4" fill="none" stroke="#a87c2c" stroke-width="1.6"/><path d="M0 -4Q6 6 0 13Q-6 6 0 -4Z" fill="#f0a83a"/><rect x="-17" y="23" width="34" height="5" fill="url(#gold)"/>'));
    for (let i = 0; i < 74; i++) { const x = i % 2 ? R() * 112 : 400 - R() * 112; s += i % 6 === 0 ? rose(x, 396 + R() * 24, 13 + R() * 6, R() * 90) : i % 6 === 3 ? blossom(x, 392 + R() * 30, 9) : leaf(x, 408 + R() * 16, 22 + R() * 16, -30 - R() * 120, ['leaf', 'leafD', 'leafL'][i % 3]); }
    return svg('0 0 400 430', s);
  })();

  const bouquet = svg('0 0 400 190', '<path d="M30 92C90 138 130 92 190 112C250 132 300 78 372 98L366 122C306 104 262 154 196 136C136 120 96 158 34 120Z" fill="url(#ribbon)" stroke="#dcc894" stroke-width=".8"/><path d="M92 122C70 150 84 168 60 186L84 184C104 166 92 148 116 126Z" fill="url(#ribbon)" stroke="#dcc894" stroke-width=".8"/>' + cluster(66, 66, 1) + cluster(334, 66, 1, -1) + g('translate(218 84) scale(1.25)', rings));
  const fore = svg('0 0 400 200', leaf(40, 130, 70, -75, 'leafD') + leaf(60, 130, 74, -45) + leaf(90, 170, 64, -20, 'leafD') + leaf(360, 150, 64, -110) + leaf(340, 165, 60, 205, 'leafD') + leaf(380, 130, 56, -80, 'leafL') +
    baby(104, 120, 32, 40, 5) + baby(318, 140, 26, 30, 9) + rose(36, 148, 54, 10) + rose(100, 186, 36, 44) + blossom(74, 100, 14, 12, 'blush') + rose(374, 168, 44, 25) + rose(322, 192, 26, 5) + blossom(346, 124, 13, 30, 'blush'));
  const face = svg('-180 -180 360 360', frame() + `<g id="relief">${relief}</g>`);
  return { defs, garden, face, ring, bouquet, medallion, crest, sprig, roseTop, garland, hanger, vine, dateFrame, swing, fore, acanthus, rose };
})();
