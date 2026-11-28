"use client";

import Link from "next/link";
import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { motion } from "motion/react";
import {
  fadeUp,
  springTransition,
  staggerContainer,
  viewport,
} from "@/lib/motion";

const baseExperiences = [
  {
    role: "Teaching Assistant",
    department: "Physics Department",
    company: "Michigan Technological University",
    location: "Houghton, MI",
    period: "Sep 2024 - Apr 24, 2026",
    description:
      "Supervised and graded physics labs for 100+ students across four semesters, guiding experiments, explaining concepts, and providing clear feedback across five lab sections per semester.",
    skills: ["Teaching", "Lab Supervision", "Grading", "Mentoring"],
    current: false,
  },
  {
    role: "Technical Intern",
    department: "CVBDSL Lab",
    company: "Pune Institute of Computer Technology",
    location: "Pune, India",
    period: "Feb 2023 - May 2023",
    description:
      "Analyzed RSA and related encryption approaches in Python/Jupyter during a four-month academic internship, comparing implementation tradeoffs for computational cost and efficiency.",
    skills: ["Python", "Pandas", "NumPy", "Jupyter", "RSA"],
    current: false,
  },
];

const productExperiences = [
  {
    role: "Software Engineer",
    department: "Coherence Academy",
    company: "Web, iOS & Android Platform",
    location: "Pune, India",
    period: "Aug 2026 - Present",
    description: [
      "The academy tracked operations in Excel sheets on one laptop and relied on Classplus (recorded lectures) and ZipGrade (OMR grading), which admins and students found hard to use.",
      "Built the unified web, native iOS, and native Android platform replacing those tools across fees, proctored online tests with AI typesetting and rubric marking, in-app OMR grading (~50 students per MCQ test), classroom attendance, assignments, and recorded lectures. Live for 8 admins and 105 Class 11 students.",
      "Migrated the web app from Next.js to TanStack Start, React 19, Vite+, Effect v4, and libSQL/SQLite across 45 ADRs, guarded by 330+ unit/Effect and Playwright browser tests on isolated databases.",
      "Shipped native Android (Kotlin, Jetpack Compose, CameraX, ML Kit Document Scanner, LiteRT, MSG91 OTP web-handoff, signed debug/preview/release builds) and native iOS (Swift, SwiftUI, XcodeGen, CoherenceCore Swift package, LiteRT, UITests) clients.",
      "Separately built registration and UPI payment sites for Campus Connect and Mission 95 (100+ registrations each) and a Google Sheets ranking script for COEP Campus Connect (300+ students).",
    ],
    skills: [
      "TanStack Start",
      "TypeScript",
      "Effect v4",
      "SwiftUI",
      "Jetpack Compose",
      "LiteRT",
      "libSQL",
      "Playwright",
    ],
    current: true,
    caseStudy: "/work/coherence-academy",
  },
  {
    role: "Freelance Software Developer",
    department: "The Mind Point",
    company: "Course Storefront & LMS",
    location: "Pune, India",
    period: "Aug 2025 - Present",
    description: [
      "Built the production storefront and Convex LMS from scratch in Next.js, React, and TypeScript for a mental health education business, powering courses, quizzes, feedback, certificates, and promo campaigns.",
      "Implemented Clerk authentication, server-authoritative Razorpay/UPI checkout reconciliation with pending-state payment guards, Upstash Redis rate limiting, Resend transactional emails, Google Sheets tracking, and automated integration tests.",
    ],
    skills: [
      "Next.js",
      "TypeScript",
      "Convex",
      "Clerk",
      "Razorpay",
      "Upstash Redis",
      "Resend",
    ],
    current: true,
  },
];

export function Experience() {
  const experiences = [...productExperiences, ...baseExperiences];

  return (
    <section id="experience" className="section-padding relative">
      <div className="absolute inset-0 bg-[var(--bg-secondary)]/40" />
      <div className="absolute top-0 left-0 right-0 accent-line" />

      <div className="container mx-auto px-4 sm:px-6 max-w-6xl relative">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={fadeUp(24)}
          className="text-center mb-16"
        >
          <span className="section-label">Career Journey</span>
          <h2 className="section-heading mb-4">Experience</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg">
            Professional experience across software development, teaching, and
            research.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <motion.div
              initial={{ scaleY: 0, opacity: 0.2 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={viewport}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px origin-top bg-gradient-to-b from-[var(--accent)]/40 via-zinc-700/50 to-transparent md:-translate-x-1/2"
            />

            <motion.div
              variants={staggerContainer(0.16)}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              className="space-y-12"
            >
              {experiences.map((experience, index) => (
                <motion.div
                  key={`${experience.department}-${experience.role}`}
                  variants={fadeUp(28)}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0
                      ? "md:flex-row"
                      : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <motion.div
                    className="absolute left-0 md:left-1/2 top-0 w-4 h-4 -translate-x-[7px] md:-translate-x-1/2 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)] z-10"
                    initial={{ scale: 0.75, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={viewport}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.12,
                    }}
                  >
                    {experience.current && (
                      <motion.span
                        className="absolute inset-0 rounded-full bg-[var(--accent)]/40"
                        animate={{
                          scale: [1, 1.8, 1],
                          opacity: [0.4, 0, 0.4],
                        }}
                        transition={{
                          duration: 2.3,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    )}
                  </motion.div>

                  {/* Card */}
                  <div
                    className={`flex-1 ml-8 md:ml-0 ${
                      index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <motion.div
                      whileHover={{
                        y: -6,
                        borderColor: "rgba(232, 168, 73, 0.18)",
                        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.2)",
                      }}
                      transition={springTransition}
                      className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 transition-all duration-500"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-display text-xl font-semibold text-zinc-100">
                              {experience.role}
                            </h3>
                            {experience.current && (
                              <motion.span
                                className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25"
                                animate={{ opacity: [0.7, 1, 0.7] }}
                                transition={{
                                  duration: 2.4,
                                  repeat: Infinity,
                                }}
                              >
                                Current
                              </motion.span>
                            )}
                          </div>
                          <p className="text-[var(--accent)] font-medium">
                            {experience.department}
                          </p>
                        </div>
                        <span className="text-zinc-500 text-sm font-medium">
                          {experience.period}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-zinc-400">
                        <div className="flex items-center gap-1.5">
                          <Briefcase size={14} className="text-zinc-500" />
                          {experience.company}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-zinc-500" />
                          {experience.location}
                        </div>
                      </div>

                      <div className="space-y-3 mb-5">
                        {[experience.description].flat().map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-zinc-400 text-sm leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {"caseStudy" in experience && experience.caseStudy && (
                        <Link
                          href={experience.caseStudy}
                          className="inline-flex items-center gap-1.5 mb-5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-light)] transition-colors duration-500"
                        >
                          Read the case study
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </Link>
                      )}

                      <div className="flex flex-wrap gap-2">
                        {experience.skills.map((skill) => (
                          <motion.span
                            key={skill}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-white/[0.04] text-zinc-300 border border-white/[0.06]"
                            whileHover={{
                              y: -2,
                              borderColor: "rgba(232, 168, 73, 0.25)",
                              color: "#f0c060",
                            }}
                            transition={springTransition}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
