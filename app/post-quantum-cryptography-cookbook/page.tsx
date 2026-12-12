import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { getArticle, formatArticleDate, type Article } from "@/lib/articles";
import { abs, AUTHOR, breadcrumbJsonLd, JsonLd, MAIN_SITE, metaDescription, ORG_ID, SITE_NAME } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Callout, Figure, LevelTag, MathBlock, SectionHeading } from "@/components/articles/ArticleParts";
import { ArticleToc, ReadingProgress } from "@/components/articles/ReadingAids";
import { Cite, References } from "@/components/articles/References";
import { citationJsonLd } from "@/lib/references";
import {
  Beyond,
  CodeBox,
  Deadlines,
  Families,
  HybridHandshake,
  LatticePicture,
  Mosca,
  Pic,
  Plan90,
  PriorityGrid,
  QubitTrend,
  RecipeMap,
  Sizes,
  Speed,
  Standards,
  Terminal,
  WhatBreaks,
  WhereItHides,
} from "@/components/figures/pqc-cookbook";

const article = getArticle("post-quantum-cryptography-cookbook") as Article;
const previous = getArticle("big-tech-post-quantum-call") as Article;
const next = getArticle("australia-six-minutes-cyber-reports") as Article;
const path = `/${article.slug}`;
const S = article.slug;

/** A citation by a URL fragment that matches exactly one reference. */
function R({ s }: { s: string }) {
  return <Cite slug={S} src={s} />;
}

export const metadata: Metadata = {
  title: article.title,
  description: metaDescription(article.description),
  alternates: { canonical: path },
  authors: [AUTHOR],
  keywords: article.tags,
  openGraph: {
    title: article.title,
    description: metaDescription(article.description),
    url: abs(path),
    siteName: SITE_NAME,
    type: "article",
    publishedTime: article.published,
    modifiedTime: article.updated,
    authors: [AUTHOR.name],
    tags: article.tags,
  },
  twitter: { card: "summary_large_image", title: article.title, description: metaDescription(article.description) },
};

const trail = [
  { name: "MSRX", path: MAIN_SITE },
  { name: "Articles", path: "/" },
  { name: "The post-quantum cookbook", path },
];

const TOC = [
  { id: "short", label: "The short version" },
  { id: "why-now", label: "Why now: quantum, AI and RSA-2048" },
  { id: "theory", label: "The theory, from zero" },
  { id: "standards", label: "The standards" },
  { id: "deadlines", label: "Who requires what, and when" },
  { id: "already", label: "It is already in your pocket" },
  { id: "lab", label: "Hands-on lab: real runs" },
  { id: "cookbook", label: "The cookbook: nine steps" },
  { id: "pitfalls", label: "Pitfalls and myths" },
  { id: "beyond", label: "Beyond PQC" },
  { id: "plan", label: "Your first 90 days" },
  { id: "references", label: "References" },
];

// ── Lab logs, pasted verbatim from runs on 8 December 2026 ────────────────────

const LOG_KEM = `$ openssl genpkey -algorithm ML-KEM-768 -out kem.key
$ openssl pkey -in kem.key -pubout -out kem.pub
$ openssl pkeyutl -encap -pubin -inkey kem.pub -out ct.bin -secret alice.bin
$ openssl pkeyutl -decap -inkey kem.key -in ct.bin -secret bob.bin
$ wc -c ct.bin alice.bin
    1088 ct.bin
      32 alice.bin
    1120 total
$ cmp alice.bin bob.bin && echo "shared secrets match"
shared secrets match`;

const LOG_DSA = `$ openssl genpkey -algorithm ML-DSA-65 -out sign.key
$ openssl pkey -in sign.key -pubout -out sign.pub
$ openssl pkeyutl -sign -inkey sign.key -rawin -in release.txt -out release.sig
$ openssl pkeyutl -verify -pubin -inkey sign.pub -rawin -in release.txt -sigfile release.sig
Signature Verified Successfully
$ echo "Quarterly firmware v2.4.2" > tampered.txt
$ openssl pkeyutl -verify -pubin -inkey sign.pub -rawin -in tampered.txt -sigfile release.sig
Signature Verification Failure
$ wc -c release.sig
    3309 release.sig`;

const LOG_CERTS = `$ openssl req -x509 -newkey ML-DSA-65 -keyout ca.key -noenc -subj "/CN=Lab PQ Root CA" -days 365 -out ca.crt
$ openssl req -new -newkey ML-DSA-65 -keyout server.key -noenc -subj "/CN=localhost" -out server.csr
$ openssl x509 -req -in server.csr -CA ca.crt -CAkey ca.key -days 30 -extfile <(printf "subjectAltName=DNS:localhost") -out server.crt
Certificate request self-signature ok
subject=CN=localhost
$ openssl x509 -in server.crt -noout -text | grep -E "Signature Algorithm|Public Key Algorithm" | sort -u
            Public Key Algorithm: ML-DSA-65
        Signature Algorithm: ML-DSA-65
    Signature Algorithm: ML-DSA-65
$ wc -c ca.crt server.crt
    7485 ca.crt
    7444 server.crt
   14929 total`;

const LOG_TLS = `$ openssl s_server -accept 18443 -cert server.crt -key server.key -groups X25519MLKEM768 -www &
$ openssl s_client -connect localhost:18443 -CAfile ca.crt -groups X25519MLKEM768 -brief </dev/null
CONNECTION ESTABLISHED
Protocol version: TLSv1.3
Ciphersuite: TLS_AES_256_GCM_SHA384
Peer certificate: CN=localhost
Signature type: mldsa65
Verification: OK
Negotiated TLS1.3 group: X25519MLKEM768
DONE`;

const LOG_SITES = `$ openssl s_client -connect www.cloudflare.com:443 -servername www.cloudflare.com -brief </dev/null
Protocol version: TLSv1.3
Ciphersuite: TLS_AES_256_GCM_SHA384
Peer certificate: CN=www.cloudflare.com
Signature type: ecdsa_secp256r1_sha256
Negotiated TLS1.3 group: X25519MLKEM768`;

const LOG_NSCURL = `$ nscurl --tls-diagnostics https://www.cloudflare.com
Starting TLS Diagnostic
Negotiated TLS version (codepoint): 0x0304
Negotiated TLS key exchange group (name): X25519MLKEM768
Negotiated TLS ciphersuite (codepoint): 0x1302`;

const LOG_SCAN = `$ python3 pqscan.py www.cloudflare.com www.google.com www.amazon.com www.msrx.co.in localhost:18443 localhost:19443
host,tls,key_exchange,kex_pq,cert_key,auth_pq
www.cloudflare.com,TLSv1.3,X25519MLKEM768,yes,EC-256,NO
www.google.com,TLSv1.3,X25519MLKEM768,yes,EC-256,NO
www.amazon.com,TLSv1.3,X25519MLKEM768,yes,rsaEncryption-2048,NO
www.msrx.co.in,TLSv1.3,X25519MLKEM768,yes,EC-384,NO
localhost,TLSv1.3,X25519MLKEM768,yes,ML-DSA-65,yes
localhost,TLSv1.3,X25519,NO,rsaEncryption-2048,NO`;

const LOG_NODE = `$ PORT=19443 node pq-node.mjs localhost   # a classic-only test server
ML-KEM-768 ciphertext bytes: 1088
shared secrets equal: true
ML-DSA-65 signature bytes: 3309
signature valid: true
localhost refused PQ-only handshake: ERR_SSL_TLS_ALERT_HANDSHAKE_FAILURE`;

const LOG_TOOLS = `$ ssh -V
OpenSSH_10.5p1, LibreSSL 3.3.6
$ ssh -Q kex | grep -E "mlkem|sntrup"
mlkem768nistp256-sha256
sntrup761x25519-sha512
sntrup761x25519-sha512@openssh.com
mlkem768x25519-sha256
$ openssl list -kem-algorithms | grep -i mlkem
  { 2.16.840.1.101.3.4.4.1, id-alg-ml-kem-512, ML-KEM-512, MLKEM512 } @ default
  { 2.16.840.1.101.3.4.4.2, id-alg-ml-kem-768, ML-KEM-768, MLKEM768 } @ default
  { 2.16.840.1.101.3.4.4.3, id-alg-ml-kem-1024, ML-KEM-1024, MLKEM1024 } @ default
  X25519MLKEM768 @ default
  X448MLKEM1024 @ default
  SecP256r1MLKEM768 @ default
  SecP384r1MLKEM1024 @ default
  curveSM2MLKEM768 @ default`;

// ── Code, as tested (pqscan.py, pq-node.mjs) or marked as not run here ───────

const PQSCAN = `#!/usr/bin/env python3
"""pqscan: a first-pass TLS inventory. For each host:port it records the TLS
version, the key-exchange group the server picked, and the certificate's key
algorithm, then flags what is not yet post-quantum. Needs OpenSSL 3.5 or later
on PATH (it offers X25519MLKEM768 by default)."""
import csv, re, subprocess, sys

PQ_GROUPS = {"X25519MLKEM768", "SecP256r1MLKEM768", "SecP384r1MLKEM1024",
             "MLKEM512", "MLKEM768", "MLKEM1024"}
PQ_SIGS = ("ML-DSA", "SLH-DSA")
EXTRA = []  # e.g. ["-CAfile", "ca.crt"] for a private CA

def probe(target):
    host, _, port = target.partition(":")
    port = port or "443"
    cmd = ["openssl", "s_client", "-connect", f"{host}:{port}",
           "-servername", host, "-showcerts"] + EXTRA
    try:
        out = subprocess.run(cmd, input="", capture_output=True, text=True,
                             timeout=15).stdout
    except subprocess.TimeoutExpired:
        return {"host": host, "error": "timeout"}
    proto = re.search(r"Protocol\\s*:?\\s*(TLSv[\\d.]+)", out)
    group = re.search(r"Negotiated TLS1\\.3 group: (\\S+)", out)
    temp = re.search(r"Peer Temp Key: ([^,\\n]+)", out)
    pem = re.search(r"-----BEGIN CERTIFICATE-----.+?-----END CERTIFICATE-----", out, re.S)
    key_alg = "?"
    if pem:
        txt = subprocess.run(["openssl", "x509", "-noout", "-text"], input=pem.group(0),
                             capture_output=True, text=True).stdout
        m = re.search(r"Public Key Algorithm: (\\S+)", txt)
        bits = re.search(r"Public-Key: \\((\\d+) bit", txt)
        key_alg = (m.group(1) if m else "?").replace("id-ecPublicKey", "EC") + (f"-{bits.group(1)}" if bits else "")
    kex = group.group(1) if group else (temp.group(1).strip() if temp else "?")
    return {
        "host": host,
        "tls": proto.group(1) if proto else "?",
        "key_exchange": kex,
        "kex_pq": "yes" if kex in PQ_GROUPS else "NO",
        "cert_key": key_alg,
        "auth_pq": "yes" if key_alg.startswith(PQ_SIGS) else "NO",
    }

if __name__ == "__main__":
    rows = [probe(h.strip()) for h in sys.argv[1:]]
    w = csv.DictWriter(sys.stdout, fieldnames=["host", "tls", "key_exchange",
                       "kex_pq", "cert_key", "auth_pq"], extrasaction="ignore")
    w.writeheader()
    w.writerows(rows)`;

