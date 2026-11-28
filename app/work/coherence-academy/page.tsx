import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Coherence Academy case study - Ayush Juvekar",
  description:
    "One platform for a coaching class, on web, iOS and Android: fees, in-app OMR grading, AI-assisted marking with a human in the loop, and proctored online tests.",
};

const snapshot = [
  {
    label: "Role",
    value: "Sole software engineer, Coherence Academy, Pune (Aug 2026 to present)",
  },
  {
    label: "Users",
    value: "8 admins, 105 Class 11 students and their families",
  },
  {
    label: "Platforms",
    value:
      "Web app (live); native iOS and Android apps (in internal testing)",
  },
  {
    label: "Stack",
    value:
      "TypeScript, React 19, TanStack Start, Vite+, Effect v4, libSQL/SQLite, Tailwind, Playwright, Vitest; Swift, SwiftUI, XcodeGen; Kotlin, Jetpack Compose, CameraX, ML Kit; LiteRT, OpenCV.js, Typst, Vercel",
  },
];

const features = [
  {
    title: "Fees and payments",
    body: "UPI payment-proof verification, receipts for verified payments, and fee reports that can count payments still under verification.",
  },
  {
    title: "OMR grading in the app",
    body: "Students' MCQ answer sheets are scanned and graded in-app, about 50 students per test.",
  },
  {
    title: "AI-assisted marking of written work",
    body: "Assignments and exam papers are checked against admin rubrics, with an admin always able to recheck.",
  },
  {
    title: "Proctored online tests",
    body: "With AI typesetting of questions and a downloadable report for each attempt.",
  },
  {
    title: "Attendance, assignments and recorded lectures",
    body: "Including assignment hand-in of up to 30 pages, and parents handing in for their child.",
  },
  {
    title: "Family portal",
    body: "A Home screen for families on phones.",
  },
  {
    title: "Sign-in",
    body: "MSG91 OTP, with a web hand-off for the native apps.",
  },
];

const decisions = [
  {
    title: "Moving the web app off Next.js",
    body: [
      "I migrated it to TanStack Start on Vite (later Vite+), with Effect v4 for typed effects and errors and libSQL/SQLite for storage. The migration shipped as stacked, independently deployable PRs, and each decision is written up as an ADR (40+ and counting).",
    ],
  },
  {
    title: "OMR that copes with real paper",
    body: [
      "I moved production to an in-process OMR reader and deleted the separate worker. The reader handles sheets photographed on curled or creased paper, tilted name and roll-number boxes, and older sheets printed without a direction cue. When an admin has confirmed a phone scan and the server reads the same answers, the result goes straight to the student.",
    ],
  },
  {
    title: "Keeping a human in the AI marking loop",
    body: [
      "Instead of admins drawing answer areas on every page, the AI finds the answers itself. It checks up to five papers at once, transcribes answers word for word in LaTeX, and returns a Corrected copy typeset with Typst. Every AI-checked paper is saved with its Corrected copy, and an admin can recheck any paper with feedback.",
      "Marking runs on Claude Haiku through the Anthropic API, reached via Vercel's OIDC integration so no long-lived API key is stored. In November 2026 I moved it there from OpenAI's GPT models, and the model is upgraded as newer versions ship.",
    ],
  },
  {
    title: "Tests that are hard to copy",
    body: [
      "Online test questions are compiled to images by the app's own Typst compiler, so they can't be copied as text. Each student gets questions in their own order, and solutions are shown question by question in that order. I dropped a single solutions PDF because it gave the paper order away.",
    ],
  },
  {
    title: "Privacy for families",
    body: [
      "I stopped sending ranks and batch averages to families, so a parent sees their own child's progress and not a league table.",
    ],
  },
  {
    title: "Native apps, not a web wrapper",
    body: [
      "The iOS app is SwiftUI with XcodeGen and a shared CoherenceCore Swift package; the Android app is Kotlin and Jetpack Compose with CameraX and the ML Kit Document Scanner. Both run LiteRT on device, and both keep feature parity with the web for the family portal, admin console, assignments, data editor and view-as-student tooling. Builds are signed for debug, preview and release.",
      "Both apps are in internal testing for now, Android through APK builds and iOS on a test iPhone. Android will go to the Play Store first, once the web app is where I want it.",
    ],
  },
  {
    title: "Tests that stay fast and cheap",
    body: [
      "The web app has 330+ unit, Effect and Playwright browser tests, each running on an isolated database, with production and testing data kept strictly apart. The full browser suite runs nightly, local checks run only the specs nearest a change, and Vercel previews build only on request. Previews had been 71% of the project's build minutes and most were never opened, so this cut the build bill.",
    ],
  },
];

const results = [
  "Excel, Classplus and ZipGrade are replaced by one platform.",
  "Live and used daily by 8 admins and 105 students.",
  "MCQ tests of about 50 students are graded in the app.",
  "Admins, students and parents have all said they're happy with how the platform looks, how reliably it saves their data and how easily they find what they need.",
];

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

export default function CoherenceAcademyCaseStudy() {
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
              href="/#experience"
              className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-500"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to experience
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
          Coherence Academy: one platform for a coaching class, on web, iOS and
          Android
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
            The academy ran its operations from Excel sheets on one laptop.
            Recorded lectures lived in Classplus and MCQ tests were graded in
            ZipGrade, and both admins and students found those tools hard to
            use. Nothing connected fees, tests, attendance and assignments, so
            every report meant stitching spreadsheets together.
          </p>
        </section>

        <section className="mb-16" aria-labelledby="built">
          <SectionHeading id="built">What I built</SectionHeading>
          <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
            One platform that replaces all three tools, with a web app for
            admins and native apps for students and families:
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
          <SectionHeading id="decisions">Technical decisions</SectionHeading>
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
          <ul className="space-y-3">
            {results.map((result) => (
              <li
                key={result}
                className="flex gap-3 text-[var(--text-secondary)] leading-relaxed"
              >
                <span
                  className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>{result}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16" aria-labelledby="latest">
          <SectionHeading id="latest">Latest additions</SectionHeading>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            In late November I shipped a family Home screen in the Coherence
            gold-and-graphite brand, and a Parent&apos;s Daily Rating that a
            parent confirms with fingerprint or Face ID.
          </p>
        </section>

        <section aria-labelledby="alongside">
          <SectionHeading id="alongside">Alongside the platform</SectionHeading>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            I also built registration and UPI payment sites for Campus Connect
            and Mission 95 (100+ registrations each), and a Google Sheets
            ranking script for COEP Campus Connect (300+ students).
          </p>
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
