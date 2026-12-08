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
import { Clocks, Harvest, KnownUnknown, Pic, Plan, Signers, SixActions, Swap, ThreeDocs, TwoJobs, Week } from "@/components/figures/pqc-call";

const article = getArticle("big-tech-post-quantum-call") as Article;
const previous = getArticle("claude-lattice-cryptography-crisis") as Article;
const next = getArticle("post-quantum-cryptography-cookbook") as Article;
const path = `/${article.slug}`;
const S = article.slug;

/** Exact URLs, so every citation matches one reference. */
const U = {
  anth: "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography",
  nsa: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/",
  cisa: "https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities",
  aj: "https://www.aljazeera.com/economy/2026/12/3/tech-giants-urge-shift-to-post-quantum-encryption-after-us-govt-warning",
  ao: "https://www.anthropic.com/news/joint-statement-cryptography",
  cfx: "https://x.com/Cloudflare/status/2128329287031800088",
  wb: "https://web.archive.org/web/20261203032024/https://www.anthropic.com/news/joint-statement-post-quantum-cryptography",
  gw: "https://fortune.com/2026/12/04/ai-quantum-computing-cryptography-goldwasser-anthropic-lattice/",
  csa: "https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF",
  cf: "https://blog.cloudflare.com/project-quantum-leap/",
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
  { name: "The post-quantum call", path },
];

const TOC = [
  { id: "week", label: "What happened, on one page" },
  { id: "government", label: "The government’s own words" },
  { id: "signers", label: "One sentence, changing names" },
  { id: "found", label: "What the AI labs say they found" },
  { id: "harvest", label: "Why ‘later’ is already now" },
  { id: "algorithms", label: "What actually gets replaced" },
  { id: "actions", label: "NSA’s six immediate actions" },
  { id: "clocks", label: "The companies’ new clocks" },
  { id: "reaction", label: "How experts read it" },
  { id: "plan", label: "What to do with this" },
  { id: "references", label: "References" },
];

