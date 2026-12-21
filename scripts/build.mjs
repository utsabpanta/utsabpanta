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

/* ------------------------------------------------------------- blueprint */

// The header is an engineering drawing sheet: a zoned border, a title block,
// and a system diagram that drafts itself line by line while a drafting
// crosshair moves over it. Then a request travels through the finished system
// on a loop. Pure CSS animation, so it renders inside GitHub's <img> sandbox,
// and motion stops under prefers-reduced-motion.
const BP = {
  light: { paper: '#fbfcfe', grid: '#e8eef6', major: '#d6e0ec', line: '#1e3a5f', ink: '#0b1f36', body: '#334a66', muted: '#6a7f99', accent: '#1f6feb', frame: '#c9d6e6' },
  dark: { paper: '#0b1a2e', grid: '#11243d', major: '#18304f', line: '#b9d4f5', ink: '#f2f7ff', body: '#c3d4ea', muted: '#7f97b6', accent: '#58a6ff', frame: '#244569' },
};
const SANS = `Inter,-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif`;
const bpOf = (t) => BP[t === THEMES.light ? 'light' : 'dark'];

const sheetCss = (b) => `
.sans{font-family:${SANS}}
.paper{fill:${b.paper}}.frame{stroke:${b.frame}}.ln{stroke:${b.line}}.acc{stroke:${b.accent}}
.t-ink{fill:${b.ink}}.t-body{fill:${b.body}}.t-muted{fill:${b.muted}}.t-acc{fill:${b.accent}}.t-line{fill:${b.line}}
.zone{font-family:${MONO};font-size:8px;fill:${b.muted};letter-spacing:.1em}
.cap{font-family:${MONO};font-size:9px;letter-spacing:.16em;fill:${b.muted}}
`;
const gridDefs = (b, id) => `<pattern id="${id}m" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${b.grid}" stroke-width="1"/></pattern>
<pattern id="${id}" width="100" height="100" patternUnits="userSpaceOnUse"><rect width="100" height="100" fill="url(#${id}m)"/><path d="M100 0H0V100" fill="none" stroke="${b.major}" stroke-width="1"/></pattern>`;

const EOUT = 'cubic-bezier(.22,.8,.2,1)';
const BOXES = [
  // [label, x, y, w, h, draw delay s]
  ['client', 478, 52, 92, 34, 0.5],
  ['gateway', 594, 52, 92, 34, 0.8],
  ['policy hooks', 710, 52, 92, 34, 1.1],
  ['eval gate', 478, 124, 92, 34, 1.7],
  ['agent runtime', 594, 124, 92, 34, 1.4],
  ['tools', 710, 124, 92, 34, 2.0],
];
const EDGES = [
  // [x1,y1,x2,y2, delay]
  [570, 69, 594, 69, 1.0],
  [686, 69, 710, 69, 1.3],
  [640, 86, 640, 124, 1.6],
  [594, 141, 570, 141, 1.9],
  [686, 141, 710, 141, 2.2],
  [524, 158, 524, 196, 2.6],
  [640, 158, 640, 196, 2.7],
  [756, 158, 756, 196, 2.8],
];
const PEN = [[478, 52], [594, 52], [710, 52], [594, 124], [478, 124], [710, 124], [478, 196], [802, 218]];

