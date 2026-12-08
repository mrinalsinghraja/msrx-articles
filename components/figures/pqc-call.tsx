import type { ReactNode } from "react";

/**
 * Figures for "The Post-Quantum Call".
 *
 * Every fact comes from a source in lib/references.ts and is labelled with who
 * said it. Anything marked "our reading", "our illustration" or "our
 * conversion" is ours. Screenshots are real captures taken on 8 December 2026,
 * cropped to leave out advertising, cookie banners, donation prompts,
 * promotions and the signed-in account's own sidebar.
 */

type Tone = "c" | "v" | "a" | "g" | "r";
const T: Record<Tone, { fg: string; soft: string }> = {
  c: { fg: "var(--fig-cyan)", soft: "var(--fig-cyan-soft)" },
  v: { fg: "var(--fig-violet)", soft: "var(--fig-violet-soft)" },
  a: { fg: "var(--fig-amber)", soft: "var(--fig-amber-soft)" },
  g: { fg: "var(--fig-green)", soft: "var(--fig-green-soft)" },
  r: { fg: "var(--fig-rose)", soft: "var(--fig-rose-soft)" },
};

const BASE = "/big-tech-post-quantum-call";

/** A real screenshot, hosted here because the site's CSP allows only same-origin images. */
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

function Step({ tone, when, title, children }: { tone: Tone; when: string; title: string; children: ReactNode }) {
  return (
    <div className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3" style={{ borderTop: `4px solid ${T[tone].fg}` }}>
      <p className="mono text-[10.5px] font-bold uppercase tracking-[0.08em]" style={{ color: T[tone].fg }}>{when}</p>
      <p className="mt-1 text-[13px] font-bold text-[var(--text-primary)] leading-snug">{title}</p>
      <p className="mt-1 text-[12px] leading-snug text-[var(--text-secondary)]">{children}</p>
    </div>
  );
}

/** The week, in order. */
export function Week() {
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Step tone="v" when="Mon 30 Nov" title="Lattice papers">
          Anthropic publishes four theoretical papers on lattice cryptography (covered in our previous article).
        </Step>
        <Step tone="r" when="Wed 2 Dec" title="Two US government documents">
          NSA tells national-security system owners to “immediately accelerate” to post-quantum. NSA, CISA and ONCD issue a joint statement on AI-disclosed discoveries.
        </Step>
        <Step tone="c" when="Wed 2 Dec, late (US)" title="The companies’ sentence">
          Eight companies post one shared sentence backing the guidance. In India it is already the morning of 3 December.
        </Step>
        <Step tone="a" when="Thu 3 Dec" title="Cloudflare moves its date">
          Cloudflare says it will be fully post-quantum in 2027, two years before its earlier 2029 target.
        </Step>
        <Step tone="g" when="Fri 4–Sat 5 Dec" title="Explanations">
          Shafi Goldwasser’s op-ed in Fortune (4 Dec). Anthropic and OpenAI’s joint statement on what they found and what it does not touch (5 Dec).
        </Step>
      </div>
      <Note>Dates are from the NSA, CISA, Anthropic, Cloudflare and Fortune pages listed in the references. Weekdays are our arithmetic.</Note>
    </div>
  );
}

/** Three documents, side by side. */
export function ThreeDocs() {
  const rows: { tone: Tone; who: string; audience: string; says: string; tone_: string }[] = [
    { tone: "r", who: "NSA press release + advisory", audience: "Owners, operators and vendors of National Security Systems", says: "Frontier SI companies disclosed discoveries affecting some cryptography in use. Adversaries are already collecting encrypted data. Move to CNSA 2.0 now; six concrete actions.", tone_: "Urgent: “immediately accelerate”" },
    { tone: "a", who: "NSA + CISA + ONCD joint statement", audience: "Industry, critical infrastructure and the public", says: "Current assessment: recent SI advances “do not present an immediate and widespread threat” to that cryptography, but industry and government must upgrade expeditiously.", tone_: "Measured: no immediate, widespread threat" },
    { tone: "c", who: "Companies’ joint statement", audience: "Everyone who runs systems", says: "Strongly support the US guidance; move to NIST PQC standards and accelerate as soon as possible.", tone_: "One paragraph, no details" },
  ];
  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        {rows.map((r) => (
          <div key={r.who} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4" style={{ borderTop: `4px solid ${T[r.tone].fg}` }}>
            <p className="text-[14px] font-bold text-[var(--text-primary)] leading-snug mb-2">{r.who}</p>
            <p className="inline-block rounded-full px-2.5 py-0.5 text-[11.5px] font-bold leading-snug mb-3" style={{ color: T[r.tone].fg, background: T[r.tone].soft }}>{r.tone_}</p>
            <p className="mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">Written for</p>
            <p className="text-[12.5px] text-[var(--text-secondary)] leading-snug mb-2">{r.audience}</p>
            <p className="mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">What it says</p>
            <p className="text-[12.5px] text-[var(--text-secondary)] leading-snug">{r.says}</p>
          </div>
        ))}
      </div>
      <Note>Paraphrased from the documents, with their own words in quotation marks. “SI” is the government’s abbreviation for “Super Intelligence”.</Note>
    </div>
  );
}

