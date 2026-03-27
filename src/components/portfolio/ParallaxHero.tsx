"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import React, { useMemo, useRef } from "react";
import Image from "next/image";
import type { PortfolioData } from "@/data/portfolio";

function SocialLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-100/90 backdrop-blur hover:border-white/25 hover:bg-white/10"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.65)]" />
      <span>{label}</span>
    </a>
  );
}

export function ParallaxHero({ hero }: { hero: PortfolioData["hero"] }) {
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const yGrid = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yOrbA = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yOrbB = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const yOrbC = useTransform(scrollYProgress, [0, 1], [0, -110]);

  const contactLine = useMemo(() => {
    return `${hero.location} • ${hero.contact.phone} • ${hero.contact.email}`;
  }, [hero.contact.email, hero.contact.phone, hero.location]);

  return (
    <section
      ref={heroRef}
      className="relative min-h-[85vh] overflow-hidden"
      aria-label="Hero"
    >
      <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_10%_-10%,rgba(56,189,248,0.18),transparent_55%),radial-gradient(900px_circle_at_90%_5%,rgba(99,102,241,0.17),transparent_58%),linear-gradient(180deg,rgba(9,12,26,0.25),rgba(9,12,26,0.6))]" />

      <motion.div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{ y: yGrid }}
      >
        <div className="h-full w-full bg-[url('/hero-grid.svg')] bg-cover bg-center" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute -left-40 top-[-90px] h-[34rem] w-[34rem] opacity-85"
        style={{ y: yOrbA }}
        animate={{ x: [0, 16, -12, 0], rotate: [0, 6, -4, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full bg-[url('/hero-shape-1.svg')] bg-contain bg-no-repeat" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute -right-44 top-[-120px] h-[40rem] w-[40rem] opacity-80"
        style={{ y: yOrbB }}
        animate={{ x: [0, -18, 12, 0], rotate: [0, -8, 5, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full bg-[url('/hero-shape-2.svg')] bg-contain bg-no-repeat" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute left-[35%] top-[30%] h-[22rem] w-[22rem] opacity-65"
        style={{ y: yOrbC }}
        animate={{ y: [0, -12, 8, 0], x: [0, 10, -6, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="h-full w-full bg-[url('/hero-shape-1.svg')] bg-contain bg-no-repeat" />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className="space-y-6">
          <div className="inline-flex rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur">
            <Image
              src="/logo-full.svg"
              alt="Guru K"
              width={240}
              height={68}
              priority
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-100/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.65)]" />
              Available for freelance / full-time
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-100/80">
              {hero.location}
            </span>
          </div>

          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              {hero.name}
            </span>
          </h1>

          <p className="max-w-2xl text-pretty text-lg text-zinc-100/80 sm:text-xl">
            {hero.title}
          </p>

          <p className="max-w-3xl text-sm text-zinc-100/75 sm:text-base">
            {contactLine}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#experience"
              className="group inline-flex items-center justify-center rounded-full bg-sky-500/15 px-5 py-2.5 text-sm font-medium text-sky-100 ring-1 ring-inset ring-sky-300/25 hover:bg-sky-500/25"
            >
              View Experience
              <span className="ml-2">→</span>
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-100 ring-1 ring-inset ring-white/10 hover:bg-white/10"
            >
              Explore Projects
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            {hero.contact.links.map((l) => (
              <SocialLink key={l.href} href={l.href} label={l.label} />
            ))}
          </div>
        </div>

        {/* Removed scrolling indicator animation (requested: no extra motion). */}
      </div>
    </section>
  );
}

