import type { ReactNode } from "react";

/**
 * Figures for "One Report Every Six Minutes".
 *
 * Every fact comes from a source in lib/references.ts and is labelled with who
 * said it. Anything marked "our illustration" or "our arithmetic" is ours. There
 * are no screenshots in this article.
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

function Card({ tone, title, children, tag }: { tone: Tone; title: string; children: ReactNode; tag?: string }) {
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
      <p className="display text-[26px] sm:text-[30px] leading-none" style={{ color: T[tone].fg }}>{value}</p>
      <p className="mt-2 text-[13px] font-semibold text-[var(--text-primary)] leading-snug">{label}</p>
      {sub && <p className="mt-1 text-[11.5px] text-[var(--text-tertiary)] leading-snug">{sub}</p>}
    </div>
  );
}

function Step({ tone, when, title, children }: { tone: Tone; when: string; title: string; children: ReactNode }) {
  return (
    <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3 min-w-[11rem] flex-1" style={{ borderTop: `4px solid ${T[tone].fg}` }}>
      <p className="mono text-[10.5px] font-bold uppercase tracking-[0.08em]" style={{ color: T[tone].fg }}>{when}</p>
      <p className="mt-1 text-[13px] font-bold text-[var(--text-primary)] leading-snug">{title}</p>
      <p className="mt-1 text-[12px] leading-snug text-[var(--text-secondary)]">{children}</p>
    </div>
  );
}

/** A labelled horizontal bar; `pct` is the width as a share of the track. */
function Bar({ tone, label, value, pct, sub }: { tone: Tone; label: string; value: string; pct: number; sub?: string }) {
  return (
    <div className="mb-3">
      <div className="flex items-baseline justify-between gap-3 text-[13px]">
        <span className="font-semibold text-[var(--text-primary)]">{label}</span>
        <span className="mono font-bold" style={{ color: T[tone].fg }}>{value}</span>
      </div>
      <div className="mt-1 h-3.5 rounded-full bg-[var(--fig-card)] border border-[var(--border)] overflow-hidden">
        <div className="h-full rounded-full" style={{ width: `${Math.max(pct, 1.5)}%`, background: T[tone].fg }} />
      </div>
      {sub && <p className="mt-1 text-[11.5px] text-[var(--text-tertiary)] leading-snug">{sub}</p>}
    </div>
  );
}

/** Figure 1: the agency’s report on one page. */
export function ReportOnePage() {
  return (
    <>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Big tone="a" value="82,000+" label="cybercrime reports" sub="2025–26, “one every 6 minutes”" />
        <Big tone="r" value="1,500+" label="incidents responded to" sub="up 20% on the year before" />
        <Big tone="c" value="4,400+" label="organisations told of malicious activity" sub="wording differs by outlet" />
        <Big tone="v" value="37,500+" label="hotline calls answered" sub="Australian Cyber Security Hotline" />
      </div>
      <Note>Source: ASD’s Annual Cyber Threat Report 2025–26 as summarised by business.gov.au, Cyber Daily and SBS/AFP. I could not open the report itself, so none of this is read from the report’s own pages.</Note>
    </>
  );
}

/** Figure 2: the arithmetic behind “every six minutes”. */
export function ClockMath() {
  const mins = 365 * 24 * 60;
  return (
    <>
      <div className="grid sm:grid-cols-2 gap-3">
        <Card tone="a" title="2025–26: 82,000+ reports" tag="our arithmetic">
          <p>{mins.toLocaleString("en-AU")} minutes in a 365-day year ÷ 82,000 reports ≈ <strong>6.4 minutes</strong> per report. “About one every six minutes” is the agency’s rounding.</p>
        </Card>
        <Card tone="v" title="2023: 94,000 reports" tag="our arithmetic">
          <p>{mins.toLocaleString("en-AU")} ÷ 94,000 ≈ <strong>5.6 minutes</strong>. The 2023 Reuters story said “one attack happening every six minutes” next to the 94,000 reports figure.</p>
        </Card>
      </div>
      <Note>The same sentence was used for two different years, because both counts divide out to about six minutes. A rate of reports is not a rate of successful intrusions.</Note>
    </>
  );
}