/** Who signed, and when. */
export function Signers() {
  const names = ["Amazon", "Anthropic", "Apple", "Cloudflare", "Google", "Microsoft", "OpenAI", "Oracle"];
  const lists: { tone: Tone; when: string; src: string; extra?: { name: string; tone: Tone; mark: string } }[] = [
    { tone: "a", when: "03:23 UTC, 3 Dec", src: "Cloudflare’s first X post", extra: { name: "SpaceX", tone: "r", mark: "removed 10 min later" } },
    { tone: "c", when: "03:18–03:33 UTC, 3 Dec", src: "Anthropic’s X post, Anthropic’s page (archived 03:20 UTC), Cloudflare’s edited post" },
    { tone: "g", when: "Checked 8 Dec", src: "Anthropic’s and OpenAI’s pages today", extra: { name: "Meta", tone: "g", mark: "added" } },
  ];
  return (
    <div className="space-y-3">
      {lists.map((l) => (
        <div key={l.when} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3" style={{ borderLeft: `4px solid ${T[l.tone].fg}` }}>
          <p className="mono text-[10.5px] font-bold uppercase tracking-[0.08em]" style={{ color: T[l.tone].fg }}>{l.when}</p>
          <p className="text-[12.5px] text-[var(--text-secondary)] mb-2">{l.src}</p>
          <div className="flex flex-wrap gap-1.5">
            {names.map((n) => (
              <span key={n} className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[12px] text-[var(--text-primary)]">{n}</span>
            ))}
            {l.extra && (
              <span className="rounded-full px-2.5 py-0.5 text-[12px] font-bold" style={{ color: T[l.extra.tone].fg, background: T[l.extra.tone].soft }}>
                {l.extra.name} · {l.extra.mark}
              </span>
            )}
          </div>
        </div>
      ))}
      <Note>X shows post times in the viewer’s time zone; the captures were taken in India (IST, UTC+5:30), and the UTC times are our conversion. When Meta was added is not stated on either page.</Note>
    </div>
  );
}

/** Harvest now, decrypt later. */
export function Harvest() {
  return (
    <div>
      <ol className="sm:hidden space-y-2 text-[13px]">
        {[
          { c: "var(--fig-cyan)", t: "Today", d: "A message is sent, encrypted with RSA or elliptic curves." },
          { c: "var(--fig-amber)", t: "Copied and stored", d: "An adversary records it. Unreadable, but kept for years." },
          { c: "var(--fig-rose)", t: "Some future day", d: "A new capability arrives (a quantum computer, or new maths) and the stored copy is opened." },
          { c: "var(--fig-violet)", t: "Why it matters now", d: "Anything that must stay secret past that day, such as a medical record or a diplomatic cable, is already exposed." },
        ].map((x) => (
          <li key={x.t} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3" style={{ borderLeft: `4px solid ${x.c}` }}>
            <p className="font-bold text-[var(--text-primary)]">{x.t}</p>
            <p className="text-[12.5px] text-[var(--text-secondary)] leading-snug">{x.d}</p>
          </li>
        ))}
      </ol>
      <div className="hidden sm:block">
      <svg viewBox="0 0 760 230" className="w-full" role="img" aria-label="Diagram: encrypted traffic is copied today, stored for years, and opened later when a new capability arrives; data that must stay secret beyond that date is already exposed">
        <line x1="40" y1="120" x2="720" y2="120" stroke="var(--fig-line)" strokeWidth="2" />
        <circle cx="90" cy="120" r="9" fill="var(--fig-cyan)" />
        <text x="90" y="95" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)">Today</text>
        <text x="90" y="152" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">Message sent,</text>
        <text x="90" y="168" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">encrypted with RSA/ECC</text>
        <rect x="200" y="98" width="250" height="44" rx="8" fill="var(--fig-amber-soft)" stroke="var(--fig-amber)" />
        <text x="325" y="118" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)">Copied and stored</text>
        <text x="325" y="134" textAnchor="middle" fontSize="11.5" fill="var(--text-secondary)">unreadable, but kept for years</text>
        <circle cx="560" cy="120" r="9" fill="var(--fig-rose)" />
        <text x="560" y="95" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--text-primary)">Some future day</text>
        <text x="560" y="152" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">A new capability arrives</text>
        <text x="560" y="168" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">(quantum, or new maths)</text>
        <text x="680" y="105" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--fig-rose)">Opened</text>
        <path d="M40 200 H720" stroke="var(--fig-violet)" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
        <text x="380" y="222" textAnchor="middle" fontSize="12" fill="var(--text-secondary)">How long the secret must stay secret (a medical record, a diplomatic cable: decades)</text>
      </svg>
      </div>
      <Note>Our illustration of the risk the NSA describes: “Adversaries are already collecting encrypted information to decrypt once the capabilities become available.”</Note>
    </div>
  );
}