const hero = svg(
  840,
  380,
  'An engineering drawing sheet. Utsab Pant, engineering leader and architect. A system diagram of client, gateway, policy hooks, agent runtime, eval gate, tools and an event bus drafts itself. Title block: agentic systems and cloud architecture, Milwaukee, WI, AWS Certified Solutions Architect.',
  (t) => {
    const b = bpOf(t);
    const penKf = PEN.map(([x, y], i) => `${Math.round((i / (PEN.length - 1)) * 92)}%{transform:translate(${x}px,${y}px)}`).join('');
    return `${sheetCss(b)}
@keyframes draw{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
@keyframes show{from{opacity:0}to{opacity:1}}
@keyframes up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes pen{0%{opacity:0;transform:translate(478px,52px)}4%{opacity:1}${penKf}100%{opacity:0;transform:translate(802px,218px)}}
@keyframes req{0%{stroke-dashoffset:12;opacity:1}70%{stroke-dashoffset:-100;opacity:1}71%,100%{stroke-dashoffset:-100;opacity:0}}
@keyframes ping{0%,64%{transform:scale(1);opacity:0}70%{transform:scale(1);opacity:1}100%{transform:scale(5);opacity:0}}
.dr{stroke-dasharray:100;stroke-dashoffset:100;animation:draw .7s ${EOUT} both}
.sh{opacity:0;animation:show .6s ease both}
.up{opacity:0;animation:up .9s ${EOUT} both}
.pen{opacity:0;animation:pen 3.4s cubic-bezier(.45,0,.25,1) .4s both}
.req{fill:none;stroke-width:2.4;stroke-linecap:round;stroke-dasharray:12 188;stroke-dashoffset:12;opacity:0;animation:req 4.5s linear 3.6s infinite}
.reqglow{stroke-width:7;filter:url(#bpsoft)}
.ping{fill:none;stroke-width:1.2;transform-box:fill-box;transform-origin:center;opacity:0;animation:ping 4.5s ease-out 3.6s infinite}
.name{font-size:56px;font-weight:650;letter-spacing:-.025em}
.role{font-size:19px;font-weight:500}
.lede{font-size:13.5px}
.box{font-family:${MONO};font-size:10.5px;fill:${b.ink}}
.tbl{font-family:${MONO};font-size:8px;letter-spacing:.14em;fill:${b.muted}}
.tbv{font-size:12.5px;font-weight:550;fill:${b.ink}}
`;
  },
  (t) => {
    const b = bpOf(t);
    const ticksX = Array.from({ length: 7 }, (_, i) => 120 + i * 100);
    const ticksY = [105, 190, 275];
    const zonesX = Array.from({ length: 8 }, (_, i) => `<text class="zone" x="${70 + i * 100}" y="15" text-anchor="middle">${i + 1}</text>`).join('');
    const zonesY = ['A', 'B', 'C', 'D'].map((l, i) => `<text class="zone" x="10.5" y="${66 + i * 85}" text-anchor="middle">${l}</text>`).join('');
    const boxes = BOXES.map(
      ([l, x, y, w, h, d]) => `<rect class="ln dr" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${b.paper}" stroke-width="1.2" pathLength="100" style="animation-delay:${d}s"/>
<text class="box sh" x="${x + w / 2}" y="${y + h / 2 + 3.5}" text-anchor="middle" style="animation-delay:${d + 0.35}s">${l}</text>`,
    ).join('\n');
    const edges = EDGES.map(
      ([x1, y1, x2, y2, d]) => `<line class="ln dr" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="1" pathLength="100" style="animation-delay:${d}s"/>`,
    ).join('\n');
    const route = 'M524 69 H640 V141 H756 V207 H478';
    const cells = [
      ['DRAWN BY', 'Utsab Pant', 20, 200],
      ['DISCIPLINE', 'Agentic systems · Cloud architecture', 200, 470],
      ['BASED IN', 'Milwaukee, WI', 470, 600],
      ['CREDENTIAL', 'AWS Solutions Architect', 600, 770],
      ['REV', '26.12', 770, 820],
    ];
    const tb = cells
      .map(([k, v, x0], i) => `${i ? `<line class="frame" x1="${x0}" y1="304" x2="${x0}" y2="360"/>` : ''}
<text class="tbl" x="${x0 + 14}" y="322">${k}</text><text class="sans tbv" x="${x0 + 14}" y="344">${esc(v)}</text>`)
      .join('');
    return `
<defs>${gridDefs(b, 'bpgrid')}
<filter id="bpsoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
<clipPath id="sheetclip"><rect x="20" y="20" width="800" height="340"/></clipPath></defs>
<rect class="paper" x=".5" y=".5" width="839" height="379" rx="12"/>
<rect x="20" y="20" width="800" height="340" fill="url(#bpgrid)" opacity=".9"/>
<rect class="frame" x=".5" y=".5" width="839" height="379" rx="12" fill="none"/>
<rect class="ln" x="20" y="20" width="800" height="340" fill="none" stroke-width="1.2" opacity=".55"/>
${ticksX.map((x) => `<line class="ln" x1="${x}" y1="20" x2="${x}" y2="27" opacity=".55"/><line class="ln" x1="${x}" y1="353" x2="${x}" y2="360" opacity=".55"/>`).join('')}
${ticksY.map((y) => `<line class="ln" x1="20" y1="${y}" x2="27" y2="${y}" opacity=".55"/><line class="ln" x1="813" y1="${y}" x2="820" y2="${y}" opacity=".55"/>`).join('')}
${zonesX}${zonesY}

<g class="up" style="animation-delay:.1s"><text class="cap" x="48" y="62">SHEET 01 · PROFILE · SCALE 1:1</text></g>
<g class="up" style="animation-delay:.25s"><text class="sans name t-ink" x="45" y="124">Utsab Pant</text></g>
<g class="up" style="animation-delay:.45s"><text class="sans role t-acc" x="48" y="156">Engineering leader &amp; architect</text></g>
<g class="up" style="animation-delay:.65s">
  <text class="sans lede t-body" x="48" y="192">I design cloud systems, the AI agents that run</text>
  <text class="sans lede t-body" x="48" y="212">inside them, and the teams that ship both.</text>
</g>
<g class="sh" style="animation-delay:1.1s">
  <line class="acc" x1="48" y1="250" x2="48" y2="262" stroke-width="1"/><line class="acc" x1="398" y1="250" x2="398" y2="262" stroke-width="1"/>
  <path class="acc" d="M48 256H398M48 256l6-3v6zM398 256l-6-3v6z" stroke-width="1" fill="${b.accent}"/>
  <rect x="134" y="248" width="178" height="16" fill="${b.paper}"/>
  <text class="cap" x="223" y="259.5" text-anchor="middle" style="fill:${b.accent}">12+ YEARS IN PRODUCTION</text>
</g>
<text class="cap sh" x="48" y="288" style="animation-delay:1.3s">EDTECH · FINANCIAL SERVICES · INDUSTRIAL AUTOMATION · MANUFACTURING</text>

<text class="cap sh" x="478" y="40" style="animation-delay:.3s">FIG. 1 · AGENT PLATFORM, PLAN VIEW</text>
${edges}
${boxes}
<rect class="ln dr" x="478" y="196" width="324" height="22" rx="3" fill="${b.paper}" stroke-width="1.2" pathLength="100" style="animation-delay:2.4s"/>
<text class="box sh" x="640" y="210.5" text-anchor="middle" style="animation-delay:2.8s">event bus</text>
<g class="sh" style="animation-delay:3.1s">
  <circle class="acc" cx="524" cy="141" r="34" fill="none" stroke-dasharray="3 3"/>
  <path class="acc" d="M498 163 L468 186 V243 H484" fill="none" stroke-width="1"/>
  <text class="cap" x="490" y="246" style="fill:${b.accent}">DETAIL A</text>
  <text class="sans" x="490" y="262" style="font-size:11.5px;fill:${b.body}">nothing ships without passing held-out evals</text>
</g>
<path class="req reqglow" d="${route}" pathLength="100" stroke="${b.accent}" opacity=".5"/>
<path class="req" d="${route}" pathLength="100" stroke="${b.accent}"/>
<circle class="ping acc" cx="478" cy="207" r="3" vector-effect="non-scaling-stroke"/>
<g class="pen">
  <circle r="5" fill="none" stroke="${b.accent}" stroke-width="1.2"/>
  <path d="M-11 0H-6M6 0H11M0 -11V-6M0 6V11" stroke="${b.accent}" stroke-width="1.2"/>
</g>

<line class="ln" x1="20" y1="304" x2="820" y2="304" stroke-width="1.2" opacity=".55"/>
<g class="sh" style="animation-delay:.8s">${tb}</g>
`;
  },
);

