import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Job-search agent case study - Ayush Juvekar",
  description:
    "A daily pipeline where code finds and scores roles and a Claude agent triages every one, tailors the resume and submits the simple applications itself.",
};

const snapshot = [
  {
    label: "Role",
    value:
      "Sole engineer: designed and built it for my own job search (Nov 2026 to present)",
  },
  {
    label: "Users",
    value: "Me, as the candidate it applies for",
  },
  {
    label: "Runs on",
    value:
      "My Linux machine on systemd timers, with a live tracker web app, a Google Sheet and a daily email briefing",
  },
  {
    label: "Stack",
    value:
      "TypeScript, Node, Playwright with Chromium, Gmail, Sheets and Drive APIs, Typst, Lakebed, Vitest, systemd; a Claude agent in T3 Code, run each morning at 8 from a runbook in the repo",
  },
];

const features = [
  {
    title: "Discovery",
    body: "Pulls postings from 59 company boards (29 Greenhouse, 12 Ashby, 8 Lever, 7 direct career pages, 3 Phenom sites), two remote job feeds, and saved LinkedIn and Naukri searches.",
  },
  {
    title: "Scoring",
    body: "A rules-based matcher scores each role on title, stack overlap, location (Pune and remote-from-India first) and experience asked for, and turns that into a confidence score.",
  },
  {
    title: "Agent triage",
    body: "An LLM agent reads every unsorted role and either promotes it or discards it, so nothing is left unsorted at the end of a run.",
  },
  {
    title: "Tailored materials",
    body: "A resume and, when a form asks for one, a cover letter, compiled with Typst from my audited profile, plus drafted answers to each form's own questions.",
  },
  {
    title: "Applying",
    body: "The agent submits straightforward Greenhouse, Lever and Ashby forms in a browser. Anything behind a login, a CAPTCHA, an email-to-apply or a take-home goes to an Apply by hand list with its answers and PDFs ready.",
  },
  {
    title: "Inbox tracking",
    body: "A Gmail sync every 10 minutes matches confirmations, rejections and recruiter replies to the roles they belong to and updates their status.",
  },
  {
    title: "Tracker and briefing",
    body: "A live tracker web app with Google sign-in, a two-tab Google Sheet, and a morning briefing email with the day's queues, recruiter updates and a skill radar of what the market is asking for.",
  },
];

const flow = [
  "Discover postings",
  "Score with rules",
  "Agent triage",
  "Discard, submit, or prepare for me",
  "Gmail sync updates the tracker",
];

const decisions = [
  {
    title: "Code for what repeats, an agent for judgment",
    body: [
      "Fetching, scoring, Typst compiling and syncing are plain TypeScript run by a 07:30 IST systemd timer. The calls that need judgment, like whether a role really fits, what a form is actually asking and how to answer it honestly, go to a Claude agent that runs in T3 Code at 08:00 IST, follows a written runbook in the repo, and works through a small CLI (triage:candidates, then a JSON patch for triage:apply).",
    ],
  },
  {
    title: "No review queue",
    body: [
      "The agent must make a promote-or-discard call on every unsorted role and loop until none are left. Before that, the first runs on 21 Nov left 254 and 266 roles staged for review; by 28 Nov the briefing had 7.",
    ],
  },
  {
    title: "Years of experience as a soft signal",
    body: [
      "Posted \"3 to 5+ years\" often works as a spam filter, so the agent weighs the actual scope and stack against my production work and only discards on seniority when the role is genuinely out of reach, such as Staff or multi-team lead roles.",
    ],
  },
  {
    title: "Read the real form, not the scraped one",
    body: [
      "HTML inspection misses Lever card labels, conditional fields and required markers, so the agent opens each form in a browser, writes answers grounded only in my audited profile, and saves the verified field list back to the tracker.",
    ],
  },
  {
    title: "Guardrails before speed",
    body: [
      "It never bypasses a CAPTCHA, Cloudflare check or login wall, and never invents metrics, employers or skills. Auto-submit needs confidence of at least 0.85, an allowed board (Greenhouse, Lever or Ashby) and zero unmapped required fields, under a daily cap. Email-to-apply roles stay with me, to send from my own Gmail.",
      "When Greenhouse emails a security code after submit, the agent uses only a code that arrived after it pressed submit, for the same company.",
    ],
  },
  {
    title: "Tracking that keeps up on its own",
    body: [
      "A Gmail sync every 10 minutes matches confirmations and rejections to their roles and promotes the status; edits and dismissals I make in the tracker sync back. When I found the briefing was missing recruiter mail because the 10-minute sync had already marked it seen, I changed it to show all recruiter mail since the last briefing.",
    ],
  },
  {
    title: "A skill radar that points at my own gaps",
    body: [
      "Every run counts which skills the postings ask for and flags the ones missing from my profile. By 6 Dec it had counted 9,561 postings, and \"LLM / AI Agents\" topped the list at 2,483.",
    ],
  },
  {
    title: "Failing loudly",
    body: [
      "On 29 Nov the briefing simply didn't arrive, because Google had ended the saved sign-in and the only alert channel was Gmail itself. I added a desktop alert and an alerts log for any failed scheduled run, named the expired sign-in clearly, kept the daily run going when one Google step fails, and put every job behind one lock so runs queue instead of overwriting each other. A third timer now checks Workday and other candidate portals every 4 hours.",
    ],
  },
];

