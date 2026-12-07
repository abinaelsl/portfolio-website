"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { research, experience, projects, channels, posts, formatDate, avatarPath } from "@/app/lib/data";
import { safeHref } from "@/app/lib/safe-href";
import { Reveal, Stagger, StaggerItem } from "@/app/lib/motion";
import progressData from "@/app/content/progress-summary.json";
import { SiteNav } from "@/app/components/site-nav";
import { SocialRow } from "@/app/components/social-row";
import { CopyEmail } from "@/app/components/copy-email";
import {
  Barcode,
  Brackets,
  CrossMark,
  Label,
  OrbitRings,
} from "@/app/components/orbital";

const spring = { type: "spring" as const, stiffness: 300, damping: 26 };

// HUD section header — crosshair + tracked label + extending rule + index.
function SectionLabel({ children, index }: { children: React.ReactNode; index: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <CrossMark className="text-accent" />
      <h2 className="label text-accent shrink-0">{children}</h2>
      <span aria-hidden className="h-px flex-1 bg-line" />
      <span className="label text-faint shrink-0">{index}</span>
    </div>
  );
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      {/* Lunar backdrop, faded into the page */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image src="/orbital/moon-surface.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-[0.16] dark:opacity-[0.22]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/60 to-bg" />
      </div>
      <div aria-hidden className="hud-grid pointer-events-none absolute inset-0 -z-10 opacity-[0.3]" />

      <div className="max-w-3xl mx-auto px-6 pt-12 pb-14">
        {/* Status strip */}
        <div className="mb-8 flex items-center justify-between">
          <Label dot>Portfolio · @abinaelsl</Label>
          <span className="label text-faint hidden sm:inline">33.59°N / 130.21°E</span>
        </div>

        <Stagger className="flex flex-col sm:flex-row sm:items-center gap-7">
          <StaggerItem className="shrink-0">
            <div className="relative w-28 h-28">
              <div className="w-28 h-28 rounded-lg overflow-hidden border border-line-strong">
                <Image
                  src={avatarPath}
                  alt="Abinael Sarungallo Lumempouw"
                  width={112}
                  height={112}
                  priority
                  sizes="112px"
                  className="object-cover w-full h-full grayscale-[0.2] contrast-[1.05]"
                />
              </div>
              <Brackets inset={-4} size={10} className="text-accent/60" />
            </div>
          </StaggerItem>

          <div className="flex-1 min-w-0">
            <StaggerItem>
              <p className="label text-muted">福岡 / Fukuoka, Japan</p>
            </StaggerItem>
            <StaggerItem>
              <h1 className="mt-3 font-display text-5xl sm:text-6xl uppercase tracking-tight leading-[0.92] text-ink">
                Abinael<br className="hidden sm:block" /> Sarungallo<br className="hidden sm:block" /> Lumempouw
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
                <span className="text-ink font-medium">Research Student, Geotechnical Engineering</span>{" "}
                · <span className="text-accent font-medium">Kyushu University</span>
              </p>
              <p className="mt-1.5 text-sm sm:text-base text-muted leading-relaxed">
                I model things, build things, and check whether they hold up.
              </p>
            </StaggerItem>
            <StaggerItem>
              <SocialRow className="mt-5 flex items-center gap-3.5" />
            </StaggerItem>
          </div>
        </Stagger>
      </div>
    </section>
  );
}