const PQNODE = `// Post-quantum building blocks in plain Node.js (no dependencies).
import { generateKeyPairSync, encapsulate, decapsulate, sign, verify } from "node:crypto";
import tls from "node:tls";

// 1. Key encapsulation with ML-KEM-768 (FIPS 203)
const kem = generateKeyPairSync("ml-kem-768");
const { sharedKey, ciphertext } = encapsulate(kem.publicKey);   // sender
const recovered = decapsulate(kem.privateKey, ciphertext);       // receiver
console.log("ML-KEM-768 ciphertext bytes:", ciphertext.length);
console.log("shared secrets equal:", sharedKey.equals(recovered));

// 2. Signatures with ML-DSA-65 (FIPS 204)
const dsa = generateKeyPairSync("ml-dsa-65");
const msg = Buffer.from("release v2.4.1");
const sig = sign(null, msg, dsa.privateKey);
console.log("ML-DSA-65 signature bytes:", sig.length);
console.log("signature valid:", verify(null, msg, dsa.publicKey, sig));

// 3. A TLS client that insists on hybrid post-quantum key exchange
const host = process.argv[2] ?? "www.cloudflare.com";
const s = tls.connect({ host, port: Number(process.env.PORT ?? 443), servername: host, ecdhCurve: "X25519MLKEM768" }, () => {
  console.log(host, s.getProtocol(), "key exchange:", s.getEphemeralKeyInfo().name ?? "(group not reported)");
  s.end();
});
s.on("error", (e) => console.log(host, "refused PQ-only handshake:", e.code ?? e.message));`;

const CBOM = `{
  "bomFormat": "CycloneDX",
  "specVersion": "1.6",
  "metadata": { "component": { "type": "application", "name": "payments-api" } },
  "components": [
    {
      "type": "cryptographic-asset",
      "bom-ref": "crypto/tls-kex",
      "name": "X25519MLKEM768",
      "cryptoProperties": {
        "assetType": "algorithm",
        "algorithmProperties": {
          "primitive": "kem",
          "parameterSetIdentifier": "768",
          "executionEnvironment": "software-plain-ram",
          "implementationPlatform": "x86_64",
          "certificationLevel": ["none"],
          "cryptoFunctions": ["keygen", "encapsulate", "decapsulate"],
          "nistQuantumSecurityLevel": 3
        }
      }
    },
    {
      "type": "cryptographic-asset",
      "bom-ref": "crypto/jwt-signing",
      "name": "ECDSA P-256 (JWT ES256)",
      "cryptoProperties": {
        "assetType": "algorithm",
        "algorithmProperties": {
          "primitive": "signature",
          "ellipticCurve": "secp256r1",
          "cryptoFunctions": ["sign", "verify"],
          "nistQuantumSecurityLevel": 0
        }
      }
    }
  ]
}`;

const AGILE = `# crypto-policy.yaml: one place to change algorithms, read by every service
tls:
  min_version: "1.3"
  groups: ["X25519MLKEM768", "X25519"]        # PQ hybrid first, classic fallback
signing:
  jwt: "ES256"                                 # migrate to ML-DSA when your IdP supports it
  artifacts: "ML-DSA-65"
storage:
  cipher: "AES-256-GCM"
  key_wrap: "ML-KEM-768 + AES-256-KW"          # via your KMS, not hand-rolled`;

const NGINX = `# nginx built against OpenSSL 3.5 or later (check: nginx -V)
ssl_protocols    TLSv1.3 TLSv1.2;
ssl_ecdh_curve   X25519MLKEM768:X25519:prime256v1;   # hybrid first, then classic`;

const APACHE = `# Apache httpd with mod_ssl on OpenSSL 3.5 or later
SSLOpenSSLConfCmd Groups X25519MLKEM768:X25519:prime256v1`;

const GO = `// Go 1.24+: X25519MLKEM768 is already on by default in crypto/tls.
// To make the preference explicit (or to check a policy in code):
cfg := &tls.Config{
    MinVersion:       tls.VersionTLS13,
    CurvePreferences: []tls.CurveID{tls.X25519MLKEM768, tls.X25519},
}
// Kill switch, if a middlebox breaks: GODEBUG=tlsmlkem=0`;

const JAVA = `// JDK 27 (JEP 527): X25519MLKEM768 is first in the default list.
// Pin the order yourself, or set -Djdk.tls.namedGroups=...
SSLParameters params = tlsSock.getSSLParameters();
params.setNamedGroups(new String[] {
    "X25519MLKEM768", "SecP256r1MLKEM768", "x25519", "secp256r1"
});
tlsSock.setSSLParameters(params);`;

const SSHD = `# /etc/ssh/sshd_config and ~/.ssh/config (OpenSSH 9.9+)
# Best: delete any old KexAlgorithms line and keep the default.
# If policy needs an explicit list, put the post-quantum ones first:
KexAlgorithms mlkem768x25519-sha256,sntrup761x25519-sha512,curve25519-sha256`;

const VENDOR = `1. Which of your products use RSA, ECDH, ECDSA or EdDSA today, and where?
2. On what date will each support ML-KEM (or a hybrid) for key exchange,
   and ML-DSA, SLH-DSA or LMS/XMSS for signatures?
3. Will you provide a CBOM (CycloneDX or equivalent) with each release?
4. Are your post-quantum modules FIPS 140-3 validated, or when will they be?
5. Can algorithms be changed by configuration, without a new hardware platform?
6. How do you protect long-lived data you hold for us against harvest-now attacks?
7. What is the performance and size impact, and has it been tested with
   our proxies, firewalls and load balancers?
8. Will you commit to these dates in our contract?`;

