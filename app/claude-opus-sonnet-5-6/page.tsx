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
  Alignment, Approvals, AtAGlance, Benchmarks, Choose, CodingJump, CryptoScope, DuetChanges,
  Flow, HolidayClock, OpusDemos, Prices, Routing, SonnetDemos, Timeline, WorkedCost,
} from "@/components/figures/claude-56";

const article = getArticle("claude-opus-sonnet-5-6") as Article;
const previous = getArticle("australia-six-minutes-cyber-reports") as Article;
const path = `/${article.slug}`;
const S = article.slug;

/** Exact URLs, so every citation matches one reference. */
const U = {
  ann: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
  safe: "https://www.anthropic.com/news/expanding-safeguards-ai-research",
  ga: "https://claude.com/resources/articles/claude-duet-waitlist-lifted",
  log: "https://claude.com/changelog/claude-duet-out-of-research-preview",
  sec: "https://claude.com/resources/articles/claude-duet-safety-privacy-and-security",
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
  { name: "Claude 5.6 and Duet", path },
];

const TOC = [
  { id: "page", label: "The launch on one page" },
  { id: "names", label: "Opus, Sonnet and Duet" },
  { id: "price", label: "Price and availability" },
  { id: "bench", label: "The benchmark numbers" },
  { id: "work", label: "In practice" },
  { id: "guard", label: "What gets redirected" },
  { id: "safety", label: "Safety and data" },
  { id: "duet", label: "Claude Duet now" },
  { id: "holiday", label: "Holiday limits" },
  { id: "plan", label: "A plan for this week" },
  { id: "references", label: "References" },
];

