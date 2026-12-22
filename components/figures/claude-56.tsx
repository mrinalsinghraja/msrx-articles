import type { ReactNode } from "react";

/**
 * Figures for the Claude 5.6 article. Every number comes from a source in
 * lib/references.ts. Anything marked "our illustration" or "our arithmetic"
 * is ours. There are no screenshots in this article.
 */

type Tone = "c" | "v" | "a" | "g" | "r";
const T: Record<Tone, { fg: string; soft: string }> = {
  c: { fg: "var(--fig-cyan)", soft: "var(--fig-cyan-soft)" },
  v: { fg: "var(--fig-violet)", soft: "var(--fig-violet-soft)" },
  a: { fg: "var(--fig-amber)", soft: "var(--fig-amber-soft)" },
  g: { fg: "var(--fig-green)", soft: "var(--fig-green-soft)" },
  r: { fg: "var(--fig-rose)", soft: "var(--fig-rose-soft)" },
};

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[11.5px] leading-snug text-[var(--text-tertiary)]">{children}</p>;
}

function Card({ tone, title, tag, children }: { tone: Tone; title: string; tag?: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4" style={{ borderTop: `3px solid ${T[tone].fg}` }}>
      {tag && (
        <span className="mono inline-block mb-2 rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.08em]" style={{ color: T[tone].fg, background: T[tone].soft }}>
          {tag}
        </span>
      )}
      <p className="text-[14.5px] font-bold leading-snug text-[var(--text-primary)] mb-1.5">{title}</p>
      <div className="text-[13px] leading-relaxed text-[var(--text-secondary)]">{children}</div>
    </div>
  );
}

function Big({ tone, value, label, sub }: { tone: Tone; value: string; label: string; sub?: string }) {
  return (
    <div className="min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4 text-center">
      <p className="display text-[24px] sm:text-[28px] leading-none" style={{ color: T[tone].fg }}>{value}</p>
      <p className="mt-2 text-[13px] font-semibold text-[var(--text-primary)] leading-snug">{label}</p>
      {sub && <p className="mt-1 text-[11.5px] text-[var(--text-tertiary)] leading-snug">{sub}</p>}
    </div>
  );
}

function Bar({ tone, label, value, pct }: { tone: Tone; label: string; value: string; pct: number }) {
  return (
    <div className="mb-3">
      <div className="flex items-baseline justify-between gap-3 text-[13px]">
        <span className="font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="mono font-bold" style={{ color: T[tone].fg }}>{value}</span>
      </div>
      <div className="mt-1 h-3.5 rounded-full bg-[var(--fig-card)] border border-[var(--border)] overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${Math.max(pct, 1.5)}%`, background: T[tone].fg }} />
      </div>
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-[13px]">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="border-b border-[var(--border)] px-2 py-2 text-left font-bold text-[var(--text-primary)]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border-b border-[var(--border)] px-2 py-2 align-top text-[var(--text-secondary)]">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AtAGlance() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <Big tone="v" value="2" label="new models" sub="Opus 5.6 and Sonnet 5.6" />
      <Big tone="g" value="Same" label="price per token" sub="as the 5.5 models they follow" />
      <Big tone="a" value="Up to 2x" label="usage limits" sub="eligible paid plans, to 3 January" />
      <Big tone="c" value="150+" label="countries for Claude Duet" sub="since 10 December" />
    </div>
  );
}

export function Timeline() {
  const steps: [Tone, string, string, string][] = [
    ["c", "21 Oct", "Duet research preview", "Waitlist, for Pro and Max in the US."],
    ["g", "10 Dec", "Duet opens up", "No waitlist. Pro, Max, Ultra and Team."],
    ["a", "18 Dec", "Safeguards announced", "Pretraining research to be blocked from the next Opus."],
    ["v", "21 Dec", "5.6 models launch", "Opus 5.6 and Sonnet 5.6, also rolling out in Duet."],
  ];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {steps.map(([t, d, h, b]) => (
        <Card key={d} tone={t} tag={d} title={h}>{b}</Card>
      ))}
    </div>
  );
}

export function Prices() {
  return (
    <>
      <div className="grid sm:grid-cols-2 gap-3">
        <Card tone="v" tag="claude-opus-5-6" title="Opus 5.6: $4 in, $20 out">Per million tokens. Fast mode, on Google Cloud for now: $8 in, $40 out, up to 2.5 times the speed.</Card>
        <Card tone="c" tag="claude-sonnet-5-6" title="Sonnet 5.6: $2 in, $10 out">Per million tokens. Half the price of Opus per token. The new default on the Free plan.</Card>
      </div>
      <Note>Source: Anthropic’s announcement, 21 December 2026. Prices per token are unchanged from the 5.5 models.</Note>
    </>
  );
}

