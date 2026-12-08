import type { ReactNode } from "react";

/**
 * Figures for "The Post-Quantum Cookbook".
 *
 * Every number comes from a source in lib/references.ts or from our own lab
 * runs on 8 December 2026 (Apple M4, macOS 27.2.1, OpenSSL 4.1.0, Node.js
 * linked to OpenSSL 4.1.0). Anything marked "our reading", "our illustration"
 * or "our summary" is ours. Screenshots are real captures from 8 December
 * 2026, cropped to leave out advertising, cookie banners, newsletter and
 * donation prompts and site navigation.
 */

type Tone = "c" | "v" | "a" | "g" | "r";
const T: Record<Tone, { fg: string; soft: string }> = {
  c: { fg: "var(--fig-cyan)", soft: "var(--fig-cyan-soft)" },
  v: { fg: "var(--fig-violet)", soft: "var(--fig-violet-soft)" },
  a: { fg: "var(--fig-amber)", soft: "var(--fig-amber-soft)" },
  g: { fg: "var(--fig-green)", soft: "var(--fig-green-soft)" },
  r: { fg: "var(--fig-rose)", soft: "var(--fig-rose-soft)" },
};

const BASE = "/post-quantum-cryptography-cookbook";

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

// ── Terminal: real runs, pasted verbatim from the lab logs ───────────────────

export function Terminal({ title, log }: { title: string; log: string }) {
  return (
    <div className="min-w-0 rounded-[var(--radius)] overflow-hidden border border-[var(--border-strong)] shadow-sm" style={{ background: "#0f0f16" }}>
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="mono ml-3 text-[11.5px] text-[#8b8ba0] truncate">{title}</span>
      </div>
      <pre className="mono text-[11.5px] sm:text-[12px] leading-[1.7] p-4 overflow-x-auto text-[#e8e8f0] whitespace-pre">
        {log.split("\n").map((line, i) => {
          if (line.startsWith("$ ")) {
            return (
              <span key={i} className="block">
                <span className="text-[#5fd68b]">$</span> <span className="text-[#f5f5fa]">{line.slice(2)}</span>
              </span>
            );
          }
          const tone = /match|Successfully|Verification: OK|equal: true|valid: true|,yes/.test(line)
            ? "text-[#5fd68b]"
            : /Failure|refused|,NO|error/.test(line)
              ? "text-[#fb7196]"
              : /X25519MLKEM768|ML-DSA|mldsa|ML-KEM/.test(line)
                ? "text-[#7ad7f0]"
                : "text-[#c9c9d6]";
          return (
            <span key={i} className={`block ${tone}`}>
              {line || " "}
            </span>
          );
        })}
      </pre>
    </div>
  );
}

/** Source code or configuration, light frame. */
export function CodeBox({ title, code, note }: { title: string; code: string; note?: string }) {
  return (
    <div className="min-w-0">
      <div className="rounded-[var(--radius)] border border-[var(--border-strong)] bg-[var(--card)] overflow-hidden shadow-sm">
        <div className="flex items-center gap-2 px-4 py-2 border-b border-[var(--border)] bg-[var(--paper-tint)]">
          <span className="mono text-[11.5px] text-[var(--text-tertiary)] truncate">{title}</span>
        </div>
        <pre className="overflow-x-auto p-4 text-[12px] leading-[1.65] mono text-[var(--text-primary)]">
          <code>{code}</code>
        </pre>
      </div>
      {note && <Note>{note}</Note>}
    </div>
  );
}

// ── 1. What breaks and what bends ────────────────────────────────────────────

