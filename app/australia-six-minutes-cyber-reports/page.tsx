import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";
import { getArticle, formatArticleDate, type Article } from "@/lib/articles";
import { abs, AUTHOR, breadcrumbJsonLd, JsonLd, MAIN_SITE, metaDescription, ORG_ID, SITE_NAME } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Callout, Figure, LevelTag, SectionHeading } from "@/components/articles/ArticleParts";
import { ArticleToc, ReadingProgress } from "@/components/articles/ReadingAids";
import { Cite, References } from "@/components/articles/References";
import { citationJsonLd } from "@/lib/references";
import {
  CascadeChain,
  ClaimCheck,
  ClockMath,
  Costs,
  DataTaken,
  KnownUnknown,
  Ladder,
  Nested,
  Plan,
  ReportOnePage,
  ScaleBars,
  TwoIncidents,
  Voices,
  WeekTimeline,
} from "@/components/figures/au-six-minutes";

const article = getArticle("australia-six-minutes-cyber-reports") as Article;
const previous = getArticle("post-quantum-cryptography-cookbook") as Article;
const path = `/${article.slug}`;
const S = article.slug;

/** Exact URLs, so every citation matches one reference. */
const U = {
  biz: "https://business.gov.au/news/annual-cyber-threat-report-2025-26",
  cd: "https://www.cyberdaily.au/security/14354-report-aussie-cyber-agency-received-more-than-82-000-cybercrime-reports-in-12-months",
  afp: "https://www.sbs.com.au/news/article/ai-just-supercharged-cybercrime-australia-is-sounding-the-alarm/543ymd2l3",
  reu: "https://www.koreatimes.co.kr/world/20261209/australia-latest-victim-in-global-surge-of-ai-fueled-hacks",
  sbs: "https://www.sbs.com.au/news/article/why-do-major-data-breaches-keep-hitting-australians-the-31-minute-problem/c5bdme5ye",
  bcw: "https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/",
  itw: "https://www.itnews.com.au/news/woolworths-shuts-off-web-properties-as-second-cyber-incident-detected-630975",
  bca: "https://www.bleepingcomputer.com/news/security/australia-post-discloses-data-breach-affecting-5-million-customers/",
  itn23: "https://www.itnews.com.au/news/australia-hit-with-a-cybersecurity-attack-every-six-minutes-australian-signals-directorate-602363",
  oaic: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/notifiable-data-breaches-publications",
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
  { name: "One report every six minutes", path },
];

const TOC = [
  { id: "page", label: "The story on one page" },
  { id: "six", label: "What “every six minutes” counts" },
  { id: "report", label: "What the agency’s report says" },
  { id: "week", label: "The week of 4 to 9 December" },
  { id: "second", label: "One company, two incidents" },
  { id: "speed", label: "The 31-minute claim" },
  { id: "cascade", label: "Do breaches cascade?" },
  { id: "voices", label: "Who says what" },
  { id: "unknown", label: "Known and unknown" },
  { id: "plan", label: "What to do with this" },
  { id: "references", label: "References" },
];