export function WorkedCost() {
  return (
    <>
      <Table
        head={["A month of work (made-up volume)", "Opus 5.6", "Sonnet 5.6"]}
        rows={[
          ["5 million input tokens", "$20", "$10"],
          ["1 million output tokens", "$20", "$10"],
          [<strong key="t">Total</strong>, <strong key="o">$40</strong>, <strong key="s">$20</strong>],
        ]}
      />
      <Note>An illustration with our arithmetic on list prices. It ignores caching, batch discounts and the fact that two models rarely use the same number of tokens for the same job.</Note>
    </>
  );
}

export function Benchmarks() {
  return (
    <>
      <Table
        head={["Test", "Opus 5.6", "Sonnet 5.6", "GPT-6.3 Astra", "Gemini 4 Neon", "Gemini Helium"]}
        rows={[
          ["FrontierCode 2.0 Main", "57.6%", "52.1%", "44.1%", "46.2%", "37.0%"],
          ["Terminal-Bench 4.1", "73.0%", "67.9%", "67.3%", "65.2%", "60.0%"],
          ["Terminal-Bench-Science 0.1", "79.3%", "74.9%", "78.9%", "70.5%", "61.0%"],
          ["Harvey LAB 2.0 (legal, Elo)", "2219", "2109", "1996", "1719", "not given"],
          ["AA Intelligence Index v5.1", "65", "59", "61", "59", "55"],
          ["AutomationBench 1.5", "63.0%", "50.0%", "45.0%", <strong key="n">71.0%</strong>, "52.0%"],
          ["HealthBench Professional", "76.7%", "76.1%", "72.0%", "75.1%", "not given"],
        ]}
      />
      <Note>Anthropic’s own table; some rows run at a stated effort level rather than the highest. Bold marks the row where a rival scores above both new models. Swipe sideways on a phone.</Note>
    </>
  );
}

export function CodingJump() {
  return (
    <>
      <Bar tone="v" label="Opus 5.6" value="56%" pct={56} />
      <Bar tone="a" label="Opus 5.5" value="31%" pct={31} />
      <Bar tone="c" label="Sonnet 5.6 ($0.59 per task)" value="47%" pct={47} />
      <Bar tone="r" label="Sonnet 5.5 ($0.37 per task)" value="15%" pct={15} />
      <Note>FrontierCode 2.0 at Medium effort, as reported by Anthropic. Sonnet 5.6 at Low effort scores 42% for $0.48 a task.</Note>
    </>
  );
}

export function OpusDemos() {
  return (
    <>
      <div className="grid sm:grid-cols-3 gap-3">
        <Big tone="v" value="3 of 5" label="virtual computers built in 10 minutes" sub="Opus 5.5 said the time was too short" />
        <Big tone="g" value="3 of 5" label="circuit boards passed every check" sub="Opus 5.5 never passed all" />
        <Big tone="c" value="5 of 5" label="jigsaws solved by clicking" sub="13 to 17 minutes; Opus 5.5 finished none" />
      </div>
      <Note>Anthropic’s own tests. The circuit boards were simulated, not built.</Note>
    </>
  );
}

export function SonnetDemos() {
  return (
    <>
      <Bar tone="c" label="Planted errors found in 540 pages: Sonnet 5.6" value="94%" pct={94} />
      <Bar tone="r" label="Planted errors found in 540 pages: Sonnet 5.5" value="65%" pct={65} />
      <Bar tone="c" label="Slide-deck corrections done right: Sonnet 5.6" value="1,048 of 1,048" pct={100} />
      <Bar tone="r" label="Slide-deck corrections done right: Sonnet 5.5" value="1,004 of 1,048" pct={95.8} />
      <Note>The page audit was run by an outside tester, the deck test by Anthropic. The 1,004 is our arithmetic (1,048 less the 44 missed).</Note>
    </>
  );
}

export function Routing() {
  return (
    <>
      <Table
        head={["Request is about", "On Opus 5.6 goes to", "On Sonnet 5.6 goes to"]}
        rows={[
          ["Potentially dangerous biology", "Opus 5", "Sonnet 5.5"],
          ["Cryptography and some advanced maths", "Opus 5.5", "Sonnet 5.5"],
          ["LLM pretraining research", "Opus 5.5", "No classifier"],
          ["Some cybersecurity tasks", "Classifiers as on earlier models", "Classifiers as on earlier models"],
          ["Certain sexual or abusive images (apps)", "Blocked, no fallback", "Blocked, no fallback"],
        ]}
      />
      <Note>From the announcement. In most cases the user is told when another model takes over; developers can switch fallback on in the API.</Note>
    </>
  );
}