// ── About ─────────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="max-w-3xl mx-auto px-6 py-12 border-t border-line">
      <Reveal>
        <SectionLabel index="01 / About">About</SectionLabel>
        <div className="space-y-4 text-muted leading-relaxed text-base">
          <p>
            I&apos;m Abinael, an Indonesian engineer-in-training living in Fukuoka since 2022.
          </p>
          <p>
            I&apos;m a research student in{" "}
            <span className="text-ink font-medium">Prof. Hazarika Hemanta</span>&apos;s{" "}
            <span className="text-ink font-medium">Geo-Disaster Prevention Global Lab</span> at
            Kyushu University, where I also serve as lab student leader. I&apos;m studying
            geomechanics and the geotechnical methods that keep infrastructure standing through
            earthquakes. When the M7.1 Kumamoto earthquake struck in July 2026, my professor went out
            to investigate the sections of expressway that had subsided. That&apos;s the kind of work
            I&apos;m here to learn, and Indonesia sits on the same Ring of Fire.
          </p>
          <p>
            Before that, my degree project (B.Sc., School of Interdisciplinary Science and Innovation,
            2026, supervised by{" "}
            <span className="text-ink font-medium">Prof. Hazarika Hemanta</span> and{" "}
            <span className="text-ink font-medium">Prof. Hironobu Kan</span>) asked how
            Indonesia&apos;s 36 m² &ldquo;Type 36&rdquo; house could get close to net-zero on a
            homeowner&apos;s budget. The answer turned out to be roof and wall insulation that pays for
            itself in about a year.
          </p>
          <p>
            I&apos;ve also spent three years teaching: as a TA for Prof. Jan Brezina&apos;s Math for
            ISI, for Prof. Hazarika&apos;s Geotechnical Disaster Prevention and Sustainability course,
            and in the Faculty of Science&apos;s English conversation programme.
          </p>
          <p>
            I like building as much as modelling:{" "}
            <span className="text-accent font-medium">Status Maxx</span>, a fintech app I coded
            myself; an offline AI assistant running on a local LLM; and the other experiments below.
            Outside the lab I work in HR at J-PRO NET Cooperative, placing Indonesian and Filipino
            workers with Japanese companies, and I help manage my family&apos;s investments back home.
          </p>
          <p>I work in Japanese, Bahasa Indonesia and English.</p>
        </div>
      </Reveal>
    </section>
  );
}

// ── Research ────────────────────────────────────────────────────────────────────
function Research() {
  return (
    <section id="research" className="max-w-3xl mx-auto px-6 py-12 border-t border-line">
      <Reveal>
        <SectionLabel index="02 / Research">Research</SectionLabel>
      </Reveal>
      <div className="space-y-6">
        {research.map((p, i) => {
          const external = p.href.startsWith("http");
          const body = (
            <>
              <p className="font-medium text-ink group-hover:text-accent transition-colors leading-snug">
                {p.title}
              </p>
              <p className="mt-1 text-sm text-muted">{p.authors}</p>
              <p className="font-mono text-xs text-faint mt-0.5">{p.venue}</p>
              {p.description && (
                <p className="mt-2 text-sm text-muted leading-relaxed">{p.description}</p>
              )}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono text-[11px] px-2 py-0.5 rounded border border-accent/30 text-accent">
                    {t}
                  </span>
                ))}
              </div>
            </>
          );
          return (
          <Reveal key={p.title} delay={i * 0.06}>
            {p.href ? (
              <a
                href={safeHref(p.href)}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group block pl-4 border-l-2 border-line
                           hover:border-accent transition-colors duration-200
                           rounded-r-md focus-visible:outline-none"
              >
                {body}
              </a>
            ) : (
              <div className="pl-4 border-l-2 border-line">{body}</div>
            )}
          </Reveal>
        );
        })}
      </div>
    </section>
  );
}

