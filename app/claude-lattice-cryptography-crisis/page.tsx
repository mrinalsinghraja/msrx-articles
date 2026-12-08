import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Clock } from "lucide-react";
import { getArticle, formatArticleDate, type Article } from "@/lib/articles";
import { abs, AUTHOR, breadcrumbJsonLd, JsonLd, MAIN_SITE, metaDescription, ORG_ID, SITE_NAME } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Callout, Figure, LevelTag, SectionHeading } from "@/components/articles/ArticleParts";
import { ArticleToc, ReadingProgress } from "@/components/articles/ReadingAids";
import { Cite, References } from "@/components/articles/References";
import { citationJsonLd } from "@/lib/references";
import { ClaimCheck, FormalStats, FourPapers, KnownUnknown, LatticeDiagram, NistTimeline, Params, Pattern, Pic, Plan, Recs, Scoreboard, Timeline, TwoCurrencies } from "@/components/figures/lattice-crisis";

const article = getArticle("claude-lattice-cryptography-crisis") as Article;
const previous = getArticle("microsoft-365-24-hour-blackout") as Article;
const next = getArticle("big-tech-post-quantum-call") as Article;
const path = `/${article.slug}`;
const S = article.slug;

/** Exact URLs, so every citation matches one reference. */
const U = {
  cirg: "https://cirg.org/statements/1/",
  tnw: "https://thenextweb.com/news/anthropic-claude-theoretical-attack-post-quantum-encryption",
  dec: "https://the-decoder.com/anthropic-reportedly-used-claude-to-find-a-potential-flaw-in-encryption-meant-to-withstand-future-quantum-computers/",
  aar: "https://scottaaronson.blog/?p=10387",
  gid: "https://arxiv.org/abs/2505.15917",
  nist: "https://csrc.nist.gov/pubs/ir/8547/final",
  fips: "https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf",
  gh: "https://github.com/anthropics/formal-math/tree/main/lattices",
  feb: "https://www.anthropic.com/research/zero-days",
  jul: "https://www.anthropic.com/research/discovering-cryptographic-weaknesses",
};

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
  { name: "The encryption scare", path },
];

const TOC = [
  { id: "day", label: "The week on one page" },
  { id: "rumour", label: "Was RSA-2048 cracked?" },
  { id: "survive", label: "What encryption has to survive" },
  { id: "lattice", label: "Lattices, without the fear" },
  { id: "found", label: "What Anthropic actually published" },
  { id: "galactic", label: "Why it is called galactic" },
  { id: "advice", label: "What the reviewers recommend" },
  { id: "pattern", label: "A pattern: AI as a stress-tester" },
  { id: "hope", label: "Is this hope? Checking the claims" },
  { id: "plan", label: "What to do with this" },
  { id: "references", label: "References" },
];