export default function PostQuantumCookbook() {
  return (
    <>
      <ReadingProgress />
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          url: abs(path),
          mainEntityOfPage: abs(path),
          image: abs(`${path}/opengraph-image`),
          datePublished: article.published,
          dateModified: article.updated,
          inLanguage: "en",
          keywords: article.tags.join(", "),
          timeRequired: `PT${article.readingMinutes}M`,
          about: [
            { "@type": "Thing", name: "Post-quantum cryptography" },
            { "@type": "Thing", name: "ML-KEM" },
            { "@type": "Thing", name: "ML-DSA" },
          ],
          isPartOf: { "@type": "CreativeWorkSeries", name: article.series, url: abs("/") },
          author: { "@type": "Person", ...AUTHOR },
          publisher: { "@id": ORG_ID },
          citation: citationJsonLd(article.slug),
        }}
      />

      {/* ── Hero ────────────────────────────────────────────────────────────*/}
      <header className="border-b border-[var(--border)]" style={{ background: "var(--stage)" }}>
        <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-8 pb-14 sm:pb-16">
          <Breadcrumbs trail={trail} tone="stage" />
          <p className="eyebrow mb-4" style={{ color: "var(--stage-text-tertiary)" }}>
            {article.series} · Article 28
          </p>
          <h1 className="display text-[clamp(30px,5.2vw,52px)] max-w-4xl mb-5" style={{ color: "var(--stage-text-primary)" }}>
            The <span className="msrx-gradient-text">Post-Quantum Cookbook</span>: What PQC Is, Why It Is Urgent, and How to Move Your Organisation, Step by Step
          </h1>
          <p className="display-sm text-[clamp(18px,2.4vw,23px)] max-w-3xl mb-7" style={{ color: "var(--stage-text-secondary)" }}>
            {article.subtitle}.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px]" style={{ color: "var(--stage-text-secondary)" }}>
            <span>By <Link href="/author" rel="author" className="font-bold underline-offset-4 hover:underline" style={{ color: "var(--stage-text-primary)" }}>{AUTHOR.name}</Link></span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} aria-hidden="true" />
              <time dateTime={article.published}>{formatArticleDate(article.published)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" />
              {article.readingMinutes} min read
            </span>
          </div>

          <div className="mt-8 max-w-3xl rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5">
            <p className="text-[14.5px] font-semibold text-[var(--text-primary)] mb-2">How to read this</p>
            <p className="text-[14px] leading-relaxed text-[var(--text-secondary)] mb-3">
              This is a long guide, written to be the one page you keep open while you plan. Sections 1 to 3 need no background. Sections 4 to 6 explain the standards, the deadlines and what has already shipped. Sections 7 and 8 are the hands-on part: every command in the lab was run on 8 December 2026 on an Apple M4 Mac with OpenSSL 4.1.0, and its output is pasted exactly. Sections 9 to 11 cover traps, what comes after post-quantum cryptography, and a 90-day plan.
              It was drafted with the help of Claude, which Anthropic makes; Anthropic appears in this story, so claims about it come from dated documents. Every other fact is linked to its source, checked on 8 December 2026. Nothing here is legal, compliance or investment advice.
            </p>
            <div className="flex flex-wrap gap-2">
              <LevelTag level="Beginner" />
              <LevelTag level="Intermediate" />
              <LevelTag level="Advanced" />
            </div>
          </div>
        </div>
      </header>

      {/* ── Body ────────────────────────────────────────────────────────────*/}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-16">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_15rem] gap-12 xl:gap-20">
          <article className="article-prose min-w-0 max-w-[44rem]">
            {/* ── 1 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="short" level="Beginner" number={1}>The short version</SectionHeading>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              Almost everything private on the internet, from your bank login to a company’s VPN, is protected by two mathematical tricks invented in the 1970s: RSA and elliptic curves. In 1994 the mathematician Peter Shor showed that a large enough quantum computer could undo both.<R s="9508027" /> Post-quantum cryptography, or PQC, is the replacement: new mathematics that runs on today’s computers and phones, and that no known quantum or classical attack can break.
            </p>
            <p>
              The replacement exists. NIST, the US standards body, finalised the first three post-quantum standards on 13 August 2024: ML-KEM for setting up shared keys, and ML-DSA and SLH-DSA for digital signatures.<R s="2024/08/nist-releases" /> In October 2026 NIST published its transition plan: the old public-key algorithms are deprecated after 2030 and disallowed after 2035.<R s="ir/8547" /> The UK, the EU and India have set their own dates, some sooner.<R s="pqc-migration-timelines" /><R s="eu-reinforces" /><R s="dst.gov.in" />
            </p>
            <p>
              The hard part is not the mathematics. It is finding every place an organisation uses cryptography, often thousands of them, many inside products it did not build, and changing them without breaking anything. That is what most of this guide is about.
            </p>
            <Callout kind="eli5">
              <p>Think of today’s encryption as a padlock that every burglar in the world has tried and failed to pick. A quantum computer is a new kind of tool that would open that particular padlock easily. Post-quantum cryptography is a new padlock designed so the new tool does not help. Swapping padlocks is easy for one door; it is a huge job for a city.</p>
            </Callout>

            {/* ── 2 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="why-now" level="Beginner" number={2}>Why now: quantum, AI and the RSA-2048 question</SectionHeading>
            <p>
              Three things push the timetable forward at once: quantum computers are getting cheaper to imagine, AI is finding weaknesses faster than people could, and attackers can record traffic today and open it later.
            </p>

            <h3>Is RSA-2048 broken?</h3>
            <p>
              No, not publicly. In late November 2026 rumours spread that RSA-2048, the most common size of RSA key, had been cracked. We checked them in an earlier article: the papers behind the rumour were about a theoretical attack on lattices, and none of them concerned RSA.<Link href="/claude-lattice-cryptography-crisis" className="underline underline-offset-2"> (Article 26)</Link> No one has shown a factored RSA-2048 number. The public record for factoring an RSA challenge number with classical computers stands at RSA-270 (895 bits) and the 896-bit RSA-896, both in the second half of 2026; RSA-2048 remains unfactored.<R s="wikipedia" />
            </p>
            <Figure number={1} caption="Real screenshot, captured 8 December 2026, of the RSA Factoring Challenge table on Wikipedia, showing RSA-250 to RSA-896 factored, the 2026 records, and RSA-2048 still open. Cropped to the table.">
              <Pic file="rsa-factoring-records.jpg" alt="Screenshot of Wikipedia's RSA Factoring Challenge table: RSA-250 factored in 2020, RSA-260 on 3 September 2026, RSA-270 on 12 November 2026 and RSA-896 on 19 September 2026, with larger numbers up to RSA-2048 unfactored" width={1400} height={2213} max="520px" />
            </Figure>
            <p>
              But “not broken” is not the same as “safe for as long as you need it”. Look at what happened to the estimates of how big a quantum computer must be to break RSA-2048.
            </p>

            <h3>The estimates keep falling</h3>
            <p>
              In 2019 Craig Gidney and Martin Ekerå estimated 20 million noisy qubits and about eight hours. In May 2025 Gidney cut that to under a million qubits, running for under a week, with the same hardware assumptions.<R s="2505.15917" /> In February 2026 a team at Iceberg Quantum described the “Pinnacle” architecture, using a newer kind of error-correcting code, and put the figure under 100,000 physical qubits.<R s="2602.11457" /> In May 2026 Physics World reported results from the start-up Oratomic suggesting 10,000 qubits might suffice in principle, though that machine would need about 120 years for RSA-2048; with 100,000 qubits the estimate was 97 days.<R s="physicsworld" />
            </p>
            <Figure number={2} caption="The falling estimates of what it takes to break RSA-2048. Our chart, from the sources named in the note.">
              <QubitTrend />
            </Figure>
            <div className="grid gap-5 !my-8">
              <Figure number={3} caption="Real screenshot, captured 8 December 2026, of Craig Gidney’s May 2025 paper on arXiv. Cropped to the title and abstract.">
                <Pic file="gidney-2025-arxiv.jpg" alt="Screenshot of the arXiv abstract page: How to factor 2048 bit RSA integers with less than a million noisy qubits, by Craig Gidney, submitted 21 May 2025" width={1400} height={482} />
              </Figure>
              <Figure number={4} caption="Real screenshot, captured 8 December 2026, of the Pinnacle Architecture paper on arXiv (version 2, 5 May 2026). Cropped to the title and abstract.">
                <Pic file="pinnacle-2026-arxiv.jpg" alt="Screenshot of the arXiv abstract page: The Pinnacle Architecture, reducing the cost of breaking RSA-2048 to 100 000 physical qubits using quantum LDPC codes" width={1400} height={410} />
              </Figure>
            </div>
            <p>
              The machines are still far smaller. Physics World notes that Google’s Willow chip has 105 qubits and the largest neutral-atom array reported holds 6,100, not yet used for computation.<R s="physicsworld" /> The same report describes Google estimating that a 256-bit elliptic-curve key, the kind used in most TLS and in cryptocurrencies, could fall in minutes on a machine of about half a million superconducting qubits; elliptic curves need fewer qubits than RSA of similar strength.<R s="physicsworld" />
            </p>
            <Figure number={5} caption="Real screenshot, captured 8 December 2026, of Physics World’s analysis of 26 May 2026. Cropped to the headline and opening; the photo, share buttons and site navigation are left out.">
              <Pic file="physicsworld-crqc.jpg" alt="Screenshot of the Physics World article New findings shorten the road to cryptographically relevant quantum computers, by Candice Chua, 26 May 2026, describing qubit estimates falling from tens of millions to 10,000" width={1334} height={1788} max="560px" />
            </Figure>
            <Callout kind="deep">
              <p>“Physical qubits” are the noisy hardware units. A useful computation needs “logical qubits”, each built from many physical ones by error correction. Most of the recent drops come from cleverer error correction and arithmetic, not from new physics. That is why experts watch papers as closely as hardware: a cheaper algorithm moves the date as much as a bigger chip.</p>
            </Callout>

            <h3>AI changed the speed of discovery</h3>
            <p>
              The second push came from AI. On 5 December 2026 Anthropic and OpenAI said that, while testing unreleased models, their researchers had separately found weaknesses in some of the cryptography that protects the internet. They said the findings do not affect NIST’s post-quantum standards and are not an immediate threat to the public, and that both companies were bringing their own migration forward to the first half of 2027.<R s="joint-statement-cryptography" /> The US National Security Agency told owners of national security systems to accelerate, and set out immediate steps.<R s="CSA_Immediate" /> Our previous article walks through that week document by document.
            </p>
            <p>
              The lesson for everyone else is simple. Cryptography used to age slowly: an algorithm stayed trusted for decades and weaknesses were found one paper at a time. When machines can search for weaknesses at scale, an algorithm’s safety margin can shrink in months. You want to be the organisation that can change algorithms quickly, not the one that discovers it cannot.
            </p>

            <h3>Harvest now, decrypt later</h3>
            <p>
              The third push needs no new science. Anyone who can copy encrypted traffic today, at an internet exchange or a compromised router, can store it and wait. When a capable quantum computer, or a new mathematical shortcut, arrives, the stored copy can be opened. Java’s own design document for post-quantum TLS puts it plainly: switching is urgent “since an adversary could harvest encrypted data today”.<R s="jeps/527" /> So the deadline for data is not the day the machine exists. It is that day minus the number of years your data must stay secret.
            </p>

            <h3>Mosca’s inequality: are you already late?</h3>
            <p>
              The physicist Michele Mosca, who has led the Global Risk Institute’s annual survey of quantum experts since 2019,<R s="globalriskinstitute" /> popularised a simple test. Let <em>x</em> be how many years your data must stay confidential, <em>y</em> how many years your migration will take, and <em>z</em> how many years until a capable attacker exists.
            </p>
            <MathBlock reading="If the shelf life of your secrets plus your migration time is longer than the time to a capable attacker, some of your data is already exposed.">x + y {">"} z ⟹ trouble</MathBlock>
            <Figure number={6} caption="Mosca’s inequality for three kinds of data, with an assumed z of 8 years. Our illustration.">
              <Mosca />
            </Figure>
            <p>
              Nobody knows <em>z</em>. OpenSSH’s developers write that a cryptographically relevant quantum computer is estimated to be 5 to 20 years away, with many expecting the mid-2030s.<R s="openssh.com" /> Google, Microsoft and Cloudflare have all moved their own deadlines earlier, to 2029 or 2027.<R s="cloud.google.com" /><R s="microsoft.com/en-us/security" /><R s="project-quantum-leap" /> For health records, state secrets or a mortgage book that must stay private for 25 years, the arithmetic already says “start”.
            </p>

            {/* ── 3 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="theory" level="Intermediate" number={3}>The theory, from zero</SectionHeading>
            <h3>Two jobs public-key cryptography does</h3>
            <p>
              Your browser and a website have never met, yet within a tenth of a second they agree on a secret key and the browser knows it is talking to the real site. Two jobs make that possible:
            </p>
            <ul>
              <li><strong>Key establishment</strong>: two strangers agree on a shared secret over a public line. Today this is mostly elliptic-curve Diffie–Hellman (X25519 or P-256). The secret then drives fast symmetric encryption such as AES.</li>
              <li><strong>Authentication</strong>: proving who you are with a digital signature. Certificates, software updates, logins and documents all rely on RSA or elliptic-curve signatures.</li>
            </ul>
            <p>
              The two jobs face different risks. Key establishment is exposed to harvest-now attacks: recorded traffic can be opened later. A signature only needs to resist forgery while it is being checked, so signatures can move a little later, except for things that are trusted for years, such as root certificates and firmware.<R s="project-quantum-leap" />
            </p>

            <h3>Why a quantum computer breaks RSA and elliptic curves</h3>
            <p>
              RSA is safe because multiplying two large primes is easy but factoring the product is very hard for ordinary computers. Elliptic-curve cryptography relies on a similar one-way problem, the discrete logarithm. Shor’s algorithm turns both problems into finding the period of a repeating pattern, which a quantum computer can do efficiently by letting many possibilities interfere.<R s="9508027" /> The speed-up is exponential: a problem that would take longer than the age of the universe becomes hours or days.
            </p>
            <Figure number={7} caption="Real screenshot, captured 8 December 2026, of Peter Shor’s paper on arXiv. Cropped to the title and abstract.">
              <Pic file="shor-1994-arxiv.jpg" alt="Screenshot of the arXiv page for Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer, by Peter W. Shor, AT&T Research" width={1400} height={368} />
            </Figure>
            <p>
              Symmetric cryptography is different. The best known quantum attack on AES is Grover’s search, which gives roughly a square-root speed-up. That turns AES-128 into something closer to 64-bit strength in the most pessimistic reading, which is why long-lived data should use AES-256. Hash functions such as SHA-256 and SHA-3 are in a similar position. The upshot: symmetric cryptography needs bigger keys, not replacement. Public-key cryptography needs replacement.
            </p>
            <Figure number={8} caption="What a large quantum computer does to today’s toolbox.">
              <WhatBreaks />
            </Figure>

            <h3>Lattices, the new workhorse</h3>
            <p>
              A lattice is a regular grid of points, like the corners of graph paper, but in hundreds of dimensions and slanted at odd angles. Hide a secret point in it, nudge it by a little random noise, and publish the nudged point. Finding the original is easy in two dimensions; in 768, every known method, classical or quantum, needs astronomical time. This is the “learning with errors” problem, and it is the foundation of ML-KEM and ML-DSA.
            </p>
            <MathBlock reading="Given the public matrix A and the vector b, recovering the secret s is hard because of the small error e.">b = A·s + e (mod q)</MathBlock>
            <Figure number={9} caption="A lattice, a secret point and its noisy public version. Our illustration.">
              <LatticePicture />
            </Figure>
            <p>
              ML-KEM is a <em>key-encapsulation mechanism</em> rather than a key exchange. One side publishes a public key; the other uses it to wrap a fresh random secret into a “ciphertext” and sends that back; the owner unwraps it with the private key. Both now hold the same 32-byte secret.<R s="fips/203" /> NIST recommends ML-KEM-768 as the default parameter set, “as it provides a large security margin at a reasonable performance cost”.<R s="ir/8547" /> NIST’s guidance on using KEMs safely, including in combination with classic algorithms, is SP 800-227.<R s="800/227" />
            </p>
            <Callout kind="deep" title="Going deeper: inside ML-KEM and ML-DSA">
              <p>ML-KEM works with polynomials of degree 256 whose coefficients are taken modulo the prime q = 3,329. A “module” is a small vector of such polynomials: k = 2, 3 or 4 of them for ML-KEM-512, 768 and 1024. Multiplication is done with the number-theoretic transform, a cousin of the fast Fourier transform, which is why ML-KEM is so fast. To resist chosen-ciphertext attacks, decapsulation re-encrypts the result and compares it with what it received (the Fujisaki–Okamoto transform), returning a pseudo-random value if they differ.<R s="fips/203" /></p>
              <p>ML-DSA uses the same kind of structure modulo q = 8,380,417 and follows the “Fiat–Shamir with aborts” pattern: the signer tries a candidate signature and throws it away if it would leak information about the secret key, which is why signing time varies from run to run.<R s="fips/204" /></p>
            </Callout>
            <Callout kind="deep" title="Going deeper: what about Anthropic’s lattice papers?">
              <p>On 30 November 2026 Anthropic published papers describing a theoretical quantum attack on <em>structured</em> lattices. Independent reviewers called its cost “galactic”, far beyond anything buildable, and it does not touch ML-KEM in practice. We covered it in <Link href="/claude-lattice-cryptography-crisis" className="underline underline-offset-2">Article 26</Link>. It is a reminder of why NIST also standardised hash-based signatures and chose a code-based backup KEM: diversity is insurance.</p>
            </Callout>

            <h3>Hash-based signatures: the conservative choice</h3>
            <p>
              A hash function scrambles any input into a short fingerprint, and nobody can find two inputs with the same fingerprint. Hash-based signatures build a signature scheme from nothing else, so they are as safe as the hash function, the best-studied tool in cryptography. SLH-DSA (from SPHINCS+) is stateless and standardised in FIPS 205.<R s="fips/205" /> The cost is size and speed: in our lab an SLH-DSA signature was 7,856 or 17,088 bytes, against 72 for elliptic curves. LMS and XMSS are smaller and faster but <em>stateful</em>: the signer must never reuse a one-time key, which suits firmware signing in a hardware module and little else.<R s="ir/8547" />
            </p>

            <h3>The other families</h3>
            <p>
              Codes, multivariate equations and isogenies are the other big ideas. HQC, based on error-correcting codes, was chosen in March 2025 as a backup for ML-KEM “built on a different math”.<R s="selects-hqc" /> Multivariate and other schemes are competing in NIST’s extra signature round.<R s="nine-candidates" /> The isogeny scheme SIKE is the cautionary tale: it had very small keys and was tested in real-world TLS experiments, then was completely broken in 2022.<R s="pq-2025" />
            </p>
            <Figure number={10} caption="The five main families of post-quantum cryptography. Our summary.">
              <Families />
            </Figure>

            <h3>Security levels</h3>
            <p>
              NIST rates post-quantum algorithms in five categories by comparison with breaking AES or SHA. Category 1 is as hard as finding an AES-128 key; category 3 as hard as AES-192; category 5 as hard as AES-256. ML-KEM-768 and ML-DSA-65 sit in category 3.<R s="ir/8547" />
            </p>
            <Figure number={11} caption="Real screenshot, captured 8 December 2026, of page 15 of NIST IR 8547 (October 2026): the five security categories and Table 2, the deprecation of today’s signature algorithms. Rendered from NIST’s PDF and cropped to the two tables.">
              <Pic file="nist-ir8547-table2.jpg" alt="Screenshot of NIST IR 8547 page 15: Table 1 post-quantum security categories 1 to 5 compared with AES-128, SHA-256, AES-192, SHA3-384 and AES-256; Table 2 showing ECDSA, EdDSA and RSA deprecated after 2030 and disallowed after 2035" width={1355} height={982} max="620px" />
            </Figure>

            {/* ── 4 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="standards" level="Intermediate" number={4}>The standards, and their old names</SectionHeading>
            <p>
              NIST ran an open competition from 2016. Cryptographers around the world submitted designs and spent years attacking each other’s. The survivors became standards in August 2024, and NIST urged administrators to start using them “immediately”.<R s="2024/08/nist-releases" />
            </p>
            <Figure number={12} caption="NIST’s post-quantum standards and work in progress on 8 December 2026.">
              <Standards />
            </Figure>
            <div className="grid gap-5 !my-8">
              <Figure number={13} caption="Real screenshot, captured 8 December 2026, of NIST’s announcement of the first three standards, 13 August 2024. Cropped to the article; NIST’s newsletter sign-up box is left out.">
                <Pic file="nist-fips-2024.jpg" alt="Screenshot of NIST's news release NIST Releases First 3 Finalized Post-Quantum Encryption Standards, August 13, 2024" width={1400} height={813} />
              </Figure>
              <Figure number={14} caption="Real screenshot, captured 8 December 2026, of the FIPS 203 page on NIST’s Computer Security Resource Center. Cropped to the page header.">
                <Pic file="fips203-page.jpg" alt="Screenshot of the CSRC page for FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard" width={1400} height={668} />
              </Figure>
              <Figure number={15} caption="Real screenshot, captured 8 December 2026, of NIST’s announcement selecting HQC, 11 March 2025. Cropped to the article; the newsletter box is left out.">
                <Pic file="nist-hqc.jpg" alt="Screenshot of NIST's news release NIST Selects HQC as Fifth Algorithm for Post-Quantum Encryption" width={1400} height={855} />
              </Figure>
              <Figure number={16} caption="Real screenshot, captured 8 December 2026, of NIST’s round-3 signature announcement, 14 May 2026, including the note that HAWK was withdrawn on 29 July 2026. Cropped to the article.">
                <Pic file="nist-signatures-round3.jpg" alt="Screenshot of NIST's announcement that nine candidates advance to round 3 of the additional digital signatures process, with a note about HAWK's withdrawal" width={1400} height={1828} max="560px" />
              </Figure>
            </div>
            <Callout kind="fact">
              <p>The old competition names live on in code and blog posts. CRYSTALS-Kyber became ML-KEM, CRYSTALS-Dilithium became ML-DSA and SPHINCS+ became SLH-DSA, and Falcon will become FN-DSA in FIPS 206.<R s="2024/08/nist-releases" /> Software that still says “Kyber” may implement a pre-standard draft, so check that it speaks final ML-KEM.</p>
            </Callout>

            <h3>Hybrids: two padlocks</h3>
            <p>
              For now, most systems use a <em>hybrid</em>: a classic algorithm and a post-quantum one together, so an attacker must break both. NIST compares it to “using two padlocks on a door instead of one”.<R s="2026/10/nist-report" /> NIST also says hybrids add complexity and are “typically expected to be temporary measures” before a second move to post-quantum only.<R s="ir/8547" /> On the web, the standard hybrid is X25519MLKEM768, defined with two others in RFC 10024 (August 2026).<R s="rfc10024" />
            </p>

            {/* ── 5 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="deadlines" level="Beginner" number={5}>Who requires what, and when</SectionHeading>
            <p>
              Deadlines differ by country and sector, but they converge on one message: plan now, move the most sensitive systems by about 2030, finish by 2035.
            </p>
            <Figure number={17} caption="Published post-quantum milestones by jurisdiction and company, as of 8 December 2026.">
              <Deadlines />
            </Figure>

            <h3>United States</h3>
            <p>
              NIST IR 8547, final on 27 October 2026, deprecates quantum-vulnerable signatures and key establishment (RSA, ECDSA, EdDSA, finite-field and elliptic-curve Diffie–Hellman) after 2030 and disallows them after 2035. It also disallows NIST’s 112-bit symmetric algorithms in 2030. Executive Order 14412 and OMB memorandum M-26-15 go further for federal systems: the most sensitive must use post-quantum key establishment by 31 December 2030 and post-quantum signatures by December 2031.<R s="ir/8547" /> CISA runs a programme to help agencies and critical infrastructure prepare, including questions to put to vendors.<R s="cisa.gov/quantum" />
            </p>
            <div className="grid gap-5 !my-8">
              <Figure number={18} caption="Real screenshot, captured 8 December 2026, of NIST’s news release on IR 8547 (October 2026). Cropped to the article; the newsletter box is left out.">
                <Pic file="nist-ir8547-news.jpg" alt="Screenshot of NIST news: NIST Report Provides Guidelines for Transition to Post-Quantum Cryptography Standards" width={1400} height={897} />
              </Figure>
              <Figure number={19} caption="Real screenshot, captured 8 December 2026, of CISA’s Post-Quantum Cryptography Initiative page. Cropped to the introduction.">
                <Pic file="cisa-pqc.jpg" alt="Screenshot of CISA's Post-Quantum Cryptography Initiative page with an illustration of padlocks and the section Why this Matters" width={1400} height={1374} max="560px" />
              </Figure>
            </div>

            <h3>United Kingdom</h3>
            <p>
              The National Cyber Security Centre sets three milestones: by 2028, define goals, run a full discovery exercise and build an initial plan; by 2031, finish the highest-priority migrations; by 2035, complete the migration of all systems, services and products.<R s="pqc-migration-timelines" />
            </p>
            <Figure number={20} caption="Real screenshot, captured 8 December 2026, of the NCSC’s key milestones. Cropped to the list.">
              <Pic file="ncsc-milestones.jpg" alt="Screenshot of the NCSC key milestones: by 2028 define goals, discovery and initial plan; by 2031 highest-priority migration; by 2035 complete migration" width={1400} height={914} max="600px" />
            </Figure>

            <h3>European Union</h3>
            <p>
              On 23 June 2025 the EU Member States, supported by the Commission, published a coordinated roadmap: all Member States should start the transition by the end of 2026, and critical infrastructure should move as soon as possible and no later than the end of 2030.<R s="eu-reinforces" />
            </p>
            <Figure number={21} caption="Real screenshot, captured 8 December 2026, of the European Commission’s press release of 23 June 2025. Cropped to the text; the header image is left out.">
              <Pic file="eu-roadmap.jpg" alt="Screenshot of the European Commission press release EU reinforces its cybersecurity with post-quantum cryptography, with a quote from Henna Virkkunen and the end-2026 and end-2030 dates" width={1400} height={1175} max="600px" />
            </Figure>

            <h3>India</h3>
            <p>
              India’s Department of Science and Technology, under the National Quantum Mission, published “Quantum-Safe Ecosystem in India: Roadmap to Quantum Resiliency” in May 2026. It treats critical information infrastructure (sectors such as power, telecom, transport and banking and finance) as urgent adopters. Their milestones: build foundations by 2027, migrate high-priority systems by 2028, and complete post-quantum adoption by 2029. Other enterprises follow by 2028, 2030 and 2033. The roadmap also says organisations should require CBOM submissions from vendors from FY 2027–28 and enforce “no new classical-only deployments”.<R s="dst.gov.in" />
            </p>
            <Figure number={22} caption="Real screenshot, captured 8 December 2026, of pages 32 and 33 of the DST roadmap (May 2026): the phased milestones. Rendered from DST’s PDF and cropped to the milestones; page headers and footers are left out.">
              <Pic file="india-dst-milestones.jpg" alt="Screenshot of India's DST quantum-safe roadmap: Milestone 1 build foundations (CII by 2027, enterprises by 2028), Milestone 2 migrate high-priority systems (CII by 2028, enterprises by 2030), Milestone 3 full PQC adoption (CII by 2029, enterprises by 2033)" width={1357} height={1110} max="600px" />
            </Figure>
            <Callout kind="tip">
              <p>If you run a bank, telecom network or power company in India, the 2029 date is earlier than the US, UK or EU targets. Read the DST roadmap’s persona framework: a firm can be an “urgent adopter” for one business line and a “regular adopter” for another, and the roadmap says the highest-risk persona should guide priorities.<R s="dst.gov.in" /></p>
            </Callout>

            <h3>The big providers</h3>
            <p>
              Microsoft’s Quantum Safe Program aims to move its products and services by 2029.<R s="microsoft.com/en-us/security" /> Google Cloud’s chief information security officer wrote on 4 December 2026 that Google moved its own timeline to 2029, and set out advice for enterprises: inventory, hybrid deployments, crypto-agility and key rotation.<R s="cloud.google.com" /> AWS’s plan starts with its public endpoints, so that keys negotiated between customers and AWS are post-quantum, and adds ML-DSA signing keys in AWS KMS.<R s="aws.amazon.com" /> Cloudflare moved from 2029 to 2027.<R s="project-quantum-leap" />
            </p>
            <div className="grid gap-5 !my-8">
              <Figure number={23} caption="Real screenshot, captured 8 December 2026, of Microsoft’s security blog post of 30 June 2026. Cropped to the section on the timeline.">
                <Pic file="microsoft-2029.jpg" alt="Screenshot of Microsoft's security blog section Accelerating our timeline, describing the move to a 2029 quantum-safe target" width={1400} height={658} />
              </Figure>
              <Figure number={24} caption="Real screenshot, captured 8 December 2026, of Google Cloud’s blog post of 4 December 2026. Cropped to the title and first paragraphs.">
                <Pic file="google-cloud-pqc.jpg" alt="Screenshot of Google Cloud blog: Moving to post-quantum cryptography, how enterprises can prepare now, by Chris Betz, December 4, 2026" width={1400} height={787} />
              </Figure>
              <Figure number={25} caption="Real screenshot, captured 8 December 2026, of the AWS post-quantum migration plan on the AWS Security Blog. Cropped to the title.">
                <Pic file="aws-pqc-plan.jpg" alt="Screenshot of the AWS Security Blog post AWS post-quantum cryptography migration plan" width={1400} height={556} />
              </Figure>
            </div>

            {/* ── 6 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="already" level="Beginner" number={6}>It is already in your pocket</SectionHeading>
            <p>
              The good news: if you used a modern browser today, you probably used post-quantum encryption without knowing. Chrome, Firefox, Safari and Edge offer hybrid ML-KEM, and so do the large content networks. Cloudflare’s Radar dashboard showed 68.2% of human HTTPS traffic to Cloudflare as post-quantum encrypted over the past 12 months, and said it has enabled hybrid post-quantum key agreement on all domains it serves.<R s="radar.cloudflare" />
            </p>
            <Figure number={26} caption="Real screenshot, captured 8 December 2026, of Cloudflare Radar’s post-quantum adoption chart (12-month view). Cropped to the chart.">
              <Pic file="cloudflare-radar-adoption.jpg" alt="Screenshot of Cloudflare Radar post-quantum encryption adoption: share of human HTTPS request traffic that is post-quantum encrypted rising over 12 months, 68.2% for the period" width={1400} height={661} />
            </Figure>
            <p>
              The weak link is the other half of the connection. Radar’s figure for origin servers, the companies’ own servers behind Cloudflare, was far lower: 13.2% over the period, rising towards 30% by December.<R s="radar.cloudflare" /> In other words, the browser side moved; the enterprise side is still moving.
            </p>
            <Figure number={27} caption="Real screenshot, captured 8 December 2026, of Cloudflare Radar’s origin-readiness chart and browser-support table. Cropped to the two panels.">
              <Pic file="cloudflare-radar-origins.jpg" alt="Screenshot of Cloudflare Radar showing post-quantum readiness of origin servers and which browsers support post-quantum key agreement" width={1372} height={886} />
            </Figure>
            <p>
              Apple’s systems from iOS 26 and macOS Tahoe 26 advertise X25519MLKEM768 in every TLS connection, and Apple gives administrators a one-line check, which we use in the lab.<R s="122756" /> iMessage has used post-quantum key establishment, called PQ3, since 2024,<R s="imessage-pq3" /> and Signal added a post-quantum ratchet, SPQR, in October 2025 on top of its earlier PQXDH upgrade.<R s="spqr" /> OpenSSH has offered post-quantum key agreement by default since version 9.0 in April 2022.<R s="openssh.com" />
            </p>
            <div className="grid gap-5 !my-8">
              <Figure number={28} caption="Real screenshot, captured 8 December 2026, of Apple Support article 122756. Cropped to the article body.">
                <Pic file="apple-tls-pq.jpg" alt="Screenshot of Apple Support: Prepare your network for quantum-secure encryption in TLS, explaining X25519MLKEM768 in iOS 26 and macOS Tahoe 26 and the nscurl --tls-diagnostics check" width={1400} height={1885} max="560px" />
              </Figure>
              <Figure number={29} caption="Real screenshot, captured 8 December 2026, of Apple’s security research post on iMessage PQ3. Cropped to the title and introduction.">
                <Pic file="apple-pq3.jpg" alt="Screenshot of Apple Security Research: iMessage with PQ3, the new state of the art in quantum-secure messaging at scale" width={1364} height={1040} max="600px" />
              </Figure>
              <Figure number={30} caption="Real screenshot, captured 8 December 2026, of Signal’s post introducing SPQR, 2 October 2025. Cropped to the title and first paragraph; the donation button in the site header is left out.">
                <Pic file="signal-spqr.jpg" alt="Screenshot of the Signal blog post Signal Protocol and Post-Quantum Ratchets by Graeme Connell and Rolfe Schmidt, 2 October 2025" width={1388} height={756} />
              </Figure>
            </div>

            {/* ── 7 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="lab" level="Intermediate" number={7}>Hands-on lab: real runs you can repeat</SectionHeading>
            <p>
              You can try every building block on a laptop in half an hour. All you need is OpenSSL 3.5 or later, which added ML-KEM, ML-DSA and SLH-DSA and made X25519MLKEM768 a default TLS key share.<R s="openssl-library" /> Check with <code>openssl version</code>. On a Mac, Homebrew’s <code>openssl@3</code> is current; on Linux, recent distributions ship it.
            </p>
            <Callout kind="warn">
              <p>This lab is for learning. Do not use test keys or the self-signed lab CA in production, and keep private key files private. Real deployments use validated modules, hardware security modules or a cloud KMS.</p>
            </Callout>

            <h3>Recipe 1: share a secret with ML-KEM</h3>
            <p>Generate a key pair, have the “sender” encapsulate a secret with the public key, and have the “receiver” decapsulate it with the private key. If both secrets match, it worked.</p>
            <Figure number={31} caption="Real run, 8 December 2026, OpenSSL 4.1.0: ML-KEM-768 key encapsulation. The 1,088-byte ciphertext carries a 32-byte shared secret.">
              <Terminal title="Terminal — ML-KEM-768" log={LOG_KEM} />
            </Figure>

            <h3>Recipe 2: sign and verify with ML-DSA</h3>
            <p>Sign a release note, verify it, then change one character and verify again. The tampered file fails.</p>
            <Figure number={32} caption="Real run, 8 December 2026: an ML-DSA-65 signature (3,309 bytes) verifies on the original file and fails on a changed one. One line of the OpenSSL error trace is omitted.">
              <Terminal title="Terminal — ML-DSA-65" log={LOG_DSA} />
            </Figure>

            <h3>Recipe 3: build a post-quantum certificate authority</h3>
            <p>Create a root CA and a server certificate, both using ML-DSA-65. This is how you can test post-quantum PKI internally today, long before public CAs issue such certificates.</p>
            <Figure number={33} caption="Real run, 8 December 2026: an ML-DSA-65 root and server certificate. Each PEM file is about 7.4 KB, roughly ten times a typical elliptic-curve certificate.">
              <Terminal title="Terminal — ML-DSA certificates" log={LOG_CERTS} />
            </Figure>

            <h3>Recipe 4: a fully post-quantum TLS connection</h3>
            <p>Start a test server with the ML-DSA certificate and only the hybrid group, then connect. Both halves are now post-quantum: the key exchange (X25519MLKEM768) and the authentication (mldsa65).</p>
            <Figure number={34} caption="Real run, 8 December 2026: a TLS 1.3 connection with hybrid post-quantum key exchange and an ML-DSA-65 certificate, verified against the lab CA.">
              <Terminal title="Terminal — PQ TLS on localhost" log={LOG_TLS} />
            </Figure>
            <Figure number={35} caption="The hybrid handshake, step by step. Our illustration of RFC 10024.">
              <HybridHandshake />
            </Figure>

            <h3>Recipe 5: check a real website</h3>
            <p>Point <code>s_client</code> at any public site. The line to look for is “Negotiated TLS1.3 group”. On a Mac, Apple’s own tool gives the same answer.<R s="122756" /></p>
            <Figure number={36} caption="Real runs, 8 December 2026: Cloudflare’s site negotiates X25519MLKEM768 with OpenSSL and with Apple’s nscurl. Its certificate is still elliptic-curve (ecdsa_secp256r1_sha256).">
              <div className="space-y-4">
                <Terminal title="Terminal — openssl s_client" log={LOG_SITES} />
                <Terminal title="Terminal — nscurl (macOS)" log={LOG_NSCURL} />
              </div>
            </Figure>

            <h3>Recipe 6: the same in application code</h3>
            <p>Node.js linked to a recent OpenSSL exposes ML-KEM and ML-DSA through the built-in <code>crypto</code> module, and can insist on the hybrid group in TLS. This script, run against a test server that only speaks classic X25519, shows what a post-quantum-only client sees.</p>
            <CodeBox title="pq-node.mjs (tested)" code={PQNODE} />
            <Figure number={37} caption="Real run, 8 December 2026: ML-KEM and ML-DSA in Node.js, and a post-quantum-only TLS client refused by a classic-only test server on this machine.">
              <Terminal title="Terminal — node pq-node.mjs" log={LOG_NODE} />
            </Figure>

            <h3>Recipe 7: the price, measured</h3>
            <p>Post-quantum keys and signatures are bigger. Speed is mostly fine. Here are our measurements, made with <code>openssl pkey</code>, <code>openssl x509</code> and <code>openssl speed</code>.</p>
            <Figure number={38} caption="Sizes, measured: public keys, signatures and self-signed certificates.">
              <Sizes />
            </Figure>
            <Figure number={39} caption="Speed, measured on one core.">
              <Speed />
            </Figure>
            <Callout kind="eli5">
              <p>ML-KEM is fast, often faster than today’s maths. The hybrid costs roughly what the two parts cost together, still thousands of handshakes a second on one core. The real cost is size: about a kilobyte more each way for key exchange, and several kilobytes per certificate for ML-DSA. That is why the web is redesigning certificates (Section 10) rather than simply swapping algorithms.</p>
            </Callout>

            {/* ── 8 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="cookbook" level="Advanced" number={8}>The cookbook: nine steps for an organisation</SectionHeading>
            <p>
              Here is the recipe. It follows the order the NSA, the NCSC, India’s DST and the big providers all converge on: govern, discover, prioritise, then migrate from the most exposed outward.<R s="CSA_Immediate" /><R s="pqc-migration-timelines" /><R s="dst.gov.in" />
            </p>
            <Figure number={40} caption="The cookbook on one page. Our synthesis of the guidance cited in this section.">
              <RecipeMap />
            </Figure>

            <h3>Step 1: appoint an owner</h3>
            <p>
              Migrations fail when everyone assumes someone else owns them. Name one accountable executive and one technical lead. Put post-quantum risk on the risk register with a target date taken from Section 5. Budget for three things: discovery tooling, engineering time and supplier upgrades. Then tell the board, in one sentence, what <em>x</em>, <em>y</em> and <em>z</em> mean for your business.
            </p>

            <h3>Step 2: inventory everything, and write a CBOM</h3>
            <p>
              You cannot replace what you cannot find. Cryptography hides in more places than most teams expect.
            </p>
            <Figure number={41} caption="Where cryptography hides, and how to find it.">
              <WhereItHides />
            </Figure>
            <p>
              Start from the outside, because that is where harvest-now attacks happen. The script below is a small first-pass scanner we wrote and tested for this guide. For each host it records the TLS version, the key-exchange group the server picked and the certificate’s key algorithm, and flags what is not yet post-quantum.
            </p>
            <CodeBox title="pqscan.py (tested; Python 3 and OpenSSL 3.5+)" code={PQSCAN} />
            <Figure number={42} caption="Real run, 8 December 2026, from one network in Bengaluru. The two localhost rows are our lab servers: port 18443 is fully post-quantum, port 19443 is deliberately classic-only. Public results can change at any time.">
              <Terminal title="Terminal — pqscan.py" log={LOG_SCAN} />
            </Figure>
            <p>
              Read the result the way an auditor would. Every public site in the run already protects confidentiality with the hybrid, which deals with harvest-now. None yet authenticates with a post-quantum certificate, because browsers and public CAs do not issue them yet (Step 6). Your internal estate will look very different: expect old TLS versions, classic-only groups and RSA everywhere.
            </p>
            <p>
              Network scans miss cryptography inside code, files and devices, so add a code scan (search for algorithm names and crypto library calls), a certificate inventory from your CAs and certificate-transparency logs, and your KMS and HSM key lists. Record the results in a <strong>Cryptography Bill of Materials</strong> (CBOM). CycloneDX, the open bill-of-materials standard, has a CBOM format for exactly this.<R s="cyclonedx" /> India’s roadmap expects vendors to supply CBOMs,<R s="dst.gov.in" /> and Google recommends them too.<R s="cloud.google.com" />
            </p>
            <CodeBox title="cbom.json (a minimal CycloneDX 1.6 example)" code={CBOM} note="Field names follow the CycloneDX cryptoProperties model. A real CBOM is generated by tools and lists certificates, keys and protocols as well as algorithms." />

            <h3>Step 3: prioritise by shelf life and exposure</h3>
            <p>
              Apply Mosca’s inequality system by system. Two questions do most of the work: how long must this data or this trust last, and can an outsider record or reach it?
            </p>
            <Figure number={43} caption="A simple priority grid. Our illustration, consistent with the NCSC and DST guidance.">
              <PriorityGrid />
            </Figure>

            <h3>Step 4: build crypto-agility</h3>
            <p>
              Crypto-agility means you can change algorithms by changing configuration, not by rewriting software. It matters twice over: for this migration, and for the next surprise, which AI-assisted cryptanalysis makes more likely. Three habits get you most of the way:
            </p>
            <ul>
              <li><strong>Centralise.</strong> Use a small number of vetted libraries (OpenSSL, BoringSSL, AWS-LC, Go’s standard library, Java’s JSSE, Windows CNG) and platform services (KMS, HSM), not hand-written cryptography.</li>
              <li><strong>Configure, don’t hard-code.</strong> Algorithm names, key sizes and group lists belong in one policy file that every service reads.</li>
              <li><strong>Plan for size.</strong> Database columns, message formats and protocol fields that assume a 64-byte signature or a 256-byte key will break. Find them now.</li>
            </ul>
            <CodeBox title="crypto-policy.yaml (an illustrative pattern)" code={AGILE} />

            <h3>Step 5: switch on hybrid key exchange</h3>
            <p>
              This is the quickest, cheapest and most valuable move, because it closes the harvest-now window for data in transit. Often it is a library upgrade plus one line of configuration.
            </p>
            <ul>
              <li><strong>CDN and cloud load balancers</strong>: check the provider’s settings; many already offer hybrid ML-KEM, and Cloudflare enables it on every domain.<R s="radar.cloudflare" /></li>
              <li><strong>OpenSSL-based servers</strong> (nginx, Apache, HAProxy): upgrade to a build on OpenSSL 3.5 or later; it offers X25519MLKEM768 by default.<R s="openssl-library" /> To make it explicit:</li>
            </ul>
            <div className="grid gap-4 !my-6">
              <CodeBox title="nginx.conf (not run in our lab)" code={NGINX} />
              <CodeBox title="httpd.conf (not run in our lab)" code={APACHE} note="These follow each server’s documented directive for passing a group list to OpenSSL. Test in staging; the group names must match what your OpenSSL build reports with openssl list -kem-algorithms (Figure 45)." />
            </div>
            <ul>
              <li><strong>Go</strong>: from Go 1.24, <code>crypto/tls</code> enables X25519MLKEM768 by default and <code>crypto/mlkem</code> is in the standard library.<R s="go1.24" /> Go 1.27 adds <code>crypto/mldsa</code> and ML-DSA certificates and TLS signatures.<R s="go1.27" /></li>
              <li><strong>Java</strong>: JDK 27 (JEP 527) puts X25519MLKEM768 first in the default TLS 1.3 list; no code change is needed unless your code pins groups.<R s="jeps/527" /></li>
              <li><strong>Windows and .NET</strong>: ML-KEM and ML-DSA are generally available in Windows 11, Windows Server 2025 (through CNG) and .NET 10.<R s="techcommunity" /></li>
              <li><strong>Node.js and Python</strong>: they inherit whatever OpenSSL they are linked to. Check the runtime, not just your code.</li>
            </ul>
            <div className="grid gap-4 !my-6">
              <CodeBox title="Go (from the Go release notes; not run in our lab)" code={GO} />
              <CodeBox title="Java, JDK 27 (from JEP 527; not run in our lab)" code={JAVA} />
            </div>
            <Figure number={44} caption="Real screenshots, captured 8 December 2026, of the Go 1.24 and Go 1.27 release notes. Cropped to the post-quantum entries.">
              <div className="space-y-3">
                <Pic file="go-124-mlkem.jpg" alt="Screenshot of the Go 1.24 release notes: the new crypto/mlkem package implements ML-KEM" width={1400} height={118} />
                <Pic file="go-127-mldsa.jpg" alt="Screenshot of the Go 1.27 release notes: new crypto/mldsa package, crypto/x509 ML-DSA support and crypto/tls ML-DSA signatures" width={1400} height={214} />
              </div>
            </Figure>

            <h3>Step 5b: SSH and VPNs</h3>
            <p>
              OpenSSH 10.0 made mlkem768x25519-sha256 the default key exchange, and 10.1 warns when a connection does not use a post-quantum one.<R s="openssh.com" /> The commonest problem is an old <code>KexAlgorithms</code> line in a config file that overrides the safe default. Delete it, or put the post-quantum options first. Then upgrade every SSH client and server you can, including on network devices.
            </p>
            <CodeBox title="sshd_config / ssh_config" code={SSHD} />
            <Figure number={45} caption="Real run, 8 December 2026: the post-quantum SSH key exchanges and OpenSSL ML-KEM groups available on our test machine.">
              <Terminal title="Terminal — what my tools support" log={LOG_TOOLS} />
            </Figure>
            <Figure number={46} caption="Real screenshot, captured 8 December 2026, of OpenSSH’s post-quantum page. Cropped to the explanation and the warning text.">
              <Pic file="openssh-pq.jpg" alt="Screenshot of OpenSSH's post-quantum cryptography page: post-quantum key agreement by default since 9.0, mlkem768x25519-sha256 default in 10.0, and the warning shown by 10.1" width={1400} height={385} />
            </Figure>
            <p>
              For VPNs, ask your vendor for its IKEv2 post-quantum plan and dates; it varies by product. Site-to-site links that carry long-lived data belong near the top of your list.
            </p>

            <h3>Step 6: signatures, certificates and code signing</h3>
            <p>
              Authentication is harder, because certificates are shared across the whole internet and post-quantum signatures are big. Three tracks:
            </p>
            <ul>
              <li><strong>Public web certificates.</strong> Chrome has said it has no immediate plan to add traditional X.509 certificates with post-quantum signatures to its root store. Instead it is developing Merkle Tree Certificates, where a CA signs one “tree head” covering many certificates and the browser receives a short proof.<R s="googleblog.com/2026/02" /> Let’s Encrypt plans to offer them, aiming for early February 2027, and meanwhile asks server operators to enable X25519MLKEM768.<R s="crypto-algorithms" /><R s="06/03/pq-certs" /> Practical advice: do not buy “post-quantum certificates” for public sites yet; make your certificate automation (ACME) solid so you can switch quickly.</li>
              <li><strong>Private PKI.</strong> Build an ML-DSA test hierarchy now (Recipe 3), test it against your clients, HSMs and appliances, and find what breaks on size.</li>
              <li><strong>Firmware and code signing.</strong> Anything that ships for a decade needs post-quantum signatures soonest. Stateful LMS or XMSS in an HSM, or ML-DSA, are the usual choices; NIST lists LMS and XMSS as approved.<R s="ir/8547" /> AWS’s plan starts post-quantum signing with ML-DSA keys in its KMS for exactly this kind of long-lived root of trust.<R s="aws.amazon.com" /></li>
            </ul>
            <div className="grid gap-5 !my-8">
              <Figure number={47} caption="Real screenshot, captured 8 December 2026, of Chrome’s announcement of its Merkle Tree Certificate programme, 27 February 2026. Cropped to the title and the first paragraphs.">
                <Pic file="chrome-mtc.jpg" alt="Screenshot of the Google Online Security Blog post Cultivating a robust and efficient quantum-safe HTTPS, by the Chrome Secure Web Networking Team, February 27, 2026" width={1400} height={1885} max="560px" />
              </Figure>
              <Figure number={48} caption="Real screenshot, captured 8 December 2026, of Let’s Encrypt’s post of 3 December 2026. Cropped to the article text.">
                <Pic file="letsencrypt-dec-2026.jpg" alt="Screenshot of Let's Encrypt's post Cryptographic Algorithm Plans and Recommendations, 3 December 2026" width={1400} height={884} />
              </Figure>
            </div>

            <h3>Step 7: data at rest and key management</h3>
            <p>
              Stored data is usually encrypted with AES, which survives with 256-bit keys. The risk is in how those AES keys are wrapped and shared: often with RSA. Move bulk encryption to AES-256, ask your KMS and HSM vendors when they support ML-KEM key wrapping and ML-DSA signing, and plan to re-wrap stored keys rather than re-encrypt every byte. Backups and archives that leave your building deserve special attention, because they are the easiest thing to harvest.
            </p>

            <h3>Step 8: suppliers and contracts</h3>
            <p>
              Most of your cryptography arrives inside products: databases, firewalls, phones, SaaS, payment terminals. Your migration is only as fast as your slowest supplier. CISA publishes questions to ask vendors,<R s="cisa.gov/quantum" /> and India’s roadmap makes CBOMs a procurement requirement.<R s="dst.gov.in" /> A practical list:
            </p>
            <CodeBox title="Questions for every supplier" code={VENDOR} />

            <h3>Step 9: verify, measure, repeat</h3>
            <p>
              Re-run the scan monthly and track a handful of numbers: the share of connections using hybrid key exchange, the share of systems in the CBOM, the number of classic-only exceptions and their expiry dates, and supplier commitments. Test before each change: hybrid ClientHello messages are larger (Section 7), and some old firewalls, proxies and load balancers mishandle them. Keep a quick rollback, such as Go’s <code>GODEBUG=tlsmlkem=0</code>,<R s="go1.24" /> but treat every rollback as a defect to fix, not a resting place.
            </p>
            <Callout kind="tip" title="Try this: the open-source toolbox">
              <p>Open Quantum Safe, part of the Linux Foundation’s Post-Quantum Cryptography Alliance, maintains liboqs and an OpenSSL provider for experimenting with algorithms beyond the NIST standards, such as round-3 signature candidates.<R s="openquantumsafe" /> Use it in labs and research; in production, prefer your platform’s validated implementations.</p>
            </Callout>
            <Figure number={49} caption="Real screenshot, captured 8 December 2026, of the Open Quantum Safe home page. Cropped to the introduction.">
              <Pic file="open-quantum-safe.jpg" alt="Screenshot of openquantumsafe.org: the Open Quantum Safe project, part of the Linux Foundation's Post-Quantum Cryptography Alliance, with liboqs and integrations" width={1400} height={380} />
            </Figure>

            {/* ── 9 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="pitfalls" level="Intermediate" number={9}>Pitfalls and myths</SectionHeading>
            <ul>
              <li><strong>“We’ll wait until a quantum computer exists.”</strong> Harvested data is already gone by then, and migrations take years (Section 2).</li>
              <li><strong>“Post-quantum means quantum hardware.”</strong> No. PQC is ordinary software on ordinary computers. Quantum key distribution is a different thing (Section 10).</li>
              <li><strong>“Just double the RSA key.”</strong> Shor’s algorithm scales too well for bigger RSA keys to help for long. NIST deprecates RSA of every size after 2030.<R s="ir/8547" /></li>
              <li><strong>“AES is broken too.”</strong> No. Use AES-256 for long-lived data and move on.</li>
              <li><strong>Hard-coded groups.</strong> Code or config that pins <code>X25519</code> or an old SSH key exchange silently blocks the post-quantum default. Search for it.</li>
              <li><strong>Pre-standard Kyber.</strong> Early “Kyber” builds and draft hybrids may not interoperate with final ML-KEM. Upgrade them.</li>
              <li><strong>Size surprises.</strong> Larger handshakes and certificates can break fixed buffers, UDP-based protocols, small IoT devices and middleboxes. Test.</li>
              <li><strong>Roll-your-own.</strong> Implementing ML-KEM yourself invites side-channel bugs. Use validated libraries, and look for FIPS 140-3 validation where you need it; NIST says hybrids can be validated if at least one component is approved.<R s="ir/8547" /></li>
              <li><strong>Forgetting authentication.</strong> Hybrid key exchange protects confidentiality only. Plan signatures and PKI as a separate track.</li>
              <li><strong>Treating it as a one-off.</strong> HQC, FN-DSA and new signatures are coming, and AI will keep testing every algorithm. Agility is the lasting deliverable.</li>
            </ul>

            {/* ── 10 ────────────────────────────────────────────────────────*/}
            <SectionHeading id="beyond" level="Advanced" number={10}>Beyond PQC: what comes next</SectionHeading>
            <p>
              Post-quantum cryptography is not the end of the story. Here is what is visible on the horizon, and how to think about each.
            </p>
            <Figure number={50} caption="What comes after the first wave of post-quantum migration. Our summary of the sources in this section.">
              <Beyond />
            </Figure>

            <h3>More algorithms, on different maths</h3>
            <p>
              NIST’s project page says standardisation of Falcon (to be FN-DSA), which gives much smaller lattice signatures, and of HQC is underway. HQC is a code-based KEM chosen so that a future break in lattices would not leave the world without a standard.<R s="projects/post-quantum-cryptography" /><R s="selects-hqc" /> Its extra signature round, with nine candidates announced in May 2026, aims at signatures that are short, fast or built on different assumptions.<R s="nine-candidates" /> One of them, HAWK, was withdrawn in July 2026; NIST’s note on the announcement page records it.
            </p>

            <h3>A new shape for web certificates</h3>
            <p>
              Merkle Tree Certificates are the most important change to web PKI in decades. Rather than sending a chain of large post-quantum signatures, a server sends one short proof that its certificate is in a signed batch. Chrome planned to move to a quantum-resistant root store built on them in 2027.<R s="googleblog.com/2026/02" /> For operators, the lesson is to keep certificate issuance fully automated.
            </p>

            <h3>Quantum key distribution: why governments are cautious</h3>
            <p>
              Quantum key distribution (QKD) uses physics, not maths: a key is sent as photons, and eavesdropping disturbs them. It sounds like the perfect answer, but security agencies are sceptical. The NSA does not recommend QKD or quantum cryptography for national security systems unless its limitations are overcome, among them that it provides only key establishment, needs special-purpose hardware and dedicated links, and does not authenticate the sender on its own.<R s="Quantum-Key-Distribution" /> The UK NCSC takes a similar view and prefers post-quantum cryptography.<R s="quantum-security-technologies" /> India’s roadmap sees a niche for QKD in limited high-assurance settings, combined with PQC.<R s="dst.gov.in" />
            </p>
            <Figure number={51} caption="Real screenshot, captured 8 December 2026, of the NSA’s QKD page. Cropped to the synopsis.">
              <Pic file="nsa-qkd.jpg" alt="Screenshot of the NSA page on Quantum Key Distribution: NSA does not recommend the usage of quantum key distribution and quantum cryptography for securing the transmission of data in National Security Systems unless the limitations below are overcome" width={1400} height={148} />
            </Figure>

            <h3>AI on both sides</h3>
            <p>
              The December 2026 disclosures showed AI models finding weaknesses in deployed cryptography.<R s="joint-statement-cryptography" /> The same tools will help defenders: scanning code for weak cryptography, building CBOMs, checking implementations against specifications and testing new algorithms before they are standardised. Expect shorter cycles between a new idea, an attack on it and a fix. Organisations that can rotate algorithms quickly will barely notice; the rest will face repeated emergencies.
            </p>

            <h3>Computing on encrypted data</h3>
            <p>
              The same lattice and hash mathematics underpins fully homomorphic encryption, which lets a server compute on data it cannot read, and zero-knowledge proofs, which prove a statement without revealing why it is true. Both are moving from research into products, especially for private AI and verifiable computation. A post-quantum migration done with agility puts an organisation in a good position to adopt them.
            </p>

            {/* ── 11 ────────────────────────────────────────────────────────*/}
            <SectionHeading id="plan" level="Beginner" number={11}>Your first 90 days</SectionHeading>
            <p>
              If you take one thing from this guide, make it a start date. Here is a realistic first quarter for a mid-sized organisation. Larger ones will run several of these tracks in parallel; smaller ones can do it with one engineer and good suppliers.
            </p>
            <Figure number={52} caption="A 30/60/90-day plan. General information, not advice; adjust to your sector’s rules.">
              <Plan90 />
            </Figure>
            <p>
              For individuals, the advice is simpler: keep your browser, phone and apps updated. The post-quantum upgrade arrives the way security patches always have.
            </p>

            <h3>The message</h3>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              <strong>RSA-2048 is not publicly broken, but the cost of breaking it keeps falling and AI is finding weaknesses faster, so the time to move is now: switch on hybrid ML-KEM for everything in transit, inventory every other use of cryptography, put algorithms behind configuration, and plan signatures, PKI and suppliers to meet the 2029–2035 deadlines.</strong>
            </p>

            <h3>Quick quiz</h3>
            <p>Tap a question to check your answer.</p>
            <div className="space-y-2 !mt-4">
              {[
                { q: "Which of today’s algorithms does a large quantum computer break outright?", a: "Public-key algorithms based on factoring or discrete logarithms: RSA, elliptic-curve Diffie–Hellman and ECDSA/EdDSA, and finite-field Diffie–Hellman. Symmetric algorithms such as AES only need bigger keys." },
                { q: "What do ML-KEM, ML-DSA and SLH-DSA do?", a: "ML-KEM (FIPS 203) establishes shared keys; ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) make digital signatures. The first two are lattice-based; SLH-DSA is hash-based." },
                { q: "What is X25519MLKEM768?", a: "A hybrid TLS key exchange that combines classic X25519 with ML-KEM-768, so an attacker must break both. It is defined in RFC 10024 and enabled by default in modern browsers and OpenSSL 3.5+." },
                { q: "Is RSA-2048 broken?", a: "Not publicly. No one has shown a factored RSA-2048 number. But estimates of the quantum computer needed have fallen from 20 million qubits (2019) to under 100,000 (2026), under stated assumptions." },
                { q: "When does NIST disallow RSA and elliptic-curve cryptography?", a: "NIST IR 8547 deprecates them after 2030 and disallows them after 2035. Some countries and sectors, including India’s critical infrastructure, have earlier targets." },
                { q: "What is Mosca’s inequality?", a: "If the years your data must stay secret plus the years your migration takes exceed the years until a capable attacker exists (x + y > z), you are already late." },
                { q: "What is a CBOM?", a: "A Cryptography Bill of Materials: a machine-readable list of the algorithms, keys, certificates and protocols a system uses. CycloneDX defines a format for it." },
                { q: "Why are governments cautious about quantum key distribution?", a: "The NSA and UK NCSC note it needs special hardware and links, only establishes keys, and does not authenticate on its own; they prefer post-quantum cryptography." },
              ].map((item, i) => (
                <details key={item.q} className="group rounded-[var(--radius)] border border-[var(--border)] bg-[var(--card)] px-4 py-3">
                  <summary className="cursor-pointer text-[15px] font-medium text-[var(--text-primary)] list-none flex gap-3">
                    <span className="mono text-[var(--violet-deep)]">Q{i + 1}</span>
                    <span className="flex-1">{item.q}</span>
                    <span className="text-[var(--text-tertiary)] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-2 pl-9 text-[14.5px] leading-relaxed text-[var(--text-secondary)]">{item.a}</p>
                </details>
              ))}
            </div>

            <References slug={article.slug} />

            <div className="rule-fade !my-14" />
            <p className="text-[13.5px] text-[var(--text-tertiary)]">
              NIST, the NSA, CISA, the UK NCSC, the European Commission, India’s Department of Science and Technology, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Signal, the OpenSSH, OpenSSL, Go and OpenJDK projects, Let’s Encrypt, Open Quantum Safe, CycloneDX, Wikipedia, arXiv, Physics World and the people named are independent of MSRX, and this article is not affiliated with or endorsed by any of them. Facts were checked on 8 December 2026 against the sources listed above. Screenshots are real captures from that date, cropped to leave out advertising, cookie notices, newsletter and donation prompts and site navigation. Lab output is pasted from runs on the same date; configuration marked “not run in our lab” follows the projects’ documentation and should be tested before use.
            </p>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6">
              <ArticleToc items={TOC} />
            </div>
          </aside>
        </div>
      </div>

      <section className="border-t border-[var(--border)] bg-[var(--paper-tint)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 grid sm:grid-cols-2 gap-4">
          <Link href={`/${previous.slug}`} className="card-hover rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5">
            <p className="flex items-center gap-1.5 eyebrow text-[var(--text-tertiary)] mb-2">
              <ArrowLeft size={13} aria-hidden="true" /> Previous article
            </p>
            <p className="display-sm text-[18px] text-[var(--text-primary)]">{previous.title}</p>
          </Link>
          <Link href={`/${next.slug}`} className="card-hover rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5 sm:text-right">
            <p className="flex sm:justify-end items-center gap-1.5 eyebrow text-[var(--text-tertiary)] mb-2">
              Next article <ArrowRight size={13} aria-hidden="true" />
            </p>
            <p className="display-sm text-[18px] text-[var(--text-primary)]">{next.title}</p>
          </Link>
        </div>
      </section>
    </>
  );
}
