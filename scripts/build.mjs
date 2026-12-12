// Generates the animated SVGs used by the profile README.
// Run: node scripts/build.mjs
// Every asset is emitted twice (light and dark) so the README can pick one
// with <picture> and follow the viewer's GitHub theme.
import { mkdirSync, writeFileSync } from 'node:fs';

const OUT = new URL('../assets/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const THEMES = {
  light: { ink: '#0f172a', body: '#475569', muted: '#64748b', hair: '#d5dbe3', accent: '#2563eb', ok: '#15803d', bad: '#b91c1c', onOk: '#ffffff' },
  dark: { ink: '#f1f5f9', body: '#cbd5e1', muted: '#8b98a9', hair: '#343b45', accent: '#6ea8fe', ok: '#4ade80', bad: '#f87171', onOk: '#0d1117' },
};

const SERIF = `'Newsreader','Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif`;
const MONO = `ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace`;

const base = (t) => `
.serif{font-family:${SERIF}}
.mono{font-family:${MONO};font-size:10.5px}
.ink{fill:${t.ink}}.muted{fill:${t.muted}}.accent{fill:${t.accent}}.ok{fill:${t.ok}}.bad{fill:${t.bad}}
.s-ink{stroke:${t.ink}}.s-hair{stroke:${t.hair}}.s-accent{stroke:${t.accent}}.s-ok{stroke:${t.ok}}.s-bad{stroke:${t.bad}}
.f-hair{fill:${t.hair}}
.nofill{fill:none}
.pop{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
`;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const svg = (w, h, label, css, body) => (t) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">
<title>${esc(label)}</title>
<style>${base(t)}${css(t)}</style>
${body(t)}
</svg>
`;

// Keyframes for "hidden until t%, visible until end%, then fade before the loop restarts".
const appear = (name, t, end = 92, prop = 'opacity', ramp = 1.5) =>
  `@keyframes ${name}{0%,${t}%{${prop}:0}${+(t + ramp).toFixed(2)}%,${end}%{${prop}:1}${end + 5}%,100%{${prop}:0}}`;

const L = '8s'; // loop length shared by the plates
const caption = (text) => `<text class="mono muted" x="20" y="158">${esc(text)}</text>`;

/* ------------------------------------------------------------------ hero */

// An isometric architecture stack: three floating planes (agents, platform,
// cloud). A request drops down through the stack, gets routed on the platform
// plane, lands in the cloud, and the answer travels back up. CSS only, no
// scripts or external fonts, so it renders inside GitHub's <img> sandbox.
const HL = 6; // seconds per request cycle
const HERO_EXTRA = {
  light: { accent2: '#7c3aed', glow: 0.07, sheen: '#2563eb', plate: 0.035, lattice: 0.55 },
  dark: { accent2: '#a78bfa', glow: 0.11, sheen: '#a5c8ff', plate: 0.05, lattice: 0.45 },
};

const SX = 650; // stack centre x
const PW = 104; // plate half-width
const PH = 42; // plate half-height
const PLATES = [
  { key: 'agents', y: 84 },
  { key: 'platform', y: 142 },
  { key: 'cloud', y: 200 },
];
const iso = (cy) => (u, v) => [+(SX + ((u - v) * PW) / 2).toFixed(1), +(cy + ((u + v) * PH) / 2).toFixed(1)];
const pts = (cy) => {
  const p = iso(cy);
  return [p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)].map((q) => q.join(',')).join(' ');
};

// Keyframe helpers. Every timed part shares one HL-second loop, so they stay in step.
const pulseKf = (name, s, e) =>
  `@keyframes ${name}{0%,${s}%{stroke-dashoffset:16;animation-timing-function:cubic-bezier(.55,0,.35,1)}${e}%,100%{stroke-dashoffset:-100}}`;
const flashKf = (name, t, from, to) =>
  `@keyframes ${name}{0%,${t}%{transform:scale(1);fill:${from}}${t + 2}%{transform:scale(2.1);fill:${to}}${t + 14}%,100%{transform:scale(1);fill:${from}}}`;
const hlKf = (name, s, e) => `@keyframes ${name}{0%,${s}%{opacity:0}${s + 4}%,${e}%{opacity:1}${e + 10}%,100%{opacity:0}}`;
const labKf = (name, s, e, from, to) =>
  `@keyframes ${name}{0%,${s}%{fill:${from}}${s + 4}%,${e}%{fill:${to}}${e + 10}%,100%{fill:${from}}}`;

// Request flow, as % of the loop.
const DOWN1 = [[0, 0, 8], [-0.5, 0, 10], [0.5, 0, 12]]; // agents -> platform
const DOWN2 = [[0, 0, 32], [0, -0.5, 34], [0, 0.5, 36]]; // platform -> cloud
const TRAVEL = 14;
const UP = [58, 80]; // cloud -> agents, the answer

const hero = svg(
  840,
  280,
  'Utsab Pant. Engineering leader and architect. Agentic engineering and cloud architecture. Milwaukee, WI.',
  (t) => {
    const x = HERO_EXTRA[t === THEMES.light ? 'light' : 'dark'];
    const kf = [];
    DOWN1.forEach(([, , s], i) => kf.push(pulseKf(`pa${i}`, s, s + TRAVEL), flashKf(`fa${i}`, s - 6 < 0 ? 0 : s - 6, t.ink, t.accent), flashKf(`fb${i}`, s + TRAVEL, t.ink, t.accent)));
    kf.push(pulseKf('pr', 24, 34));
    DOWN2.forEach(([, , s], i) => kf.push(pulseKf(`pc${i}`, s, s + TRAVEL), flashKf(`fc${i}`, s + TRAVEL, t.ink, t.accent)));
    kf.push(pulseKf('pu', UP[0], UP[1]), flashKf('fu', UP[1], t.ink, x.accent2));
    kf.push(hlKf('h0', 0, 14), hlKf('h1', 20, 36), hlKf('h2', 44, 56), hlKf('h3', 78, 86));
    kf.push(labKf('l0', 0, 14, t.muted, t.ink), labKf('l1', 20, 36, t.muted, t.ink), labKf('l2', 44, 56, t.muted, t.ink));
    return `