export default function PostQuantumCall() {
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
            { "@type": "Thing", name: "National Security Agency" },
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
            {article.series} · Article 27
          </p>
          <h1 className="display text-[clamp(30px,5.2vw,52px)] max-w-4xl mb-5" style={{ color: "var(--stage-text-primary)" }}>
            The <span className="msrx-gradient-text">Post-Quantum Call</span>: Why the NSA and Big Tech Say “Move Now”, and What the AI Labs Found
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
              This was written on Tuesday 8 December 2026, six days after the US government’s warning. It is built from the documents themselves: the NSA’s press release and seven-page advisory, the joint statement from NSA, CISA and the Office of the National Cyber Director, the companies’ statement in its several versions, Anthropic and OpenAI’s follow-up, and Cloudflare’s new timeline.
              The most important fact is also the simplest: nobody has said publicly which cryptography is affected. Wherever this article guesses, it says “our reading”.
              It was drafted with the help of Claude, which Anthropic makes, and Anthropic is one of the companies in the story, so every claim about Anthropic comes from a dated document, not from Anthropic’s framing alone. Nothing here is advice.
              Green sections need no background. Amber ones add technical detail. Red ones weigh claims and reactions.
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
            <SectionHeading id="week" level="Beginner" number={1}>What happened, on one page</SectionHeading>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              Late on Wednesday 2 December 2026, US time, some of the largest technology companies in the world published the same one-paragraph statement. They “strongly support” US government guidance urging organisations to move to the post-quantum cryptography standards of the National Institute of Standards and Technology (NIST), and to “accelerate the migration as soon as possible”.<Cite slug={S} src={U.anth} />
            </p>
            <p>
              Companies that compete fiercely, among them Amazon, Apple, Google, Microsoft, OpenAI and Anthropic, rarely speak with one voice. Al Jazeera called it an unusual joint statement and said it came after the National Security Agency (NSA) called on operators of government networks to “immediately” speed up adoption of post-quantum encryption.<Cite slug={S} src={U.aj} /> Earlier that day the NSA had said that frontier AI companies had “responsibly” disclosed “recent discoveries that impact the security of some cryptographic systems currently in use”.<Cite slug={S} src={U.nsa} />
            </p>
            <Figure number={1} caption="Real screenshot, captured 8 December 2026, of Anthropic’s post on X sharing the joint statement. X shows the time in the viewer’s zone: 8:48 AM IST on 3 December is 10:18 PM on 2 December in Washington (our conversion). Cropped to the post; the page’s sidebars, trends and replies are left out. The post showed 50.7 million views when captured.">
              <Pic file="anthropic-x-post.jpg" alt="Screenshot of Anthropic's X post: Joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle on transition to post-quantum cryptography, posted 8:48 AM on 3 December 2026 India time" width={467} height={532} max="26rem" />
            </Figure>
            <p>
              Three days later Anthropic and OpenAI explained a little more. While testing unreleased models, their researchers had separately found weaknesses “in the underlying mathematics” of some of the cryptography that protects the internet. They reported them to the US government and say the findings do not affect NIST’s post-quantum standards and are not an immediate threat to the public.<Cite slug={S} src={U.ao} />
            </p>
            <Figure number={2} caption="The week, in order. Dates are from the sources named in the figure.">
              <Week />
            </Figure>
            <p>
              The story follows straight on from the previous article in this series, <Link href={`/${previous.slug}`}>{previous.title}</Link>, about Anthropic’s 30 November lattice papers. It is tempting to join the two. The labs say they are unrelated,<Cite slug={S} src={U.ao} /> and this article explains what that means.
            </p>
            <Callout kind="eli5">
              <p>Imagine the companies that make most of the world’s door locks, plus the government’s own lock experts, all saying on the same evening: “Please switch to the new locks, and do it sooner than planned.” They will not say what they found in the old locks. They do say nobody is walking through your door tonight. That is roughly this week.</p>
            </Callout>

            {/* ── 2 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="government" level="Beginner" number={2}>The government’s own words</SectionHeading>
            <p>
              Two US government documents were published on 2 December, and they are worth reading side by side because their tone differs.
            </p>
            <p>
              The first is an NSA press release. It advises owners, operators and vendors of National Security Systems (the government’s classified and military networks) to “immediately accelerate the transition to post-quantum cryptography (PQC)”, and warns that delay “exposes sensitive information, increases costs, and disrupts critical mission systems.”<Cite slug={S} src={U.nsa} /> It says the newly disclosed threat, alongside existing concerns about quantum computing, “presents a significant threat to cryptographic systems protecting sensitive information.”<Cite slug={S} src={U.nsa} />
            </p>
            <Figure number={3} caption="Real screenshot, captured 8 December 2026, of the NSA press release dated 2 December 2026. Cropped below the site’s navigation bar; the page carries no advertising.">
              <Pic file="nsa-press-release.jpg" alt="Screenshot of the NSA press release of 2 December 2026, titled NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems, saying frontier SI companies disclosed recent discoveries that impact some cryptographic systems in use" width={1250} height={697} />
            </Figure>
            <p>
              The second is a joint statement from the Office of the National Cyber Director (ONCD), the NSA and the Cybersecurity and Infrastructure Security Agency (CISA).<Cite slug={S} src={U.cisa} /> It is written for everyone, and it is calmer. It says American “SI” companies, short in the government’s wording for “Super Intelligence”, “have disclosed discoveries that impact the security of some cryptography currently in use.” Then comes the key sentence: “Our current assessment, in consultation with these technology companies, is that recent SI advances do not present an immediate and widespread threat to that cryptography.”<Cite slug={S} src={U.cisa} />
            </p>
            <Figure number={4} caption="Real screenshot, captured 8 December 2026, of the CISA page carrying the joint statement released on 2 December 2026 by ONCD, NSA and CISA. Cropped to the title block, below the site’s service buttons and navigation.">
              <Pic file="cisa-joint-statement.jpg" alt="Screenshot of the CISA press release page: Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities, released December 2, 2026, by the Office of the National Cyber Director, National Security Agency and Cybersecurity and Infrastructure Security Agency" width={1320} height={390} />
            </Figure>
            <p>
              The same statement explains why the government is acting anyway: “with the rapid evolution of SI and the tremendous capabilities being developed, it is incumbent upon industry and the government to work together to expeditiously upgrade our digital infrastructure”.<Cite slug={S} src={U.cisa} /> It recalls that in June the President signed Executive Order 14412, “Securing the Nation Against Advanced Cryptographic Attacks”, and says the effort has since been “further accelerated”.<Cite slug={S} src={U.cisa} />
            </p>
            <Figure number={5} caption="Three documents from one day, compared. Their own words are in quotation marks.">
              <ThreeDocs />
            </Figure>
            <Callout kind="eli5">
              <p>The NSA is talking to the people who guard the most secret buildings, so it says “now”. The joint statement is talking to everyone else, so it says “no need to panic, but start moving”. Both are true at once: a risk can be small today and still worth fixing quickly, because the fix takes years.</p>
            </Callout>

            {/* ── 3 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="signers" level="Intermediate" number={3}>One sentence, changing names</SectionHeading>
            <p>
              The statement itself is one paragraph. The list of who signed it changed at least twice, and the changes are visible in public records.
            </p>
            <p>
              Cloudflare’s first post, at 8:53 AM on 3 December as X shows it in India, named nine companies: the eight above plus SpaceX.<Cite slug={S} src={U.cfx} /> X marks that post as having a newer version. The edited post, timed 9:03 AM, ten minutes later, lists eight and no SpaceX.<Cite slug={S} src={U.cfx} /> No source I opened explains the change.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 !my-8">
              <Figure number={6} caption="Real screenshot, captured 8 December 2026, of Cloudflare’s first post (8:53 AM IST, 3 December), which names SpaceX. X notes “There’s a new version of this post.” Cropped above the replies, which include an advertisement.">
                <Pic file="cloudflare-x-first-version.jpg" alt="Screenshot of Cloudflare's first X post naming Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle, and SpaceX, with a note that there is a new version of this post" width={467} height={572} />
              </Figure>
              <Figure number={7} caption="Real screenshot, captured 8 December 2026, of the same post as edited (“Last edited 9:03 AM”, IST, 3 December): eight companies, no SpaceX. Cropped to the post.">
                <Pic file="cloudflare-x-edited.jpg" alt="Screenshot of Cloudflare's edited X post, last edited 9:03 AM on 3 December 2026, naming eight companies without SpaceX" width={467} height={530} />
              </Figure>
            </div>
            <p>
              Anthropic’s own web page tells a second story. The Internet Archive’s Wayback Machine saved it at 03:20 UTC on 3 December, minutes after it went up, and that copy names eight companies.<Cite slug={S} src={U.wb} /> When I checked the live page on 8 December it named nine: Meta had been added.<Cite slug={S} src={U.anth} /> OpenAI’s copy of the statement also names nine. Neither page says when Meta joined.
            </p>
            <Figure number={8} caption="Real screenshot of the Wayback Machine’s copy of Anthropic’s page, saved 3 December 2026 at 03:20 UTC, captured 8 December 2026. Eight companies, no Meta. The archive’s toolbar (top) is kept because it shows the capture date; its donation banner and the empty page header are cropped out and the two parts joined.">
              <Pic file="anthropic-statement-wayback-dec3.jpg" alt="Screenshot of the Wayback Machine capture of Anthropic's joint statement page dated 3 December 2026, listing Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle" width={1440} height={299} />
            </Figure>
            <div className="grid sm:grid-cols-2 gap-4 !my-8">
              <Figure number={9} caption="Real screenshot, captured 8 December 2026, of Anthropic’s page as it is now: nine companies, including Meta, dated 2 December 2026. Cropped to the text.">
                <Pic file="anthropic-statement-now.jpg" alt="Screenshot of Anthropic's joint statement page on 8 December 2026, listing Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, and Oracle" width={1000} height={360} />
              </Figure>
              <Figure number={10} caption="Real screenshot, captured 8 December 2026, of OpenAI’s copy, dated 2 December 2026, also naming Meta. Cropped above the site’s cookie banner.">
                <Pic file="openai-statement.jpg" alt="Screenshot of OpenAI's page Joint statement on transition to post-quantum cryptography, December 2, 2026, listing nine companies including Meta" width={685} height={557} />
              </Figure>
            </div>
            <Figure number={11} caption="Who was named, and when. Our summary of Figures 6 to 10.">
              <Signers />
            </Figure>
            <Callout kind="deep">
              <p>Why does this matter? It does not change the advice, but it is a small lesson in reading news. Press reports from 3 December, including Al Jazeera’s, list eight companies,<Cite slug={S} src={U.aj} /> and a reader who checks the company pages today sees nine. Both are right for their moment. When a statement is a living web page, the date you read it is part of the fact.</p>
            </Callout>

            {/* ── 4 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="found" level="Intermediate" number={4}>What the AI labs say they found</SectionHeading>
            <p>
              On 5 December Anthropic and OpenAI published a short joint statement, the closest thing so far to an explanation.<Cite slug={S} src={U.ao} /> Its claims, in order:
            </p>
            <ul>
              <li>While testing unreleased models, researchers at both companies separately found weaknesses in some of the cryptography that protects the internet. The weaknesses “are in the underlying mathematics and have always existed.”<Cite slug={S} src={U.ao} /></li>
              <li>The findings “do not affect NIST’s post-quantum standards and they aren’t an immediate threat to the public.”<Cite slug={S} src={U.ao} /></li>
              <li>They reported the weaknesses promptly to the US government and consulted it on what to disclose and when; the government’s 2 December announcement refers to them.<Cite slug={S} src={U.ao} /></li>
              <li>The new standards “rely on different math principles that do not share the same weaknesses”, and the weaknesses “are also unrelated to Anthropic’s recent papers on lattice cryptography.”<Cite slug={S} src={U.ao} /></li>
              <li>Both companies are moving their own systems to post-quantum cryptography in the first half of 2027 instead of “several years out”, have restricted access to the findings, and are not publishing their methods or exact discovery timelines.<Cite slug={S} src={U.ao} /></li>
            </ul>
            <Figure number={12} caption="Real screenshot, captured 8 December 2026, of Anthropic and OpenAI’s joint statement, dated 5 December 2026, as published on Anthropic’s site. Cropped to the first four paragraphs.">
              <Pic file="anthropic-openai-dec5.jpg" alt="Screenshot of the joint statement from Anthropic and OpenAI on recent advances in cryptography, published December 5, 2026, saying researchers separately found weaknesses in some internet cryptography while testing unreleased models, that NIST's post-quantum standards are not affected, and that the weaknesses are unrelated to Anthropic's lattice papers" width={1020} height={655} />
            </Figure>
            <p>
              Put those together and a shape appears, though not a name. The weaknesses are in cryptography that is in use now. They are not in ML-KEM or ML-DSA, the lattice-based NIST standards, and they have nothing to do with the lattice papers of 30 November. The obvious candidates are therefore the older public-key systems, RSA and elliptic-curve cryptography, which are exactly what post-quantum standards replace. That is our reading: no document names an algorithm.
            </p>
            <Callout kind="warn">
              <p>Do not fill the gap with rumours. Before 30 November, rumours that AI had cracked RSA-2048 spread widely, and none was supported by any source (see the previous article). The labs’ statement is consistent with RSA being weakened in some theoretical sense, and equally with something narrower, such as particular curves or parameter choices. The government says there is no immediate and widespread threat.<Cite slug={S} src={U.cisa} /> That is the best public evidence there is.</p>
            </Callout>
            <p>
              Shafi Goldwasser, a Turing Award-winning cryptographer, wrote in Fortune on 4 December that the privately disclosed discoveries “are distinct from Anthropic’s publicly released research on lattice cryptography”, and that based on today’s evidence the mathematical foundations of digital security are not crumbling.<Cite slug={S} src={U.gw} /> The labs’ statement cites her view that slowing legitimate research will not stop adversaries from making similar discoveries.<Cite slug={S} src={U.ao} /> She discloses that she co-founded Duality Technologies, which sells encryption products,<Cite slug={S} src={U.gw} /> so read her as an expert with a stake.
            </p>
            <Figure number={13} caption="What the sources support, and what nobody has said.">
              <KnownUnknown />
            </Figure>

            {/* ── 5 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="harvest" level="Beginner" number={5}>Why “later” is already now</SectionHeading>
            <p>
              If nothing is broken today, why the hurry? The NSA gives the answer in one line: “Adversaries are already collecting encrypted information to decrypt once the capabilities become available.”<Cite slug={S} src={U.nsa} /> Security people call this “harvest now, decrypt later”.
            </p>
            <Figure number={14} caption="Harvest now, decrypt later. Our illustration of the NSA’s warning.">
              <Harvest />
            </Figure>
            <p>
              The logic is simple. A message encrypted today with RSA or elliptic curves can be copied off the wire and stored, unreadable, for years. If a new capability arrives later, whether a large quantum computer or new mathematics, the stored copy can be opened. For a secret that must last decades, such as a health record, a state secret or a company’s long-term plans, the danger began on the day it was recorded. Goldwasser makes the same point: for information that must remain confidential for decades, the threat is already relevant.<Cite slug={S} src={U.gw} />
            </p>
            <p>
              Until this year the “capability” in that sentence meant a quantum computer. The NSA now puts the AI-found discoveries “alongside the existing concerns about quantum computing”.<Cite slug={S} src={U.nsa} /> Cloudflare puts it plainly: quantum computers were the reason it started upgrading in 2016, and AI-accelerated research “has given us a second reason, and a reason to move faster.”<Cite slug={S} src={U.cf} /> Cloudflare’s chief executive, Matthew Prince, wrote on X that the new standards might be “more appropriately called post-AI”.<Cite slug={S} src={U.aj} />
            </p>
            <Callout kind="eli5">
              <p>Think of a diary written in a code. Someone photocopies every page today and puts the copies in a drawer. Today they cannot read a word. The day anyone finds the key, every page they ever copied becomes readable. You cannot un-copy the pages, so the only defence is to write today’s pages in a better code.</p>
            </Callout>

            {/* ── 6 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="algorithms" level="Intermediate" number={6}>What actually gets replaced</SectionHeading>
            <p>
              Public-key cryptography does two jobs. Key establishment lets two computers that have never met agree on a secret over an open network. Digital signatures prove who wrote something, from a website’s certificate to a software update. Today both jobs mostly run on RSA and elliptic curves. Symmetric encryption such as AES then protects the actual data with the agreed key.
            </p>
            <p>
              NIST finalised three post-quantum standards in 2024: ML-KEM, ML-DSA and SLH-DSA.<Cite slug={S} src={U.aj} /> The NSA’s own advisory lists the algorithms its CNSA 2.0 suite, the post-quantum suite for national security systems, requires: ML-KEM-1024 for key establishment, ML-DSA-87 for signatures, AES with 256-bit keys, SHA-384 or SHA-512 for hashing, and LMS or XMSS for signing firmware and software.<Cite slug={S} src={U.csa} />
            </p>
            <Figure number={15} caption="The swap, job by job. The right-hand side is NSA’s CNSA 2.0 list; the left is our summary of what is common today.">
              <Swap />
            </Figure>
            <p>
              Note what the advisory does not do. It does not say any algorithm is broken. It tells organisations to record and flag algorithms not approved in CNSA 2.0 or CNSA 1.0, giving examples such as DSA, elliptic curves other than P-384 or P-521, EdDSA, deprecated Diffie-Hellman groups and pairing-based cryptography.<Cite slug={S} src={U.csa} /> It also allows RSA with 3,072-bit keys or the P-384 curve as the base size for roots of trust while infrastructure is being updated.<Cite slug={S} src={U.csa} /> A list of “not approved” algorithms is a compliance list, not a list of victims (our reading).
            </p>
            <Callout kind="deep">
              <p>Why do the labs say the new standards are safe from this? ML-KEM and ML-DSA rest on hard problems about lattices, high-dimensional grids of points. RSA rests on factoring large numbers and elliptic-curve cryptography on the discrete-logarithm problem. The labs say the new standards “rely on different math principles that do not share the same weaknesses.”<Cite slug={S} src={U.ao} /> That diversity is the point of the migration. The previous article showed that lattices have their own open questions, which is why reviewers also urge “crypto agility”: being able to swap an algorithm without rebuilding the system. Goldwasser calls for the same mix of mathematical diversity, defence in depth and agility.<Cite slug={S} src={U.gw} /></p>
            </Callout>

            {/* ── 7 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="actions" level="Advanced" number={7}>NSA’s six immediate actions</SectionHeading>
            <p>
              The most practical document of the week is the NSA’s seven-page advisory, “Immediate Actions to Push Toward Post-Quantum”. It orders its steps to deliver quick wins with the broadest reach first: gain visibility, update TLS and trust and signing dependencies, enable capabilities through updates, and contain what cannot yet be fixed.<Cite slug={S} src={U.csa} />
            </p>
            <Figure number={16} caption="Real screenshot, captured 8 December 2026, of page 1 of the NSA Cybersecurity Advisory “Immediate Actions to Push Toward Post-Quantum” (PP-26-4956, December 2026, version 1.0), shown in the browser’s PDF viewer. Cropped to the page.">
              <Pic file="nsa-advisory-page1.jpg" alt="Screenshot of page 1 of the NSA cybersecurity advisory Immediate Actions to Push Toward Post-Quantum, with the introduction and step 1, inventory where cryptography is currently used" width={796} height={778} max="36rem" />
            </Figure>
            <Figure number={17} caption="The six actions, in NSA’s order, condensed. Every point is from the advisory.">
              <SixActions />
            </Figure>
            <p>
              Three details stand out. First, the inventory is the foundation: the advisory asks for a simple list of products, owners and where each algorithm is used, so that remediation can start with the systems that matter most.<Cite slug={S} src={U.csa} /> Second, for TLS, the protocol behind every padlock in a browser, it asks for TLS 1.3 with post-quantum settings where available and, for hybrid key exchange, points to the IETF’s RFC 10024.<Cite slug={S} src={U.csa} /> Third, it warns that after upgrading, systems must use the post-quantum profile exclusively: “Do not leave non-PQC defaults in place.”<Cite slug={S} src={U.csa} />
            </p>
            <p>
              The press release adds the hardest part. Firmware signatures and hardware roots of trust “may be difficult to update throughout a device’s operational lifetime”, and failing to buy quantum-resistant protection now “could create persistent vulnerabilities and require costly hardware replacement.”<Cite slug={S} src={U.nsa} /> A server can be patched; a chip’s burned-in key often cannot.
            </p>
            <Callout kind="tip">
              <p>A “hybrid” key exchange runs an old algorithm and a post-quantum one together and combines their results, so an attacker must break both. It is the usual way to add post-quantum protection without betting everything on new code, and it is what most browsers already use when they talk to large sites (our summary).</p>
            </Callout>

            {/* ── 8 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="clocks" level="Intermediate" number={8}>The companies’ new clocks</SectionHeading>
            <p>
              Statements are cheap; dates are not. The clearest response came from Cloudflare on 3 December. Earlier in 2026 it had planned to be fully post-quantum by 2029; it now says 2027.<Cite slug={S} src={U.cf} /> It gives two reasons: its own analysis of the risk over recent months, and the government’s joint statement.<Cite slug={S} src={U.cf} />
            </p>
            <Figure number={18} caption="Real screenshot, captured 8 December 2026, of the new timeline in Cloudflare’s blog post “Project Quantum Leap: Cloudflare will be fully post-quantum in 2027”, dated 3 December 2026. Cropped to the table; the page carries no advertising.">
              <Pic file="cloudflare-timeline.jpg" alt="Screenshot of Cloudflare's timeline table: by end of 2026 key system components support post-quantum cryptography; Q1 2027 ready to issue post-quantum MTC certificates; Q2 2027 post-quantum JWT tokens and TLS and SSH; 2027 all products and internal infrastructure fully post-quantum" width={722} height={420} max="36rem" />
            </Figure>
            <p>
              Cloudflare’s post also explains why the AI findings change the order of work. It upgraded encryption first because recorded traffic can be broken later. Authentication, the certificates that prove who you are talking to, could wait, since breaking it later does not expose past conversations. “AI-accelerated research changed that,” the company writes, so it is now prioritising post-quantum authentication too.<Cite slug={S} src={U.cf} /> It says 73% of human connections to its network already use post-quantum encryption, though still with classical certificates.<Cite slug={S} src={U.cf} />
            </p>
            <Figure number={19} caption="Encryption and authentication, the two jobs Cloudflare separates. Summarised from its post.">
              <TwoJobs />
            </Figure>
            <p>
              Anthropic and OpenAI gave the second date: both are “aggressively bringing forward” the migration of their own systems from several years out to the first half of 2027, with critical systems finishing earlier.<Cite slug={S} src={U.ao} />
            </p>
            <Figure number={20} caption="Published migration dates before and after the week.">
              <Clocks />
            </Figure>

            {/* ── 9 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="reaction" level="Advanced" number={9}>How experts read it</SectionHeading>
            <p>
              The companies were briefed on more than they can say. Prince wrote on X: “Yes, it’s a big deal. No, we can’t give you all the details yet.”<Cite slug={S} src={U.aj} /> Damien Stehlé, a cryptographer at the UK firm PQShield, told Al Jazeera the announcement appeared “very serious”.<Cite slug={S} src={U.aj} />
            </p>
            <p>
              Daniele Micciancio, a cryptography researcher at the University of California, San Diego, offered two readings. Without knowing the private briefings, he said, one possibility is that the agencies simply wanted to reassure organisations that moving to post-quantum cryptography remains the right path. But the “unusually urgent tone” suggested more concrete concerns, such as AI advances that could shorten the timeline before encryption becomes vulnerable.<Cite slug={S} src={U.aj} />
            </p>
            <p>
              Goldwasser’s op-ed argues against fear. She welcomes closer coordination between AI labs, security agencies and cryptographers, and responsible disclosure, but distinguishes caution about disclosure from slowing discovery itself: “Slowing legitimate research does not prevent potential adversaries from making similar discoveries independently.”<Cite slug={S} src={U.gw} /> Anthropic and OpenAI make the same point about rivals: “American labs are not the only research labs.”<Cite slug={S} src={U.ao} />
            </p>
            <Callout kind="deep">
              <p>There is a real tension here, and no source resolves it. Open science made modern cryptography trustworthy: an algorithm earns trust by surviving public attack. Yet the labs are keeping their methods private to give defenders time.<Cite slug={S} src={U.ao} /> If the weakness is in mathematics that “always existed”, someone else can find it, and the question becomes whether defenders move faster than they do. That is what the urgent tone is about (our reading).</p>
            </Callout>

            {/* ── 10 ────────────────────────────────────────────────────────*/}
            <SectionHeading id="plan" level="Beginner" number={10}>What to do with this</SectionHeading>
            <p>
              For most people, nothing dramatic. The joint statement says there is no immediate and widespread threat,<Cite slug={S} src={U.cisa} /> and the labs say there is no immediate threat to the public.<Cite slug={S} src={U.ao} /> The upgrades will arrive the way they always do: in browser, phone and server updates. Cloudflare, for example, already gives sites behind it post-quantum encryption for free.<Cite slug={S} src={U.cf} />
            </p>
            <p>
              For anyone who runs systems, the week changes the speed, not the direction. The destination was already NIST’s post-quantum standards. What changed is that a government security agency and the companies that run much of the internet now say the trip should be shorter. Four things would change the picture: the labs or the government naming the affected algorithms; independent cryptographers confirming the size of the weakness; other labs reporting similar results; or new dates from the other signers.
            </p>
            <Figure number={21} caption="A practical path, by who you are. General information, not advice.">
              <Plan />
            </Figure>

            <h3>The message</h3>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              <strong>AI models found weaknesses in some of today’s internet cryptography, not in the new post-quantum standards; the government says there is no immediate, widespread threat, and the right response is the old plan, done faster: move to ML-KEM and ML-DSA.</strong>
            </p>

            <h3>Quick quiz</h3>
            <p>Tap a question to check your answer.</p>
            <div className="space-y-2 !mt-4">
              {[
                { q: "Who found the weaknesses, and how?", a: "Researchers at Anthropic and OpenAI, separately, while testing unreleased AI models. They reported them to the US government." },
                { q: "Are NIST’s post-quantum standards affected?", a: "No, according to Anthropic and OpenAI. The new standards rely on different mathematics that does not share the weaknesses." },
                { q: "Is this the same as Anthropic’s 30 November lattice papers?", a: "No. The labs say the weaknesses are unrelated to those papers, and Goldwasser calls them distinct." },
                { q: "What does the US government assess the threat to be today?", a: "Not an immediate and widespread threat, but a reason to upgrade expeditiously. The NSA tells national security systems to immediately accelerate." },
                { q: "What is “harvest now, decrypt later”?", a: "Copying encrypted data today and storing it until a future capability can open it. It is why long-lived secrets need post-quantum protection now." },
                { q: "How many companies signed?", a: "Eight in the first posts and the archived pages of 3 December; nine, adding Meta, on Anthropic’s and OpenAI’s pages by 8 December. Cloudflare’s first post briefly listed SpaceX." },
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
              Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, Oracle, SpaceX, the NSA, CISA, ONCD, NIST, X, the Internet Archive and the publications and people named are independent of MSRX, and this article is not affiliated with or endorsed by any of them. Facts were checked on 8 December 2026 against the sources listed above. Screenshots are real captures from that date, cropped to leave out advertising, cookie notices, donation appeals, promotions and the signed-in account’s own sidebar.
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