/** Figure 3: report, attack, breach. */
export function Nested() {
  return (
    <>
      <div className="mx-auto max-w-xl rounded-[var(--radius)] p-4" style={{ background: T.c.soft, border: `2px solid ${T.c.fg}` }}>
        <p className="text-[13px] font-bold" style={{ color: T.c.fg }}>Everything attempted (not counted by any figure here)</p>
        <p className="text-[12px] text-[var(--text-secondary)] mb-3">Includes attacks that were blocked and ones nobody noticed.</p>
        <div className="rounded-[var(--radius)] p-3" style={{ background: T.a.soft, border: `2px solid ${T.a.fg}` }}>
          <p className="text-[13px] font-bold" style={{ color: T.a.fg }}>Reports to the agency: 82,000+ (what “every six minutes” counts)</p>
          <p className="text-[12px] text-[var(--text-secondary)] mb-3">Someone told the agency something went wrong, or looked wrong.</p>
          <div className="rounded-[var(--radius)] p-3" style={{ background: T.r.soft, border: `2px solid ${T.r.fg}` }}>
            <p className="text-[13px] font-bold" style={{ color: T.r.fg }}>Incidents the agency responded to: 1,500+</p>
            <p className="text-[12px] text-[var(--text-secondary)]">Cases where the agency itself helped respond.</p>
          </div>
        </div>
      </div>
      <Note>Our illustration of how the three ideas relate. The boxes are not drawn to scale, and the sources do not say how many reports became incidents, or whether every incident began as a report.</Note>
    </>
  );
}

/** Figure 4: average self-reported cost. */
export function Costs() {
  const max = 148100;
  const rows: { tone: Tone; label: string; v: number; sub?: string }[] = [
    { tone: "g", label: "Individuals", v: 33000 },
    { tone: "c", label: "Businesses (all sizes)", v: 93500 },
    { tone: "a", label: "Small business", v: 55400 },
    { tone: "v", label: "Medium business", v: 141300, sub: "up 45% on the year before" },
    { tone: "r", label: "Large business", v: 148100 },
  ];
  return (
    <>
      {rows.map((r) => (
        <Bar key={r.label} tone={r.tone} label={r.label} value={`$${r.v.toLocaleString("en-AU")}`} pct={(r.v / max) * 100} sub={r.sub} />
      ))}
      <Note>Average self-reported cost of cybercrime per report, 2025–26 (business.gov.au; Cyber Daily for individuals and all businesses). Self-reported means the victim’s own estimate.</Note>
    </>
  );
}

/** Figure 5: the week, in order. */
export function WeekTimeline() {
  return (
    <>
      <div className="overflow-x-auto">
        <div className="flex gap-3 min-w-[56rem]">
          <Step tone="a" when="Fri 4 Dec (our dating)" title="Woolworths discloses a breach">
            A customer database of “approximately 14 million” records is accessed. Stores and online shopping stay open.
          </Step>
          <Step tone="c" when="Fri 4 Dec (our dating)" title="Australia Post detects an incident">
            BleepingComputer says it detected the incident on a Friday; SBS says the company then waited four days to tell customers.
          </Step>
          <Step tone="r" when="Tue 8 Dec" title="Woolworths: a “further” incident">
            ASX filing: unauthorised activity “across additional systems”. Online shopping and Everyday Rewards are shut.
          </Step>
          <Step tone="v" when="Tue 8 Dec" title="Australia Post announces its breach">
            About 5 million customers and 335,000 current and former team members.
          </Step>
          <Step tone="g" when="Wed 9 Dec" title="Government response">
            National security committee meets; Tony Burke and Michelle Rowland speak. Monash IVF and Megaport have also reported breaches.
          </Step>
        </div>
      </div>
      <Note>Dates from Reuters (Tuesday and Wednesday), BleepingComputer and iTnews (“Friday”, “end of last week”). The calendar date of the Friday, 4 December, is our inference from the week of the reports.</Note>
    </>
  );
}

/** Figure 6: how many people, with the limits. */
export function ScaleBars() {
  return (
    <>
      <Bar tone="r" label="Woolworths: records in the database" value="up to 14 million" pct={100} sub="“The number of impacted members and customers is being assessed” (Woolworths)." />
      <Bar tone="a" label="Australia Post: customers" value="about 5 million" pct={(5 / 14) * 100} />
      <Bar tone="v" label="Australia Post: current and former team members" value="335,000" pct={(0.335 / 14) * 100} />
      <Note>Not added together: the sources do not say how many people appear in more than one set, and “records” are not the same as people. Bars are drawn to the same scale, our illustration.</Note>
    </>
  );
}

