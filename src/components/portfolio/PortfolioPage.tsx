"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { PortfolioData } from "@/data/portfolio";
import { Reveal } from "@/components/portfolio/Reveal";
import { ParallaxHero } from "@/components/portfolio/ParallaxHero";
import { ScrollProgressBar } from "@/components/portfolio/ScrollProgressBar";
import { Showcase3D } from "@/components/portfolio/Showcase3D";

function SectionHeading({
  kicker,
  title,
  description,
}: {
  kicker?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-2">
      {kicker ? (
        <p className="text-xs font-medium tracking-wide text-sky-300/80">
          {kicker}
        </p>
      ) : null}
      <h2 className="text-balance text-2xl font-semibold sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-sm text-zinc-100/70 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-100/85 backdrop-blur">
      {children}
    </span>
  );
}

function ExperienceTimeline({
  items,
}: {
  items: PortfolioData["experience"];
}) {
  return (
    <div className="relative">
      <div className="absolute left-2 top-0 bottom-0 w-px bg-gradient-to-b from-sky-400/35 via-white/10 to-transparent" />

      <div className="space-y-8">
        {items.map((exp, idx) => (
          <Reveal key={`${exp.company}-${exp.role}`} delayMs={idx * 80}>
            <motion.div
              className="relative pl-8"
              initial={{ opacity: 0, x: -36, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: "easeOut" }}
            >
              <div className="absolute left-0 top-3">
                <motion.span
                  className="block h-3.5 w-3.5 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.65)]"
                  animate={{ scale: [1, 1.35, 1], opacity: [1, 0.6, 1] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: idx * 0.15,
                    ease: "easeInOut",
                  }}
                />
              </div>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-50">
                    {exp.role}
                  </p>
                  <p className="text-sm text-zinc-100/70">
                    {exp.company} • {exp.location}
                  </p>
                </div>
                <p className="text-xs text-zinc-100/60 sm:text-sm">
                  {exp.start} - {exp.end}
                </p>
              </div>

              <ul className="mt-3 space-y-2">
                {exp.bullets.map((b, bi) => (
                  <motion.li
                    key={`${exp.company}-${bi}`}
                    className="text-sm text-zinc-100/80"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.08 + bi * 0.05,
                    }}
                  >
                    <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/5 text-sky-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    </span>
                    {b}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function ProjectsGrid({
  projects,
}: {
  projects: PortfolioData["projects"];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {projects.map((p, idx) => (
        <Reveal key={p.name} delayMs={idx * 90}>
          <motion.a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
            initial={{ opacity: 0, y: 24, rotateX: 10, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.1,
              type: "spring",
              stiffness: 130,
              damping: 16,
            }}
            whileHover={{
              y: -6,
              rotateX: -4,
              rotateY: idx % 2 === 0 ? 4 : -4,
              boxShadow: "0 22px 50px rgba(56, 189, 248, 0.18)",
            }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-sky-500/15 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="pointer-events-none absolute -right-12 -top-14 h-36 w-36 rounded-full bg-sky-400/25 blur-2xl"
              animate={{ x: [0, 10, -12, 0], y: [0, -8, 10, 0] }}
              transition={{
                duration: 9,
                repeat: Infinity,
                ease: "easeInOut",
                delay: idx * 0.4,
              }}
            />
            <div className="relative space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-zinc-50">
                  {p.name}
                </h3>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-100/70">
                  {p.npm ? `v${p.npm.version}` : "Project"}
                </span>
              </div>
              <p className="text-sm text-zinc-100/75">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <div className="pt-1 text-sm font-medium text-sky-200">
                Open
                <span className="ml-2 inline-block">→</span>
              </div>
            </div>
          </motion.a>
        </Reveal>
      ))}
    </div>
  );
}

function BackToTop() {
  return (
    <a
      href="#top"
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-50 hidden rounded-full bg-white/5 px-4 py-2 text-sm text-zinc-100 ring-1 ring-white/10 backdrop-blur sm:block"
    >
      ↑ Top
    </a>
  );
}

export function PortfolioPage({ data }: { data: PortfolioData }) {
  const nav = useMemo(
    () => [
      { label: "Skills", href: "#skills" },
      { label: "Experience", href: "#experience" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
    []
  );

  return (
    <div id="top">
      <ScrollProgressBar />

      <header className="fixed left-0 right-0 top-0 z-40">
        <div className="h-16 border-b border-white/10 bg-zinc-950/70 backdrop-blur" />
        <div className="pointer-events-none absolute inset-0 z-10">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
            <div className="pointer-events-auto flex items-center gap-3">
              <Image
                src="/logo-mark.svg"
                alt="Guru K logo"
                width={32}
                height={32}
                className="rounded-lg"
                priority
              />
              <span className="text-sm font-semibold text-zinc-50">
                {data.hero.name}
              </span>
            </div>
            <nav className="hidden pointer-events-auto items-center gap-6 sm:flex">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  className="text-sm text-zinc-100/80"
                >
                  {n.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <div className="pt-16">
        <ParallaxHero hero={data.hero} />
        <Showcase3D data={data} />

        <section id="skills" className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <SectionHeading
              kicker="Skills"
              title="Frontend engineering, built for scale"
              description="From Micro Frontends and SSR performance to clean UI architecture—here are the tools and concepts I work with most."
            />
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Reveal delayMs={60} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-zinc-50">
                  Frontend
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.skills.frontend.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-zinc-50">
                  Architecture
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.skills.architecture.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={180} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-zinc-50">
                  Backend
                </p>
                <div className="flex flex-wrap gap-2">
                  {data.skills.backend.map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={240} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-zinc-50">
                  Tools & Database
                </p>
                <div className="flex flex-wrap gap-2">
                  {[...data.skills.tools, ...data.skills.database].map((s) => (
                    <Chip key={s}>{s}</Chip>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
            <Reveal>
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-wide text-sky-300/80">
                    Summary
                  </p>
                  <p className="mt-2 text-sm text-zinc-100/75 sm:text-base">
                    {data.summary}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {data.hero.contact.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-100/80 hover:bg-white/10"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="experience"
          className="mx-auto max-w-6xl px-4 py-16"
        >
          <Reveal>
            <SectionHeading
              kicker="Experience"
              title="Micro frontends, multi-tenant platforms"
              description="A timeline of roles where I owned UI domains, built independent remote modules, and shipped performance-focused SSR experiences."
            />
          </Reveal>

          <div className="mt-10">
            <ExperienceTimeline items={data.experience} />
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <SectionHeading
              kicker="Projects"
              title="Open-source & NPM packages"
              description="Two reusable components I’ve published as NPM packages. Each is designed to be easy to drop into real apps."
            />
          </Reveal>

          <div className="mt-10">
            <ProjectsGrid projects={data.projects} />
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
              <div className="grid gap-8 md:grid-cols-2 md:items-center">
                <div className="space-y-3">
                  <p className="text-xs font-medium tracking-wide text-sky-300/80">
                    Contact
                  </p>
                  <h2 className="text-balance text-2xl font-semibold sm:text-3xl">
                    Let’s build something fast and maintainable.
                  </h2>
                  <p className="max-w-md text-sm text-zinc-100/75 sm:text-base">
                    Email me or connect via LinkedIn/GitHub. I’m happy to talk
                    about SSR performance, Micro Frontends, and scalable UI
                    architecture.
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`mailto:${data.hero.contact.email}`}
                      className="inline-flex items-center justify-center rounded-full bg-sky-500/20 px-5 py-2.5 text-sm font-medium text-sky-100 ring-1 ring-inset ring-sky-300/25 hover:bg-sky-500/30"
                    >
                      Email
                      <span className="ml-2">→</span>
                    </a>
                    <a
                      href={`tel:${data.hero.contact.phone}`}
                      className="inline-flex items-center justify-center rounded-full bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-100 ring-1 ring-inset ring-white/10 hover:bg-white/10"
                    >
                      Call
                    </a>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {data.hero.contact.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-100/80 backdrop-blur hover:border-white/25 hover:bg-white/10"
                      >
                        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.65)]" />
                        {l.label}
                        <span className="ml-2 inline-block text-sky-200 opacity-0 group-hover:opacity-100">
                          →
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                    <p className="text-xs font-medium tracking-wide text-zinc-100/65">
                      Quick details
                    </p>
                    <p className="mt-2 text-sm text-zinc-100/80">
                      {data.hero.location}
                    </p>
                    <p className="text-sm text-zinc-100/75">
                      {data.hero.contact.phone}
                    </p>
                    <p className="text-sm text-zinc-100/75">
                      {data.hero.contact.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <footer className="pb-14 pt-6">
          <div className="mx-auto max-w-6xl px-4 text-center text-xs text-zinc-100/55">
            © {new Date().getFullYear()} {data.hero.name}. Built with Next.js
            SSG and Framer Motion.
          </div>
        </footer>

        <BackToTop />
      </div>
    </div>
  );
}