export function WhatBreaks() {
  const rows: { tool: string; job: string; q: string; tone: Tone; fix: string }[] = [
    { tool: "RSA", job: "Key exchange, signatures, certificates", q: "Broken by Shor’s algorithm", tone: "r", fix: "ML-KEM for keys, ML-DSA or SLH-DSA for signatures" },
    { tool: "Elliptic curves (ECDH, ECDSA, Ed25519)", job: "TLS key exchange, signatures, SSH, messaging", q: "Broken by Shor’s algorithm", tone: "r", fix: "Hybrid X25519MLKEM768 now; ML-DSA for signatures" },
    { tool: "Finite-field Diffie–Hellman", job: "Older VPNs and TLS", q: "Broken by Shor’s algorithm", tone: "r", fix: "ML-KEM (in a hybrid)" },
    { tool: "AES-128", job: "Bulk encryption", q: "Weakened by Grover: roughly a square-root speed-up", tone: "a", fix: "Prefer AES-256 for long-lived secrets" },
    { tool: "AES-256, SHA-256, SHA-384, SHA-3", job: "Bulk encryption, hashing", q: "Considered safe with today’s key and output sizes", tone: "g", fix: "Keep; mind 112-bit algorithms, which NIST disallows in 2030" },
  ];
  return (
    <div>
      <div className="hidden md:grid grid-cols-[1.3fr_1.3fr_1.2fr_1.5fr] gap-3 py-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
        <span>Algorithm</span><span>What it does</span><span>Against a large quantum computer</span><span>What replaces it</span>
      </div>
      {rows.map((r) => (
        <div key={r.tool} className="grid grid-cols-1 md:grid-cols-[1.3fr_1.3fr_1.2fr_1.5fr] gap-x-3 gap-y-1 border-t border-[var(--border)] py-2.5 text-[13px]">
          <span className="font-bold text-[var(--text-primary)]">{r.tool}</span>
          <span className="text-[var(--text-secondary)]">{r.job}</span>
          <span className="font-semibold" style={{ color: T[r.tone].fg }}>{r.q}</span>
          <span className="text-[var(--text-secondary)]"><span className="md:hidden text-[var(--text-tertiary)]">Fix: </span>{r.fix}</span>
        </div>
      ))}
      <Note>Our summary of NIST IR 8547 (Tables 2 and 4 and Section 4) and the NIST standards. Grover’s algorithm gives a quadratic speed-up for searching keys; Shor’s gives an exponential one for factoring and discrete logarithms.</Note>
    </div>
  );
}

// ── 2. The falling qubit estimates ───────────────────────────────────────────

export function QubitTrend() {
  // log10 scale from 1e3 to 1e8
  const rows: { when: string; who: string; n: number; label: string; detail: string; tone: Tone }[] = [
    { when: "2019", who: "Gidney & Ekerå", n: 20_000_000, label: "20 million", detail: "about 8 hours", tone: "c" },
    { when: "May 2025", who: "Gidney", n: 1_000_000, label: "under 1 million", detail: "under a week", tone: "v" },
    { when: "Feb 2026", who: "Pinnacle (Iceberg Quantum)", n: 100_000, label: "under 100,000", detail: "quantum LDPC codes", tone: "a" },
    { when: "May 2026", who: "Oratomic (as reported)", n: 10_000, label: "10,000 in principle", detail: "but ~120 years; 97 days with 100,000", tone: "r" },
  ];
  const pct = (n: number) => ((Math.log10(n) - 3) / 5) * 100;
  return (
    <div>
      <p className="text-[12px] font-semibold text-[var(--text-tertiary)] mb-3">Physical qubits estimated to factor one RSA-2048 number (log scale)</p>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.when}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-[12.5px]">
              <span className="font-bold text-[var(--text-primary)]">{r.when} · {r.who}</span>
              <span className="mono text-[var(--text-secondary)]">{r.label}</span>
            </div>
            <div className="mt-1 h-4 rounded-full bg-[var(--fig-sunk)] overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${pct(r.n)}%`, background: T[r.tone].fg }} />
            </div>
            <p className="mt-0.5 text-[11.5px] text-[var(--text-tertiary)]">{r.detail}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-5 text-[10.5px] mono text-[var(--text-tertiary)]">
        <span>1,000</span><span className="text-center">10k</span><span className="text-center">100k</span><span className="text-center">1M</span><span className="text-right">100M</span>
      </div>
      <Note>From Gidney (2025), Webster et al. (2026) and Physics World’s report of Oratomic’s results (26 May 2026). Each estimate rests on stated assumptions such as a 0.1% gate error rate. For scale, Physics World notes Google’s Willow chip has 105 qubits and the largest neutral-atom array reported has 6,100.</Note>
    </div>
  );
}

// ── 3. Mosca’s inequality ────────────────────────────────────────────────────