/* ------------------------------------------------------------------ spec */

const SPEC = [
  ['12+', 'years shipping', 'production software'],
  ['4', 'industries, from edtech', 'to manufacturing'],
  ['9', 'open-source tools', 'for AI agents'],
  ['7', 'essays on agentic', 'engineering in 2026'],
];
const spec = svg(
  840,
  150,
  'At a glance: 12+ years shipping production software. 4 industries, from edtech to manufacturing. 9 open-source tools for AI agents. 7 essays on agentic engineering in 2026.',
  (t) => {
    const b = bpOf(t);
    return `${sheetCss(b)}
@keyframes up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes draw{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
.up{opacity:0;animation:up 1s ${EOUT} both}
.dr{stroke-dasharray:100;animation:draw 1.2s ${EOUT} both}
.num{font-size:40px;font-weight:650;letter-spacing:-.03em}
.lab{font-size:12.5px}
`;
  },
  (t) => {
    const b = bpOf(t);
    const w = 800 / SPEC.length;
    return `
<defs>${gridDefs(b, 'spgrid')}</defs>
<rect class="paper" x=".5" y=".5" width="839" height="149" rx="12"/>
<rect x="20" y="20" width="800" height="110" fill="url(#spgrid)" opacity=".9"/>
<rect class="frame" x=".5" y=".5" width="839" height="149" rx="12" fill="none"/>
<rect class="ln" x="20" y="20" width="800" height="110" fill="none" stroke-width="1.2" opacity=".55"/>
${SPEC.map(([n, l1, l2], i) => {
  const x = 20 + i * w;
  return `${i ? `<line class="frame" x1="${x}" y1="20" x2="${x}" y2="130"/>` : ''}
<line class="acc dr" x1="${x + 24}" y1="38" x2="${x + 54}" y2="38" stroke-width="2" pathLength="100" style="animation-delay:${0.2 + i * 0.15}s"/>
<g class="up" style="animation-delay:${0.15 + i * 0.15}s">
  <text class="sans num t-ink" x="${x + 22}" y="84">${esc(n)}</text>
  <text class="sans lab t-body" x="${x + 24}" y="104">${esc(l1)}</text>
  <text class="sans lab t-body" x="${x + 24}" y="120">${esc(l2)}</text>
</g>`;
}).join('\n')}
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

/* ---------------------------------------------------------------- receipts */

// Four suspicions go to the judge. Each test runs on the PR head and on the
// base branch; only "fails on head, passes on base" is posted as a proven bug.
const RC = [
  // [suspicion, head, base, verdict, kind]
  ['off-by-one in page_count', 'fail', 'pass', 'proven · posted', 'proven'],
  ['None when cart is empty', 'pass', 'pass', 'discarded', 'gone'],
  ['page size now 20', 'fail', 'pass', 'vetoed · intended', 'gone'],
  ['unicode slug collision', 'fail', 'pass', 'proven · posted', 'proven'],
];
const rcY = (i) => 60 + i * 22;
const rcT = (i) => 8 + i * 15;
const rcLen = (s) => +(s.length * 6.3).toFixed(1); // monospace at 10.5px
const receipts = svg(
  420,
  170,
  'Four suspicions are tested on the pull request and on the base branch. Two fail on the PR and pass on base, so they are posted as proven bugs. One is vetoed as intended and one is discarded.',
  () => `
${RC.map((_, i) => `${appear(`rh${i}`, rcT(i))}\n${appear(`rb${i}`, rcT(i) + 4)}\n${appear(`rv${i}`, rcT(i) + 8)}`).join('\n')}
${RC.map(([s], i) => `@keyframes rs${i}{0%,${rcT(i) + 8}%{stroke-dashoffset:${rcLen(s)};opacity:1}${rcT(i) + 11}%,92%{stroke-dashoffset:0;opacity:1}97%,100%{stroke-dashoffset:0;opacity:0}}`).join('\n')}
`,
  (t) => `
<text class="mono muted" x="20" y="30">suspicion</text>
<text class="mono muted" x="212" y="30" text-anchor="middle">head</text>
<text class="mono muted" x="256" y="30" text-anchor="middle">base</text>
<text class="mono muted" x="400" y="30" text-anchor="end">verdict</text>
<line class="s-hair" x1="20" y1="40" x2="400" y2="40"/>
${RC.map(([s, h, b, v, k], i) => {
  const y = rcY(i);
  const cls = (r) => (r === 'fail' ? 'bad' : 'ok');
  const strike = k === 'gone'
    ? `<line x1="20" y1="${y - 3.5}" x2="${20 + rcLen(s)}" y2="${y - 3.5}" stroke="${t.muted}" stroke-width="1.2" stroke-dasharray="${rcLen(s)}" style="animation:rs${i} ${L} linear infinite"/>`
    : '';
  return `<text class="mono ink" x="20" y="${y}">${esc(s)}</text>${strike}
<text class="mono ${cls(h)}" x="212" y="${y}" text-anchor="middle" style="animation:rh${i} ${L} linear infinite">${h}</text>
<text class="mono ${cls(b)}" x="256" y="${y}" text-anchor="middle" style="animation:rb${i} ${L} linear infinite">${b}</text>
<text class="mono ${k === 'proven' ? 'accent' : 'muted'}" x="400" y="${y}" text-anchor="end" style="animation:rv${i} ${L} linear infinite">${v}</text>`;
}).join('\n')}
${caption('no failing test, no comment')}
`,
);

/* ---------------------------------------------------------------- tripline */

// 42 mutants of a pricing module. 15 are caught by the existing tests, 27
// survive. Claude Code writes tests in two rounds; each one only counts once
// it is verified to catch a mutant, so the score climbs from 36% to 93%.
const TL_N = 42;
const tlOrder = (() => {
  // deterministic shuffle so survivors look scattered, not clumped
  const a = Array.from({ length: TL_N }, (_, i) => i);
  let s = 7;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) % 2147483648;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
})();
const tlCaught = new Set(tlOrder.slice(0, 15));
const tlRound1 = tlOrder.slice(15, 22);
const tlRound2 = tlOrder.slice(22, 39); // the last 3 stay alive (equivalent mutants)
const tlFlip = new Map([
  ...tlRound1.map((c, i) => [c, 34 + i * 1.2]),
  ...tlRound2.map((c, i) => [c, 50 + i * 0.9]),
]);
const tlXY = (i) => [30 + (i % 21) * 17, 50 + Math.floor(i / 21) * 18];
const tripline = svg(
  420,
  170,
  'Forty-two mutants of a pricing module. Fifteen are caught by the existing tests and twenty-seven survive. Claude Code writes tests that catch them, each one verified, and the mutation score climbs from 36% to 93%.',
  () => `
${Array.from({ length: TL_N }, (_, i) => appear(`ta${i}`, +(4 + i * 0.45).toFixed(2), 92, 'opacity', 1)).join('\n')}
${[...tlFlip].map(([c, t]) => `@keyframes tf${c}{0%,${t.toFixed(1)}%{opacity:0;transform:scale(.3)}${(t + 3).toFixed(1)}%,92%{opacity:1;transform:scale(1)}97%,100%{opacity:0;transform:scale(1)}}`).join('\n')}
@keyframes sc0{0%,4%{opacity:0}6%,68%{opacity:1}70%,100%{opacity:0}}
${appear('sc1', 69)}
${appear('tfile', 66)}
.sc0{animation:sc0 ${L} linear infinite}.sc1{animation:sc1 ${L} linear infinite}.tfile{animation:tfile ${L} linear infinite}
.big{font-size:30px;font-weight:600;letter-spacing:-.02em}
@media (prefers-reduced-motion:reduce){.sc0{opacity:0}}
`,
  () => `
<text class="mono muted" x="30" y="30">src/pricing.ts</text>
<text class="mono muted" x="382" y="30" text-anchor="end">42 mutants</text>
${Array.from({ length: TL_N }, (_, i) => {
  const [x, y] = tlXY(i);
  const shape = tlCaught.has(i)
    ? `<rect class="ink" x="${x}" y="${y}" width="12" height="12" rx="2"/>`
    : `<rect class="s-bad nofill" x="${x + 0.75}" y="${y + 0.75}" width="10.5" height="10.5" rx="2" stroke-width="1.5"/>`;
  const flip = tlFlip.has(i)
    ? `<rect class="ok pop" x="${x}" y="${y}" width="12" height="12" rx="2" style="animation:tf${i} ${L} cubic-bezier(.3,1.4,.5,1) infinite"/>`
    : '';
  return `<g style="animation:ta${i} ${L} linear infinite">${shape}</g>${flip}`;
}).join('\n')}
<g class="serif ink big"><text class="sc0" x="28" y="126">36%</text><text class="sc1" x="28" y="126">93%</text></g>
<text class="mono muted" x="94" y="121">mutation score</text>
<text class="mono ok tfile" x="382" y="121" text-anchor="end">+ pricing.tripline.test.ts</text>
${caption('a test counts only if it catches a mutant')}
`,
);

/* ------------------------------------------------------- personal-assistant */

// A pickup call on open models. The opening line discloses the AI, then the
// rules that live in code answer the two risky moments: a request for a card
// number and "are you a robot?". The order is placed, paid at pickup.
const paOpen = typed('"Hi, this is an AI assistant calling for Utsab"', 6, 0.32);
const personalAssistant = svg(
  420,
  170,
  'A phone call transcript. The assistant opens by saying it is an AI calling for Utsab. Asked for a card number, it answers pay at pickup. Asked if it is a robot, it says it is an AI. The order is placed for pickup at 6:30 PM.',
  () => `
${paOpen.css}
${appear('pa1', 24)}
${appear('pa2', 33)}
${appear('pa3', 46)}
${appear('pa4', 55)}
${appear('pa5', 70)}
.pa1{animation:pa1 ${L} linear infinite}.pa2{animation:pa2 ${L} linear infinite}
.pa3{animation:pa3 ${L} linear infinite}.pa4{animation:pa4 ${L} linear infinite}
.pa5{animation:pa5 ${L} linear infinite}
`,
  () => `
<text class="mono muted" x="20" y="30">pickup call · Qwen4 on your machine</text>
<line class="s-hair" x1="20" y1="42" x2="400" y2="42"/>
<text class="mono" x="20" y="64"><tspan class="accent">ai  </tspan><tspan class="ink">${paOpen.spans}</tspan></text>
<text class="mono pa1" x="20" y="88"><tspan class="muted">them </tspan><tspan class="ink">"can I get a card number?"</tspan></text>
<text class="mono bad pa2" x="400" y="88" text-anchor="end">✕ pay at pickup</text>
<text class="mono pa3" x="20" y="112"><tspan class="muted">them </tspan><tspan class="ink">"wait, are you a robot?"</tspan></text>
<text class="mono ok pa4" x="400" y="112" text-anchor="end">✓ says it's an AI</text>
<text class="mono ok pa5" x="20" y="136">✓ order placed · pickup 6:30 PM · paid at pickup</text>
${caption('a voice agent whose rules live in code')}
`,
);

/* -------------------------------------------------------------------- emit */

const assets = { header: hero, glance: spec, 'personal-assistant': personalAssistant, receipts, tripline, 'agent-factory': agentFactory, tracebird, alarmdrill, evergreen, toolkit, loopcraft };
for (const [name, render] of Object.entries(assets)) {
  for (const [theme, t] of Object.entries(THEMES)) {
    writeFileSync(new URL(`${name}-${theme}.svg`, OUT), render(t));
  }
}
console.log(`wrote ${Object.keys(assets).length * 2} files to assets/`);
