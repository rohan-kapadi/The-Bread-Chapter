"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CornerFlourish } from "@/components/ui/brand-elements";
import { trackEvent } from "@/lib/analytics";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-start overflow-hidden bg-espresso"
      aria-label="Hero section"
    >
      {/* ── Background: Real café interior image ────────────────────────── */}
      <div className="absolute inset-0 z-0">
        {/* Real image */}
        <Image
          src="/images/hero-new.jpg"
          alt="The Bread Chapter café interior"
          fill
          priority
          className="object-cover scale-105 animate-slow-zoom opacity-40"
          sizes="100vw"
        />
        {/* Gold warm glow overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 65% 40%, rgba(176,141,69,0.15) 0%, transparent 60%),
              radial-gradient(ellipse at 30% 70%, rgba(138,106,47,0.10) 0%, transparent 50%)
            `,
          }}
        />
        {/* Left-to-right vignette so text stays legible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(26,20,16,0.90) 0%, rgba(26,20,16,0.55) 55%, rgba(26,20,16,0.2) 100%)",
          }}
        />
      </div>


      {/* ── Corner Flourishes ───────────────────────────────────────────────── */}
      <div className="absolute top-24 left-4 z-10 opacity-25 hidden lg:block">
        <CornerFlourish className="w-20 h-20" />
      </div>
      <div className="absolute top-24 right-4 z-10 opacity-25 hidden lg:block">
        <CornerFlourish className="w-20 h-20" flip />
      </div>
      <div className="absolute bottom-8 left-4 z-10 opacity-25 hidden lg:block">
        <CornerFlourish className="w-20 h-20" flip />
      </div>
      <div className="absolute bottom-8 right-4 z-10 opacity-25 hidden lg:block">
        <CornerFlourish className="w-20 h-20" />
      </div>

      {/* ── Content ─────────────────────────────────────────────────────────── */}
      {/* ── Content ─────────────────────────────────────────────────────────── */}
      <div className="relative z-10 section-container w-full pt-28 pb-16 md:pt-32 md:pb-20 flex flex-col justify-center min-h-[calc(100vh-80px)]">
        <div className="max-w-3xl my-auto">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex items-center gap-4 mb-4"
          >
            <div className="h-px w-12 bg-gold opacity-60" />
            <span
              className="font-sans text-gold text-xs tracking-widest uppercase"
              style={{ letterSpacing: "0.3em" }}
            >
              Aundh, Pune · Artisan Café & Bakery
            </span>
          </motion.div>

          {/* Main Logo/Name */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/tbc-logo-round.png"
                alt="TBC Emblem"
                className="w-8 h-8 rounded-full border border-gold/40 object-cover shadow-sm"
              />
              <h1
                className="font-serif font-light text-ivory"
                style={{
                  fontSize: "clamp(1.1rem, 2.5vw, 1.75rem)",
                  letterSpacing: "0.3em",
                }}
              >
                THE BREAD CHAPTER
              </h1>
              <div
                className="font-serif text-gold opacity-60 text-xl"
                style={{ letterSpacing: "0.25em" }}
              >
                ✦
              </div>
            </div>

            {/* Gold divider line */}
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 max-w-[200px] bg-gold opacity-35" />
              <div className="w-1.5 h-1.5 bg-gold rounded-full opacity-50" />
              <div className="h-px flex-1 max-w-[200px] bg-gold opacity-35" />
            </div>
          </motion.div>

          {/* Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="font-serif font-light text-ivory leading-tight mb-4"
            style={{ fontSize: "clamp(2.25rem, 6vw, 4.5rem)", lineHeight: "1.1" }}
          >
            Brewed for the
            <br />
            <span className="text-gold-gradient italic">moments</span>
            <br />
            that matter.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            className="font-sans text-ivory/70 text-sm md:text-base max-w-md mb-6 leading-relaxed"
          >
            A chapter worth slowing down for. Freshly brewed specialty coffee,
            artisanal breads and handcrafted delicacies in Aundh.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.15 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="#menu"
              id="hero-explore-menu"
              className="btn-primary"
              onClick={() => trackEvent("order_now_click", { section: "hero_explore" })}
            >
              Explore Menu
            </a>
            <a
              href="#visit"
              id="hero-visit-us"
              className="btn-ghost"
              onClick={() => trackEvent("visit_us_click", { section: "hero" })}
            >
              Visit Café
            </a>
          </motion.div>

          {/* Bottom location badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex items-center gap-3 mt-8"
          >
            <div className="h-px w-8 bg-gold opacity-30" />
            <span className="text-ivory/50 font-sans text-xs tracking-widest uppercase" style={{ letterSpacing: "0.2em" }}>
              📍 DP Road, Aundh, Pune · 9am–10pm
            </span>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-ivory/30 font-sans text-xs tracking-widest uppercase" style={{ letterSpacing: "0.2em" }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-gold/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