export function Mosca() {
  const rows: { what: string; x: number; y: number; z: number }[] = [
    { what: "Marketing website session", x: 0, y: 2, z: 8 },
    { what: "Customer bank records", x: 10, y: 4, z: 8 },
    { what: "Health or genetic data", x: 30, y: 5, z: 8 },
  ];
  const scale = 40;
  return (
    <div>
      <div className="space-y-4">
        {rows.map((r) => {
          const late = r.x + r.y > r.z;
          return (
            <div key={r.what}>
              <div className="flex flex-wrap justify-between gap-2 text-[12.5px]">
                <span className="font-bold text-[var(--text-primary)]">{r.what}</span>
                <span className="mono font-bold" style={{ color: late ? "var(--fig-rose)" : "var(--fig-green)" }}>
                  x + y = {r.x + r.y} {late ? ">" : "≤"} z = {r.z} · {late ? "already late" : "on time"}
                </span>
              </div>
              <div className="relative mt-1.5 h-5 rounded bg-[var(--fig-sunk)] overflow-hidden">
                <div className="absolute inset-y-0 left-0" style={{ width: `${(Math.min(r.y, scale) / scale) * 100}%`, background: "var(--fig-amber)" }} />
                <div className="absolute inset-y-0" style={{ left: `${(r.y / scale) * 100}%`, width: `${(Math.min(r.x, scale - r.y) / scale) * 100}%`, background: "var(--fig-violet)", opacity: 0.75 }} />
                <div className="absolute inset-y-0 w-[3px]" style={{ left: `${(r.z / scale) * 100}%`, background: "var(--fig-rose)" }} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[11.5px] text-[var(--text-secondary)]">
        <span><span className="inline-block w-3 h-3 rounded-sm align-middle mr-1" style={{ background: "var(--fig-amber)" }} />y: years to migrate</span>
        <span><span className="inline-block w-3 h-3 rounded-sm align-middle mr-1" style={{ background: "var(--fig-violet)", opacity: 0.75 }} />x: years the data must stay secret</span>
        <span><span className="inline-block w-3 h-[3px] align-middle mr-1" style={{ background: "var(--fig-rose)" }} />z: years until a capable attacker (here, an assumed 8)</span>
      </div>
      <Note>Our illustration. The value z = 8 is an assumption for the example, not a forecast. Change it to your own risk view: the shape of the answer is what matters.</Note>
    </div>
  );
}

// ── 4. A lattice, drawn ──────────────────────────────────────────────────────

export function LatticePicture() {
  const pts: [number, number][] = [];
  for (let i = -4; i <= 8; i++) for (let j = -3; j <= 6; j++) {
    const x = 60 + i * 52 + j * 22;
    const y = 250 - j * 38 + i * 6;
    if (x > 20 && x < 700 && y > 20 && y < 300) pts.push([x, y]);
  }
  return (
    <div>
      <svg viewBox="0 0 720 320" className="w-full h-auto" role="img" aria-label="A grid of lattice points, a hidden lattice point and a nearby target point that was nudged by small noise">
        <rect x="0" y="0" width="720" height="320" rx="12" fill="var(--fig-sunk)" />
        {pts.map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r="4" fill="var(--fig-faint)" opacity="0.7" />
        ))}
        <line x1="60" y1="250" x2="112" y2="256" stroke="var(--fig-cyan)" strokeWidth="3" />
        <line x1="60" y1="250" x2="82" y2="212" stroke="var(--fig-cyan)" strokeWidth="3" />
        <text x="66" y="282" fontSize="13" fontWeight="700" fill="var(--fig-cyan)">basis</text>
        <circle cx="366" cy="162" r="8" fill="var(--fig-green)" />
        <text x="300" y="140" fontSize="13" fontWeight="700" fill="var(--fig-green)">secret point</text>
        <circle cx="390" cy="181" r="8" fill="var(--fig-rose)" />
        <line x1="366" y1="162" x2="390" y2="181" stroke="var(--fig-rose)" strokeWidth="2" strokeDasharray="4 3" />
        <text x="404" y="200" fontSize="13" fontWeight="700" fill="var(--fig-rose)">public point = secret + small noise</text>
        <text x="360" y="304" textAnchor="middle" fontSize="12.5" fill="var(--fig-muted)">In 2 dimensions the nearest point is obvious. ML-KEM-768 works in 768 dimensions.</text>
      </svg>
      <Note>Our illustration of the learning-with-errors idea behind ML-KEM and ML-DSA. Finding the nearest lattice point to a noisy target is easy in two dimensions and, as far as anyone knows, infeasible in hundreds, even for a quantum computer.</Note>
    </div>
  );
}

// ── 5. The five families ─────────────────────────────────────────────────────

export function Families() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <Card tone="c" tag="Lattices" title="Noisy grids">
        Hard problem: find a short or nearest vector in a high-dimensional lattice, or undo “learning with errors”. Gives <strong>ML-KEM</strong> (FIPS 203), <strong>ML-DSA</strong> (FIPS 204) and FN-DSA (Falcon, FIPS 206 in progress). Small, fast, the default choice.
      </Card>
      <Card tone="g" tag="Hashes" title="Only a hash function">
        Security rests on the hash function alone, the most conservative bet. Gives <strong>SLH-DSA</strong> (FIPS 205, stateless) and LMS and XMSS (SP 800-208, stateful). Big or slow signatures, tiny keys.
      </Card>
      <Card tone="v" tag="Codes" title="Error-correcting codes">
        Hard problem: decode a random-looking linear code. Gives <strong>HQC</strong>, chosen in March 2025 as a backup KEM built on different maths from ML-KEM. Standard expected in 2027.
      </Card>
      <Card tone="a" tag="Multivariate" title="Systems of quadratic equations">
        Hard problem: solve many quadratic equations in many unknowns. Candidates such as UOV, MAYO, QR-UOV and SNOVA are in NIST’s third round for extra signatures.
      </Card>
      <Card tone="r" tag="Isogenies" title="Maps between elliptic curves">
        Very small keys. A cautionary tale: SIKE, once tested in real TLS hybrids, was completely broken in 2022. SQIsign, a different design, is still in the signature round.
      </Card>
      <Card tone="c" tag="Others" title="New ideas">
        FAEST (built from AES), MQOM and SDitH (zero-knowledge proofs) are also in the round-3 signature competition, announced 14 May 2026.
      </Card>
    </div>
  );
}

