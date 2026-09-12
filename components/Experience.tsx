"use client";

import { motion } from "framer-motion";
import { GoldDivider, SectionEyebrow, AnimatedSection, IconBadge } from "@/components/ui/brand-elements";
import { Coffee, Laptop, Leaf, Sparkles } from "lucide-react";

const experiences = [
  {
    id: "specialty-coffee",
    icon: Coffee,
    title: "Specialty Coffee",
    description:
      "Carefully sourced beans and expertly crafted beverages — every cup a deliberate act of quality.",
  },
  {
    id: "work-friendly",
    icon: Laptop,
    title: "Work Friendly",
    description:
      "Comfortable seating, reliable Wi-Fi and charging points — a space that works as hard as you do.",
  },
  {
    id: "fresh-every-day",
    icon: Leaf,
    title: "Fresh Every Day",
    description:
      "Freshly prepared food and bakery products crafted each morning, never yesterday's.",
  },
  {
    id: "the-atmosphere",
    icon: Sparkles,
    title: "The Atmosphere",
    description:
      "Music, lighting and interiors designed to make you want to stay just a little longer.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-padding bg-beige-light relative overflow-hidden"
      aria-label="Café Experience"
    >
      {/* Subtle background */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, rgba(176,141,69,0.08) 0%, transparent 60%)`,
        }}
      />

      <div className="section-container relative z-10">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <AnimatedSection className="max-w-xl">
            <SectionEyebrow className="mb-4">The Experience</SectionEyebrow>
            <GoldDivider className="max-w-xs mb-6" />
            <h2
              className="font-serif font-light text-espresso"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: "1.05" }}
            >
              More than
              <br />
              <span className="italic text-gold">coffee.</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2} className="max-w-sm">
            <p className="font-sans text-espresso/60 text-base leading-relaxed">
              A quiet corner for your morning coffee. A table for conversations. A place to work,
              create, meet and stay a little longer.
            </p>
          </AnimatedSection>
        </div>

        {/* Feature tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group p-8 bg-ivory border border-gold/15 hover:border-gold/45 transition-all duration-400 hover:shadow-gold hover:-translate-y-1"
            >
              {/* Icon */}
              <IconBadge
                icon={exp.icon}
                size="md"
                variant="light"
                className="mb-6 group-hover:scale-110 transition-transform duration-400"
              />

              {/* Thin gold line */}
              <div className="h-px w-10 bg-gold opacity-40 mb-5" />

              <h3 className="font-serif font-medium text-espresso text-xl mb-3">
                {exp.title}
              </h3>
              <p className="font-sans text-espresso/55 text-sm leading-relaxed">
                {exp.description}
              </p>

              {/* Bottom accent on hover */}
              <div className="mt-6 h-px w-0 group-hover:w-full bg-gold/40 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