/** Figure 7: what was and was not taken. */
export function DataTaken() {
  const rows: [string, string, string][] = [
    ["Name and address", "Yes", "Yes (customers: name, address, email)"],
    ["Email and phone", "Yes", "Email for customers; phone for staff"],
    ["Date of birth", "Yes", "Staff only"],
    ["Loyalty card number", "Yes", "Not applicable"],
    ["Salary and super fund", "Not reported", "Staff only"],
    ["Bank or card details", "Said not affected", "Said not included"],
    ["Passwords or ID documents", "Passwords said not affected", "ID documents said not included"],
  ];
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-[12.5px] border-collapse">
          <thead>
            <tr className="text-left text-[var(--text-primary)]">
              <th className="p-2 border-b border-[var(--border)]">Data</th>
              <th className="p-2 border-b border-[var(--border)]" style={{ color: T.a.fg }}>Woolworths (first incident)</th>
              <th className="p-2 border-b border-[var(--border)]" style={{ color: T.v.fg }}>Australia Post</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([a, b, c]) => (
              <tr key={a} className="text-[var(--text-secondary)]">
                <td className="p-2 border-b border-[var(--border)] font-semibold text-[var(--text-primary)]">{a}</td>
                <td className="p-2 border-b border-[var(--border)]">{b}</td>
                <td className="p-2 border-b border-[var(--border)]">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note>As each company said it, via BleepingComputer. Company statements, not independent findings. Woolworths’ second incident is not covered by this table because its data impact is not reported.</Note>
    </>
  );
}

/** Figure 8: one company, two incidents. */
export function TwoIncidents() {
  return (
    <div className="overflow-x-auto">
      <div className="flex items-stretch gap-3 min-w-[44rem]">
        <Card tone="a" title="Incident 1: the customer database" tag="Friday">
          <p>Everyday Rewards member data: names, dates of birth, addresses, emails, phone numbers, card numbers. Stolen data reportedly advertised for sale.</p>
        </Card>
        <div className="self-center mono text-[22px] text-[var(--text-tertiary)]" aria-hidden="true">→</div>
        <Card tone="r" title="Incident 2: “additional systems”" tag="Tuesday">
          <p>Systems isolated as a precaution. Online shopping and Everyday Rewards shut for Australia and New Zealand, including Big W and Milkrun. Stores still open.</p>
        </Card>
        <div className="self-center mono text-[22px] text-[var(--text-tertiary)]" aria-hidden="true">→</div>
        <Card tone="v" title="Not yet known" tag="Open">
          <p>Whether the second incident is a new intrusion or a wider view of the first, and what was taken in it.</p>
        </Card>
      </div>
    </div>
  );
}

/** Figure 9: the time-to-exploit ladder, as Burke described it. */
export function Ladder() {
  return (
    <>
      <Bar tone="g" label="“Two and a half years”" value="≈ 21,900 hours" pct={100} sub="Burke’s description of how long it used to take. Our conversion: 2.5 × 365 × 24." />
      <Bar tone="a" label="“10 hours”" value="10 hours" pct={1.5} sub="Burke: what he was saying “at the start of the year”." />
      <Bar tone="r" label="“31 minutes”" value="31 minutes" pct={1.5} sub="Burke: examples he is now being briefed on." />
      <Note>Bar widths are to the same linear scale, which is why the last two are slivers (10 hours is 0.05% of 2.5 years). They are examples from briefings the minister described, not a measured average.</Note>
    </>
  );
}

/** Figure 10: how one breach can feed another (an expert’s explanation, illustrated). */
export function CascadeChain() {
  return (
    <>
      <div className="overflow-x-auto">
        <div className="flex gap-3 min-w-[52rem]">
          <Step tone="a" when="Step 1" title="An unrelated service is breached">
            A work email address and password leak.
          </Step>
          <Step tone="c" when="Step 2" title="The data is sold">
            An attacker buys it.
          </Step>
          <Step tone="v" when="Step 3" title="Credentials are tried elsewhere">
            People who reuse a password on another service let the attacker in.
          </Step>
          <Step tone="r" when="Step 4" title="A second organisation is breached">
            And its data can seed the next round.
          </Step>
        </div>
      </div>
      <Note>Our illustration of the mechanism Professor Sigi Goode described to SBS (“Breaches often occur in clusters”). No source says this chain happened at Woolworths or Australia Post.</Note>
    </>
  );
}