export default function SixMinutes() {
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
            { "@type": "Thing", name: "Australian Annual Cyber Threat Report 2025–26" },
            { "@type": "Thing", name: "Data breach" },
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
            {article.series} · Article 29
          </p>
          <h1 className="display text-[clamp(30px,5.2vw,52px)] max-w-4xl mb-5" style={{ color: "var(--stage-text-primary)" }}>
            One Report <span className="msrx-gradient-text">Every Six Minutes</span>: What Australia’s Cyber Agency Counted, and What December 2026’s Breaches Show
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
              This was written on Saturday 12 December 2026, while the story is still moving. It is built from news reports, two government-linked pages and statements the companies made, as those were reported.
              I could not open the Australian Signals Directorate’s own report, because its website returned errors to me, so every figure from it comes through the pages that summarise it. I say so wherever it matters.
              This article was prepared with AI assistance. The title was changed from the one first suggested to me, because “hacked every six minutes” is not what the figure counts; Section 2 explains why.
              Green sections need no background. Amber ones add some technical detail. Red ones weigh claims that disagree. Nothing here is advice.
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
            <SectionHeading id="page" level="Beginner" number={1}>The story on one page</SectionHeading>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              In late October 2026 Australia’s signals intelligence agency published its yearly threat report and said that, over the financial year, its cyber centre had received more than 82,000 cybercrime reports, “averaging one every 6 minutes”.<Cite slug={S} src={U.biz} /> About five weeks later, in the first week of December, two household names, the supermarket Woolworths and the government-owned Australia Post, said criminals had taken personal data on millions of people.<Cite slug={S} src={U.reu} /> The Attorney-General said the wave of attacks was a global problem, driven in part by artificial intelligence.<Cite slug={S} src={U.reu} />
            </p>
            <p>
              Put those together and you get a tempting headline: Australia is being hacked every six minutes, and AI is making it worse. This article checks that headline against the sources. Part of it holds up. Part of it counts something different from what it appears to count. And part of it, the claim that AI caused these particular breaches, is something none of the sources I read actually shows.
            </p>
            <Figure number={1} caption="The agency’s 2025–26 numbers on one page, as reported. Source: business.gov.au, Cyber Daily and SBS/AFP.">
              <ReportOnePage />
            </Figure>
            <Callout kind="eli5">
              <p>Imagine a fire brigade that gets a call every six minutes. That does not mean a house burns down every six minutes. Some calls are smoke alarms, some are false alarms, some are fires put out in seconds. The headline number is the phone ringing. The real question is how many houses burned, and that is a different count.</p>
            </Callout>

            {/* ── 2 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="six" level="Beginner" number={2}>What “every six minutes” counts</SectionHeading>
            <p>
              The sources I read are consistent about what the figure is. business.gov.au says the agency “received more than 82,000 cybercrime reports, averaging one every 6 minutes”.<Cite slug={S} src={U.biz} /> Cyber Daily describes the same thing as the agency’s cyber centre fielding “over 82,000 cyber crime reports – about one every six minutes”.<Cite slug={S} src={U.cd} /> The unit is a report made to the agency, not an attack and not a breach.
            </p>
            <p>
              The sum is simple. A 365-day year has 525,600 minutes, and 525,600 divided by 82,000 is about 6.4 minutes (our arithmetic), so “about one every six minutes” is a fair rounding.
            </p>
            <Figure number={2} caption="The arithmetic behind “every six minutes”, for this year and for 2023.">
              <ClockMath />
            </Figure>
            <p>
              The phrase is not new. In November 2023 a Reuters story carried by iTnews said a government report showed “one attack happening every six minutes”, in the same breath as “94,000 reports of cybercrime recorded”.<Cite slug={S} src={U.itn23} /> I could read only the opening of that story, because the rest sits behind a registration wall, so I cannot say whether the body corrected the wording. What the opening shows is how easily a count of reports turns into a count of attacks in a headline. Divide 525,600 minutes by 94,000 and you again get about six (5.6, our arithmetic).
            </p>
            <Figure number={3} caption="Three different things that get called “attacks”. Our illustration of how they relate, not to scale.">
              <Nested />
            </Figure>
            <Callout kind="deep" title="Going deeper: what a report might contain">
              <p>I could not open the report itself, so I cannot say how it defines a “cybercrime report”, and none of the pages I read says how many reports were successful intrusions. What follows from the nature of the count is that it depends on who chooses to report: a rise could mean more crime, more awareness, easier reporting, or all three (our reading, not a finding of the report). It is a useful trend line and a poor attack counter.</p>
            </Callout>

            {/* ── 3 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="report" level="Intermediate" number={3}>What the agency’s report says</SectionHeading>
            <p>
              The same pages give the report’s other headline numbers. The agency responded to more than 1,500 cyber security incidents, which business.gov.au describes as a 20% increase on the previous year.<Cite slug={S} src={U.biz} /> Cyber Daily adds that it notified more than 4,400 Australian organisations of potentially malicious activity, answered more than 37,500 hotline calls, published 76 alerts and advisories, and blocked more than 564 million malicious domains.<Cite slug={S} src={U.cd} /> Outlets word the 4,400 figure differently: Cyber Daily says organisations were notified, while SBS, reporting AFP, calls them “warnings” and says they rose 80 per cent.<Cite slug={S} src={U.afp} /> Both agree on the number and the rise.
            </p>
            <p>
              Costs are self-reported, meaning the victim’s own estimate. The average was $33,000 for individuals and $93,500 for businesses.<Cite slug={S} src={U.cd} /> By size, business.gov.au lists $55,400 for small businesses, $141,300 for medium businesses (up 45%) and $148,100 for large ones.<Cite slug={S} src={U.biz} />
            </p>
            <Figure number={4} caption="Average self-reported cost of cybercrime per report, 2025–26. Self-reported means the victim’s own estimate.">
              <Costs />
            </Figure>
            <p>
              On AI, the report is direct. As SBS quotes it: “AI has been the defining force in the cyber threat landscape over the past year, allowing malicious actors to find vulnerabilities faster and exploit them at unprecedented scale, speed and sophistication.”<Cite slug={S} src={U.afp} /> It adds that “in recent weeks, new threats have emerged from the unintended actions of AI agents and model testing.”<Cite slug={S} src={U.afp} /> It also says state-sponsored actors continue to target Australian organisations “primarily to gain access to sensitive or non-public information”, and says hackers linked to China, Russia and North Korea had targeted Australia or its allies.<Cite slug={S} src={U.afp} /> The minister for cyber security, Tony Burke, put it this way: “being under attack is certain, constant and ever present”.<Cite slug={S} src={U.cd} />
            </p>
            <p>
              For businesses, the agency’s advice, as business.gov.au lists it, includes replacing or mitigating legacy technology, better event logging, choosing secure-by-design products, preparing for post-quantum cryptography and for AI-enabled threats, and, for critical infrastructure, being ready to isolate systems and networks for up to three months.<Cite slug={S} src={U.biz} /> (Our <Link href={`/${previous.slug}`}>post-quantum cookbook</Link> covers that cryptography item.)
            </p>

            {/* ── 4 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="week" level="Beginner" number={4}>The week of 4 to 9 December</SectionHeading>
            <p>
              Then came the breaches. Woolworths, which BleepingComputer calls the largest supermarket chain in Australia and New Zealand, published a statement saying attackers had accessed a customer database.<Cite slug={S} src={U.bcw} /> In its words: “The relevant database contains approximately 14 million Australian member and customer records. The number of impacted members and customers is being assessed.”<Cite slug={S} src={U.bcw} /> Reuters notes that 14 million is more than half of Australia’s population.<Cite slug={S} src={U.reu} />
            </p>
            <p>
              Australia Post, which is government-owned, said hackers had exposed the data of 5 million customers and 335,000 current and former team members.<Cite slug={S} src={U.reu} /> Reuters also reports that Monash IVF and the cloud services provider Megaport had reported breaches in the same week.<Cite slug={S} src={U.reu} />
            </p>
            <Figure number={5} caption="The week in order. The calendar date of the first Friday is our inference from the week the reports describe." wide>
              <WeekTimeline />
            </Figure>
            <Figure number={6} caption="The size of each exposure, to the same scale. Not added together, because the sources do not say how many people appear in both.">
              <ScaleBars />
            </Figure>
            <p>
              What was taken differs. Woolworths said the breach exposed first name and surname, date of birth, address, email, phone number and Everyday Rewards card number, and that credit card information, bank details and passwords were not affected.<Cite slug={S} src={U.bcw} /> Australia Post said customer data was limited to names, addresses and email addresses, while affected employees also had phone numbers, dates of birth and employment information such as salary and super fund name exposed, and that no banking or credit card details or identification documents such as tax file numbers, passports or driver’s licences were included.<Cite slug={S} src={U.bca} />
            </p>
            <Figure number={7} caption="What each company said was and was not taken. These are company statements, as reported, not independent findings.">
              <DataTaken />
            </Figure>
            <Callout kind="warn">
              <p>“Not financial” is not the same as “harmless”. Australia Post itself warned that “scammers may already know some of your personal details, so don’t assume a request is genuine simply because the information sounds accurate”.<Cite slug={S} src={U.bca} /> A name, address and date of birth are enough to make a scam message feel real.</p>
            </Callout>

            {/* ── 5 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="second" level="Intermediate" number={5}>One company, two incidents</SectionHeading>
            <p>
              Woolworths’ week got worse. On Tuesday it told the market, in an ASX filing quoted by iTnews, that it had “identified potential unauthorised activity by cyber criminals across additional systems” and, “as a precaution”, had “isolated the impacted systems”.<Cite slug={S} src={U.itw} /> iTnews reports that online shopping and Everyday Rewards for Woolworths supermarkets in Australia and New Zealand, along with Big W and Milkrun, were temporarily shut, while in-store shopping continued as normal.<Cite slug={S} src={U.itw} /> Reuters summarised it as two attacks in less than a week, the first affecting 14 million customers.<Cite slug={S} src={U.reu} />
            </p>
            <Figure number={8} caption="Woolworths’ two incidents, as the sources describe them. What the second took is not reported." wide>
              <TwoIncidents />
            </Figure>
            <p>
              Two things are not established. First, the sources do not say whether the second incident is a separate intrusion or a wider view of the first. Second, BleepingComputer notes that Coles, Australia’s second-largest retailer, was also working to secure its network, and says it is not known whether the incidents are connected.<Cite slug={S} src={U.bcw} /> I would not read a link into two incidents at two companies on the strength of timing alone.
            </p>

            {/* ── 6 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="speed" level="Intermediate" number={6}>The 31-minute claim</SectionHeading>
            <p>
              The most striking number of the week came from the minister. After an emergency meeting with retailers, supermarkets and government agencies, Burke said, as SBS quotes him: “Going from finding a vulnerability through to exploitation used to take two and a half years. At the start of the year, I was saying two and a half years had been reduced to 10 hours. I am now being briefed on examples where, instead of two and a half years or 10 hours, it is taking 31 minutes.”<Cite slug={S} src={U.sbs} />
            </p>
            <Figure number={9} caption="Burke’s three figures, to one linear scale. They are examples from briefings, not a measured average.">
              <Ladder />
            </Figure>
            <p>
              Note the wording. He is describing “examples” he is “being briefed on”. That is a minister describing briefings he receives, and it is consistent with the agency’s report that AI helps attackers find and exploit vulnerabilities faster.<Cite slug={S} src={U.afp} /> It is not a published statistic about how long Australian organisations take to be exploited, and nobody in the sources I read has said that either Woolworths or Australia Post was exploited in 31 minutes.
            </p>
            <Callout kind="deep" title="Going deeper: why speed matters to defenders">
              <p>The gap between a flaw becoming public and an attacker using it is the window defenders have to patch. Rubrik’s regional technology chief, Niraj Naidu, told Cyber Daily that AI is shrinking that window and pointed to the Essential Eight’s 48-hour patching expectation for internet-facing systems where a vulnerability is critical or a working exploit exists.<Cite slug={S} src={U.cd} /> That is one vendor executive’s commentary, not the agency’s finding. Our own reading of the numbers is that a 48-hour rule set against a 31-minute exploit leaves no margin, though Burke’s figure is an example and not an average. For a case where AI found critical flaws in widely used code, see our article on <Link href="/black-october-php2shell">PHP2Shell</Link>.</p>
            </Callout>

            {/* ── 7 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="cascade" level="Advanced" number={7}>Do breaches cascade?</SectionHeading>
            <p>
              The title first suggested to me spoke of “cascading breaches”. The word has support, but less than it implies. The clearest explanation in the sources comes from Sigi Goode, a professor of information systems at the Australian National University, speaking to SBS: “Breaches often occur in clusters. One breach, perhaps at an unrelated service provider, may expose a work email address and password. An attacker buys that data and attempts to use the credentials elsewhere. That’s often how one breach can lead to others.”<Cite slug={S} src={U.sbs} />
            </p>
            <Figure number={10} caption="How one breach can lead to another, as Professor Goode describes it. Our illustration; it is not a finding about any company named here." wide>
              <CascadeChain />
            </Figure>
            <p>
              That is a mechanism, not a diagnosis. The same SBS report quotes Goode warning against over-reading AI: “We shouldn’t attribute everything to AI.” He also says that organisations are examining their systems more thoroughly and are under greater pressure to report breaches, so some of what looks like a rise may be a rise in what gets disclosed.<Cite slug={S} src={U.sbs} /> The Office of the Australian Information Commissioner, a regulator, told SBS that breach counts do not tell the whole story because the number of people affected in each breach has increased dramatically.<Cite slug={S} src={U.sbs} />
            </p>
            <p>
              That matters because the official breach statistics are not up to date in the place I looked. When I opened the OAIC’s notifiable data breaches publications page on 12 December 2026, it listed reports only as far as July to December 2024.<Cite slug={S} src={U.oaic} /> There may be newer reports elsewhere, but I did not find them, so I have no official breach count to put beside the 82,000.
            </p>
            <Figure number={11} caption="Five claims in the coverage, and what the sources I read support. Our assessment.">
              <ClaimCheck />
            </Figure>
            <Callout kind="warn">
              <p>On AI specifically: Attorney-General Michelle Rowland said the wave of attacks “is being driven also by the rise of artificial intelligence and their ability to exploit vulnerabilities in a far quicker manner than previously”, and Reuters reports that experts said the attacks were likely aided by hackers’ use of AI agents.<Cite slug={S} src={U.reu} /> “Likely” and “driven also by” are the careful words. None of the sources I read shows evidence that AI was used in the Woolworths or Australia Post intrusions, who carried them out, or how they got in.</p>
            </Callout>

            {/* ── 8 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="voices" level="Intermediate" number={8}>Who says what</SectionHeading>
            <p>
              The politics are sharper than the evidence. Burke said, “That is not a government failing to be prepared”, and added that “every government around the world is dealing with this”.<Cite slug={S} src={U.sbs} /> The opposition’s cyber security spokesperson, Aaron Violi, called that explanation “completely out of touch with what millions of Australians are experiencing” and asked for “a national plan” to roll out “cutting-edge defensive technology at scale”.<Cite slug={S} src={U.sbs} /> Rowland said the government will investigate whether Australia Post breached its privacy obligations by waiting four days to notify 5 million customers.<Cite slug={S} src={U.sbs} />
            </p>
            <Figure number={12} caption="Four groups, in their own words as reported. Each is a claim to weigh, not a finding.">
              <Voices />
            </Figure>
            <p>
              The companies’ own tone was apologetic. Australia Post’s chief executive, Paul Graham, apologised and said the company would keep investing in its systems and processes, while adding, as Reuters quotes him, “on this occasion, that wasn’t satisfactory”.<Cite slug={S} src={U.reu} /> Woolworths “reiterated an apology”, in iTnews’ words, and said government cyber authorities remained involved.<Cite slug={S} src={U.itw} />
            </p>

            {/* ── 9 ─────────────────────────────────────────────────────────*/}
            <SectionHeading id="unknown" level="Advanced" number={9}>Known and unknown</SectionHeading>
            <p>
              Here is where things stand on Saturday 12 December 2026. The facts that are reasonably well supported are the agency’s report counts, the existence and rough size of the two breaches, and the government’s own stated view that AI is speeding up exploitation. The open questions are bigger: who did it, how, whether AI played a part in these cases, whether the incidents are linked, and what the second Woolworths incident took. Reuters notes that Australia has fought major breaches for years, including at the insurer Medibank and the telco Optus, so the problem is not new even if the pace may be.<Cite slug={S} src={U.reu} />
            </p>
            <Figure number={13} caption="What the sources support, and what they leave open, as of 12 December 2026.">
              <KnownUnknown />
            </Figure>
            <p>
              The sensible way to hold both ideas at once is this. The agency’s reporting trend and the ministers’ warnings are consistent with one another, and both say the threat is rising. But “hacked every six minutes” overstates what a count of reports shows, and “AI did it” is a claim about these breaches that has not yet been backed in public. Both of those corrections can be true while the underlying warning remains serious.
            </p>

            {/* ── 10 ────────────────────────────────────────────────────────*/}
            <SectionHeading id="plan" level="Beginner" number={10}>What to do with this</SectionHeading>
            <p>
              If your data may be in either breach, Australia Post’s advice is to use strong, unique passwords on important accounts, especially email and banking, and to turn on multifactor authentication where it is offered.<Cite slug={S} src={U.bca} /> Burke urged Australians to choose stronger passwords and install security updates.<Cite slug={S} src={U.reu} /> Treat any message that quotes your details with suspicion. If you run a business, the agency’s list above is a reasonable starting point.<Cite slug={S} src={U.biz} />
            </p>
            <Figure number={14} caption="A practical path, by who you are. General information, not advice.">
              <Plan />
            </Figure>
            <p>
              The same habit applies to every big number you meet: ask who counted it, what exactly was counted, and when. Our <Link href={`/${previous.slug}`}>previous article</Link> applies a similar discipline to a very different topic.
            </p>

            <h3>The message</h3>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              <strong>“Every six minutes” is how often someone reports a cybercrime to the agency, not how often Australia is hacked, and the breaches of December 2026 are serious enough without the exaggeration.</strong>
            </p>

            <h3>Quick quiz</h3>
            <p>Tap a question to check your answer.</p>
            <div className="space-y-2 !mt-4">
              {[
                { q: "What does “one every six minutes” count?", a: "Cybercrime reports received by the Australian Signals Directorate’s cyber centre in 2025–26 (more than 82,000), not attacks or successful hacks." },
                { q: "How can you check the “six minutes” arithmetic?", a: "A 365-day year has 525,600 minutes; divided by 82,000 reports that is about 6.4 minutes between reports (our arithmetic)." },
                { q: "How many records did Woolworths say were in the database accessed in its first incident?", a: "Approximately 14 million Australian member and customer records, with the number of people affected still being assessed." },
                { q: "What did Tony Burke say about how fast vulnerabilities are now exploited?", a: "That he was being briefed on examples where it takes 31 minutes, compared with 10 hours at the start of the year and two and a half years before that. These are examples, not an average." },
                { q: "What do the sources I read not show about the breaches?", a: "Who carried them out, how they got in, whether AI was used, and whether they are linked to each other." },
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
              The Australian Signals Directorate, Woolworths, Australia Post, Coles, Monash IVF, Megaport and the publications named are independent of MSRX, and this article is not affiliated with or endorsed by any of them. Facts were checked on 12 December 2026 against the sources listed above. I could not open the Australian Signals Directorate’s own report, so figures from it are as summarised by the sources cited. There are no screenshots in this article.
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
          <Link href="/claude-opus-sonnet-5-6" className="card-hover rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--card)] p-5 sm:text-right">
            <p className="eyebrow text-[var(--text-tertiary)] mb-2">Next article →</p>
            <p className="display-sm text-[18px] text-[var(--text-primary)]">Claude Opus 5.6, Sonnet 5.6 and Duet</p>
          </Link>
        </div>
      </section>
    </>
  );
}