${kf.join('\n')}
@keyframes rise{from{opacity:0;transform:translateY(12px)}}
@keyframes fade{from{opacity:0}}
@keyframes draw{from{stroke-dashoffset:100}}
@keyframes drop{from{opacity:0;transform:translateY(-22px)}}
@keyframes lift{from{opacity:0;transform:translateY(22px)}}
@keyframes float{from{transform:translateY(3px)}to{transform:translateY(-4px)}}
@keyframes shadow{from{transform:scale(1);opacity:1}to{transform:scale(.86);opacity:.55}}
@keyframes sheen{0%{transform:translateX(0)}24%,100%{transform:translateX(720px)}}
@keyframes glint{0%,4%{stroke-dashoffset:10;opacity:0}6%{opacity:1}30%{stroke-dashoffset:-100;opacity:1}32%,100%{stroke-dashoffset:-100;opacity:0}}
.rise{animation:rise 1s cubic-bezier(.2,.7,.2,1) both}
.d1{animation-delay:.15s}.d2{animation-delay:.3s}.d3{animation-delay:.6s}.d4{animation-delay:.75s}.d5{animation-delay:.9s}
.rule{stroke-dasharray:100;animation:draw 1.6s .4s cubic-bezier(.3,.6,.2,1) both}
.tick{stroke-dasharray:100;animation:draw .8s .1s cubic-bezier(.3,.6,.2,1) both}
.eyebrow{font-size:11.5px;letter-spacing:.2em}
.name{font-size:80px;font-weight:500;letter-spacing:-.022em}
.sub{font-size:24px;font-style:italic}
.meta{font-size:11.5px;letter-spacing:.04em}
.sheen{animation:sheen 9s 1.8s cubic-bezier(.45,0,.2,1) infinite}
.glint{stroke-dasharray:10 190;stroke-dashoffset:10;opacity:0;animation:glint ${HL}s 2s linear infinite}
.halo{animation:fade 2s .3s both}
.float{animation:float 3.5s ease-in-out infinite alternate}
.shadow{transform-box:fill-box;transform-origin:center;animation:shadow 3.5s ease-in-out infinite alternate}
.p0{animation:drop 1.3s .25s cubic-bezier(.2,.8,.2,1) both}
.p1{animation:fade 1.3s .4s both}
.p2{animation:lift 1.3s .55s cubic-bezier(.2,.8,.2,1) both}
.wires{animation:fade 1s 1.3s both}
.plate{stroke-width:1}
.top{fill:url(#topfill)}
.mid,.low{fill:${t.ink};fill-opacity:${x.plate}}
.side{fill:${t.hair};fill-opacity:.55}
.dot{fill:${t.muted};fill-opacity:${x.lattice}}
.hl{fill:none;stroke-width:1.5;opacity:0}
.wire{stroke:${t.hair};stroke-width:1}
.pulse{fill:none;stroke-width:2;stroke-linecap:round;stroke-dasharray:16 184;stroke-dashoffset:16}
.pulse.blur{stroke-width:6;opacity:.35;filter:url(#soft)}
.lab{font-size:10.5px;letter-spacing:.06em}
.node{transform-box:fill-box;transform-origin:center}
`;
  },
  (t) => {
    const x = HERO_EXTRA[t === THEMES.light ? 'light' : 'dark'];
    const [top, mid, low] = PLATES.map((p) => iso(p.y));
    const vline = (a, b, [u, v]) => {
      const [x1, y1] = a(u, v);
      const [, y2] = b(u, v);
      return `x1="${x1}" y1="${y1}" x2="${x1}" y2="${y2}"`;
    };
    const lattice = (p) =>
      [-0.5, 0, 0.5]
        .flatMap((u) => [-0.5, 0, 0.5].map((v) => p(u, v)))
        .map(([cx, cy]) => `<circle class="dot" cx="${cx}" cy="${cy}" r="1.3"/>`)
        .join('');
    const plate = (i, cls, stroke) => {
      const { y, key } = PLATES[i];
      const p = iso(y);
      const [lx, ly] = p(-1, 1);
      const [bx, by] = p(1, 1);
      const [rx, ry] = p(1, -1);
      return `<polygon class="side" points="${lx},${ly} ${bx},${by} ${bx},${by + 5} ${lx},${ly + 5}"/>
<polygon class="side" style="fill-opacity:.3" points="${bx},${by} ${rx},${ry} ${rx},${ry + 5} ${bx},${by + 5}"/>
<polygon class="plate ${cls}" stroke="${stroke}" points="${pts(y)}"/>
<polygon class="hl" stroke="${i === 0 ? 'url(#edge)' : t.accent}" points="${pts(y)}" style="animation:h${i} ${HL}s linear infinite"/>
${lattice(p)}
<line class="wire" x1="${rx + 8}" y1="${ry}" x2="${rx + 20}" y2="${ry}"/>
<text class="mono lab" x="${rx + 26}" y="${ry + 3.5}" style="fill:${t.muted};animation:l${i} ${HL}s linear infinite">${key}</text>`;
    };
    const node = (p, [u, v], anim, r = 2.6) => {
      const [cx, cy] = p(u, v);
      return `<circle class="node" cx="${cx}" cy="${cy}" r="${r}" style="fill:${t.ink};animation:${anim} ${HL}s linear infinite"/>`;
    };
    const pulse = (attrs, anim, color) =>
      `<line class="pulse blur" ${attrs} pathLength="100" stroke="${color}" style="animation:${anim} ${HL}s linear infinite"/>
<line class="pulse" ${attrs} pathLength="100" stroke="${color}" style="animation:${anim} ${HL}s linear infinite"/>`;
    // routing hop on the platform plane: (.5,0) -> (.5,.5) -> (0,.5)
    const r = [mid(0.5, 0), mid(0.5, 0.5), mid(0, 0.5)];
    const route = `M${r[0].join(' ')} L${r[1].join(' ')} L${r[2].join(' ')}`;
    const [ux, uy1] = low(0, 0);
    const [, uy2] = top(0, 0);
    return `
<defs>
  <clipPath id="nameclip"><text class="serif name" x="0" y="140">Utsab Pant</text></clipPath>
  <linearGradient id="sheengrad" x1="0" x2="1">
    <stop offset="0" stop-color="${x.sheen}" stop-opacity="0"/>
    <stop offset=".5" stop-color="${x.sheen}" stop-opacity=".95"/>
    <stop offset="1" stop-color="${x.sheen}" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="topfill" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${t.accent}" stop-opacity=".16"/>
    <stop offset="1" stop-color="${x.accent2}" stop-opacity=".16"/>
  </linearGradient>
  <linearGradient id="edge" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${t.accent}"/>
    <stop offset="1" stop-color="${x.accent2}"/>
  </linearGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="${t.accent}" stop-opacity="${x.glow}"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></radialGradient>
  <radialGradient id="pool"><stop offset="0" stop-color="${t.accent}" stop-opacity="${x.glow * 2.4}"/><stop offset="1" stop-color="${t.accent}" stop-opacity="0"/></radialGradient>
  <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
</defs>

<g class="rise">
  <line class="s-accent tick" x1="4" y1="56" x2="28" y2="56" stroke-width="1.5" pathLength="100"/>
  <text class="mono muted eyebrow" x="40" y="60">AGENTIC ENGINEERING · CLOUD ARCHITECTURE</text>
</g>
<g class="rise d1">
  <text class="serif ink name" x="0" y="140">Utsab Pant</text>
  <g clip-path="url(#nameclip)"><g transform="skewX(-18)"><rect class="sheen" x="-150" y="60" width="130" height="100" fill="url(#sheengrad)"/></g></g>
</g>
<g class="rise d2"><text class="serif muted sub" x="3" y="184">Engineering leader &amp; architect</text></g>
<line class="s-hair rule" x1="4" y1="214" x2="500" y2="214" pathLength="100"/>
<line class="s-accent glint" x1="4" y1="214" x2="500" y2="214" stroke-width="1.5" stroke-linecap="round" pathLength="100"/>
<text class="mono meta" x="4" y="246">
  <tspan class="ink rise d3">Milwaukee, WI</tspan><tspan class="muted rise d3">  ·  </tspan><tspan class="ink rise d4">12+ years</tspan><tspan class="muted rise d4">  ·  </tspan><tspan class="ink rise d5">AWS Certified Solutions Architect</tspan>
</text>

<circle class="halo" cx="${SX}" cy="146" r="140" fill="url(#halo)"/>
<ellipse class="shadow halo" cx="${SX}" cy="262" rx="100" ry="9" fill="url(#pool)"/>
<g class="float">
  <g class="p2">${plate(2, 'low', t.hair)}</g>
  <g class="wires">
    ${DOWN2.map(([u, v]) => `<line class="wire" ${vline(mid, low, [u, v])}/>`).join('\n    ')}
    ${DOWN2.map(([u, v, s], i) => pulse(vline(mid, low, [u, v]), `pc${i}`, t.accent)).join('\n    ')}
    ${DOWN2.map(([u, v], i) => node(low, [u, v], `fc${i}`)).join('\n    ')}
  </g>
  <g class="p1">${plate(1, 'mid', t.hair)}</g>
  <g class="wires">
    <path class="wire" fill="none" d="${route}"/>
    <path class="pulse blur" d="${route}" pathLength="100" stroke="${t.accent}" style="animation:pr ${HL}s linear infinite"/>
    <path class="pulse" d="${route}" pathLength="100" stroke="${t.accent}" style="animation:pr ${HL}s linear infinite"/>
    ${DOWN1.map(([u, v]) => `<line class="wire" ${vline(top, mid, [u, v])}/>`).join('\n    ')}
    ${DOWN1.map(([u, v], i) => pulse(vline(top, mid, [u, v]), `pa${i}`, t.accent)).join('\n    ')}
    ${DOWN1.map(([u, v], i) => node(mid, [u, v], `fb${i}`)).join('\n    ')}
    <circle cx="${mid(0.5, 0.5)[0]}" cy="${mid(0.5, 0.5)[1]}" r="2.6" class="ink"/>
  </g>
  <g class="p0">${plate(0, 'top', t.accent)}</g>
  <g class="wires">
    ${pulse(`x1="${ux}" y1="${uy1}" x2="${ux}" y2="${uy2}"`, 'pu', x.accent2)}
    ${DOWN1.map(([u, v], i) => node(top, [u, v], i === 0 ? 'fu' : `fa${i}`, 3)).join('\n    ')}
  </g>
</g>
`;
  },
);

/* ---------------------------------------------------------- agent-factory */

const agentFactory = svg(
  420,
  170,
  'Three candidate agents run toward a held-out eval gate. Two are rejected, one passes and ships.',
  (t) => `
@keyframes rej{0%{transform:translateX(0);fill:${t.ink};opacity:0}5%{opacity:1}42%{transform:translateX(154px);fill:${t.ink}}50%{transform:translateX(145px);fill:${t.bad};opacity:1}66%,100%{transform:translateX(145px);fill:${t.bad};opacity:0}}
@keyframes pass{0%{transform:translateX(0);fill:${t.ink};opacity:0}5%{opacity:1}42%{transform:translateX(154px);fill:${t.ink}}52%{transform:translateX(154px);fill:${t.ok}}78%,92%{transform:translateX(262px);fill:${t.ok};opacity:1}100%{transform:translateX(262px);fill:${t.ok};opacity:0}}
${appear('hired', 76)}
.c{animation:rej ${L} cubic-bezier(.4,0,.3,1) infinite}
.c2{animation-name:pass}
.c3{animation-delay:.35s}
.hired{animation:hired ${L} linear infinite}
`,
  () => `
<text class="mono muted" x="20" y="89">brief</text>
<path class="s-hair nofill" d="M60 85 L92 55 M60 85 L92 85 M60 85 L92 115"/>
<path class="s-hair nofill" d="M92 55 H250 M92 85 H362 M92 115 H250"/>
<line class="s-ink" x1="250" y1="40" x2="250" y2="130" stroke-width="1.5"/>
<text class="mono ink" x="250" y="30" text-anchor="middle">held-out evals</text>
<text class="mono muted" x="372" y="89">ship</text>
<circle class="ink c" cx="96" cy="55" r="4.5"/>
<circle class="ink c c2" cx="96" cy="85" r="4.5"/>
<circle class="ink c c3" cx="96" cy="115" r="4.5"/>
<text class="mono ok hired" x="358" y="72" text-anchor="middle">hired</text>
${caption('ships only if it passes tests it was never tuned on')}
`,
);

/* --------------------------------------------------------------- tracebird */

const spans = [
  [30, 38, 340],
  [30, 56, 92],
  [126, 74, 70],
  [200, 92, 84],
  [288, 110, 48],
  [340, 128, 30],
];
const spanRects = (cls) => spans.map(([x, y, w]) => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="9" rx="2"/>`).join('');
const scrub = [0, 340, 340, 130, 130, 250, 250, 0];
const keyTimes = '0;.28;.38;.54;.64;.8;.9;1';
const splines = Array(scrub.length - 1).fill('.4 0 .2 1').join(';');

const tracebird = svg(
  420,
  170,
  'A trace waterfall of an agent run. A playhead scrubs forward and back through the spans.',
  () => ``,
  () => `
<defs><clipPath id="played"><rect x="30" y="30" height="116" width="250">
  <animate attributeName="width" dur="${L}" repeatCount="indefinite" calcMode="spline" values="${scrub.join(';')}" keyTimes="${keyTimes}" keySplines="${splines}"/>
</rect></clipPath></defs>
<text class="mono muted" x="30" y="24">agent.run</text>
<text class="mono muted" x="370" y="24" text-anchor="end">otel spans</text>
${spanRects('f-hair')}
<g clip-path="url(#played)">${spanRects('ink')}</g>
<g transform="translate(250 0)">
  <animateTransform attributeName="transform" type="translate" dur="${L}" repeatCount="indefinite" calcMode="spline" values="${scrub.map((v) => `${v} 0`).join(';')}" keyTimes="${keyTimes}" keySplines="${splines}"/>
  <line class="s-accent" x1="30" y1="30" x2="30" y2="144" stroke-width="1.5"/>
  <path class="accent" d="M25 28 h10 l-5 7 z"/>
</g>
${caption('step, scrub, and diff any agent run')}
`,
);

/* -------------------------------------------------------------- alarmdrill */

const alarmdrill = svg(
  420,
  170,
  'A latency chart. A fault is injected, the metric crosses the alert threshold, the alert fires and the diagnosis is graded.',
  () => `
@keyframes line{0%{stroke-dashoffset:100;opacity:1}60%,92%{stroke-dashoffset:0;opacity:1}97%,100%{stroke-dashoffset:0;opacity:0}}
@keyframes ping{0%,30%{opacity:0;transform:scale(.4)}31%{opacity:.9;transform:scale(.4)}46%,100%{opacity:0;transform:scale(3.4)}}
${appear('fault', 24)}
${appear('dot', 30)}
${appear('verdict', 58)}
.line{stroke-dasharray:100;animation:line ${L} linear infinite}
.fault{animation:fault ${L} linear infinite}
.dot{animation:dot ${L} linear infinite}
.ping{opacity:0;animation:ping ${L} linear infinite}
.verdict{animation:verdict ${L} linear infinite}
`,
  () => `
<line class="s-hair" x1="30" y1="126" x2="390" y2="126"/>
<line class="s-hair" x1="30" y1="72" x2="390" y2="72" stroke-dasharray="3 4"/>
<text class="mono muted" x="30" y="64">alert threshold</text>
<g class="fault">
  <line class="s-bad" x1="200" y1="34" x2="200" y2="126" stroke-dasharray="2 3"/>
  <text class="mono bad" x="206" y="30">fault injected</text>
</g>
<path class="s-ink nofill line" pathLength="100" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" d="M30 108 L60 104 L90 109 L120 105 L150 108 L180 104 L200 106 L215 60 L232 48 L250 56 L270 50 L300 54 L330 49 L360 53 L390 50"/>
<circle class="s-accent nofill pop ping" cx="211" cy="72" r="5" stroke-width="1.5"/>
<circle class="accent dot" cx="211" cy="72" r="3.5"/>
<g class="verdict"><text class="mono ok" x="390" y="94" text-anchor="end">detected 76s</text><text class="mono ok" x="390" y="110" text-anchor="end">diagnosis ✓ correct</text></g>
${caption('chaos engineering for your alerts')}
`,
);

/* --------------------------------------------------------------- evergreen */

const commitX = [40, 97, 153, 210, 267, 323, 380];
const commitT = [6, 14, 22, 44, 54, 64, 74]; // the 4th lands late: it failed once first
const evergreen = svg(
  420,
  170,
  'A commit history where every commit passes the tests. One attempt fails, is reverted, and is replaced by a passing commit.',
  () => `
${commitT.map((t, i) => `@keyframes c${i}{0%,${t}%{opacity:0;transform:scale(.3)}${t + 3}%,92%{opacity:1;transform:scale(1)}97%,100%{opacity:0;transform:scale(1)}}`).join('\n')}
@keyframes failed{0%,30%{opacity:0}33%,40%{opacity:1}43%,100%{opacity:0}}
.commit{animation-duration:${L};animation-timing-function:cubic-bezier(.3,1.4,.5,1);animation-iteration-count:infinite}
.failed{opacity:0;animation:failed ${L} linear infinite}
`,
  (t) => `
<text class="mono muted" x="20" y="30">main</text>
<line class="s-hair" x1="40" y1="84" x2="380" y2="84"/>
<g class="failed">
  <circle class="s-bad nofill" cx="210" cy="84" r="8" stroke-width="1.5"/>
  <path class="s-bad nofill" d="M206.5 80.5 l7 7 m0 -7 l-7 7" stroke-width="1.5" stroke-linecap="round"/>
  <text class="mono bad" x="210" y="60" text-anchor="middle">tests fail · reverted</text>
</g>
${commitX
  .map(
    (x, i) => `<g class="pop commit" style="animation-name:c${i}">
  <circle class="ok" cx="${x}" cy="84" r="8"/>
  <path class="nofill" stroke="${t.onOk}" d="M${x - 3.6} ${84.2} l2.6 2.6 l4.8 -5.4" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</g>`,
  )
  .join('\n')}
<text class="mono muted" x="40" y="114">atomic</text>
<text class="mono muted" x="210" y="114" text-anchor="middle">reviewable</text>
<text class="mono muted" x="380" y="114" text-anchor="end">git-bisectable</text>
${caption('the model proposes; your tests decide')}
`,
);

/* ------------------------------------------------------ claude-code-toolkit */

let kfN = 0;
const typed = (text, startPct, stepPct = 0.9) => {
  const css = [];
  const spans = [...text].map((ch, i) => {
    const name = `t${kfN++}`;
    css.push(appear(name, +(startPct + i * stepPct).toFixed(2), 92, 'fill-opacity', 0.2));
    return `<tspan style="animation:${name} ${L} linear infinite">${ch === ' ' ? '&#160;' : esc(ch)}</tspan>`;
  });
  return { css: css.join('\n'), spans: spans.join('') };
};
const cmd1 = typed('npm test', 5);
const cmd2 = typed('rm -rf ~/', 34);

const toolkit = svg(
  420,
  170,
  'A terminal. npm test is allowed by the hook. rm -rf of the home directory is blocked with exit code 2.',
  () => `
${cmd1.css}
${cmd2.css}
${appear('v1', 16)}
${appear('v2', 50)}
@keyframes strike{0%,46%{stroke-dashoffset:100;opacity:1}50%,92%{stroke-dashoffset:0;opacity:1}97%,100%{stroke-dashoffset:0;opacity:0}}
.cmd{font-size:13px}
.v1{animation:v1 ${L} linear infinite}.v2{animation:v2 ${L} linear infinite}
.strike{stroke-dasharray:100;animation:strike ${L} linear infinite}
`,
  () => `
<text class="mono muted" x="20" y="30">PreToolUse hook</text>
<line class="s-hair" x1="20" y1="42" x2="400" y2="42"/>
<text class="mono cmd" x="20" y="76"><tspan class="muted">$ </tspan><tspan class="ink">${cmd1.spans}</tspan></text>
<text class="mono ok v1" x="400" y="76" text-anchor="end">✓ allowed</text>
<text class="mono cmd" x="20" y="112"><tspan class="muted">$ </tspan><tspan class="ink">${cmd2.spans}</tspan></text>
<line class="s-bad strike" x1="34" y1="108" x2="108" y2="108" stroke-width="1.5" pathLength="100"/>
<text class="mono bad v2" x="400" y="112" text-anchor="end">✕ blocked · exit 2</text>
${caption('safety hooks that actually block')}
`,
);

/* ---------------------------------------------------------------- loopcraft */

const stations = ['tools', 'context', 'planning', 'verification', 'guardrails', 'orchestration'];
const stX = (i) => 45 + i * 65;
const stT = (i) => 6 + i * 14;
const loopcraft = svg(
  420,
  170,
  'A track with six stations lighting up in order: tools, context, planning, verification, guardrails, orchestration.',
  (t) => `
@keyframes track{0%,6%{stroke-dashoffset:100;opacity:1}76%,92%{stroke-dashoffset:0;opacity:1}97%,100%{stroke-dashoffset:0;opacity:0}}
@keyframes head{0%,6%{transform:translateX(0);opacity:1}76%{transform:translateX(325px);opacity:1}80%,100%{transform:translateX(325px);opacity:0}}
${stations.map((_, i) => `@keyframes s${i}{0%,${stT(i)}%{opacity:0;transform:scale(.3)}${stT(i) + 3}%,92%{opacity:1;transform:scale(1)}97%,100%{opacity:0;transform:scale(1)}}
@keyframes sl${i}{0%,${stT(i)}%{fill:${t.muted}}${stT(i) + 3}%,92%{fill:${t.ink}}97%,100%{fill:${t.muted}}}`).join('\n')}
.track{stroke-dasharray:100;animation:track ${L} linear infinite}
.head{opacity:0;animation:head ${L} linear infinite}
`,
  () => `
<line class="s-hair" x1="45" y1="84" x2="370" y2="84"/>
<line class="s-ink track" x1="45" y1="84" x2="370" y2="84" stroke-width="1.5" pathLength="100"/>
${stations
  .map(
    (s, i) => `<circle class="s-hair nofill" cx="${stX(i)}" cy="84" r="5"/>
<circle class="ink pop" cx="${stX(i)}" cy="84" r="5" style="animation:s${i} ${L} cubic-bezier(.3,1.4,.5,1) infinite"/>
<text class="mono ink" x="${stX(i)}" y="${i % 2 ? 112 : 64}" text-anchor="middle" style="animation:sl${i} ${L} linear infinite">${s}</text>`,
  )
  .join('\n')}
<circle class="accent head" cx="45" cy="84" r="3"/>
${caption('an interactive workshop for agentic engineering')}
`,
);

/* -------------------------------------------------------------------- emit */

const assets = { hero, 'agent-factory': agentFactory, tracebird, alarmdrill, evergreen, toolkit, loopcraft };
for (const [name, render] of Object.entries(assets)) {
  for (const [theme, t] of Object.entries(THEMES)) {
    writeFileSync(new URL(`${name}-${theme}.svg`, OUT), render(t));
  }
}
console.log(`wrote ${Object.keys(assets).length * 2} files to assets/`);