/** Encryption vs authentication (Cloudflare's argument). */
export function TwoJobs() {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <Card tone="c" tag="Encryption" title="Protects what you send">
        Recorded traffic can be broken later, so anything that must stay private for years needed post-quantum encryption first. Cloudflare says 73% of human connections to its network already use it.
      </Card>
      <Card tone="r" tag="Authentication" title="Proves who you are talking to">
        Breaking it later does not expose old conversations, so it could wait, as long as it was done before anyone could break it. Cloudflare says AI-accelerated research changed that, so it is now “hitting the gas”.
      </Card>
    </div>
  );
}

/** NSA's six immediate actions. */
export function SixActions() {
  const steps: { tone: Tone; n: string; title: string; body: string }[] = [
    { tone: "c", n: "1", title: "Inventory", body: "Find every place cryptography is used: TLS, IPsec, SSH, certificates, code signing, Wi-Fi, identity. Flag long-lived, critical, internet-facing systems." },
    { tone: "v", n: "2", title: "TLS 1.3", body: "Move TLS servers to TLS 1.3 with approved profiles; enable PQC where available; hybrids per RFC 10024; drop weak curves and old DH groups." },
    { tone: "a", n: "3", title: "PQC roots of trust", body: "Stand up post-quantum certificate authorities and roots; RSA-3072 or P-384 as the base size when updating." },
    { tone: "g", n: "4", title: "Certificates & signing", body: "Reissue certificates, re-sign software and firmware with new algorithms, remove old trust anchors, track owners." },
    { tone: "r", n: "5", title: "Update to enable PQC", body: "Apply vendor updates that unlock PQC, test first, then use the PQC profile exclusively. Do not leave non-PQC defaults in place." },
    { tone: "c", n: "6", title: "Contain the rest", body: "For systems that cannot be upgraded: mitigation plans, isolation, and live detection of weak legacy cryptography." },
  ];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {steps.map((s) => (
        <div key={s.n} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4" style={{ borderTop: `4px solid ${T[s.tone].fg}` }}>
          <p className="display text-[26px] leading-none" style={{ color: T[s.tone].fg }}>{s.n}</p>
          <p className="mt-2 text-[14px] font-bold text-[var(--text-primary)]">{s.title}</p>
          <p className="mt-1 text-[12.5px] leading-snug text-[var(--text-secondary)]">{s.body}</p>
        </div>
      ))}
    </div>
  );
}

/** Old algorithms and their replacements (CNSA 2.0). */
export function Swap() {
  const rows: { job: string; old: string; now: string; note: string }[] = [
    { job: "Key establishment", old: "RSA, (EC)DH", now: "ML-KEM-1024 (FIPS 203)", note: "Lattice-based" },
    { job: "Digital signatures", old: "RSA, ECDSA, EdDSA, DSA", now: "ML-DSA-87 (FIPS 204)", note: "Lattice-based" },
    { job: "Firmware and software signing", old: "RSA, ECDSA", now: "LMS / XMSS (SP 800-208), or ML-DSA-87", note: "Hash-based options" },
    { job: "Symmetric encryption", old: "AES-128", now: "AES-256 (FIPS 197)", note: "Bigger key" },
    { job: "Hashing", old: "SHA-256", now: "SHA-384 or SHA-512", note: "Longer output" },
  ];
  return (
    <div>
      <div className="hidden md:grid grid-cols-[1.2fr_1fr_1.4fr_0.9fr] gap-3 py-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
        <span>Job</span><span>Typical today</span><span>CNSA 2.0 choice</span><span>Family</span>
      </div>
      {rows.map((r) => (
        <div key={r.job} className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr_1.4fr_0.9fr] gap-x-3 gap-y-1 border-t border-[var(--border)] py-2.5 text-[13px]">
          <span className="font-semibold text-[var(--text-primary)]">{r.job}</span>
          <span className="text-[var(--fig-rose)]"><span className="md:hidden text-[var(--text-tertiary)]">Today: </span>{r.old}</span>
          <span className="font-semibold" style={{ color: "var(--fig-green)" }}><span className="md:hidden font-normal text-[var(--text-tertiary)]">CNSA 2.0: </span>{r.now}</span>
          <span className="text-[var(--text-secondary)]">{r.note}</span>
        </div>
      ))}
      <Note>The CNSA 2.0 column is from the appendix of NSA’s advisory (Table I, citing CNSS Policy 15, March 2025). The “typical today” column is our summary of common current choices, not NSA’s list.</Note>
    </div>
  );
}

