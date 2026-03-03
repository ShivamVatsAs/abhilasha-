"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

/* ── Reusable fade-in wrapper ── */
function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Timeline data ── */
const timeline = [
  {
    date: "August 2024",
    emoji: "🌱",
    title: "The Beginning",
    description: "We started talking, and something quietly beautiful began to grow between us.",
  },
  {
    date: "The Ups",
    emoji: "☀️",
    title: "Golden Moments",
    description: "The laughs, the late-night conversations, the moments that made everything feel lighter.",
  },
  {
    date: "The Downs",
    emoji: "🌧️",
    title: "Stormy Days",
    description: "We had our rough patches. I wasn't always the person I should have been. I know that.",
  },
  {
    date: "Right Now",
    emoji: "🌻",
    title: "Still Growing",
    description: "Through it all, you've remained someone incredibly special to me. And that hasn't changed.",
  },
];

/* ─────────────────────────────── PAGE ─────────────────────────────── */
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <main className="min-h-screen">
      {/* ═══════════ HERO ═══════════ */}
      <section
        ref={heroRef}
        className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden"
      >
        {/* Parallax image */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] md:w-[500px] md:h-[500px] opacity-30">
            <Image
              src="/sunflower-hero.png"
              alt="Sunflower illustration"
              fill
              className="object-contain"
              priority
            />
          </div>
        </motion.div>

        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,183,49,0.12)_0%,transparent_70%)]" />

        {/* Hero text */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-6"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-sans text-sm tracking-[0.3em] uppercase text-text-secondary mb-6"
          >
            a letter, in code
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-text-primary leading-tight"
          >
            For Abhilasha{" "}
            <span className="inline-block animate-[pulse_3s_ease-in-out_infinite]">🌻</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-8 mx-auto w-24 h-[2px] bg-gradient-to-r from-transparent via-sunflower to-transparent"
          />
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-text-secondary/60"
          >
            <span className="text-xs tracking-widest uppercase font-sans">scroll</span>
            <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="opacity-60">
              <path d="M8 4V20M8 20L2 14M8 20L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════ CONFESSION CARD ═══════════ */}
      <section className="relative py-24 sm:py-32 px-6 flex justify-center">
        {/* Decorative dots */}
        <div className="absolute top-12 left-1/2 -translate-x-1/2 flex gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-sunflower/40" />
          <div className="w-1.5 h-1.5 rounded-full bg-sunflower/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-sunflower/40" />
        </div>

        <FadeIn className="max-w-2xl w-full">
          <div className="relative bg-white/70 backdrop-blur-sm rounded-2xl p-8 sm:p-12 shadow-[0_8px_40px_rgba(245,183,49,0.1)] border border-sunflower/10">
            {/* Quote mark */}
            <div className="absolute -top-5 left-8 text-6xl font-serif text-sunflower/30 select-none leading-none">
              &ldquo;
            </div>

            <blockquote className="relative">
              <p className="font-serif text-lg sm:text-xl md:text-2xl leading-relaxed text-text-primary/90 italic">
                I know I haven&apos;t been good to you for a while, and I know I&apos;m a little high right now after a really bad day. But even when things are blurry, my mind goes to you.
              </p>
              <p className="mt-6 font-serif text-lg sm:text-xl md:text-2xl leading-relaxed text-text-primary/90 italic">
                You are the most beautiful, special, and wonderfully complex person I know.
              </p>
              <p className="mt-6 font-serif text-lg sm:text-xl md:text-2xl leading-relaxed text-sunflower-deep font-medium italic">
                I coded this just to make you smile.
              </p>
            </blockquote>

            {/* Closing quote */}
            <div className="absolute -bottom-5 right-8 text-6xl font-serif text-sunflower/30 select-none leading-none rotate-180">
              &ldquo;
            </div>

            {/* Bottom line */}
            <div className="mt-10 flex items-center gap-3">
              <div className="flex-1 h-px bg-gradient-to-r from-sunflower/30 to-transparent" />
              <span className="text-2xl">🌻</span>
              <div className="flex-1 h-px bg-gradient-to-l from-sunflower/30 to-transparent" />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ═══════════ TIMELINE ═══════════ */}
      <section className="relative py-24 sm:py-32 px-6">
        <FadeIn className="text-center mb-16 sm:mb-20">
          <p className="font-sans text-sm tracking-[0.3em] uppercase text-text-secondary mb-4">
            Our Journey
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-text-primary">
            Since August 2024
          </h2>
          <div className="mt-4 mx-auto w-16 h-[2px] bg-gradient-to-r from-transparent via-earth-green to-transparent" />
        </FadeIn>

        <div className="max-w-xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-sunflower/0 via-sunflower/40 to-sunflower/0" />

          <div className="space-y-12 sm:space-y-16">
            {timeline.map((item, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="relative pl-16 sm:pl-20">
                  {/* Dot on timeline */}
                  <div className="absolute left-4 sm:left-6 top-1 w-4 h-4 rounded-full border-2 border-sunflower bg-cream flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-sunflower" />
                  </div>

                  {/* Date badge */}
                  <span className="inline-block font-sans text-xs tracking-widest uppercase text-earth-green bg-earth-green/10 px-3 py-1 rounded-full mb-3">
                    {item.date}
                  </span>

                  <h3 className="font-serif text-xl sm:text-2xl text-text-primary mb-2">
                    {item.emoji} {item.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <section className="relative py-24 sm:py-32 px-6">
        <FadeIn className="text-center">
          <div className="max-w-md mx-auto">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-5xl sm:text-6xl mb-8"
            >
              🌻
            </motion.div>
            <p className="font-serif text-xl sm:text-2xl italic text-text-primary/80 leading-relaxed mb-6">
              You deserve all the sunflowers in the world.
            </p>
            <p className="font-sans text-sm text-text-secondary">
              Made with love, a little vulnerability, and a lot of code.
            </p>
            <div className="mt-8 mx-auto w-16 h-px bg-sunflower/30" />
            <p className="mt-6 font-sans text-xs text-text-secondary/60 tracking-wider uppercase">
              For you, always
            </p>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}