export default function EncryptionScare() {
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
            { "@type": "Thing", name: "Lattice-based cryptography" },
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
            {article.series} · Article 26
          </p>
          <h1 className="display text-[clamp(30px,5.2vw,52px)] max-w-4xl mb-5" style={{ color: "var(--stage-text-primary)" }}>
            The <span className="msrx-gradient-text">Encryption Scare</span>: What Claude’s Lattice Papers Really Show, and What They Do Not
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
              This was written on Tuesday 1 December 2026, a day after the papers appeared, so the expert response is still forming. Two ideas are circulating: that RSA-2048 was cracked, and that Claude will bring encryption quantum computers cannot crack. I checked both against the primary sources: Anthropic’s public papers, the independent review group’s assessment and NIST’s documents.
              Neither idea is supported, and Sections 2 and 9 say why. What the sources do show is smaller and more interesting. I read the abstract and overview of the main paper but not its proofs, and I cannot verify them.
              This article was drafted with the help of Claude, which Anthropic makes, so I took each claim from the papers and from the outside reviewers, not from Anthropic’s framing alone. Nothing here is advice.
              Green sections need no background. Amber ones add some technical detail. Red ones weigh claims that disagree.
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
            <SectionHeading id="day" level="Beginner" number={1}>The week on one page</SectionHeading>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              On Monday 30 November 2026 Anthropic released four research papers on lattice cryptography, the mathematics behind some of the newest encryption standards. The results came from an unreleased internal Claude model, according to the company.<Cite slug={S} src={U.tnw} /> Anthropic says they have no practical consequence for today’s security systems.<Cite slug={S} src={U.tnw} /> The independent Cryptography Incident Review Group (CIRG) saw the work two weeks earlier and published its own assessment the same day.<Cite slug={S} src={U.cirg} />
            </p>
            <p>
              The headline result is a quantum algorithm that attacks certain structured-lattice problems faster, in theory, than any known method.<Cite slug={S} src={U.tnw} /> CIRG says that when applied to the NIST standards ML-KEM and ML-DSA, it needs far more computation than the best earlier attacks, which were already out of practical reach, and that its scale is “galactic”.<Cite slug={S} src={U.cirg} /> It also needs a large-scale quantum computer.<Cite slug={S} src={U.cirg} /> No improvement in classical attacks was reported.<Cite slug={S} src={U.cirg} />
            </p>
            <Figure number={1} caption="Real screenshot, captured 1 December 2026, of the opening of the Cryptography Incident Review Group’s ‘Initial Assessment of Anthropic’s Findings on Lattice Cryptography’, dated 30 November 2026. Cropped to the article text; the page has no ads.">
              <Pic file="cirg-assessment.jpg" alt="Screenshot of the Cryptography Incident Review Group statement, dated 30 November 2026, explaining that Anthropic shared lattice results on 16 November, distinguishing structured and unstructured lattices, and describing the new quantum attack on NIST structured-lattice standards as galactic" width={700} height={1250} max="30rem" />
            </Figure>
            <p>
              The week before was noisy. Computer scientist Scott Aaronson wrote on 27 November that he had specific information the labs would soon release a major breakthrough in theoretical cryptanalysis that would not endanger deployed systems, and that beyond that he had only rumours.<Cite slug={S} src={U.aar} /> By 29 and 30 November The Decoder was reporting a forthcoming CIRG statement and a researcher who had seen a copy saying it did not affect RSA.<Cite slug={S} src={U.dec} />
            </p>
            <Figure number={2} caption="The week, in order. Dates are from the sources named in the figure.">
              <Timeline />
            </Figure>
            <Callout kind="eli5">
              <p>Imagine a lock manufacturer’s own safety lab finds that, in principle, a lock design could be picked using a machine the size of a galaxy. That is worth telling every lock maker about, so they can design better locks. It is not a reason to say your front door is open tonight.</p>
            </Callout>

            {/* ── 2 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="rumour" level="Beginner" number={2}>Was RSA-2048 cracked? What the sources say</SectionHeading>
            <p>
              No source I opened says so. Much of the week’s rumour focused on RSA-2048, an older algorithm that has long protected email and banking, but The Next Web reports that none of the four papers concerns RSA and that the new work touches only lattice-based schemes.<Cite slug={S} src={U.tnw} /> A researcher who had received a copy told The Decoder the finding does not affect RSA.<Cite slug={S} src={U.dec} /> Aaronson, for his part, said that beyond the theoretical breakthrough he had heard endless rumours but had no specific, actionable information.<Cite slug={S} src={U.aar} />
            </p>
            <Figure number={3} caption="Real screenshot, captured 1 December 2026, of Scott Aaronson’s ‘Every call’ post on Shtetl-Optimized, dated 27 November 2026. Cropped to the blog’s masthead and the first part of the post; the page shows no ads.">
              <Pic file="aaronson-every-call.jpg" alt="Screenshot of Scott Aaronson's blog post Every call, a comic phone conversation in which he says the labs will soon release a major theoretical cryptanalysis breakthrough that will not lead to imminent danger for deployed cryptosystems" width={760} height={905} max="34rem" />
            </Figure>
            <p>
              A quiet fact is worth knowing. Even before this week, quantum computers were expected to threaten RSA far more than lattice schemes, and the best public estimate for RSA keeps falling. In May 2025 Craig Gidney estimated that a 2048-bit RSA number could be factored in less than a week by a quantum computer with fewer than a million noisy qubits, down from his 2019 co-published estimate of 20 million, under stated assumptions such as a 0.1% gate error rate.<Cite slug={S} src={U.gid} /> That is a paper design, not a machine that exists. CIRG makes the same comparison in its own words: delaying the move to post-quantum encryption would keep us relying on systems that can be broken with far fewer quantum resources than this new attack needs.<Cite slug={S} src={U.cirg} />
            </p>
            <Figure number={4} caption="Real screenshot, captured 1 December 2026, of the arXiv abstract for Craig Gidney’s ‘How to factor 2048 bit RSA integers with less than a million noisy qubits’ (submitted 21 May 2025). Cropped below arXiv’s site banner, which carries a donation appeal, and without the page’s side panel.">
              <Pic file="gidney-arxiv-abstract.jpg" alt="Screenshot of the arXiv abstract page for Craig Gidney's paper on factoring 2048 bit RSA integers with less than a million noisy qubits, submitted 21 May 2025" width={840} height={442} max="40rem" />
            </Figure>
            <Callout kind="deep">
              <p>I cannot prove a negative. “No source shows RSA-2048 broken” is not the same as “nobody has broken it”, and Aaronson himself says rumours of more far-reaching results exist and that he takes such rumours seriously.<Cite slug={S} src={U.aar} /> What I can say is that the papers released on 30 November do not claim it, and that an RSA break by a secret method would not be visible to me or to anyone outside the group that held it.</p>
            </Callout>

            {/* ── 3 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="survive" level="Beginner" number={3}>What encryption has to survive</SectionHeading>
            <p>
              Public-key cryptography does two jobs. Key establishment lets two parties who have never met agree a shared secret over an open channel; NIST describes a key-encapsulation mechanism, or KEM, as exactly that kind of scheme.<Cite slug={S} src={U.nist} /> Digital signatures let one party prove who wrote something. Today’s versions of both rest on RSA, Diffie-Hellman and elliptic curves, and NIST says the key-establishment algorithms among them are vulnerable to Shor’s algorithm on a cryptanalytically relevant quantum computer.<Cite slug={S} src={U.nist} />
            </p>
            <p>
              NIST’s answer is a small set of replacements. FIPS 203 defines ML-KEM for key establishment, FIPS 204 defines the signature scheme ML-DSA, and FIPS 205 defines SLH-DSA, a stateless hash-based signature scheme.<Cite slug={S} src={U.nist} /> ML-KEM and ML-DSA are built on module lattices, and CIRG names them as the NIST standards the new attack is measured against.<Cite slug={S} src={U.cirg} /> NIST has also selected a different design, HQC, as an alternative to ML-KEM, and a standard for it is under development.<Cite slug={S} src={U.nist} />
            </p>
            <Figure number={5} caption="Who is exposed to what, as reported. Statuses are named in each row.">
              <Scoreboard />
            </Figure>
            <Callout kind="eli5">
              <p>Think of a bank vault with two doors. Today’s vault has a door that a very large future machine could, in theory, walk straight through. The replacement vault has a different door, made of a different material. This week someone found that the new material can, in theory, be dissolved by a machine so large it cannot be built. You still want the new door, and you want the architects to keep looking for better materials.</p>
            </Callout>

            {/* ── 4 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="lattice" level="Intermediate" number={4}>Lattices, without the fear</SectionHeading>
            <p>
              Picture an endless grid of dots, a bit skewed, like a tiled floor viewed at an angle. That is a lattice. A basic question about it is: starting from the origin, what is the shortest arrow to another dot? In two dimensions you can see it. In hundreds of dimensions it becomes very hard, and lattice cryptography leans on that difficulty. The picture is our description; CIRG calls lattice cryptography a leading category of post-quantum cryptography.<Cite slug={S} src={U.cirg} />
            </p>
            <Figure number={6} caption="A lattice in two dimensions, and the two flavours that matter this week.">
              <LatticeDiagram />
            </Figure>
            <p>
              CIRG draws the line that matters. Structured lattices, in particular module lattices, form the basis of several NIST standards, and unstructured lattices underpin other schemes that are less efficient but may offer fewer avenues for attack.<Cite slug={S} src={U.cirg} /> The structure is a trade. It makes keys small and arithmetic quick, and it is also an extra pattern an attacker may be able to use.
            </p>
            <p>
              The ML-KEM numbers show how the structure is used. FIPS 203 defines three parameter sets that all use a degree parameter n = 256 and a modulus of 3329. They differ only in the rank k, which is 2, 3 or 4, and the public key grows from 800 to 1,568 bytes.<Cite slug={S} src={U.fips} />
            </p>
            <Figure number={7} caption="The three ML-KEM parameter sets.">
              <Params />
            </Figure>
            <Callout kind="deep">
              <p>This detail turns out to be central. CIRG explains that the new attack’s gain is asymptotic and applies as the degree n of each structured component grows, whereas ML-KEM and ML-DSA reach higher security by adding components (a larger k) while holding n at 256.<Cite slug={S} src={U.cirg} /> In plain terms: the attack says that if these designs were scaled up in one particular way, their quantum security would grow more slowly than we thought. It does not say that the designs as standardised are weak.<Cite slug={S} src={U.cirg} /></p>
            </Callout>
            <Figure number={8} caption="Real render, made 1 December 2026, of page 1 of the main paper, ‘Galactic quasi-polynomial quantum algorithms for integral and module lattices’ (Anthropic, November 2026), downloaded from Anthropic’s public repository. The abstract itself says the algorithms are not practical for the ML-KEM and ML-DSA parameter sets.">
              <Pic file="paper1-abstract.jpg" alt="First page of the paper Galactic quasi-polynomial quantum algorithms for integral and module lattices by Anthropic, November 2026, with an abstract stating the algorithms are galactic and not practical for the parameter sets of ML-KEM and ML-DSA" width={620} height={480} max="36rem" />
            </Figure>

            {/* ── 5 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="found" level="Advanced" number={5}>What Anthropic actually published</SectionHeading>
            <p>
              The papers sit in a public GitHub repository with a Lean 4 formalisation, and the README says the results were discovered by an internal research Claude model and that the formalisation was written by AI models.<Cite slug={S} src={U.gh} /> There are four papers. The main one is titled “Galactic quasi-polynomial quantum algorithms for integral and module lattices”. Its abstract says the algorithms are quasi-polynomial-time quantum algorithms for several lattice problems; that for module lattices of polylogarithmic rank over power-of-two cyclotomic rings they approximate three standard lattice problems within a factor linear in the dimension; that they solve random instances of search Module-LWE with short secrets and errors for suitable moduli; and that the algorithms are not practical for the ML-KEM and ML-DSA parameter sets.<Cite slug={S} src={U.gh} />
            </p>
            <Figure number={9} caption="The four papers and the size of their formalisation. Titles and counts are from the repository README.">
              <FourPapers />
            </Figure>
            <p>
              CIRG gives the running time in one line: for module lattices of rank k over power-of-two cyclotomic rings of degree n, the time is n raised to poly(k)·log n, which is n to the O(log n) for fixed rank, ignoring polynomial factors in the input length.<Cite slug={S} src={U.cirg} /> That is quasi-polynomial: much faster than exponential in n, slower than polynomial. The hidden constants and the poly(k) factor are what make the real cost enormous.
            </p>
            <Callout kind="deep">
              <p>The README shows the Module-LWE statement in Lean. It asserts that one quantum program solves search Module-LWE for every fixed rank, all large degrees and moduli above a polynomial bound, for almost all matrices, in 2^(c·rank^8·(log n)^2) steps, where c is a constant.<Cite slug={S} src={U.gh} /> The steps are counted on a quantum machine model the authors define in about 1,000 lines of Lean.<Cite slug={S} src={U.gh} /> The README also warns that some printed bounds differ from the Lean ones by logarithmic factors, and lists differences in a departures file.<Cite slug={S} src={U.gh} /></p>
            </Callout>
            <Figure number={10} caption="Real screenshot, captured 1 December 2026, of the README for the ‘lattices’ folder of Anthropic’s public ‘formal-math’ repository on GitHub. Cropped to the README, so GitHub’s navigation and sign-in buttons are left out.">
              <Pic file="github-lattices-readme.jpg" alt="Screenshot of the GitHub README titled Four papers on lattices: a Lean 4 formalization, with a table of four papers and a table of what is formalized, noting results were discovered by an internal research Claude model" width={847} height={1215} max="38rem" />
            </Figure>
            <p>
              The other three papers go the other way. CIRG says Anthropic found no improvement in classical attacks on any mainstream lattice cryptosystem, structured or unstructured, and no quantum improvement against the unstructured ones; it says other findings in the report strengthen the theoretical foundation for unstructured lattices, which it views as meaningful evidence for their post-quantum security.<Cite slug={S} src={U.cirg} /> The Next Web adds that Anthropic itself says the work lowers its long-term confidence in structured lattices.<Cite slug={S} src={U.tnw} />
            </p>
            <Figure number={11} caption="The formalisation in numbers, from the repository README.">
              <FormalStats />
            </Figure>
            <p>
              A machine-checked proof is a strong thing, but the README is honest about its limits: the checker verifies that proofs match the Lean statements, and whether those statements say what the papers say is for the reader to judge.<Cite slug={S} src={U.gh} /> That is why the human review by CIRG matters, and why this article does not claim the results are proven correct.
            </p>

            {/* ── 6 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="galactic" level="Advanced" number={6}>Why it is called galactic</SectionHeading>
            <p>
              In computer science a “galactic” algorithm is one that is correct in theory but so expensive that it never pays off in practice. CIRG says the attack’s cost for the smallest standard parameter sets is beyond even 2^1000 quantum operations, under assumptions favourable to the attacker, and that it used AI models to help optimise the attack and estimate that cost.<Cite slug={S} src={U.cirg} /> University of Michigan cryptographer Chris Peikert told Al Jazeera that exploiting the result would take a “perfectly efficient” quantum computer roughly the size of a galaxy, as The Next Web reports.<Cite slug={S} src={U.tnw} />
            </p>
            <Figure number={12} caption="Two different currencies: a machine design versus an operation count.">
              <TwoCurrencies />
            </Figure>
            <p>
              Do not read “galactic” as “forever safe”. CIRG says it is reasonable to expect the attack to be improved soon, and that the key question is whether improvements will cut the real cost of breaking the NIST standards or other practical structured-lattice systems.<Cite slug={S} src={U.cirg} /> Anthropic’s own wording, as The Next Web quotes it, is that the work is a limited signal that structured-lattice weaknesses could emerge in the future.<Cite slug={S} src={U.tnw} /> CIRG also notes a separate thread: recent classical, slightly subexponential attacks on structured lattices that build on OpenAI’s refutation of the Exponential Time Hypothesis.<Cite slug={S} src={U.cirg} /> I did not open that work, so I cannot say how strong it is.
            </p>
            <Figure number={13} caption="Photo, not a screenshot. A superconducting quantum computer built by IQM in Espoo, Finland, photographed in 2020 by Ragsxl. Licensed CC BY-SA 4.0, via Wikimedia Commons; resized. It is shown only to illustrate what such a machine looks like, not any machine named in this article.">
              <Pic file="iqm-quantum-computer.jpg" alt="Photograph of a gold-coloured, chandelier-like superconducting quantum computer hanging in a dark room, with layered plates and many fine wires descending from it" width={900} height={1350} max="26rem" />
            </Figure>
            <Figure number={14} caption="Photo, not a screenshot. A frame from a Google video of the Sycamore quantum processor chip, published in 2019. Licensed CC BY 3.0 by Google, via Wikimedia Commons; resized. It shows the scale of the chip itself, not of a machine able to run the attack described here.">
              <Pic file="sycamore-chip.jpg" alt="Close-up photograph of a small square quantum processor chip mounted on a larger reflective carrier with fine radiating lines" width={1200} height={675} max="38rem" />
            </Figure>

            {/* ── 7 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="advice" level="Intermediate" number={7}>What the reviewers recommend</SectionHeading>
            <p>
              The most useful part of CIRG’s assessment is its advice. It recommends continuing the transition to post-quantum cryptography, because the reported attack falls far short of compromising the current standards and delay would prolong reliance on systems that need far fewer quantum resources to break.<Cite slug={S} src={U.cirg} /> It recommends choosing the highest security level each application supports, using hybrids of schemes with different mathematical foundations, and designing agile systems so a scheme can be replaced quickly.<Cite slug={S} src={U.cirg} /> It also asks NIST and others to prioritise standardising more public-key designs, even at some cost in efficiency, and urges AI labs to share what they tried, what resisted and how much effort they spent.<Cite slug={S} src={U.cirg} />
            </p>
            <Figure number={15} caption="CIRG’s recommendations, paraphrased.">
              <Recs />
            </Figure>
            <p>
              Daniele Micciancio of UC San Diego told Al Jazeera that the result is a significant scientific discovery but no imminent threat, and that the biggest mistake would be slowing the move to post-quantum encryption, since older systems like RSA are easier for future quantum machines to break, according to The Next Web.<Cite slug={S} src={U.tnw} />
            </p>
            <p>
              The clock itself comes from NIST. Its final transition report, IR 8547, published on 27 October 2026, says NIST will deprecate quantum-vulnerable public-key cryptography after 2030 and disallow its use under NIST standards and guidelines after 2035.<Cite slug={S} src={U.nist} /> Under Executive Order 14412 and OMB memo M-26-15, federal high-value and high-impact systems must adopt post-quantum key establishment by 31 December 2030 and post-quantum signatures by 31 December 2031.<Cite slug={S} src={U.nist} /> NIST adds that systems protecting data with long-term confidentiality needs warrant the earliest transitions.<Cite slug={S} src={U.nist} />
            </p>
            <Figure number={16} caption="The NIST clock for moving off quantum-vulnerable public-key cryptography.">
              <NistTimeline />
            </Figure>
            <Figure number={17} caption="Real screenshot, captured 1 December 2026, of the NIST Computer Security Resource Center page for NIST IR 8547, ‘Transition to Post-Quantum Cryptography Standards’. Cropped to the publication details, so the page footer and its subscribe button are left out.">
              <Pic file="nist-ir-8547.jpg" alt="Screenshot of the NIST CSRC page for NIST IR 8547, Transition to Post-Quantum Cryptography Standards, with its abstract, authors, publication date of October 2026 and document history showing a draft on 12 November 2024 and the final on 27 October 2026" width={1100} height={692} />
            </Figure>

            {/* ── 8 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="pattern" level="Intermediate" number={8}>A pattern: AI as a stress-tester</SectionHeading>
            <p>
              This week was not a one-off. On 5 February 2026 Anthropic reported that Claude Opus 4.6 had found and validated more than 500 high-severity vulnerabilities in open-source software, some undetected for decades, without custom tooling.<Cite slug={S} src={U.feb} /> The post says the model reads and reasons about code the way a human researcher would, for example by looking at past fixes to find similar bugs that were never addressed, rather than only throwing random inputs at it as a fuzzer does.<Cite slug={S} src={U.feb} /> The work focused on memory-corruption bugs because they can be validated with relative ease.<Cite slug={S} src={U.feb} />
            </p>
            <Figure number={18} caption="Real screenshot, captured 1 December 2026, of Anthropic’s 5 February 2026 post ‘Evaluating and mitigating the growing risk of LLM-discovered 0-days’. Cropped to the opening text, so the site’s menu and cookie notice are left out.">
              <Pic file="anthropic-zero-days.jpg" alt="Screenshot of the opening of Anthropic's post on LLM-discovered zero-days, describing Claude Opus 4.6 finding high-severity vulnerabilities in well-tested code, some undetected for decades" width={780} height={562} max="36rem" />
            </Figure>
            <p>
              On 28 July Anthropic moved from bugs in code to flaws in the mathematics. Using Claude Mythos Preview, researchers developed an attack that cut the expected cost of recovering a key for the small HAWK-256 signature size from 2^64 to 2^38 and, in effect, halved the key strength; HAWK is a third-round candidate in NIST’s call for additional signatures and is not deployed.<Cite slug={S} src={U.jul} /> They also improved attacks on a 7-round version of AES-128 by 200 to 800 times, though the full 10-round cipher is not broken.<Cite slug={S} src={U.jul} /> The post says the discovery work took about 60 hours for HAWK, cost roughly $100,000 in API fees per result, and has no practical impact on today’s computer systems.<Cite slug={S} src={U.jul} />
            </p>
            <Figure number={19} caption="Real screenshot, captured 1 December 2026, of the summary of Anthropic’s 28 July 2026 post ‘Discovering cryptographic weaknesses with Claude’. Cropped to the summary block, because the page’s opening artwork and a cookie notice are not content.">
              <Pic file="anthropic-crypto-weaknesses.jpg" alt="Screenshot of the Summary section of Anthropic's post, stating that researchers using Claude Mythos Preview found improved attacks on HAWK and round-reduced AES that do not currently affect any production systems" width={780} height={265} max="38rem" />
            </Figure>
            <Figure number={20} caption="Three Anthropic results in 2026, in order of date.">
              <Pattern />
            </Figure>
            <p>
              Two points from that July post matter for this week. First, it separates two kinds of weakness: earlier Mythos Preview findings in cryptographic libraries were implementation errors, while the new ones are flaws in the algorithms themselves.<Cite slug={S} src={U.jul} /> Second, it argues that late discoveries are normal in standardisation: during NIST’s selection of ML-KEM and ML-DSA several competing proposals were shown to be insecure, and one, SIKE, was broken in an hour on a laptop.<Cite slug={S} src={U.jul} /> It calls this “cryptography research working as intended”, and says it shared the HAWK attack with its authors in June before public release.<Cite slug={S} src={U.jul} />
            </p>
            <Callout kind="eli5">
              <p>Every bridge is load-tested before cars drive on it. If a test finds a weak joint, that is good news for drivers, even though “bridge shows weakness” sounds alarming in a headline. AI is now a very fast, very patient tester of the bridges we use for data.</p>
            </Callout>

            {/* ── 9 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="hope" level="Advanced" number={9}>Is this hope? Checking the claims</SectionHeading>
            <p>
              Some of the commentary frames Claude as a saviour: it cracks the old, and an upcoming Claude will bring encryption that even quantum computers cannot crack. The first part is partly right, because Claude did find something real. For the second part I could not find any source.
            </p>
            <p>
              Here is the case that this is hopeful. The work was shared with outside cryptographers on 16 November and published with a public formal proof, not sprung on the world.<Cite slug={S} src={U.cirg} /><Cite slug={S} src={U.gh} /> Three of the four papers support the case for unstructured lattices, which CIRG views as meaningful evidence for their security.<Cite slug={S} src={U.tnw} /><Cite slug={S} src={U.cirg} /> And an AI lab did the stress-testing before an attacker could, which is the defensive use the February post argues for.<Cite slug={S} src={U.feb} />
            </p>
            <p>
              Here is the case for caution. Anthropic calls the structured-lattice finding a limited signal, and CIRG expects the attack to be improved.<Cite slug={S} src={U.tnw} /><Cite slug={S} src={U.cirg} /> No scheme is proven safe against quantum computers. Aaronson notes that P ≠ NP is necessary for secure cryptography built on hard problems but not sufficient, which is a reminder that “proven unbreakable” is not on offer.<Cite slug={S} src={U.aar} /> As for an upcoming Claude encryption: the papers analyse existing schemes, and the July post only says Anthropic hopes AI will help design stronger schemes in the future.<Cite slug={S} src={U.jul} /> That is a hope, not a product.
            </p>
            <Figure number={21} caption="The claims in circulation, checked against the sources.">
              <ClaimCheck />
            </Figure>
            <Figure number={22} caption="What the sources support, and what they leave open.">
              <KnownUnknown />
            </Figure>
            <p>
              The honest summary is that the sources support a modest, real kind of hope: AI can find mathematical weaknesses early and in public, and the reviewers who saw this one still advise moving forward with post-quantum cryptography while staying flexible. Whether that adds up to quantum-proof encryption is not something any source I opened claims.
            </p>

            {/* ── 10 ────────────────────────────────────────────────────────*/}
            <SectionHeading id="plan" level="Beginner" number={10}>What to do with this</SectionHeading>
            <p>
              Before the practical steps, here is what would change this picture, so you know what to watch. The first is improvement of the attack itself: CIRG says the key question is whether improvements will actually lower the cost of breaking the NIST standards, and it expects some.<Cite slug={S} src={U.cirg} /> The second is independent checking: the main paper runs to 283 pages and is accompanied by a machine-checked formalisation, but I could not verify either, so an error found later would also change the story (our reading). The third is a wider menu of standards: NIST has chosen HQC as an alternative key-establishment design and says a standard for it is under development,<Cite slug={S} src={U.nist} /> and CIRG asks for still more diverse designs.<Cite slug={S} src={U.cirg} />
            </p>
            <p>
              The fourth is more results from AI labs. CIRG urges labs to share their findings, including what they tried and what resisted attack,<Cite slug={S} src={U.cirg} /> and Aaronson says he has heard rumours of more.<Cite slug={S} src={U.aar} /> Rumours are not evidence. A useful rule is to wait for a primary source, such as a paper, a standards-body notice or a named reviewer, before changing anything.
            </p>
            <Figure number={23} caption="A practical path, by who you are. General information, not advice.">
              <Plan />
            </Figure>
            <p>
              For another example of reading a fast-moving story against its sources, see the previous article in this series, <Link href={`/${previous.slug}`}>{previous.title}</Link>. The habit is the same: ask who said it, what it counts, and when.
            </p>

            <h3>The message</h3>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              <strong>Claude did not crack RSA and did not break post-quantum encryption: it found a theoretical quantum attack on structured lattices that reviewers call galactic, which is a reason to keep migrating and stay flexible, not to panic or to stop.</strong>
            </p>

            <h3>Quick quiz</h3>
            <p>Tap a question to check your answer.</p>
            <div className="space-y-2 !mt-4">
              {[
                { q: "Did Anthropic’s papers crack RSA-2048?", a: "No. The Next Web reports that none of the four papers concerns RSA; they cover lattice-based schemes only." },
                { q: "Which NIST standards does the main attack target in theory?", a: "The module-lattice standards ML-KEM and ML-DSA. SLH-DSA is hash-based, so these papers do not target it (our reading)." },
                { q: "Why do reviewers call the attack “galactic”?", a: "Its cost is vastly above earlier attacks that were already out of practical reach, and it needs large-scale quantum computation. CIRG says even 2^1000 quantum operations would be far below it for the smallest parameter sets." },
                { q: "What does CIRG recommend?", a: "Keep migrating to post-quantum cryptography, choose the highest security level, use hybrids, keep systems agile, and standardise more diverse designs." },
                { q: "What do NIST’s final dates say about RSA-style public-key cryptography?", a: "NIST will deprecate quantum-vulnerable public-key cryptography after 2030 and disallow it after 2035." },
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
              Anthropic, Claude, NIST, OpenAI, Google, IQM, IBM, GitHub, X, Wikimedia and the publications and people named are independent of MSRX, and this article is not affiliated with or endorsed by any of them. Facts were checked on 1 December 2026 against the sources listed above. Screenshots are real captures from that date, cropped to leave out advertising, cookie notices, donation appeals and promotions. The two photographs are openly licensed images credited in their captions.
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
