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

const hero = svg(
  840,
  280,
  'Utsab Pant. Engineering leader and architect. Agentic engineering, cloud architecture. Milwaukee, WI.',
  (t) => `
@keyframes in{from{opacity:0;transform:translateY(10px)}}
@keyframes fade{from{opacity:0}}
@keyframes draw{from{stroke-dashoffset:100}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes node{0%{fill:${t.accent};transform:scale(1.8)}14%,100%{fill:${t.ink};transform:scale(1)}}
@keyframes lab{0%{fill:${t.ink}}24%,100%{fill:${t.muted}}}
@keyframes chk{0%,50%{stroke-dashoffset:100;opacity:1}57%,80%{stroke-dashoffset:0;opacity:1}88%,100%{stroke-dashoffset:0;opacity:0}}
@keyframes cyc{0%{opacity:0;transform:translateY(5px)}3%,30%{opacity:1;transform:none}33.3%,100%{opacity:0;transform:none}}
.in{animation:in .9s cubic-bezier(.2,.7,.2,1) both}
.d1{animation-delay:.12s}.d2{animation-delay:.24s}.d3{animation-delay:.5s}
.ring{animation:fade 1.2s .3s both}
.rule{stroke-dasharray:100;animation:draw 1.4s .35s cubic-bezier(.3,.6,.2,1) both}
.orbit{transform-origin:690px 140px;animation:spin ${L} linear infinite}
.node{animation:node ${L} linear infinite}
.lab{font-size:12px;animation:lab ${L} linear infinite}
.n1,.l1{animation-delay:2s}.n2,.l2{animation-delay:4s}.n3,.l3{animation-delay:6s}
.chk{stroke-dasharray:100;animation:chk ${L} linear infinite}
.eyebrow{font-size:12px;letter-spacing:.16em}
.name{font-size:78px;font-weight:500;letter-spacing:-.02em}
.sub{font-size:25px;font-style:italic}
.say{font-size:13px;animation:cyc 12s linear infinite}
.say2{opacity:0;animation-delay:4s}.say3{opacity:0;animation-delay:8s}
`,
  () => `
<g class="in"><text class="mono muted eyebrow" x="4" y="52">AGENTIC ENGINEERING · CLOUD ARCHITECTURE · MILWAUKEE, WI</text></g>
<g class="in d1"><text class="serif ink name" x="0" y="138">Utsab Pant</text></g>
<g class="in d2"><text class="serif muted sub" x="4" y="180">Engineering leader &amp; architect</text></g>
<line class="s-hair rule" x1="4" y1="216" x2="540" y2="216" pathLength="100"/>
<g class="in d3">
  <text class="mono accent" style="font-size:13px" x="4" y="246">›</text>
  <text class="mono ink say" x="20" y="246">the model proposes; your tests decide</text>
  <text class="mono ink say say2" x="20" y="246">agents interview for the job</text>
  <text class="mono ink say say3" x="20" y="246">CLAUDE.md is a suggestion. hooks are enforcement.</text>
</g>
<g class="ring">
  <circle class="s-hair nofill" cx="690" cy="140" r="80" stroke-width="1"/>
  <g class="orbit">
    <circle class="s-accent nofill" cx="690" cy="140" r="80" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="90 412.65" stroke-dashoffset="-287" opacity=".3"/>
    <circle class="s-accent nofill" cx="690" cy="140" r="80" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="40 462.65" stroke-dashoffset="-337" opacity=".7"/>
    <circle class="accent" cx="690" cy="60" r="4.5"/>
  </g>
  <circle class="ink pop node" cx="690" cy="60" r="3.2"/>
  <circle class="ink pop node n1" cx="770" cy="140" r="3.2"/>
  <circle class="ink pop node n2" cx="690" cy="220" r="3.2"/>
  <circle class="ink pop node n3" cx="610" cy="140" r="3.2"/>
  <text class="mono muted lab" x="690" y="42" text-anchor="middle">plan</text>
  <text class="mono muted lab l1" x="784" y="144">act</text>
  <text class="mono muted lab l2" x="690" y="246" text-anchor="middle">verify</text>
  <text class="mono muted lab l3" x="596" y="144" text-anchor="end">ship</text>
  <path class="s-ok nofill chk" d="M676 141 l9 9 l19 -21" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" pathLength="100"/>
</g>
`,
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
