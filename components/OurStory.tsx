"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GoldDivider, SectionEyebrow, AnimatedSection } from "@/components/ui/brand-elements";

export default function OurStory() {
  return (
    <section
      id="story"
      className="section-padding bg-ivory relative overflow-hidden"
      aria-label="Our Story"
    >
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — Text */}
          <AnimatedSection>
            <SectionEyebrow className="mb-4">Our Story</SectionEyebrow>
            <GoldDivider className="max-w-xs mb-8" />

            <p className="font-sans text-espresso/50 text-xs tracking-widest uppercase mb-6" style={{ letterSpacing: "0.2em" }}>
              It started with a simple idea
            </p>

            <h2
              className="font-serif font-light text-espresso mb-8"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", lineHeight: "1.1" }}
            >
              Make coffee worth
              <br />
              <span className="italic text-gold">slowing down</span>
              <br />
              for.
            </h2>

            <div className="space-y-5 font-sans text-espresso/70 text-base leading-relaxed">
              <p>
                TBC — The Bread Chapter was born on DP Road in Aundh from a conviction that
                exceptional specialty coffee and freshly baked artisanal bread create moments
                worth slowing down for. We believe that a great cup isn&apos;t just a drink —
                it&apos;s permission to pause.
              </p>
              <p>
                Every offering is crafted with genuine culinary intention: from naturally leavened
                sourdoughs and delicate flaky pastries to the precision of our espresso bar and
                our signature Tiramisu Tonic.
              </p>
              <p>
                Nestled in Raagdari Society, we&apos;ve built a serene sanctuary — a warm garden
                courtyard where time moves gently and every visit opens a chapter worth savoring.
              </p>
            </div>

            {/* Pull quote */}
            <div className="mt-10 pl-6 border-l-2 border-gold/50">
              <p className="font-serif italic text-xl text-espresso/80 leading-relaxed">
                &ldquo;Now, the name makes sense. Freshly brewed coffee, warm bread from the oven, and moments that stay with you.&rdquo;
              </p>
            </div>
          </AnimatedSection>

          {/* Right — Visual */}
          <AnimatedSection delay={0.25}>
            <div className="relative">
              {/* Main visual block — real courtyard patio image */}
              <div className="relative h-[500px] lg:h-[620px] overflow-hidden border border-gold/20 shadow-gold">
                <Image
                  src="/images/ambience-interior.jpg"
                  alt="The Bread Chapter sunny garden courtyard and outdoor patio in Aundh"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Warm overlay for editorial feel */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(135deg, rgba(42,33,24,0.2) 0%, rgba(42,33,24,0.0) 60%)",
                  }}
                />

                {/* Gold corner accents */}
                <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold/40" />
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold/40" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold/40" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold/40" />
              </div>

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="absolute -bottom-6 -left-6 bg-ivory border border-gold/25 p-6 shadow-gold max-w-[200px]"
              >
                <div className="font-serif text-4xl text-gold font-light">✦</div>
                <div className="font-sans text-espresso/70 text-xs mt-2 tracking-wider uppercase" style={{ letterSpacing: "0.15em" }}>
                  Artisan Crafted
                </div>
                <div className="font-sans text-espresso/50 text-xs mt-1">
                  Every cup, every day
                </div>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