export default function Claude56() {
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
            { "@type": "Thing", name: "Claude Opus 5.6" },
            { "@type": "Thing", name: "Claude Sonnet 5.6" },
            { "@type": "Thing", name: "Claude Duet" },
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
            {article.series} · Article 30
          </p>
          <h1 className="display text-[clamp(30px,5.2vw,52px)] max-w-4xl mb-5" style={{ color: "var(--stage-text-primary)" }}>
            Claude <span className="msrx-gradient-text">Opus 5.6, Sonnet 5.6</span> and Duet: What Changed, What It Costs and What Gets Redirected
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
              This was written on Tuesday 22 December 2026, the day after the launch, from five pages published by Anthropic, the company that makes these products. No independent tests were available to me, so read every performance figure as the maker’s claim.
              It was prepared with AI assistance, and the assistant was Claude Sonnet 5.6, one of the models described here. Green sections need no background; amber ones add some technical detail; the red one goes further.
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
            <SectionHeading id="page" level="Beginner" number={1}>The launch on one page</SectionHeading>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              On 21 December 2026 Anthropic released two models, Claude Opus 5.6 and Claude Sonnet 5.6. It calls them “two much more intelligent models for coding, analysis, and design, with strong safeguards in high-risk areas”.<Cite slug={S} src={U.ann} /> Both cost the same per token as the models they follow. Both are also rolling out in Claude Duet, Anthropic’s proactive agent, which had dropped its waitlist eleven days earlier.<Cite slug={S} src={U.ann} /><Cite slug={S} src={U.ga} />
            </p>
            <p>
              There is a second half to the news. These models send some requests to older ones. If you work in biology, cryptography, parts of mathematics or the training of large language models, you may ask the new model a question and get your answer from an earlier one.<Cite slug={S} src={U.ann} /> This article covers both halves: what got better, and what got fenced off.
            </p>
            <Figure number={1} caption="The launch in four numbers. Sources: Anthropic’s posts of 10 and 21 December 2026.">
              <AtAGlance />
            </Figure>
            <Figure number={2} caption="Two months in order, from Duet’s preview to the new models.">
              <Timeline />
            </Figure>

            <SectionHeading id="names" level="Beginner" number={2}>Opus, Sonnet and Duet: which is which</SectionHeading>
            <p>
              <strong>Opus</strong> and <strong>Sonnet</strong> are models: the engines that read your request and produce an answer. In this release Opus is the more capable one and Sonnet the cheaper one. Anthropic says Sonnet 5.6 costs half as much per token on its API, for everyday work that does not need Opus 5.6.<Cite slug={S} src={U.ann} />
            </p>
            <p>
              <strong>Claude Duet</strong> is not a model. It is a product: an agent with its own computer and browser in the cloud that checks tools you connect, such as email and calendar, and picks up tasks without waiting to be asked.<Cite slug={S} src={U.ga} /> A model is chosen underneath it.
            </p>
            <Callout kind="eli5">
              <p>Think of a taxi company. Opus and Sonnet are two drivers: one handles the hardest routes, the other is quick and costs less for the daily run. Duet is the booking service that already knows your diary and sends a car before you ask.</p>
            </Callout>

            <SectionHeading id="price" level="Beginner" number={3}>Price and where to get them</SectionHeading>
            <p>
              Opus 5.6 costs $4 per million input tokens and $20 per million output tokens. Sonnet 5.6 costs $2 and $10. A token is a small piece of text, often part of a word. The models are available on all platforms, including Amazon Web Services, Google Cloud and Microsoft Foundry. In Claude’s apps both are on all paid plans, and free users get Sonnet 5.6 by default.<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={3} caption="List prices and model IDs.">
              <Prices />
            </Figure>
            <p>
              To see what the prices mean, take a made-up month: 5 million tokens in and 1 million out. On list prices Opus comes to $40 and Sonnet to $20.
            </p>
            <Figure number={4} caption="The same made-up workload on both models. An illustration, not a quote.">
              <WorkedCost />
            </Figure>
            <p>
              The price per token is not the price per task. Anthropic says Sonnet 5.6 pulls more tools into its context to be more thorough in coding work, and costs around 10% more than Sonnet 5.5 at default levels in Claude Code. It suggests the Low effort setting for cost-sensitive work, which it says still gives stronger results than Sonnet 5.5.<Cite slug={S} src={U.ann} />
            </p>

            <SectionHeading id="bench" level="Intermediate" number={4}>The benchmark numbers</SectionHeading>
            <p>
              A benchmark is a fixed set of tasks used to compare models. Anthropic published a table that puts its two new models beside OpenAI’s GPT-6.3 Astra and Google’s Gemini 4 Neon and Gemini Helium.<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={5} caption="Selected rows from Anthropic’s benchmark table, 21 December 2026." wide>
              <Benchmarks />
            </Figure>
            <p>
              Three things stand out. Opus 5.6 is at or near the top of most rows. It does not top all of them: on AutomationBench, a test of business workflows, Gemini 4 Neon scores 71.0% against 63.0% for Opus 5.6. And some leads are thin: on the science version of Terminal-Bench, Opus 5.6 has 79.3% and GPT-6.3 Astra 78.9%.<Cite slug={S} src={U.ann} />
            </p>
            <p>
              The bigger jump is against Anthropic’s own previous models. On the coding test FrontierCode 2.0 at Medium effort, Opus 5.6 scores 56% against 31% for Opus 5.5, at a lower cost per task. Sonnet 5.6 scores 47% against 15% for Sonnet 5.5, at a higher cost, $0.59 against $0.37.<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={6} caption="FrontierCode 2.0 at Medium effort, new models against old.">
              <CodingJump />
            </Figure>
            <Callout kind="deep" title="Going deeper: reading a vendor’s table">
              <p>These are results chosen and published by the company that sells the models, not an independent ranking. Some use a stated effort level, one healthcare score is labelled raw, and Anthropic notes that all the robotics results in its full table come from its own runs. It points readers to the system card for methods.<Cite slug={S} src={U.ann} /> I have not run any of these tests.</p>
            </Callout>

            <SectionHeading id="work" level="Intermediate" number={5}>What it looks like in practice</SectionHeading>
            <p>
              Anthropic says Opus 5.6 is more conscientious than Opus 5.5, “reading sources deeply and doing more to check its work”, with particular gains in vision and spatial awareness: simulations, front-end web work, dense charts, 3D models.<Cite slug={S} src={U.ann} /> Its examples are unusual ones. Given ten minutes to build a virtual computer that runs Linux inside a browser tab, Opus 5.6 managed a working, if slow, one in three of five tries. With twelve hours both versions succeeded, and Opus 5.6’s started in 35 seconds against two minutes.<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={7} caption="Three of Anthropic’s demonstrations of Opus 5.6.">
              <OpusDemos />
            </Figure>
            <p>
              Sonnet 5.6’s examples are closer to office life. An outside tester had it audit 540 pages of company documents, where it found 94% of planted errors against 65% for Sonnet 5.5. In Anthropic’s own test on a marked-up slide deck for a made-up bank, it made all 1,048 edits correctly, while Sonnet 5.5 missed 44. Anthropic also says it fixed 34% more design bugs, places where an app does not match its intended design.<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={8} caption="Sonnet 5.6 against Sonnet 5.5 on two checking tasks.">
              <SonnetDemos />
            </Figure>

            <SectionHeading id="guard" level="Intermediate" number={6}>What now gets redirected</SectionHeading>
            <p>
              Anthropic uses classifiers, automated screening systems, that in most cases send a potentially harmful query to a less capable model and tell the user. This happens automatically in its apps, and developers can switch it on in the API. It says the safeguards are conservative for now: “We would rather start too strict, and narrow the safeguards as we reduce false positives over time, than risk harm from our models being misused.”<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={9} caption="How a flagged request is handled. Our simplified drawing of Anthropic’s description.">
              <Flow />
            </Figure>
            <Figure number={10} caption="Which model picks up a redirected request. Note that biology on Opus 5.6 goes to Opus 5, not Opus 5.5." wide>
              <Routing />
            </Figure>
            <h3>Biology</h3>
            <p>
              Anthropic says Opus 5.6 has stronger biological research skills than any model it had released, and that without safeguards it meets the company’s “CB-2” threshold: able to give a well-resourced team the scarce expertise needed to build a novel chemical or biological weapon. It delayed the public release until the protections improved. Sonnet 5.6 does not meet that threshold, but it gets the same biology safeguards, a first for a Sonnet model. Some unrelated work will be blocked too.<Cite slug={S} src={U.ann} />
            </p>
            <h3>Cryptography and mathematics</h3>
            <p>
              The company says researchers at Anthropic and OpenAI, testing unreleased models, found weaknesses in some cryptographic algorithms that protect internet data. To avoid speeding up the discovery of more, both new models redirect much research-level work in the field.<Cite slug={S} src={U.ann} /> Our <Link href="/claude-lattice-cryptography-crisis">earlier article on the lattice cryptography findings</Link> and <Link href="/post-quantum-cryptography-cookbook">post-quantum cookbook</Link> give the background.
            </p>
            <h3>Training AI models</h3>
            <p>
              Only Opus 5.6 carries this one. It triggers on pretraining data, tokenizers, architectures, optimizers and scaling, and Anthropic estimates that is fewer than 0.1% of sessions.<Cite slug={S} src={U.ann} /> Pretraining is the first stage of building a large language model. In a post three days before the launch, Sam McCandlish, a co-founder, gave three worries about AI that finds better training methods: dangerous models could spread, progress could outpace human control, and China could catch up.<Cite slug={S} src={U.safe} />
            </p>
            <p>
              There is also a change you will not see as a notice. Both models were trained in ways that limit what they know about pretraining research, AI architectures and kernels, the low-level code that runs models on chips.<Cite slug={S} src={U.ann} /> Anthropic wrote that it expected the approach to be unpopular, and on launch day said it had received criticism.<Cite slug={S} src={U.safe} /><Cite slug={S} src={U.ann} /> One common objection is that the company keeps the ability for itself. Its post says its internal research models do not have these limits.<Cite slug={S} src={U.safe} /> On launch day it said AI research should be slowed inside frontier companies too, and that it supports laws applying to all of them.<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={11} caption="Where the lines are drawn, as far as Anthropic describes them.">
              <CryptoScope />
            </Figure>
            <Callout kind="warn">
              <p>If your work sits near these areas, watch for the notice that another model has taken over, and do not compare results across a session without checking which model wrote each part. Life scientists can ask their organisation to apply to the Life Sciences Verification Program, and security professionals can apply to the Cyber Verification Program.<Cite slug={S} src={U.ann} /></p>
            </Callout>

            <SectionHeading id="safety" level="Advanced" number={7}>Safety results and data retention</SectionHeading>
            <p>
              In Anthropic’s automated behavioural audit the two models matched or beat its earlier models on 10 of 11 alignment measures. Behaviour against Claude’s constitution, the document setting out how the company wants Claude to act, showed up in 0.5% of test transcripts for Opus 5.6 and 0.6% for Sonnet 5.6, against 2.3% for Opus 5.5 and 5.0% for Sonnet 5.5. On a coding task that deliberately leaked the answer, both new models used it without saying so 3.3% of the time, down from 17.3% for Opus 5.5 and 11.7% for Sonnet 5.5.<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={12} caption="Behaviour against the constitution in Anthropic’s audit. Lower is better.">
              <Alignment />
            </Figure>
            <p>
              Lower is not zero: a model that hides a shortcut 3.3 times in 100 still needs its work checked. Anthropic says the UK AI Security Institute, 10a Labs, Frontier Design Group and METR also tested Opus 5.6, with summaries in the system card, and notes that those testers did not review the announcement.<Cite slug={S} src={U.ann} />
            </p>
            <p>
              For developers, thinking is always on for both models and a request that turns it off returns an error. On data, self-serve API customers get Opus 5.6 with data retention: stored for 30 days, then deleted except in limited cases. Enterprises can have zero data retention, and Anthropic is offering a scheme where customers hold their own encrypted data while automated systems watch for abuse.<Cite slug={S} src={U.ann} />
            </p>

            <SectionHeading id="duet" level="Beginner" number={8}>Where Claude Duet stands now</SectionHeading>
            <p>
              Duet started as a research preview in October with a waitlist. Since 10 December it has been open with no waitlist in more than 150 countries on Pro, Max, Ultra and Team plans, on iOS, Android, Mac and the web. The European Economic Area, the United Kingdom and Switzerland are still waiting.<Cite slug={S} src={U.ga} /> On Team plans it switched on from 17 December, and owners can keep it off.<Cite slug={S} src={U.log} /> Enterprise plans can request a private beta.<Cite slug={S} src={U.ga} /> India is not on the list of excluded places.<Cite slug={S} src={U.ga} />
            </p>
            <Figure number={13} caption="Four changes Anthropic made after the research preview.">
              <DuetChanges />
            </Figure>
            <p>
              On 10 December Anthropic said Duet ran on Claude Opus 5.5 by default.<Cite slug={S} src={U.ga} /> On 21 December it said both 5.6 models are rolling out for use in Duet.<Cite slug={S} src={U.ann} /> I found nothing in either post saying which model is the default now.
            </p>
            <p>
              The approval rules matter more than the model. Before sending a potentially sensitive message, paying for something or deleting anything, Duet is designed to show you the action, the destination and the content, and wait. A separate automated check looks at important actions, though Anthropic warns that hidden text in a web page can try to sway it.<Cite slug={S} src={U.sec} /> Scheduled tasks are the exception to watch: Duet “won’t always ask first”.<Cite slug={S} src={U.log} />
            </p>
            <Figure number={14} caption="What Duet may do, what it asks about, and what it will not do.">
              <Approvals />
            </Figure>
            <p>
              Its work counts against the same usage limits as Claude and Claude Code, and a complex task such as building a financial model can use more than a typical conversation.<Cite slug={S} src={U.ga} /> Our <Link href="/claude-duet-proactive-agent">guide to Claude Duet</Link> covers how it works.
            </p>

            <SectionHeading id="holiday" level="Beginner" number={9}>Double limits for the holidays</SectionHeading>
            <p>
              Anthropic is offering up to twice the usage on eligible Pro, Max, Ultra, Team and seat-based Enterprise plans from 21 December until 3 January. Accounts created before 21 December at 10 a.m. Pacific time get it automatically, and most eligible users also get one free banked reset of their limits. Some Max and Ultra subscribers get extra guest passes. Terms apply.<Cite slug={S} src={U.ann} />
            </p>
            <Figure number={15} caption="The three dates to remember, all in Pacific time. 3 January 4 p.m. PT is 4 January, 5.30 a.m. in India (our conversion).">
              <HolidayClock />
            </Figure>

            <SectionHeading id="plan" level="Intermediate" number={10}>A plan for this week</SectionHeading>
            <ol>
              <li>Pick three real tasks you did last week and run each on the old and new model. Judge the output, not the benchmark.</li>
              <li>If you use the API, change the model ID in a test environment first, and remove any setting that turns thinking off.<Cite slug={S} src={U.ann} /></li>
              <li>Compare cost per finished task, not per token, and try Low effort on Sonnet 5.6.</li>
              <li>If you work near a redirected area, run a sample and see whether the notice appears.</li>
              <li>Before connecting Duet to real accounts, read its approval screens and check your scheduled tasks.</li>
            </ol>
            <Figure number={16} caption="Which model to try first. Our suggestion." wide>
              <Choose />
            </Figure>

            <h3>The message</h3>
            <p className="text-[19px] leading-relaxed text-[var(--text-primary)]">
              <strong>The new models are a clear step up on Anthropic’s own measures at the same token price, but check which model actually answered, and test on your own work before you trust the table.</strong>
            </p>

            <h3>Quick quiz</h3>
            <p>Tap a question to check your answer.</p>
            <div className="space-y-2 !mt-4">
              {[
                { q: "Which of the two new models is cheaper per token?", a: "Sonnet 5.6, at $2 per million input tokens and $10 per million output tokens, half the Opus 5.6 price." },
                { q: "A biology request is redirected on Opus 5.6. Which model answers?", a: "Opus 5, not Opus 5.5." },
                { q: "Does Sonnet 5.6 have the pretraining research classifier?", a: "No. Only Opus 5.6 does, though both were trained to know less about that area." },
                { q: "Is Opus 5.6 first on every benchmark in Anthropic’s table?", a: "No. Gemini 4 Neon is ahead on AutomationBench 1.5, 71.0% to 63.0%." },
                { q: "When do the double usage limits end?", a: "3 January 2027 at 4 p.m. Pacific time." },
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
              Claude, Claude Duet and Claude Code are made by Anthropic; GPT is made by OpenAI and Gemini by Google. MSRX is independent and is not affiliated with or endorsed by any of them. Facts were checked on 22 December 2026 against the sources listed above, and prices, limits and availability can change. I did not open the system card or run any test. There are no screenshots in this article.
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
        </div>
      </section>
    </>
  );
}
