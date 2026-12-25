import { useEffect } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../constants";
import { Footer } from "../Footer";

const CASE_STUDIES = {
  axiomvault: {
    title: "AxiomVault LLC",
    summary:
      "A financial monitoring interface for fraud signals, compliance analytics, and audit workflows.",
    challenge:
      "Present dense financial data and anomaly alerts in a way that remains responsive and usable for teams reviewing sensitive records.",
    approach: [
      "Built data-dense interfaces for anomaly alerts and detailed audit logs.",
      "Virtualized large tables to keep scrolling responsive as datasets grow.",
      "Worked with backend engineers on typed API contracts for real-time fraud metrics.",
    ],
    outcome:
      "Large financial tables maintain 60 FPS scrolling with list virtualization.",
  },
  savecircle: {
    title: "SaveCircle",
    summary:
      "A collections and payout product for Ajo and Esusu groups, cooperatives, and businesses in Nigeria.",
    challenge:
      "Give group administrators a clearer way to follow contributions, exceptions, balances, and payout approvals than paper registers and chat screenshots.",
    approach: [
      "Defined the product specification, roles, permissions, data model, and business rules.",
      "Built a four-step organization onboarding flow and an admin dashboard for collections, arrears, exceptions, and cash in hand.",
      "Created member and payment workflows, unmatched-payment review, maker-checker withdrawals, reconciliation, and billing screens.",
    ],
    outcome: "Frontend MVP built and preparing for pilot.",
  },
  yamlfoods: {
    title: "Yamlfoods",
    summary:
      "A responsive storefront with persistent cart, coupon, and checkout workflows.",
    challenge:
      "Make shopping flows reliable across viewport sizes while keeping cart and checkout state consistent during a visit.",
    approach: [
      "Implemented centralized cart state for persistent cart operations, coupon calculations, and checkout session states.",
      "Built responsive product and checkout layouts with reusable React components.",
      "Used lazy loading and responsive image delivery to reduce the initial page load time.",
    ],
    outcome:
      "Reduced initial page load times by over 30% through lazy loading and responsive image formatting.",
  },
} as const;

type CaseStudySlug = keyof typeof CASE_STUDIES;
const PROJECT_TITLES: Record<CaseStudySlug, string> = {
  axiomvault: "AxiomVault llc",
  savecircle: "SaveCircle",
  yamlfoods: "Yamlfoods",
};

export const CaseStudyPage = ({ slug }: { slug: string }) => {
  const details = CASE_STUDIES[slug as CaseStudySlug];
  const project = PROJECTS.find(
    (item) => item.title === PROJECT_TITLES[slug as CaseStudySlug],
  );

  useEffect(() => {
    if (!details) return;
    document.title = `${details.title} Case Study | Nwafor God'spower Chikamso`;
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    description?.setAttribute("content", details.summary);
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    canonical?.setAttribute(
      "href",
      `https://nwaforgodspower.netlify.app/work/${slug}`,
    );
    const ogTitle = document.querySelector<HTMLMetaElement>(
      'meta[property="og:title"]',
    );
    ogTitle?.setAttribute(
      "content",
      `${details.title} Case Study | Nwafor God'spower Chikamso`,
    );
    const ogDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    ogDescription?.setAttribute("content", details.summary);
    const ogUrl = document.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    );
    ogUrl?.setAttribute(
      "content",
      `https://nwaforgodspower.netlify.app/work/${slug}`,
    );
  }, [details, slug]);

  if (!details || !project) {
    return (
      <main className="mx-auto min-h-screen max-w-3xl px-6 py-24">
        <a
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 dark:text-primary-400"
        >
          <ArrowLeft size={16} /> Back to selected work
        </a>
        <h1 className="mt-12 font-display text-4xl font-bold">
          Case study not found
        </h1>
      </main>
    );
  }

  return (
    <>
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-12 md:px-12">
        <a
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
        >
          <ArrowLeft size={16} /> Back to selected work
        </a>
        <header className="pb-10 pt-16">
          <p className="mb-4 font-mono text-xs uppercase text-zinc-500">
            {project.category} · Case study
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            {details.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {details.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white dark:bg-white dark:text-zinc-900"
            >
              View live project <ArrowUpRight size={16} />
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center rounded-full border border-zinc-300 px-5 py-3 text-sm font-medium dark:border-zinc-700"
            >
              Discuss a similar project
            </a>
          </div>
        </header>
        <div className="aspect-video overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
          <img
            src={project.image}
            alt={`${details.title} product interface`}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
          <section>
            <h2 className="font-display text-xl font-semibold">
              The challenge
            </h2>
            <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">
              {details.challenge}
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl font-semibold">What I built</h2>
            <ul className="mt-3 space-y-3 text-zinc-600 dark:text-zinc-400">
              {details.approach.map((item) => (
                <li
                  key={item}
                  className="border-l-2 border-primary-500 pl-4 leading-relaxed"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <section className="mt-12 border-y border-zinc-200 py-7 dark:border-zinc-800">
          <p className="font-mono text-xs uppercase text-zinc-500">Outcome</p>
          <p className="mt-2 max-w-3xl text-lg font-medium">
            {details.outcome}
          </p>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-sm font-semibold uppercase text-zinc-500">
            Built with
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((technology) => (
              <li
                key={technology}
                className="border border-zinc-200 px-3 py-1.5 text-sm dark:border-zinc-800"
              >
                {technology}
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
};
