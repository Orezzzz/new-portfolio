"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { PortfolioData } from "@/data/portfolio";

type Slide = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
};

function TiltCard({ slide }: { slide: Slide }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  return (
    <motion.div
      className="relative h-full min-h-[290px] rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur"
      style={{
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.4 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setRotate({
          x: (0.5 - py) * 12,
          y: (px - 0.5) * 14,
        });
      }}
      onMouseLeave={() => setRotate({ x: 0, y: 0 })}
    >
      <motion.div
        className="absolute -right-12 -top-10 h-32 w-32 rounded-full bg-sky-400/25 blur-2xl"
        style={{ transform: "translateZ(50px)" }}
        animate={{ x: [0, -8, 10, 0], y: [0, 10, -8, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-12 -left-10 h-28 w-28 rounded-full bg-indigo-400/20 blur-2xl"
        style={{ transform: "translateZ(35px)" }}
        animate={{ x: [0, 12, -10, 0], y: [0, -10, 8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 space-y-4">
        <p
          className="text-xs font-medium uppercase tracking-widest text-sky-200/85"
          style={{ transform: "translateZ(45px)" }}
        >
          {slide.subtitle}
        </p>
        <h3
          className="text-2xl font-semibold text-zinc-50 sm:text-3xl"
          style={{ transform: "translateZ(60px)" }}
        >
          {slide.title}
        </h3>
        <p
          className="max-w-xl text-sm text-zinc-100/75 sm:text-base"
          style={{ transform: "translateZ(48px)" }}
        >
          {slide.description}
        </p>
        <div className="flex flex-wrap gap-2" style={{ transform: "translateZ(58px)" }}>
          {slide.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-zinc-100/85"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Showcase3D({ data }: { data: PortfolioData }) {
  const slides = useMemo<Slide[]>(
    () => [
      {
        title: "Multi-Tenant Platform",
        subtitle: "Current Work",
        description:
          "Built a Next.js SSR + Node.js platform where clients create and launch branded websites without engineering involvement.",
        tags: ["Next.js SSR", "Node.js", "CMS", "Scale"],
      },
      {
        title: "Micro Frontend Ownership",
        subtitle: "Architecture",
        description:
          "Owned accounting modules in a federated enterprise frontend, with independent deployments and shared contracts.",
        tags: ["Module Federation", "React", "MFE", "Enterprise"],
      },
      {
        title: "NPM Component Builder",
        subtitle: "Open Source",
        description:
          "Published reusable packages for JSON form generation and rich text editing to accelerate product teams.",
        tags: ["NPM", "Reusable UI", "TypeScript", "DX"],
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 4200);
    return () => clearInterval(id);
  }, [slides.length]);

  const current = slides[index];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-wide text-sky-300/80">
            Interactive Showcase
          </p>
        </div>
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-8 bg-sky-300" : "w-2.5 bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <TiltCard slide={current} />
        </motion.div>

        <div className="space-y-4">
          <motion.a
            href={data.hero.contact.links.find((l) => l.label === "GitHub")?.href}
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl border border-white/10 bg-white/5 p-4"
            whileHover={{ y: -4 }}
          >
            <p className="text-xs font-medium tracking-wide text-sky-200/80">
              GitHub
            </p>
            <p className="mt-2 text-sm text-zinc-100/85">
              Explore projects and code experiments.
            </p>
          </motion.a>

          <motion.a
            href={data.projects[0]?.href}
            target="_blank"
            rel="noreferrer"
            className="block rounded-2xl border border-white/10 bg-white/5 p-4"
            whileHover={{ y: -4 }}
          >
            <p className="text-xs font-medium tracking-wide text-sky-200/80">
              NPM Packages
            </p>
            <p className="mt-2 text-sm text-zinc-100/85">
              Reusable React package work from your portfolio.
            </p>
          </motion.a>

          <motion.div
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4"
            animate={{ rotateY: [0, 8, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <p className="text-xs font-medium tracking-wide text-sky-200/80">
              3D Accent
            </p>
            <p className="mt-2 text-sm text-zinc-100/85">
              Subtle depth and motion to keep the layout alive.
            </p>
            <div className="pointer-events-none absolute -bottom-6 -right-8 h-20 w-20 rounded-full bg-indigo-400/30 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