// ── 6. The standards ─────────────────────────────────────────────────────────

export function Standards() {
  const rows: { doc: string; alg: string; was: string; job: string; status: string; tone: Tone }[] = [
    { doc: "FIPS 203", alg: "ML-KEM-512 / 768 / 1024", was: "CRYSTALS-Kyber", job: "Key establishment", status: "Final, 13 Aug 2024", tone: "g" },
    { doc: "FIPS 204", alg: "ML-DSA-44 / 65 / 87", was: "CRYSTALS-Dilithium", job: "Signatures", status: "Final, 13 Aug 2024", tone: "g" },
    { doc: "FIPS 205", alg: "SLH-DSA (12 sets)", was: "SPHINCS+", job: "Signatures, hash-based", status: "Final, 13 Aug 2024", tone: "g" },
    { doc: "SP 800-208", alg: "LMS, HSS, XMSS", was: "—", job: "Stateful hash signatures (firmware)", status: "Final", tone: "g" },
    { doc: "SP 800-227", alg: "How to use any KEM", was: "—", job: "KEM guidance, incl. hybrids", status: "Final, Sep 2025", tone: "g" },
    { doc: "FIPS 206", alg: "FN-DSA", was: "Falcon", job: "Compact signatures", status: "In progress", tone: "a" },
    { doc: "(HQC FIPS)", alg: "HQC-KEM", was: "HQC", job: "Backup key establishment", status: "Under development; final expected 2027", tone: "a" },
    { doc: "Round 3", alg: "9 candidates", was: "—", job: "Extra signature diversity", status: "Announced 14 May 2026; HAWK withdrawn 29 Jul 2026", tone: "v" },
  ];
  return (
    <div>
      <div className="hidden md:grid grid-cols-[0.8fr_1.3fr_1fr_1.4fr_1.4fr] gap-3 py-2 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--text-tertiary)]">
        <span>Document</span><span>Algorithm</span><span>Old name</span><span>Job</span><span>Status (8 Dec 2026)</span>
      </div>
      {rows.map((r) => (
        <div key={r.doc + r.alg} className="grid grid-cols-1 md:grid-cols-[0.8fr_1.3fr_1fr_1.4fr_1.4fr] gap-x-3 gap-y-0.5 border-t border-[var(--border)] py-2.5 text-[13px]">
          <span className="mono font-bold" style={{ color: T[r.tone].fg }}>{r.doc}</span>
          <span className="font-semibold text-[var(--text-primary)]">{r.alg}</span>
          <span className="text-[var(--text-tertiary)]">{r.was}</span>
          <span className="text-[var(--text-secondary)]">{r.job}</span>
          <span className="text-[var(--text-secondary)]">{r.status}</span>
        </div>
      ))}
      <Note>From NIST’s announcements, the CSRC publication pages and NIST IR 8547. NIST’s PQC project page (updated 4 December 2026) says standardisation of Falcon and HQC is underway.</Note>
    </div>
  );
}

// ── 7. Deadlines by jurisdiction ─────────────────────────────────────────────