const results = [
  "28 applications sent in the first 8 days (21 to 28 Nov 2026): 9 submitted end to end by the agent, 6 I submitted from its prepared packets, and 13 more confirmed by the companies' own emails.",
  "By 5 Dec, 38 applications had gone out, about 31 of them sent by the agent.",
  "Two companies moved me to a next step within days: Hevo Data sent a shortlisting form 5 days after the application, and Grull.Space sent its follow-up form the same day. By 5 Dec four had declined, and none had offered an interview yet.",
  "6,851 postings discovered in a single morning run (28 Nov).",
  "The review backlog went from 266 staged roles on the first run to 7 on 28 Nov.",
  "Built in 5 days, then hardened: 38 commits and 73 Vitest tests by 30 Nov.",
];

const nextSteps = [
  "Get Naukri discovery back. It shows an anti-bot check that the pipeline is built not to bypass; LinkedIn, blocked by a sign-in check for a week, came back on 3 Dec.",
  "Make the briefing's auto-applied count match the tracker.",
  "Shrink the hand-apply list, which is now the bottleneck and is mostly Workday accounts and Lever's hCaptcha.",
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-[var(--text-secondary)] leading-relaxed"
        >
          <span
            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight mb-6"
    >
      {children}
    </h2>
  );
}

export default function JobSearchAgentCaseStudy() {
  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] relative">
      <div className="noise-bg fixed inset-0 pointer-events-none z-50" />

      <header
        id="hero"
        className="border-b border-[var(--border)] bg-[var(--bg-primary)]/80 backdrop-blur-2xl"
      >
        <nav className="container mx-auto px-4 sm:px-6 max-w-6xl py-5 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display italic text-xl font-bold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-500"
          >
            AJ<span className="text-[var(--accent)] not-italic">.</span>
          </Link>
          <div className="flex items-center gap-5 text-sm font-medium">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-500"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to projects
            </Link>
            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-500"
            >
              <FileText size={14} aria-hidden="true" />
              Resume
            </a>
          </div>
        </nav>
      </header>

      <article className="container mx-auto px-4 sm:px-6 max-w-3xl relative py-16 sm:py-24">
        <span className="section-label">Case study</span>
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)] text-balance mb-6">
          Job-search agent: code finds the roles, an agent decides and applies
        </h1>

        <dl className="card p-6 grid gap-4 mt-10 mb-16">
          {snapshot.map((item) => (
            <div
              key={item.label}
              className="grid sm:grid-cols-[7rem_1fr] gap-1 sm:gap-4"
            >
              <dt className="text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent)] sm:pt-0.5">
                {item.label}
              </dt>
              <dd className="text-[var(--text-secondary)] text-sm leading-relaxed">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        <section className="mb-16" aria-labelledby="problem">
          <SectionHeading id="problem">The problem</SectionHeading>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            The roles I want are spread across company career boards
            (Greenhouse, Lever, Ashby, Workday and Phenom sites), LinkedIn,
            Naukri and remote job feeds. Each good one needs a tailored resume,
            honest answers to its own form questions and, sometimes, a cover
            letter. Replies then come back as a mix of confirmations, rejections
            and recruiter mail in Gmail, so keeping track of what I&apos;d
            applied to, and where each one stood, was its own job.
          </p>
        </section>

        <section className="mb-16" aria-labelledby="built">
          <SectionHeading id="built">What I built</SectionHeading>
          <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
            A pipeline that finds roles every morning, sorts every one of them,
            prepares tailored materials, submits the simple applications itself,
            and hands me the rest with everything ready:
          </p>
          <ul className="grid sm:grid-cols-2 gap-4">
            {features.map((feature) => (
              <li key={feature.title} className="card p-5">
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)] mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  {feature.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16" aria-labelledby="decisions">
          <SectionHeading id="decisions">How the agent works</SectionHeading>
          <ol
            className="card p-5 mb-10 flex flex-wrap items-center gap-x-2 gap-y-3 text-sm"
            aria-label="Daily pipeline"
          >
            {flow.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                <span
                  className={
                    step === "Agent triage"
                      ? "px-3 py-1.5 rounded-lg border border-[var(--accent)] text-[var(--accent)] font-semibold"
                      : "px-3 py-1.5 rounded-lg border border-[var(--border)] text-[var(--text-secondary)]"
                  }
                >
                  {step}
                </span>
                {index < flow.length - 1 && (
                  <span className="text-[var(--muted)]" aria-hidden="true">
                    &rarr;
                  </span>
                )}
              </li>
            ))}
          </ol>
          <ol className="space-y-10">
            {decisions.map((decision, index) => (
              <li
                key={decision.title}
                className="grid grid-cols-[2.5rem_1fr] gap-3"
              >
                <span
                  className="font-display text-2xl text-[var(--accent)] leading-none pt-0.5"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mb-3">
                    {decision.title}
                  </h3>
                  <div className="space-y-3">
                    {decision.body.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[var(--text-secondary)] leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-16" aria-labelledby="results">
          <SectionHeading id="results">Results</SectionHeading>
          <BulletList items={results} />
          <div className="grid sm:grid-cols-2 gap-6 mt-10">
            <figure>
              <Image
                src="/work/job-search-agent/tracker-overview.jpg"
                alt="The jobhunt tracker's overview: 9,561 postings scanned, 130 to apply by hand, 41 applied"
                width={750}
                height={671}
                className="rounded-xl border border-[var(--border)]"
              />
              <figcaption className="text-sm text-[var(--muted)] mt-2">
                The tracker&apos;s overview on 6 Dec, by which point 41
                applications had gone out.
              </figcaption>
            </figure>
            <figure>
              <Image
                src="/work/job-search-agent/skills-in-demand.jpg"
                alt="The tracker's Skills in demand view, with LLM / AI Agents at the top"
                width={750}
                height={671}
                className="rounded-xl border border-[var(--border)]"
              />
              <figcaption className="text-sm text-[var(--muted)] mt-2">
                The skill radar on 6 Dec: LLM / AI Agents came up in 2,483 of
                9,561 postings and is marked as a gap.
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="next">
          <SectionHeading id="next">What&apos;s next</SectionHeading>
          <BulletList items={nextSteps} />
        </section>
      </article>

      <footer className="relative py-10 border-t border-[var(--border)]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <Link
            href="/"
            className="font-display italic text-xl font-bold text-[var(--text-primary)]"
          >
            AJ<span className="text-[var(--accent)] not-italic">.</span>
          </Link>
          <p className="text-[var(--muted)]">
            &copy; {new Date().getFullYear()} Ayush Juvekar
          </p>
          <a
            href="#hero"
            className="text-[var(--muted)] hover:text-[var(--accent)] transition-colors duration-500"
          >
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}