// ── Experience ──────────────────────────────────────────────────────────────────
function Experience() {
  return (
    <section id="experience" className="max-w-3xl mx-auto px-6 py-12 border-t border-line">
      <Reveal>
        <SectionLabel index="03 / Teaching">Teaching &amp; Experience</SectionLabel>
      </Reveal>
      <div className="space-y-10">
        {experience.map((g) => (
          <div key={g.group}>
            <Reveal>
              <h3 className="label text-faint mb-4">{g.group}</h3>
            </Reveal>
            <div className="space-y-5">
              {g.items.map((e, i) => (
                <Reveal key={e.role + (e.date ?? "")} delay={i * 0.04}>
                  <div className="pl-4 border-l-2 border-line">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-4">
                      <p className="font-medium text-ink leading-snug">{e.role}</p>
                      {e.date && (
                        <p className="font-mono text-xs text-faint shrink-0 tabular-nums">{e.date}</p>
                      )}
                    </div>
                    {e.org && <p className="mt-1 text-sm text-muted">{e.org}</p>}
                    {e.detail && (
                      <p className="mt-1.5 text-sm text-muted leading-relaxed">{e.detail}</p>
                    )}
                    {e.link && (
                      <a
                        href={safeHref(e.link.href)}
                        {...(e.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="label mt-2 inline-flex items-center gap-1 text-accent hover:opacity-80
                                   transition-opacity rounded-md focus-visible:outline-none"
                      >
                        {e.link.label}
                        <span aria-hidden>{e.link.href.startsWith("http") ? "↗" : "→"}</span>
                      </a>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Projects ────────────────────────────────────────────────────────────────────
function Projects() {
  const reduce = useReducedMotion();
  return (
    <section id="projects" className="max-w-3xl mx-auto px-6 py-12 border-t border-line">
      <Reveal>
        <SectionLabel index="04 / Projects">Projects</SectionLabel>
      </Reveal>
      <div className="space-y-5">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <motion.div
              whileHover={reduce ? undefined : { y: -3 }}
              transition={spring}
              className="group relative rounded-[var(--radius-panel)] border border-line bg-surface/60 backdrop-blur-sm p-5
                         hover:border-line-strong transition-colors duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <Link href={`/projects/${p.slug}`} className="rounded-md focus-visible:outline-none">
                    <h3 className="font-heading font-bold uppercase tracking-wide text-lg text-ink group-hover:text-accent transition-colors">
                      {p.name}
                    </h3>
                  </Link>
                  <p className="label text-accent mt-1">{p.tagline}</p>
                </div>
                {p.href !== "#" && (
                  <a
                    href={safeHref(p.href)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label shrink-0 inline-flex items-center gap-1
                               text-accent border border-accent/40 rounded px-3 py-1.5
                               hover:bg-accent-soft transition-colors duration-200
                               focus-visible:outline-none"
                  >
                    Visit
                    <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </a>
                )}
              </div>
              <p className="mt-3 text-sm text-muted leading-relaxed">{p.description}</p>
              <div className="mt-4 flex items-end justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="font-mono text-[11px] px-2 py-0.5 rounded border border-line text-muted">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={p.writing ?? `/projects/${p.slug}`}
                  className="label shrink-0 inline-flex items-center gap-1
                             text-muted hover:text-accent transition-colors
                             rounded-md focus-visible:outline-none"
                >
                  {p.writing ? "Write-up" : "Case study"}
                  <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ── Writing ─────────────────────────────────────────────────────────────────────
function Writing() {
  const latest = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);
  return (
    <section id="writing" className="max-w-3xl mx-auto px-6 py-12 border-t border-line">
      <Reveal>
        <div className="flex items-center justify-between gap-3 mb-6">
          <CrossMark className="text-accent" />
          <h2 className="label text-accent shrink-0">Writing</h2>
          <span aria-hidden className="h-px flex-1 bg-line" />
          <Link
            href="/writing"
            className="label shrink-0 inline-flex items-center gap-1 text-faint
                       hover:text-accent transition-colors group
                       rounded-md focus-visible:outline-none"
          >
            All
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </Link>
        </div>
      </Reveal>
      <div className="divide-y divide-line border-y border-line">
        {latest.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.06}>
            <Link
              href={`/writing/${post.slug}`}
              className="group flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 py-3.5
                         focus-visible:outline-none rounded-md"
            >
              <time className="font-mono text-xs text-faint shrink-0 sm:w-24 tabular-nums">
                {formatDate(post.date)}
              </time>
              <span className="font-medium text-ink group-hover:text-accent transition-colors">
                {post.title}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ── Content ─────────────────────────────────────────────────────────────────────
function Content() {
  return (
    <>
      <section className="max-w-3xl mx-auto px-6 py-12 border-t border-line">
        <Reveal>
          <SectionLabel index="05 / Channels">Content</SectionLabel>
        </Reveal>
      <div className="grid sm:grid-cols-3 gap-4">
        {channels.map((c, i) => (
          <Reveal key={c.platform} delay={i * 0.06}>
            <a
              href={safeHref(c.href)}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-[var(--radius-panel)] border border-line bg-surface/60 backdrop-blur-sm p-4 h-full
                         hover:-translate-y-0.5 hover:border-line-strong
                         transition-[transform,border-color] duration-200
                         focus-visible:outline-none"
            >
              <p className="font-heading font-bold uppercase tracking-wide text-ink group-hover:text-accent transition-colors">{c.platform}</p>
              <p className="font-mono text-xs mt-0.5 text-faint">{c.handle}</p>
              <p className="mt-2 text-sm text-muted leading-relaxed">{c.description}</p>
            </a>
          </Reveal>
        ))}
      </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-12 border-t border-line">
        <Reveal>
          <SectionLabel index="06 / Prep">Exam Prep</SectionLabel>
        </Reveal>
        <Reveal delay={0.06}>
          <Link
            href="/progress"
            className="group block rounded-[var(--radius-panel)] border border-line bg-surface/60 backdrop-blur-sm p-5 h-full
                       hover:-translate-y-0.5 hover:border-line-strong
                       transition-[transform,border-color] duration-200
                       focus-visible:outline-none"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-heading font-bold uppercase tracking-wide text-ink group-hover:text-accent transition-colors">
                Kyudai Special Exam &middot; Progress
              </p>
              <p className="font-mono text-[11px] text-accent tabular-nums">
                {progressData.daysRemaining} days
              </p>
            </div>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Mathematics &amp; Geomechanics &mdash; every topic learned, every drill item closed,
              and what remains. One target: {progressData.examDate}.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-1.5 flex-1 rounded-full bg-line overflow-hidden">
                <div
                  className="h-full bg-accent"
                  style={{
                    width: `${Math.round(
                      (progressData.itemsDone / progressData.itemsTotal) * 100
                      )}%`,
                      }}
                      />
                      </div>
                      <span className="font-mono text-[11px] text-muted tabular-nums shrink-0">
                      {progressData.itemsDone}/{progressData.itemsTotal}
                      </span>
              <span
                aria-hidden
                className="text-accent text-sm transition-transform duration-200 group-hover:translate-x-0.5"
              >
                &rarr;
              </span>
            </div>
          </Link>
        </Reveal>
      </section>
    </>
  );
}

// ── Footer / Contact ──────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer id="contact" className="border-t border-line mt-auto relative overflow-hidden">
      <Reveal>
        <div className="max-w-3xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <p className="font-heading font-bold uppercase tracking-wide text-ink">
              Abinael Sarungallo Lumempouw
            </p>
            <div className="mt-1.5 text-sm">
              <CopyEmail />
            </div>
          </div>
          <div className="flex items-center gap-5">
            <OrbitRings className="h-10 w-10" />
            <SocialRow className="flex items-center gap-4" />
          </div>
        </div>
        <div className="max-w-3xl mx-auto px-6 pb-8 flex items-end justify-between gap-4">
          <p className="label text-faint">
            © {new Date().getFullYear()} Abinael Sarungallo Lumempouw · All rights reserved · @abinaelsl
          </p>
          <Barcode seed="ABINAEL-SL-2026" height={22} className="w-28 text-ink/60" />
        </div>
      </Reveal>
    </footer>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <About />
        <Research />
        <Experience />
        <Projects />
        <Writing />
        <Content />
      </main>
      <Footer />
    </>
  );
}
