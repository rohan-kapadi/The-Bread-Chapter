"use client";

import { motion } from "framer-motion";
import { CornerFlourish } from "@/components/ui/brand-elements";

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative py-36 overflow-hidden bg-espresso"
      aria-label="Final Call to Action"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 50%, #3D2B1A 0%, #2A2118 40%, #1a1410 100%)
          `,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 60%, rgba(176,141,69,0.14) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 40%, rgba(138,106,47,0.10) 0%, transparent 50%)
          `,
        }}
      />

      {/* Corner Flourishes */}
      <div className="absolute top-8 left-8 opacity-20 hidden lg:block">
        <CornerFlourish className="w-24 h-24" />
      </div>
      <div className="absolute top-8 right-8 opacity-20 hidden lg:block">
        <CornerFlourish className="w-24 h-24" flip />
      </div>
      <div className="absolute bottom-8 left-8 opacity-20 hidden lg:block">
        <CornerFlourish className="w-24 h-24" flip />
      </div>
      <div className="absolute bottom-8 right-8 opacity-20 hidden lg:block">
        <CornerFlourish className="w-24 h-24" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Top rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="h-px w-24 bg-gold opacity-40" />
          <span className="text-gold opacity-50 text-sm">✦</span>
          <div className="h-px w-24 bg-gold opacity-40" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-sans text-gold/60 text-xs tracking-widest uppercase mb-6"
          style={{ letterSpacing: "0.3em" }}
        >
          The Bread Chapter · Pune
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-serif font-light text-ivory mb-4"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", lineHeight: "1.05" }}
        >
          Your table is
          <br />
          <span className="text-gold-gradient italic">waiting.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="font-sans text-ivory/45 text-base max-w-sm mx-auto leading-relaxed mb-12"
        >
          Come for the coffee.
          <br />
          Stay for the moments.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <a href="#menu" id="final-cta-menu" className="btn-primary">
            Explore Menu
          </a>
          <a href="#visit" id="final-cta-visit" className="btn-ghost">
            Visit Us
          </a>
        </motion.div>

        {/* Bottom rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex items-center justify-center gap-4 mt-12"
        >
          <div className="h-px w-24 bg-gold opacity-40" />
          <span className="text-gold opacity-50 text-sm">✦</span>
          <div className="h-px w-24 bg-gold opacity-40" />
        </motion.div>
      </div>
    </section>
  );
}
