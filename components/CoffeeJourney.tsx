"use client";

import { motion } from "framer-motion";
import { GoldDivider, SectionEyebrow, AnimatedSection, IconBadge } from "@/components/ui/brand-elements";
import { Sprout, CheckCircle, Flame, Droplets, Coffee } from "lucide-react";

const steps = [
  { id: "bean", label: "Bean", icon: Sprout, desc: "Single-origin and house blends, carefully selected from the world's finest growing regions." },
  { id: "selected", label: "Selected", icon: CheckCircle, desc: "Each batch is cupped, evaluated and chosen for its unique flavour profile." },
  { id: "roasted", label: "Roasted", icon: Flame, desc: "Roasted to order — light, medium or dark — to unlock the character of every origin." },
  { id: "brewed", label: "Brewed", icon: Droplets, desc: "Precision extraction: the right temperature, the right timing, every single time." },
  { id: "your-cup", label: "Your Cup", icon: Coffee, desc: "The moment the craft becomes yours. Savour it slowly." },
];

export default function CoffeeJourney() {
  return (
    <section
      id="coffee-journey"
      className="section-padding bg-espresso relative overflow-hidden"
      aria-label="Coffee Journey"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(176,141,69,0.2) 0%, transparent 70%)`,
        }}
      />

      <div className="section-container relative z-10">
        <AnimatedSection className="text-center mb-16">
          <SectionEyebrow className="mb-4 text-gold-light">The Craft</SectionEyebrow>
          <GoldDivider className="max-w-xs mx-auto mb-6" />
          <h2
            className="font-serif font-light text-ivory"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            From bean to cup
          </h2>
          <p className="mt-4 font-sans text-ivory/50 text-base max-w-md mx-auto leading-relaxed">
            Every sip carries the effort of an entire journey. Here&apos;s how we honour it.
          </p>
        </AnimatedSection>

        {/* Journey Steps — horizontal on desktop, vertical on mobile */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-gold opacity-20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="flex flex-col items-center text-center lg:relative"
              >
                {/* Step number dot */}
                <div className="relative mb-5">
                  <IconBadge icon={step.icon} size="lg" variant="dark" className="relative z-10" />
                  {/* Gold dot center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-gold opacity-0 animate-float" />
                  </div>
                  {/* Step number */}
                  <div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gold flex items-center justify-center"
                  >
                    <span className="font-sans text-espresso text-xs font-medium">{i + 1}</span>
                  </div>
                </div>

                {/* Arrow between steps (mobile) */}
                {i < steps.length - 1 && (
                  <div className="lg:hidden text-gold/30 text-2xl mb-4 rotate-90">↓</div>
                )}

                <h3 className="font-serif font-medium text-gold text-lg mb-2">{step.label}</h3>
                <p className="font-sans text-ivory/45 text-sm leading-relaxed max-w-[160px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Origin callout */}
        <AnimatedSection delay={0.4}>
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {[
              { origin: "Ethiopia", notes: "Floral · Citrus · Honey", type: "Single Origin" },
              { origin: "Brazil · Colombia", notes: "Chocolate · Caramel · Nutty", type: "House Blend" },
            ].map((blend) => (
              <div
                key={blend.origin}
                className="text-center p-6 border border-gold/15 hover:border-gold/35 transition-colors duration-300"
              >
                <div className="font-sans text-gold/50 text-xs tracking-widest uppercase mb-2" style={{ letterSpacing: "0.2em" }}>
                  {blend.type}
                </div>
                <div className="font-serif text-ivory text-xl mb-2">{blend.origin}</div>
                <div className="h-px w-12 mx-auto bg-gold opacity-25 mb-2" />
                <div className="font-sans text-ivory/40 text-xs">{blend.notes}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