export function Deadlines() {
  const lanes: { who: string; tone: Tone; marks: { y: number; t: string }[] }[] = [
    { who: "India (critical infrastructure)", tone: "a", marks: [{ y: 2027, t: "Foundations" }, { y: 2028, t: "High-priority" }, { y: 2029, t: "Full PQC" }] },
    { who: "India (other enterprises)", tone: "a", marks: [{ y: 2028, t: "Foundations" }, { y: 2030, t: "High-priority" }, { y: 2033, t: "Full PQC" }] },
    { who: "United States (federal)", tone: "c", marks: [{ y: 2030, t: "PQC keys (high-value)" }, { y: 2031, t: "PQC signatures" }, { y: 2035, t: "Disallow RSA/ECC" }] },
    { who: "United Kingdom (NCSC)", tone: "v", marks: [{ y: 2028, t: "Discovery + plan" }, { y: 2031, t: "Priority moves" }, { y: 2035, t: "Complete" }] },
    { who: "European Union", tone: "g", marks: [{ y: 2026, t: "Start" }, { y: 2030, t: "Critical infrastructure" }] },
    { who: "Companies (own systems)", tone: "r", marks: [{ y: 2027, t: "Cloudflare; Anthropic, OpenAI (H1)" }, { y: 2029, t: "Google, Microsoft" }] },
  ];
  const y0 = 2026, y1 = 2035;
  const left = (y: number) => `${((y - y0) / (y1 - y0)) * 92 + 4}%`;
  return (
    <div>
      <div className="relative h-6 mb-1 hidden sm:block">
        {Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i).map((y) => (
          <span key={y} className="absolute -translate-x-1/2 mono text-[10.5px] text-[var(--text-tertiary)]" style={{ left: left(y) }}>{y}</span>
        ))}
      </div>
      <div className="space-y-3">
        {lanes.map((l) => (
          <div key={l.who} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-3" style={{ borderLeft: `4px solid ${T[l.tone].fg}` }}>
            <p className="text-[13px] font-bold text-[var(--text-primary)]">{l.who}</p>
            <div className="relative mt-2 h-[3px] rounded bg-[var(--fig-sunk)] hidden sm:block">
              {l.marks.map((m) => (
                <span key={m.y + m.t} className="absolute -top-[5px] w-[13px] h-[13px] -translate-x-1/2 rounded-full border-2 border-[var(--fig-card)]" style={{ left: left(m.y), background: T[l.tone].fg }} />
              ))}
            </div>
            <div className="mt-2 sm:mt-3 flex flex-wrap gap-x-4 gap-y-1">
              {l.marks.map((m) => (
                <span key={m.y + m.t} className="text-[12px] text-[var(--text-secondary)]">
                  <span className="mono font-bold" style={{ color: T[l.tone].fg }}>{m.y}</span> {m.t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Note>Our summary of DST’s quantum-safe roadmap (May 2026), NIST IR 8547 with EO 14412 and OMB M-26-15, the NCSC’s timelines, the EU’s June 2025 roadmap, and company posts. US dates for federal systems apply to the most sensitive systems first.</Note>
    </div>
  );
}

// ── 8. The hybrid handshake ──────────────────────────────────────────────────

export function HybridHandshake() {
  const steps: { n: string; who: string; t: string; d: string; tone: Tone }[] = [
    { n: "1", who: "Browser", t: "ClientHello", d: "Offers X25519MLKEM768 and sends a 1,216-byte key share: an ML-KEM-768 public key (1,184 bytes) plus an X25519 public key (32 bytes).", tone: "c" },
    { n: "2", who: "Server", t: "Encapsulate + ECDH", d: "Uses ML-KEM to wrap a fresh secret for the browser and does classic X25519 too. Replies with 1,120 bytes: a 1,088-byte ML-KEM ciphertext plus 32 bytes of X25519.", tone: "v" },
    { n: "3", who: "Both", t: "Two secrets, one key", d: "Each side now holds an ML-KEM secret and an X25519 secret. Both go into the TLS key schedule. An attacker must break both to read the traffic.", tone: "g" },
    { n: "4", who: "Both", t: "Same as before", d: "From here it is ordinary TLS 1.3 with AES-GCM or ChaCha20. The certificate is still checked with today’s signatures, which is the next job to fix.", tone: "a" },
  ];
  return (
    <div>
      <ol className="grid sm:grid-cols-2 gap-3 !list-none !pl-0">
        {steps.map((s) => (
          <li key={s.n} className="!m-0 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4" style={{ borderTop: `4px solid ${T[s.tone].fg}` }}>
            <p className="mono text-[10.5px] font-bold uppercase tracking-[0.08em]" style={{ color: T[s.tone].fg }}>Step {s.n} · {s.who}</p>
            <p className="mt-1 text-[14px] font-bold text-[var(--text-primary)]">{s.t}</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
          </li>
        ))}
      </ol>
      <Note>Byte counts are from RFC 10024 and match our lab run (Figure 31). NIST compares a hybrid to “two padlocks on a door instead of one”.</Note>
    </div>
  );
}

// ── 9. Sizes, measured ───────────────────────────────────────────────────────

export function Sizes() {
  const rows: { alg: string; pk: number; sig: number; cert: number; tone: Tone }[] = [
    { alg: "EC P-256 (today)", pk: 91, sig: 72, cert: 355, tone: "c" },
    { alg: "RSA-2048 (today)", pk: 294, sig: 256, cert: 752, tone: "c" },
    { alg: "ML-DSA-44", pk: 1334, sig: 2420, cert: 3952, tone: "g" },
    { alg: "ML-DSA-65", pk: 1974, sig: 3309, cert: 5481, tone: "g" },
    { alg: "ML-DSA-87", pk: 2614, sig: 4627, cert: 7439, tone: "g" },
    { alg: "SLH-DSA-SHA2-128s", pk: 50, sig: 7856, cert: 8103, tone: "a" },
    { alg: "SLH-DSA-SHA2-128f", pk: 50, sig: 17088, cert: 17335, tone: "r" },
  ];
  const max = 17335;
  return (
    <div>
      <p className="text-[12px] font-semibold text-[var(--text-tertiary)] mb-3">Bytes on the wire for one self-signed certificate (bar), with public key and signature sizes</p>
      <div className="space-y-2.5">
        {rows.map((r) => (
          <div key={r.alg}>
            <div className="flex flex-wrap justify-between gap-x-3 text-[12.5px]">
              <span className="font-bold text-[var(--text-primary)]">{r.alg}</span>
              <span className="mono text-[11.5px] text-[var(--text-secondary)]">key {r.pk.toLocaleString("en-GB")} · sig {r.sig.toLocaleString("en-GB")} · cert {r.cert.toLocaleString("en-GB")}</span>
            </div>
            <div className="mt-1 h-3 rounded-full bg-[var(--fig-sunk)] overflow-hidden">
              <div className="h-full rounded-full" style={{ width: `${Math.max(1.2, (r.cert / max) * 100)}%`, background: T[r.tone].fg }} />
            </div>
          </div>
        ))}
      </div>
      <Note>Real run, 8 December 2026, OpenSSL 4.1.0. Public keys and certificates are DER-encoded; ECDSA signature sizes vary by a byte or two. A normal web connection sends two or more certificates plus transparency signatures, so these sizes add up.</Note>
    </div>
  );
}

// ── 10. Speed, measured ──────────────────────────────────────────────────────

function Head({ cols }: { cols: string[] }) {
  return (
    <div className="grid grid-cols-[1.6fr_repeat(3,1fr)] gap-2 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
      {cols.map((c) => <span key={c} className={c === cols[0] ? "" : "text-right"}>{c}</span>)}
    </div>
  );
}

export function Speed() {
  const kem: [string, string, string, string][] = [
    ["X25519 (today)", "33,081", "14,213", "26,376"],
    ["ML-KEM-768", "22,352", "33,971", "21,629"],
    ["X25519MLKEM768 (hybrid)", "12,945", "10,256", "11,960"],
    ["SecP384r1MLKEM1024 (hybrid)", "4,771", "1,968", "2,831"],
  ];
  const sig: [string, string, string][] = [
    ["Ed25519 (today)", "33,096", "13,302"],
    ["EC P-256 (today)", "46,419", "15,690"],
    ["RSA-2048 (today)", "1,592", "60,931"],
    ["ML-DSA-44", "2,614", "12,966"],
    ["ML-DSA-65", "1,578", "8,303"],
    ["ML-DSA-87", "1,343", "5,209"],
    ["SLH-DSA-SHA2-128f", "167.7", "2,665"],
    ["SLH-DSA-SHA2-128s", "8.1", "7,754"],
  ];
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div>
        <p className="text-[13px] font-bold text-[var(--text-primary)] mb-1">Key exchange (operations per second, one core)</p>
        <Head cols={["Algorithm", "Keygen", "Encaps", "Decaps"]} />
        {kem.map((r) => (
          <div key={r[0]} className="grid grid-cols-[1.6fr_repeat(3,1fr)] gap-2 border-t border-[var(--border)] py-1.5 text-[12px]">
            <span className="text-[var(--text-primary)]">{r[0]}</span>
            {r.slice(1).map((v, i) => <span key={i} className="mono text-right text-[var(--text-secondary)]">{v}</span>)}
          </div>
        ))}
      </div>
      <div>
        <p className="text-[13px] font-bold text-[var(--text-primary)] mb-1">Signatures (operations per second, one core)</p>
        <div className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.05em] text-[var(--text-tertiary)]">
          <span>Algorithm</span><span className="text-right">Sign</span><span className="text-right">Verify</span>
        </div>
        {sig.map((r) => (
          <div key={r[0]} className="grid grid-cols-[1.6fr_1fr_1fr] gap-2 border-t border-[var(--border)] py-1.5 text-[12px]">
            <span className="text-[var(--text-primary)]">{r[0]}</span>
            <span className="mono text-right text-[var(--text-secondary)]">{r[1]}</span>
            <span className="mono text-right text-[var(--text-secondary)]">{r[2]}</span>
          </div>
        ))}
      </div>
      <p className="lg:col-span-2 text-[11.5px] leading-snug text-[var(--text-tertiary)]">Real run of <span className="mono">openssl speed</span>, 8 December 2026, Apple M4, OpenSSL 4.1.0. For ECDH and X25519, “keygen” and “decaps” mean the classic equivalents as OpenSSL reports them. Your hardware will differ: measure on your own servers.</p>
    </div>
  );
}

// ── 11. The cookbook, as a map ───────────────────────────────────────────────

export function RecipeMap() {
  const steps: { n: number; t: string; d: string; tone: Tone }[] = [
    { n: 1, t: "Appoint an owner", d: "One accountable person, a budget line and a board-level risk entry.", tone: "v" },
    { n: 2, t: "Inventory", d: "Find every place cryptography lives: network scans, code scans, certificates, HSMs, vendors. Write it down as a CBOM.", tone: "c" },
    { n: 3, t: "Prioritise", d: "Rank by how long data must stay secret and how exposed it is. Long-lived, internet-facing first.", tone: "a" },
    { n: 4, t: "Make it agile", d: "Move algorithm choices into configuration and central libraries so the next swap is a setting, not a rewrite.", tone: "g" },
    { n: 5, t: "Hybrid key exchange", d: "Turn on X25519MLKEM768 for TLS and mlkem768x25519 for SSH. Cheapest, biggest win against harvest-now attacks.", tone: "c" },
    { n: 6, t: "Signatures and PKI", d: "Build an ML-DSA test CA, sign firmware with LMS/XMSS or ML-DSA, follow the browser plans for web certificates.", tone: "v" },
    { n: 7, t: "Data at rest and keys", d: "AES-256, re-wrap stored keys with PQC in your KMS or HSM, rotate.", tone: "a" },
    { n: 8, t: "Suppliers", d: "Ask every vendor for dates, CBOMs and FIPS validation. Put it in contracts.", tone: "r" },
    { n: 9, t: "Verify, then repeat", d: "Scan again, test performance and middleboxes, track the share of PQ connections, and keep going.", tone: "g" },
  ];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {steps.map((s) => (
        <div key={s.n} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4" style={{ borderTop: `4px solid ${T[s.tone].fg}` }}>
          <p className="mono text-[11px] font-bold" style={{ color: T[s.tone].fg }}>STEP {s.n}</p>
          <p className="mt-1 text-[14px] font-bold text-[var(--text-primary)]">{s.t}</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">{s.d}</p>
        </div>
      ))}
    </div>
  );
}

// ── 12. Where cryptography hides ─────────────────────────────────────────────

export function WhereItHides() {
  const rows: { layer: string; look: string; how: string }[] = [
    { layer: "Public web and APIs", look: "TLS versions, key-exchange groups, certificate keys", how: "Network scan (pqscan below, sslyze, testssl.sh), CDN dashboards" },
    { layer: "Internal services", look: "Service mesh mTLS, load balancers, databases, message queues", how: "Scan internal ranges; read mesh and proxy config" },
    { layer: "Remote access", look: "SSH, VPN (IKEv2, WireGuard), RDP gateways", how: "sshd and VPN configs; ssh -Q kex; vendor release notes" },
    { layer: "Identity", look: "SAML, OIDC and JWT signing keys, smart cards, Kerberos", how: "IdP admin consoles, JWKS endpoints" },
    { layer: "Code and builds", look: "Crypto libraries, hard-coded algorithms, code signing, package signing", how: "Static analysis and SBOM/CBOM tools; grep for RSA, ECDSA, secp256r1" },
    { layer: "Data at rest", look: "Disk, database and backup encryption; key wrapping", how: "KMS and HSM inventories; backup tooling" },
    { layer: "Devices and firmware", look: "Secure boot, firmware updates, IoT, OT, payment terminals", how: "Vendor questionnaires; hardware roots of trust" },
    { layer: "Third parties", look: "SaaS, payment networks, partners, outsourced IT", how: "Contracts, vendor CBOMs, attestations" },
  ];
  return (
    <div>
      {rows.map((r, i) => (
        <div key={r.layer} className="grid grid-cols-1 sm:grid-cols-[10rem_1fr_1fr] gap-x-3 gap-y-0.5 border-t border-[var(--border)] py-2.5 text-[12.5px]" style={i === 0 ? { borderTop: "none" } : undefined}>
          <span className="font-bold text-[var(--text-primary)]">{r.layer}</span>
          <span className="text-[var(--text-secondary)]">{r.look}</span>
          <span className="text-[var(--text-tertiary)]">{r.how}</span>
        </div>
      ))}
      <Note>Our checklist, built from the NSA advisory, NCSC guidance and India’s DST roadmap.</Note>
    </div>
  );
}

// ── 13. Priority grid ────────────────────────────────────────────────────────

export function PriorityGrid() {
  const cells: { t: string; d: string; tone: Tone; tag: string }[] = [
    { tag: "First", t: "Long-lived secrets, exposed to the internet", d: "Customer data over TLS, VPNs between sites, messaging, backups shipped off-site. Harvest-now risk is highest.", tone: "r" },
    { tag: "Second", t: "Long-lived roots of trust", d: "Firmware signing, root CAs, device identities that ship for 10 to 20 years. Slow to change, so start early.", tone: "a" },
    { tag: "Third", t: "Short-lived but exposed", d: "Public websites with no sensitive data, short sessions. Upgrades mostly arrive through vendors.", tone: "v" },
    { tag: "Later", t: "Short-lived and internal", d: "Lab systems, low-value internal tools. Fix during normal refresh cycles.", tone: "g" },
  ];
  return (
    <div className="grid sm:grid-cols-2 gap-3">
      {cells.map((c) => (
        <Card key={c.tag} tone={c.tone} tag={c.tag} title={c.t}>{c.d}</Card>
      ))}
    </div>
  );
}

// ── 14. Beyond PQC ───────────────────────────────────────────────────────────

export function Beyond() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      <Card tone="c" tag="Next 1–2 years" title="A second KEM and compact signatures">
        HQC as a backup to ML-KEM, FN-DSA (Falcon) for small signatures, and the round-3 signature winners for diversity.
      </Card>
      <Card tone="v" tag="2027" title="Merkle Tree Certificates">
        Chrome and Let’s Encrypt plan certificates that send a short Merkle proof instead of a chain of big signatures, making post-quantum web authentication practical.
      </Card>
      <Card tone="g" tag="Ongoing" title="Pure PQC, without the hybrid">
        NIST expects hybrids to be temporary. Once confidence grows, systems drop the classic half and run ML-KEM alone.
      </Card>
      <Card tone="a" tag="Contested" title="Quantum key distribution">
        Uses physics to share keys. The NSA and the UK NCSC do not support it for government use: it needs special hardware and links and does not authenticate on its own.
      </Card>
      <Card tone="r" tag="Now" title="AI as cryptanalyst">
        AI models have already found weaknesses in some deployed cryptography and a theoretical attack on structured lattices. Expect faster attacks and faster checks, on both sides.
      </Card>
      <Card tone="c" tag="Building blocks" title="Computing on encrypted data">
        Fully homomorphic encryption and zero-knowledge proofs are largely lattice- and hash-based, so the same maths carries into private AI and verifiable computing.
      </Card>
    </div>
  );
}

// ── 15. 30/60/90 ─────────────────────────────────────────────────────────────

export function Plan90() {
  const cols: { t: string; tone: Tone; items: string[] }[] = [
    { t: "Days 1–30", tone: "c", items: ["Name an owner and a sponsor", "Run pqscan or a scanner across every public host", "Upgrade to OpenSSL 3.5+ / current OS images where you can", "Turn on hybrid TLS at your CDN or load balancer", "Send the vendor questions to your top 20 suppliers"] },
    { t: "Days 31–60", tone: "v", items: ["First CBOM for your most critical service", "Rank systems with Mosca’s x + y > z", "Enable mlkem768x25519 on SSH; remove old KEX overrides", "Stand up an ML-DSA test CA in a lab", "Measure handshake size and latency on real traffic"] },
    { t: "Days 61–90", tone: "g", items: ["Hybrid TLS on internal services and the mesh", "Move algorithm names into config; ban hard-coding in code review", "Plan firmware and code signing with LMS/XMSS or ML-DSA", "Add PQC clauses to procurement", "Report progress: % PQ connections, CBOM coverage"] },
  ];
  return (
    <div className="grid md:grid-cols-3 gap-3">
      {cols.map((c) => (
        <div key={c.t} className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--fig-card)] p-4" style={{ borderTop: `4px solid ${T[c.tone].fg}` }}>
          <p className="text-[14px] font-bold" style={{ color: T[c.tone].fg }}>{c.t}</p>
          <ul className="mt-2 space-y-2 !pl-0 !list-none text-[12.5px] leading-snug text-[var(--text-secondary)]">
            {c.items.map((i) => (
              <li key={i} className="!m-0 flex gap-2">
                <span aria-hidden className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: T[c.tone].fg }} />
                <span>{i}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