/** Figure 11: claims against evidence. */
export function ClaimCheck() {
  const rows: { claim: string; verdict: string; tone: Tone; why: string }[] = [
    { claim: "“Hacked every six minutes”", verdict: "Not what the figure counts", tone: "r", why: "The sources call it cybercrime reports received, about one every six minutes." },
    { claim: "AI has accelerated attacks", verdict: "Stated by the agency", tone: "g", why: "The report says AI is “the defining force”; the evidence behind it is in the report I could not open." },
    { claim: "AI caused these retail breaches", verdict: "Not shown", tone: "a", why: "Officials and experts say AI is a driver; none of the sources I read presents evidence about these intrusions." },
    { claim: "Time to exploit is now 31 minutes", verdict: "Minister’s examples", tone: "a", why: "Burke described examples he is briefed on, not an average." },
    { claim: "The breaches are connected", verdict: "Not established", tone: "a", why: "BleepingComputer says it is not known whether the Coles and Woolworths incidents are connected." },
  ];
  return (
    <div className="grid gap-3">
      {rows.map((r) => (
        <div key={r.claim} className="min-w-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3" style={{ borderLeft: `4px solid ${T[r.tone].fg}` }}>
          <p className="text-[13px] font-bold text-[var(--text-primary)]">{r.claim}</p>
          <p className="mono text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: T[r.tone].fg }}>{r.verdict}</p>
          <p className="mt-1 text-[12.5px] leading-snug text-[var(--text-secondary)]">{r.why}</p>
        </div>
      ))}
    </div>
  );
}

/** Figure 12: who said what. */
export function Voices() {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <Card tone="c" title="Government" tag="Tony Burke, Michelle Rowland">
        <p>Burke: “That is not a government failing to be prepared.” Rowland: a global problem “driven also by the rise of artificial intelligence”. Rowland is also looking at whether Australia Post met its privacy duties.</p>
      </Card>
      <Card tone="r" title="Opposition" tag="Aaron Violi">
        <p>Calls Burke’s explanation “completely out of touch” and asks for “a national plan” using “cutting-edge defensive technology”.</p>
      </Card>
      <Card tone="g" title="Academics" tag="Goode, Arnold">
        <p>Goode: “We shouldn’t attribute everything to AI”; more reporting pressure and easier learning also matter. Arnold: breaches involve multiple problems, not one failure.</p>
      </Card>
      <Card tone="a" title="Companies" tag="Australia Post, Woolworths">
        <p>Australia Post’s CEO Paul Graham apologised and said, as Reuters reports it, that hacks were becoming increasingly widespread and sophisticated. Woolworths apologised and said stores remain open.</p>
      </Card>
    </div>
  );
}

/** Figure 13: known and unknown. */
export function KnownUnknown() {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <Card tone="g" title="Reasonably well supported" tag="Known">
        <ul className="list-disc pl-4 space-y-1">
          <li>82,000+ reports, about one every six minutes, in 2025–26.</li>
          <li>Woolworths: two incidents in under a week, the first a database of about 14 million records.</li>
          <li>Australia Post: about 5 million customers and 335,000 staff.</li>
          <li>The government says AI is speeding up exploitation.</li>
        </ul>
      </Card>
      <Card tone="r" title="Not yet shown" tag="Unknown">
        <ul className="list-disc pl-4 space-y-1">
          <li>Who is behind the intrusions, and how they got in.</li>
          <li>Whether any of them used AI, and how.</li>
          <li>Whether the incidents are linked to one another.</li>
          <li>What the second Woolworths incident took.</li>
          <li>What fraction of the 82,000 reports were successful intrusions.</li>
        </ul>
      </Card>
    </div>
  );
}

/** Figure 14: a practical path. */
export function Plan() {
  return (
    <div className="grid sm:grid-cols-3 gap-3">
      <Card tone="g" title="If you are a customer" tag="This week">
        <ul className="list-disc pl-4 space-y-1">
          <li>Use a strong, unique password on email and banking.</li>
          <li>Turn on multifactor authentication.</li>
          <li>Treat messages as suspect even when they quote real details.</li>
        </ul>
      </Card>
      <Card tone="a" title="If you run a business" tag="This quarter">
        <ul className="list-disc pl-4 space-y-1">
          <li>Patch internet-facing systems fast.</li>
          <li>Keep logs you can search.</li>
          <li>Ask suppliers how they would tell you about a breach.</li>
        </ul>
      </Card>
      <Card tone="v" title="If you run critical services" tag="This year">
        <ul className="list-disc pl-4 space-y-1">
          <li>Practise isolating systems and networks.</li>
          <li>The agency advises being able to do so for up to three months.</li>
          <li>Retire legacy technology you cannot patch.</li>
        </ul>
      </Card>
    </div>
  );
}
