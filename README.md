<a href="https://utsabpant.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/header-dark.svg">
    <img src="assets/header-light.svg" width="100%" alt="Utsab Pant, engineering leader and architect. An engineering drawing of an agent platform drafts itself, with a title block: agentic systems and cloud architecture, Milwaukee, WI, AWS Certified Solutions Architect.">
  </picture>
</a>

I'm an engineering leader and architect with 12+ years of shipping software across edtech, financial services, industrial automation, and manufacturing.

Today I lead the content authoring platform at College Board, building the tools educators rely on to shape opportunities for millions of students. I care as much about building teams that thrive as about the software they ship.

In the open, I build tools for agentic engineering, making AI agents easier to build, test, and supervise, and I write about what I learn along the way.

[Website](https://utsabpant.com) · [Writing](https://utsabpant.com/blog) · [LinkedIn](https://www.linkedin.com/in/utsab-pant-00415b71) · [Email](mailto:utsabpant@utsabpant.com)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/glance-dark.svg">
  <img src="assets/glance-light.svg" width="100%" alt="At a glance: 12+ years shipping production software. 4 industries, from edtech to manufacturing. 9 open-source tools for AI agents. 7 essays on agentic engineering in 2026.">
</picture>

## How I work

- **The model proposes; your tests decide.** When agents write the code, verification is the product. Every change has to prove itself. It's the idea behind [receipts](https://github.com/utsabpanta/receipts) and [tripline](https://github.com/utsabpanta/tripline).
- **Guardrails belong in code, not in prompts.** A CLAUDE.md is a suggestion; a hook is enforcement. It's why the phone agent in [personal-assistant](https://github.com/utsabpanta/personal-assistant) can't claim to be human or read out a card number. More in [Policy as Code for Coding Agents](https://utsabpant.com/blog/policy-as-code-for-coding-agents).
- **Agents should interview for the job.** Nothing ships unless it passes evals it was never tuned on.
- **Technical debt is a leadership problem.** It gets paid down when the whole team owns it. More in [Technical Debt: A Shared Responsibility](https://utsabpant.com/blog/technical-debt-as-leadership).
- **Build teams, not just software.** Systems last longer when the people around them thrive.

## Selected work: agentic engineering

Open-source tools for building, testing, and supervising AI agents.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/utsabpanta/personal-assistant">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/personal-assistant-dark.svg">
          <img src="assets/personal-assistant-light.svg" width="100%" alt="A phone call transcript. The assistant opens by saying it is an AI calling for Utsab. Asked for a card number, it answers pay at pickup. Asked if it is a robot, it says it is an AI. The order is placed for pickup at 6:30 PM.">
        </picture>
      </a>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/utsabpanta/personal-assistant">personal-assistant</a> <sub><code>new</code></sub></h3>
      <p>A personal assistant on open models you host yourself. It debriefs your meetings, briefs you before them, and phones restaurants to place pickup orders.</p>
      <p>The rules that matter live in code, not prompts: the call opens by saying it's an AI, nothing is paid by phone, and the order can't drift from what you approved. Every debrief item cites the transcript line it came from.</p>
      <sub><code>Python</code> <code>voice agent</code> <code>Qwen4</code> <code>Pipecat</code> <code>self-hosted</code></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/utsabpanta/receipts">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/receipts-dark.svg">
          <img src="assets/receipts-light.svg" width="100%" alt="Four suspicions are tested on the pull request and on the base branch. Two fail on the PR and pass on base, so they are posted as proven bugs. One is vetoed as intended and one is discarded.">
        </picture>
      </a>
      <h3><a href="https://github.com/utsabpanta/receipts">receipts</a></h3>
      <p>Agentic code review that only comments when a failing test proves the bug. Every finding ships with its receipt: a test that fails on the PR and passes on the base branch.</p>
      <sub><code>Python</code> <code>code review</code> <code>GitHub Action</code></sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/utsabpanta/tripline">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/tripline-dark.svg">
          <img src="assets/tripline-light.svg" width="100%" alt="Forty-two mutants of a pricing module. Fifteen are caught by the existing tests and twenty-seven survive. Claude Code writes tests that catch them, and the mutation score climbs from 36% to 93%.">
        </picture>
      </a>
      <h3><a href="https://github.com/utsabpanta/tripline">tripline</a></h3>
      <p>Finds the bugs your tests would miss, then has Claude Code write the tests that catch them. Every new test is proven by mutation testing. No API key needed.</p>
      <sub><code>TypeScript</code> <code>mutation testing</code> <code>Claude Code</code></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/utsabpanta/agent-factory">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/agent-factory-dark.svg">
          <img src="assets/agent-factory-light.svg" width="100%" alt="Three candidate agents run toward a held-out eval gate. Two are rejected, one passes and ships.">
        </picture>
      </a>
      <h3><a href="https://github.com/utsabpanta/agent-factory">agent-factory</a></h3>
      <p>Agents interview for the job. A factory that builds AI agents from a brief, generates their tests, and ships them only if they pass held-out evals.</p>
      <sub><code>TypeScript</code> <code>evals</code> <code>multi-agent</code></sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/utsabpanta/tracebird">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/tracebird-dark.svg">
          <img src="assets/tracebird-light.svg" width="100%" alt="A trace waterfall of an agent run. A playhead scrubs forward and back through the spans.">
        </picture>
      </a>
      <h3><a href="https://github.com/utsabpanta/tracebird">tracebird</a></h3>
      <p>Local-first, time-travel debugger for AI agent runs. Point any OpenTelemetry agent at it; step, scrub, and diff. No cloud, no account.</p>
      <sub><code>TypeScript</code> <code>OpenTelemetry</code> <code>observability</code></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/utsabpanta/alarmdrill">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/alarmdrill-dark.svg">
          <img src="assets/alarmdrill-light.svg" width="100%" alt="A latency chart. A fault is injected, the metric crosses the alert threshold, the alert fires and the diagnosis is graded.">
        </picture>
      </a>
      <h3><a href="https://github.com/utsabpanta/alarmdrill">alarmdrill</a></h3>
      <p>Chaos engineering for your alerts. Injects a known fault, then makes a blinded LLM agent diagnose it from telemetry alone, and grades whether your monitoring was good enough.</p>
      <sub><code>TypeScript</code> <code>chaos engineering</code> <code>evals</code></sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/utsabpanta/evergreen-migration-agent">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/evergreen-dark.svg">
          <img src="assets/evergreen-light.svg" width="100%" alt="A commit history where every commit passes the tests. One attempt fails, is reverted, and is replaced by a passing commit.">
        </picture>
      </a>
      <h3><a href="https://github.com/utsabpanta/evergreen-migration-agent">evergreen-migration-agent</a></h3>
      <p>Autonomous code-migration agent where every single commit passes your full test suite: atomic, reviewable, git-bisectable. The model proposes; your tests decide.</p>
      <sub><code>Python</code> <code>migrations</code> <code>verification</code></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/utsabpanta/claude-code-toolkit">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/toolkit-dark.svg">
          <img src="assets/toolkit-light.svg" width="100%" alt="A terminal. npm test is allowed by the hook. rm -rf of the home directory is blocked with exit code 2.">
        </picture>
      </a>
      <h3><a href="https://github.com/utsabpanta/claude-code-toolkit">claude-code-toolkit</a></h3>
      <p>Safety hooks for Claude Code that actually block. Every hook tested. Installs with zero settings.json editing, plus 12 specialist review agents.</p>
      <sub><code>Shell</code> <code>guardrails</code> <code>policy as code</code></sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://utsabpant.com/loopcraft/">
        <picture>
          <source media="(prefers-color-scheme: dark)" srcset="assets/loopcraft-dark.svg">
          <img src="assets/loopcraft-light.svg" width="100%" alt="A track with six stations lighting up in order: tools, context, planning, verification, guardrails, orchestration.">
        </picture>
      </a>
      <h3><a href="https://github.com/utsabpanta/loopcraft">loopcraft</a> · <a href="https://utsabpant.com/loopcraft/">try it</a></h3>
      <p>An interactive workshop for learning agentic engineering: steer simulated agents through tools, context, planning, verification, guardrails and orchestration.</p>
      <sub><code>TypeScript</code> <code>interactive</code> <code>teaching</code></sub>
    </td>
  </tr>
</table>

Also: [claudeledger](https://github.com/utsabpanta/claudeledger), local-first analytics for Claude Code session logs · [deftshell](https://github.com/utsabpanta/deftshell), a context-aware terminal in Rust that warns about dangerous commands

## Writing

Recent posts on [utsabpant.com](https://utsabpant.com/blog) about working with coding agents.

| | |
|:--|:--|
| `2026-11-22` | [How Much Human Review Is Enough When Agents Write the Code?](https://utsabpant.com/blog/how-much-human-review-is-enough) |
| `2026-10-25` | [Policy as Code for Coding Agents](https://utsabpant.com/blog/policy-as-code-for-coding-agents) |
| `2026-08-29` | [Running Coding Agents in Parallel: The Bottleneck Moved](https://utsabpant.com/blog/running-coding-agents-in-parallel) |
| `2026-07-13` | [Spec-Driven Development, Without the Hype](https://utsabpant.com/blog/spec-driven-development-without-the-hype) |
| `2026-06-14` | [Code Review When the Author Is an AI Agent](https://utsabpant.com/blog/code-review-when-the-author-is-ai) |
| `2026-05-02` | [Making Your Website Agent-Ready](https://utsabpant.com/blog/making-your-website-agent-ready) |
| `2026-04-11` | [Agentic Engineering: A Practical Guide to Working With AI Agents](https://utsabpant.com/blog/agentic-engineering-practical-guide) |

Also on architecture and leadership: [RAG Architecture Patterns](https://utsabpant.com/blog/rag-architecture-patterns) · [Event-Driven Architecture](https://utsabpant.com/blog/event-driven-architecture-guide) · [Technical Debt: A Shared Responsibility](https://utsabpant.com/blog/technical-debt-as-leadership) · [all posts](https://utsabpant.com/blog)

## More projects

| | |
|:--|:--|
| [aws-system-design](https://github.com/utsabpanta/aws-system-design) | Version-controlled reference for AWS and system design: 132 service deep-dives, 16 patterns, 25 interview walkthroughs, 12 reference architectures. |
| [system-design-prototypes](https://github.com/utsabpanta/system-design-prototypes) | Cell-based multi-tenant architecture on real AWS CDK deployed to LocalStack: blast-radius containment, tenant isolation, live tenant migration. |
| [interview-coach](https://github.com/utsabpanta/interview-coach) · [try it](https://utsabpant.com/interview-coach/) | Callback: spoken, two-way mock interviews for any job posting. Free with open models, no signup, no server. |
| [ai-tutoring](https://github.com/utsabpanta/ai-tutoring) | A local-first AI tutor that coaches by asking questions rather than producing finished homework. Runs fully offline via Ollama. |
| [aws-architect-academy](https://github.com/utsabpanta/aws-architect-academy) · [try it](https://utsabpant.com/aws-architect-academy/) | Interactive study materials for AWS Solutions Architect Associate and Professional. |
| [lambda-expressway](https://github.com/utsabpanta/lambda-expressway) | Express-style APIs on AWS Lambda with TypeScript, Zod validation, and zero dependencies. |

## Get in touch

The best way to reach me is email. I'm always glad to talk architecture, engineering leadership, or open source.

[utsabpant@utsabpant.com](mailto:utsabpant@utsabpant.com)

<sub>AWS Certified Solutions Architect · Certified Scrum Product Owner</sub>