/** Migration clocks. */
export function Clocks() {
  const rows: { tone: Tone; who: string; was: string; now: string; src: string }[] = [
    { tone: "c", who: "Cloudflare", was: "2029", now: "Fully post-quantum in 2027 (key components by end of 2026)", src: "Cloudflare blog, 3 Dec" },
    { tone: "v", who: "Anthropic and OpenAI (own systems)", was: "“Several years out”", now: "First half of 2027, critical systems earlier", src: "Joint statement, 5 Dec" },
    { tone: "a", who: "US national security systems", was: "CNSA 2.0 schedule", now: "“Immediately accelerate”", src: "NSA, 2 Dec" },
  ];
  return (
    <div className="space-y-2">
      {rows.map((r) => (
        <div key={r.who} className="grid sm:grid-cols-[12rem_8rem_1fr] gap-2 sm:gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3" style={{ borderLeft: `4px solid ${T[r.tone].fg}` }}>
          <p className="text-[13px] font-bold text-[var(--text-primary)]">{r.who}</p>
          <p className="text-[12.5px] text-[var(--text-tertiary)] line-through decoration-[var(--fig-rose)]">{r.was}</p>
          <p className="text-[12.5px] text-[var(--text-secondary)]"><span className="font-semibold text-[var(--text-primary)]">{r.now}</span> · <span className="text-[var(--text-tertiary)]">{r.src}</span></p>
        </div>
      ))}
      <Note>Only dates the organisations published themselves. Other signers had not, in the pages I opened, published a new date.</Note>
    </div>
  );
}

/** Known and unknown. */
export function KnownUnknown() {
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      <Card tone="g" tag="On the record" title="What the sources say">
        <ul className="list-disc pl-4 space-y-1">
          <li>AI companies privately disclosed discoveries affecting some cryptography in use (NSA, CISA).</li>
          <li>Government assessment: no immediate, widespread threat (CISA joint statement).</li>
          <li>Anthropic and OpenAI found them separately, in unreleased models; NIST’s PQC standards are not affected; unrelated to the lattice papers.</li>
          <li>The advice is the same as before, but faster: move to ML-KEM and ML-DSA.</li>
        </ul>
      </Card>
      <Card tone="r" tag="Not public" title="What nobody has said">
        <ul className="list-disc pl-4 space-y-1">
          <li>Which algorithms are affected, and by how much.</li>
          <li>Whether the attack needs a quantum computer at all (our reading: no source says).</li>
          <li>Methods and discovery dates (both labs say they are withholding them).</li>
          <li>Whether other labs, at home or abroad, have found the same.</li>
        </ul>
      </Card>
    </div>
  );
}

/** A plan by audience. */
export function Plan() {
  return (
    <div className="grid md:grid-cols-3 gap-3">
      <Card tone="c" tag="Everyone" title="Update, don’t panic">
        Keep your phone, browser and apps updated; that is how new algorithms reach you (our advice). Treat “encryption is broken” posts as unverified until a government agency, a standards body or a named cryptographer confirms them.
      </Card>
      <Card tone="v" tag="Developers" title="Find and swap">
        Inventory where you use RSA and elliptic curves, move TLS to 1.3 with hybrid post-quantum key exchange, and keep algorithms swappable. NSA’s six actions are a good checklist even outside government.
      </Card>
      <Card tone="a" tag="Organisations" title="Ask your vendors">
        Ask each supplier for its post-quantum date and plan, put CNSA 2.0 or NIST PQC requirements in new purchases, and prioritise hardware roots of trust that cannot be patched later (NSA).
      </Card>
    </div>
  );
}
