import type { ReactNode } from "react";

/**
 * Figures for "The Encryption Scare".
 *
 * Every fact comes from a source in lib/references.ts and is labelled with who
 * said it. Anything marked "our illustration" or "our arithmetic" is ours.
 * Screenshots are real captures taken on 1 December 2026, cropped to leave out
 * advertising, cookie banners, donation prompts and promotions.
 */

type Tone = "c" | "v" | "a" | "g" | "r";
const T: Record<Tone, { fg: string; soft: string }> = {
  c: { fg: "var(--fig-cyan)", soft: "var(--fig-cyan-soft)" },
  v: { fg: "var(--fig-violet)", soft: "var(--fig-violet-soft)" },
  a: { fg: "var(--fig-amber)", soft: "var(--fig-amber-soft)" },
  g: { fg: "var(--fig-green)", soft: "var(--fig-green-soft)" },
  r: { fg: "var(--fig-rose)", soft: "var(--fig-rose-soft)" },
};

const BASE = "/claude-lattice-cryptography-crisis";

/** A real screenshot or photo, hosted here because the site's CSP allows only same-origin images. */
export function Pic({ file, alt, width, height, max }: { file: string; alt: string; width: number; height: number; max?: string }) {
  return (
    <div className="mx-auto max-w-full" style={max ? { maxWidth: max } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE}/${file}`}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="w-full h-auto rounded-[var(--radius)] border border-[var(--border)] bg-white"
      />
    </div>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-[11.5px] leading-snug text-[var(--text-tertiary)]">{children}</p>;
}

function Card({ tone, title, children, tag }: { tone: Tone; title: string; children: ReactNode; tag?: string }) {
  return (
    <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4" style={{ borderTop: `3px solid ${T[tone].fg}` }}>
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
    <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4 text-center">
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

/** Figure 2: the week, in order. */
export function Timeline() {
  return (
    <div className="overflow-x-auto">
      <div className="flex gap-3 min-w-[52rem]">
        <Step tone="c" when="Mon 16 Nov" title="Shared with reviewers">
          Anthropic shares a collection of lattice results with several members of the Cryptography Incident Review Group (CIRG).
        </Step>
        <Step tone="a" when="Fri 27 Nov" title="Scott Aaronson’s post">
          Says the labs will soon release a theoretical breakthrough that will not endanger deployed systems, and that he has only rumours beyond that.
        </Step>
        <Step tone="v" when="Sun 29–Mon 30 Nov" title="Rumours peak">
          The Decoder reports a CIRG statement as “forthcoming”, and a researcher who saw a copy says the result does not touch RSA.
        </Step>
        <Step tone="g" when="Mon 30 Nov" title="Four papers published">
          Released late on Monday, with Anthropic’s posts, a Lean formalisation and CIRG’s initial assessment dated the same day.
        </Step>
        <Step tone="r" when="Tue 1 Dec" title="Coverage and this article">
          Press reports describe a theoretical attack. Facts here were checked on this date.
        </Step>
      </div>
      <Note>Dates are from CIRG’s statement, Aaronson’s blog post, The Decoder and The Next Web. Weekdays are our arithmetic from those dates.</Note>
    </div>
  );
}

/** Figure 4: a scoreboard. */
export function Scoreboard() {
  const rows: { tone: Tone; name: string; job: string; status: string }[] = [
    { tone: "r", name: "RSA and elliptic curves (today’s public-key)", job: "Key exchange, signatures", status: "NIST: vulnerable to Shor’s algorithm on a large enough quantum computer. Not touched by the four papers (The Next Web). No source shows RSA-2048 broken." },
    { tone: "a", name: "ML-KEM (FIPS 203)", job: "Key establishment", status: "Module-lattice scheme. A new quantum attack exists, but CIRG calls its cost “galactic” and recommends keeping the standard." },
    { tone: "a", name: "ML-DSA (FIPS 204)", job: "Signatures", status: "Same family and same finding as ML-KEM." },
    { tone: "g", name: "SLH-DSA (FIPS 205)", job: "Signatures", status: "NIST describes it as hash-based, not lattice-based, so the lattice papers do not target it (our reading)." },
    { tone: "v", name: "HAWK (candidate, not a standard)", job: "Signatures", status: "Anthropic, July 2026: attack cut the expected cost for HAWK-256 from 2^64 to 2^38. Not deployed." },
    { tone: "g", name: "AES-128, full 10 rounds", job: "Bulk encryption", status: "Anthropic, July 2026: only a 7-round version was attacked, 200–800× faster than before. The full cipher is not broken." },
  ];
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[46rem] space-y-2">
        {rows.map((r) => (
          <div key={r.name} className="grid grid-cols-[13rem_8rem_1fr] gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3" style={{ borderLeft: `4px solid ${T[r.tone].fg}` }}>
            <p className="text-[13px] font-bold text-[var(--text-primary)] leading-snug">{r.name}</p>
            <p className="text-[12px] text-[var(--text-tertiary)] leading-snug">{r.job}</p>
            <p className="text-[12.5px] text-[var(--text-secondary)] leading-snug">{r.status}</p>
          </div>
        ))}
      </div>
      <Note>Statuses are as reported by NIST, CIRG, Anthropic and The Next Web, named in each row. Colour is our judgement: red needs action, amber needs watching, green has no reported break.</Note>
    </div>
  );
}

/** Figure 6: a lattice in two dimensions, plus the two flavours. */
export function LatticeDiagram() {
  const O = { x: 150, y: 120 };
  const b1 = { x: 80, y: 10 };
  const b2 = { x: 30, y: 56 };
  const pts: { x: number; y: number; key: string }[] = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      const x = O.x + i * b1.x + j * b2.x;
      const y = O.y + i * b1.y + j * b2.y;
      if (x > 8 && x < 292 && y > 8 && y < 232) pts.push({ x, y, key: `${i},${j}` });
    }
  }
  const S = { x: O.x + b2.x, y: O.y + b2.y };
  return (
    <div className="grid md:grid-cols-[minmax(0,20rem)_1fr] gap-4 items-start">
      <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3">
        <svg viewBox="0 0 300 240" role="img" aria-label="A two-dimensional lattice: a regular but skewed grid of dots, with the shortest arrow from the origin to the nearest other dot highlighted" className="w-full h-auto">
          {pts.map((p) => (
            <circle key={p.key} cx={p.x} cy={p.y} r={3.2} fill="var(--fig-violet)" opacity={0.55} />
          ))}
          <circle cx={O.x} cy={O.y} r={5.5} fill="var(--fig-cyan)" />
          <line x1={O.x} y1={O.y} x2={S.x} y2={S.y} stroke="var(--fig-rose)" strokeWidth={3} />
          <circle cx={S.x} cy={S.y} r={5.5} fill="var(--fig-rose)" />
          <text x={O.x - 8} y={O.y - 10} fontSize={11} fill="var(--text-secondary)" textAnchor="end" stroke="var(--fig-card)" strokeWidth={4} paintOrder="stroke">origin</text>
          <text x={S.x + 9} y={S.y + 14} fontSize={11} fill="var(--fig-rose)" fontWeight={700} stroke="var(--fig-card)" strokeWidth={4} paintOrder="stroke">shortest arrow</text>
        </svg>
        <Note>Our illustration, in two dimensions only. Real schemes use far more. ML-KEM-512’s secrets have 2 × 256 = 512 numbers (our arithmetic from FIPS 203’s k and n).</Note>
      </div>
      <div className="grid gap-3">
        <Card tone="a" tag="Structured" title="Module lattices">
          Repeating algebraic patterns keep keys small and maths fast. The family underlies several NIST standards, including ML-KEM and ML-DSA (CIRG). The same pattern is what the new quantum attack exploits.
        </Card>
        <Card tone="g" tag="Unstructured" title="Plain lattices">
          Less efficient, but CIRG says they “may offer fewer avenues for attack”. Anthropic reported no quantum improvement against them, and other findings in its report strengthen their theoretical foundation (CIRG).
        </Card>
      </div>
    </div>
  );
}

/** Figure 7: ML-KEM parameters from FIPS 203. */
export function Params() {
  const rows = [
    { name: "ML-KEM-512", k: "2", cat: "1", ek: "800", ct: "768" },
    { name: "ML-KEM-768", k: "3", cat: "3", ek: "1,184", ct: "1,088" },
    { name: "ML-KEM-1024", k: "4", cat: "5", ek: "1,568", ct: "1,568" },
  ];
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="min-w-[34rem] w-full text-[13px] border-collapse">
          <thead>
            <tr className="text-left text-[var(--text-tertiary)] mono text-[10.5px] uppercase tracking-[0.08em]">
              {["Parameter set", "Rank k", "Degree n", "Modulus q", "Security category", "Public key (bytes)", "Ciphertext (bytes)"].map((h) => (
                <th key={h} className="py-2 pr-3 font-bold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-t border-[var(--border)]">
                <td className="py-2 pr-3 font-bold text-[var(--text-primary)]">{r.name}</td>
                <td className="py-2 pr-3 font-bold" style={{ color: T.a.fg }}>{r.k}</td>
                <td className="py-2 pr-3 text-[var(--text-secondary)]">256</td>
                <td className="py-2 pr-3 text-[var(--text-secondary)]">3329</td>
                <td className="py-2 pr-3 text-[var(--text-secondary)]">{r.cat}</td>
                <td className="py-2 pr-3 text-[var(--text-secondary)]">{r.ek}</td>
                <td className="py-2 pr-3 text-[var(--text-secondary)]">{r.ct}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note>From NIST FIPS 203, published 13 August 2024. Only the rank k changes between levels; the degree n stays at 256. CIRG says the new attack’s gain applies as n grows, which is why it does not translate directly to these sets.</Note>
    </div>
  );
}

/** Figure 8: the four papers. */
export function FourPapers() {
  const papers: { tone: Tone; n: string; title: string; main: string; more: string }[] = [
    { tone: "r", n: "Paper 1", title: "Galactic quasi-polynomial quantum algorithms for integral and module lattices", main: "81", more: "104" },
    { tone: "g", n: "Paper 2", title: "Approximate search SVP reduces to SIS and SIVP and, quantumly, to LWE and GapSVP", main: "24", more: "35" },
    { tone: "g", n: "Paper 3", title: "A converse of the dual attack, and a quantum equivalence of SIVP and LWE at small noise rates", main: "19", more: "35" },
    { tone: "g", n: "Paper 4", title: "Public-key encryption from GapSVP within Õ(n), classically: an adaptive reduction to decision LWE in dimension kn with exponential modulus", main: "8", more: "16" },
  ];
  return (
    <div>
      <div className="grid sm:grid-cols-2 gap-3">
        {papers.map((p) => (
          <Card key={p.n} tone={p.tone} tag={p.n} title={p.title}>
            {p.main} main statements, {p.more} further statements in the Lean formalisation.
          </Card>
        ))}
      </div>
      <Note>Titles and counts are from the README of Anthropic’s public repository. Red marks the attack paper; green marks the three that CIRG says strengthen the case for unstructured lattices.</Note>
    </div>
  );
}

/** Figure 10: the formalisation in numbers. */
export function FormalStats() {
  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Big tone="c" value="132" label="Main theorems" sub="Stated in Lean" />
        <Big tone="v" value="190" label="Further statements" sub="Intermediate results and remarks" />
        <Big tone="a" value="63" label="Machine theorems" sub="About the quantum machine model" />
        <Big tone="g" value="≈ 1 h" label="To build" sub="12 cores, 12 GB memory" />
      </div>
      <Note>From the repository README. It says the formalisation was written by AI models and that whether the Lean statements say what the papers say “is for the reader to judge”.</Note>
    </div>
  );
}

/** Figure 12: two different currencies. */
export function TwoCurrencies() {
  return (
    <div>
      <div className="grid md:grid-cols-[1fr_auto_1fr] gap-3 items-stretch">
        <Card tone="r" tag="Breaking RSA-2048" title="Gidney’s 2025 estimate">
          Less than a week on a quantum computer with less than a million noisy qubits, under stated assumptions such as a 0.1% gate error rate. Down from an estimate of 20 million qubits in 2019.
        </Card>
        <div className="hidden md:flex items-center justify-center mono text-[11px] font-bold text-[var(--text-tertiary)] px-1">VS</div>
        <Card tone="a" tag="The new lattice attack" title="Anthropic’s attack on ML-KEM-512 and ML-DSA-44">
          CIRG: even 2^1000 quantum operations would be far below its cost, even under assumptions favourable to the attacker.
        </Card>
      </div>
      <Note>Not on one scale: one is a machine size and runtime for a paper design, the other is an operation count. The comparison that matters is CIRG’s own: RSA-style systems “can be broken with far fewer quantum resources” than this attack needs. Both describe machines on paper (our reading). I did not quote today’s hardware records, because the trackers I found count logical qubits in different ways.</Note>
    </div>
  );
}

/** Figure 13: CIRG's recommendations. */
export function Recs() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <Card tone="g" tag="1" title="Keep migrating">Continue the move to post-quantum cryptography. Delaying prolongs reliance on systems that need far fewer quantum resources to break.</Card>
      <Card tone="c" tag="2" title="Pick the highest level">Choose the highest security level each application can support.</Card>
      <Card tone="v" tag="3" title="Use hybrids">Combine schemes built on different mathematical foundations.</Card>
      <Card tone="a" tag="4" title="Stay agile">Design systems so one scheme can be swapped quickly if the need arises.</Card>
      <Card tone="r" tag="5" title="Widen the menu">Standards bodies should prioritise additional public-key designs, even at some cost in efficiency.</Card>
      <Card tone="c" tag="6" title="Keep testing">AI labs should work with cryptographers and share what they tried, what resisted and how much effort went in.</Card>
    </div>
  );
}

/** Figure 15: the NIST clock. */
export function NistTimeline() {
  return (
    <div className="overflow-x-auto">
      <div className="flex gap-3 min-w-[52rem]">
        <Step tone="c" when="13 Aug 2024" title="ML-KEM published">FIPS 203 takes effect the same day. NIST’s matching signature standards are ML-DSA (FIPS 204) and SLH-DSA (FIPS 205).</Step>
        <Step tone="v" when="27 Oct 2026" title="Transition plan final">NIST IR 8547 replaces the 2024 draft.</Step>
        <Step tone="a" when="31 Dec 2030" title="First federal deadline">High-value and high-impact federal systems adopt post-quantum key establishment. NIST deprecates quantum-vulnerable public-key crypto after 2030.</Step>
        <Step tone="a" when="31 Dec 2031" title="Signatures">The same systems adopt post-quantum digital signatures.</Step>
        <Step tone="r" when="After 2035" title="Disallowed">NIST disallows quantum-vulnerable public-key crypto. 2035 is also the overall federal migration target.</Step>
      </div>
      <Note>From NIST IR 8547 (final, October 2026) and FIPS 203. “Deprecated” means it may be used, but the owner must weigh the risk. Dates for the federal deadlines come from Executive Order 14412 and OMB memo M-26-15 as described in the report.</Note>
    </div>
  );
}

/** Figure 17: three Anthropic results in 2026. */
export function Pattern() {
  return (
    <div className="grid md:grid-cols-3 gap-3">
      <Card tone="c" tag="5 Feb 2026" title="Bugs in code">
        Opus 4.6 found and validated more than 500 high-severity vulnerabilities in open-source software, some undetected for decades. Memory-corruption bugs, which are easy to confirm.
      </Card>
      <Card tone="v" tag="28 Jul 2026" title="Flaws in two algorithms">
        Mythos Preview helped weaken HAWK (a candidate) and a 7-round AES-128. Each result cost roughly $100,000 in API fees. No production system affected.
      </Card>
      <Card tone="a" tag="30 Nov 2026" title="Theory on lattices">
        Four papers, a quantum attack on module lattices that is galactic, and three results that support unstructured lattices.
      </Card>
    </div>
  );
}

/** Figure 19: claim check. */
export function ClaimCheck() {
  const rows: { tone: Tone; claim: string; verdict: string; why: string }[] = [
    { tone: "r", claim: "“RSA-2048 has been cracked.”", verdict: "Not supported", why: "None of the four papers concerns RSA (The Next Web). A researcher who received a copy says it does not affect RSA (The Decoder). Aaronson says he has no actionable information on any other break." },
    { tone: "r", claim: "“Claude broke post-quantum encryption.”", verdict: "No", why: "A theoretical quantum attack on the maths behind ML-KEM and ML-DSA, which CIRG and Anthropic both say has no practical consequence today." },
    { tone: "g", claim: "“Claude found something real.”", verdict: "Yes", why: "CIRG: a quantum quasi-polynomial-time attack on certain module-lattice problems, asymptotic, likely to be improved." },
    { tone: "a", claim: "“Claude is about to release encryption quantum computers cannot crack.”", verdict: "No source found", why: "The papers analyse existing schemes. Anthropic’s July post only hopes AI will help design stronger ones later. No scheme is proven quantum-proof." },
    { tone: "r", claim: "“So we can stop moving to post-quantum.”", verdict: "No", why: "CIRG: keep migrating; delay prolongs reliance on systems that need fewer quantum resources to break." },
    { tone: "a", claim: "“It threatens Bitcoin and Ethereum.”", verdict: "Not verified", why: "Researcher Nadim Kobeissi says it does not (The Decoder). I did not test this and this is not financial advice." },
  ];
  return (
    <div className="overflow-x-auto">
      <div className="min-w-[44rem] space-y-2">
        {rows.map((r) => (
          <div key={r.claim} className="grid grid-cols-[14rem_7.5rem_1fr] gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3" style={{ borderLeft: `4px solid ${T[r.tone].fg}` }}>
            <p className="text-[13px] font-bold text-[var(--text-primary)] leading-snug">{r.claim}</p>
            <p className="mono text-[11px] font-bold uppercase tracking-[0.06em]" style={{ color: T[r.tone].fg }}>{r.verdict}</p>
            <p className="text-[12.5px] text-[var(--text-secondary)] leading-snug">{r.why}</p>
          </div>
        ))}
      </div>
      <Note>Verdicts are our reading of the sources named in each row.</Note>
    </div>
  );
}

/** Figure 20: known and unknown. */
export function KnownUnknown() {
  return (
    <div className="grid md:grid-cols-2 gap-3">
      <Card tone="g" tag="Known" title="What the sources support">
        <ul className="list-disc pl-4 space-y-1">
          <li>Four papers are public on GitHub, with a Lean formalisation.</li>
          <li>Reviewers saw them from 16 November; CIRG published an assessment on 30 November.</li>
          <li>The attack needs large-scale quantum computation and is far beyond any practical cost for today’s parameter sets.</li>
          <li>No improvement in classical attacks was reported.</li>
        </ul>
      </Card>
      <Card tone="r" tag="Unknown" title="What is still open">
        <ul className="list-disc pl-4 space-y-1">
          <li>Whether the attack can be improved enough to matter for n = 256 (CIRG expects improvements but not their size).</li>
          <li>Whether the 283-page main paper survives line-by-line independent checking. I did not verify it.</li>
          <li>Whether any lab holds other results. Aaronson says he has only rumours.</li>
          <li>Anthropic’s “statement” link resolved to CIRG’s page, so I could not read a separate company statement.</li>
        </ul>
      </Card>
    </div>
  );
}

/** Figure 21: a practical path. */
export function Plan() {
  return (
    <div className="grid md:grid-cols-3 gap-3">
      <Card tone="c" tag="Everyone" title="Do the ordinary things">
        Keep phones, browsers and apps updated, so you receive new algorithms and fixes as vendors ship them (our advice). Treat “encryption cracked” posts as unverified until a standards body, a named cryptographer or the paper itself backs them.
      </Card>
      <Card tone="v" tag="Developers" title="Build for change">
        Find where you use RSA and elliptic curves. Prefer the highest levels of ML-KEM and ML-DSA, use hybrids where offered, and keep algorithms swappable (CIRG’s advice).
      </Card>
      <Card tone="a" tag="Organisations" title="Follow the clock">
        Start from data that must stay secret longest, since NIST says it warrants the earliest move. Map your plan to the 2030 and 2035 dates, and check the CIRG and NIST sites for updates.
      </Card>
    </div>
  );
}