export function Flow() {
  const box = "rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] px-4 py-3 text-center text-[13px]";
  return (
    <>
      <div className="mx-auto max-w-md space-y-2">
        <div className={box}><strong className="text-[var(--text-primary)]">You ask Opus 5.6 something</strong></div>
        <p aria-hidden="true" className="text-center text-[var(--text-tertiary)]">↓</p>
        <div className={box} style={{ borderColor: T.a.fg }}>A classifier screens the request</div>
        <p aria-hidden="true" className="text-center text-[var(--text-tertiary)]">↓</p>
        <div className="grid grid-cols-2 gap-2">
          <div className={box} style={{ borderColor: T.g.fg }}><strong style={{ color: T.g.fg }}>Not flagged</strong><br />Opus 5.6 answers</div>
          <div className={box} style={{ borderColor: T.r.fg }}><strong style={{ color: T.r.fg }}>Flagged</strong><br />An earlier model answers, with a notice</div>
        </div>
      </div>
      <Note>Our simplified illustration. Anthropic’s description covers most cases, not every one: the image classifier blocks without redirecting.</Note>
    </>
  );
}

export function CryptoScope() {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <Card tone="r" tag="likely redirected" title="Most research on">Cryptography, number theory, complexity theory and quantum algorithms, and some in algebraic geometry and combinatorics.</Card>
      <Card tone="g" tag="not the target" title="Pretraining block: not meant for">General coding, traditional machine learning, fine-tuning, safety research unrelated to pretraining, reinforcement learning, and kernels for standard accelerators.</Card>
    </div>
  );
}

export function Alignment() {
  return (
    <>
      <Bar tone="r" label="Sonnet 5.5" value="5.0%" pct={100} />
      <Bar tone="a" label="Opus 5.5" value="2.3%" pct={46} />
      <Bar tone="v" label="Mythos 5.2" value="1.7%" pct={34} />
      <Bar tone="c" label="Sonnet 5.6" value="0.6%" pct={12} />
      <Bar tone="g" label="Opus 5.6" value="0.5%" pct={10} />
      <Note>Share of test transcripts showing behaviour against Claude’s constitution; lower is better. Anthropic’s automated audit. Bar lengths are scaled to the largest value.</Note>
    </>
  );
}

export function DuetChanges() {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <Card tone="v" tag="1" title="Finishes more">Completes more steps itself, then hands the work back for review.</Card>
      <Card tone="g" tag="2" title="Interrupts less">Asks about a third less often before starting email, calendar and document work.</Card>
      <Card tone="c" tag="3" title="Reaches further">Can start a Claude Code session or a project, and choose what it can read and act on.</Card>
      <Card tone="a" tag="4" title="Shows more">Watch its browser, take over, and see every task in a Tasks tab.</Card>
    </div>
  );
}

export function Approvals() {
  return (
    <div className="grid sm:grid-cols-3 gap-3">
      <Card tone="g" tag="you can allow" title="Standing rules">For example, posting updates in one named Slack channel without asking first.</Card>
      <Card tone="a" tag="asks first" title="Higher-risk actions">Designed to ask before payments and deletions. Scheduled routines won’t always ask first.</Card>
      <Card tone="r" tag="off limits" title="Even with approval">Trading securities, moving money between accounts, getting into someone else’s account.</Card>
    </div>
  );
}

export function Choose() {
  return (
    <>
      <Table
        head={["If your work is", "Try first", "Why"]}
        rows={[
          ["Everyday questions and writing", "Sonnet 5.6", "Early testers found it clearer to read than 5.5"],
          ["Checking inboxes, spreadsheets, long documents", "Sonnet 5.6", "Built for dependable high-volume work"],
          ["Hard coding, simulations, dense charts, 3D", "Opus 5.6", "Where Anthropic reports the biggest gains"],
          ["Cost-sensitive agent jobs", "Sonnet 5.6, effort Low", "Anthropic says it still beats 5.5 and costs less than its default"],
        ]}
      />
      <Note>Our suggestion, based on what Anthropic says about each model. Test on your own tasks before you switch.</Note>
    </>
  );
}

export function HolidayClock() {
  return (
    <div className="grid sm:grid-cols-3 gap-3">
      <Card tone="c" tag="cut-off" title="21 December, 10 a.m. PT">Accounts or organisations created before this get the bonus automatically.</Card>
      <Card tone="r" tag="use by" title="24 December, 11:59 p.m. PT">The one banked usage reset that most eligible users get.</Card>
      <Card tone="a" tag="ends" title="3 January, 4 p.m. PT">Up to double usage on eligible paid plans stops.</Card>
    </div>
  );
}
