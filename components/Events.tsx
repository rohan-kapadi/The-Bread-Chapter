"use client";

import { motion } from "framer-motion";
import { GoldDivider, SectionEyebrow, AnimatedSection } from "@/components/ui/brand-elements";

const events = [
  {
    id: "acoustic",
    day: "Saturday",
    time: "7:30 PM",
    title: "Live Acoustic Evening",
    description: "Sip your favourite brew while local artists perform intimate acoustic sets.",
    tag: "Music",
  },
  {
    id: "tasting",
    day: "Every Sunday",
    time: "11:00 AM",
    title: "Coffee Tasting",
    description:
      "Join our team for a guided exploration of origin flavours, roast profiles and brewing methods.",
    tag: "Workshop",
  },
  {
    id: "brunch",
    day: "Sunday",
    time: "10:00 AM – 2:00 PM",
    title: "Sunday Brunch",
    description: "An extended weekend morning — food, coffee, conversations and no agenda.",
    tag: "Brunch",
  },
];

export default function Events() {
  return (
    <section
      id="events"
      className="section-padding bg-espresso relative overflow-hidden"
      aria-label="Events"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `radial-gradient(ellipse at 80% 20%, rgba(176,141,69,0.3) 0%, transparent 60%)`,
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <AnimatedSection>
            <SectionEyebrow className="mb-4 text-gold-light">Events</SectionEyebrow>
            <GoldDivider className="max-w-xs mb-6" />
            <h2
              className="font-serif font-light text-ivory"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              What&apos;s
              <br />
              <span className="italic text-gold">Happening</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <a
              href="#events"
              id="events-view-all"
              className="btn-ghost text-xs"
            >
              View All Events
            </a>
          </AnimatedSection>
        </div>

        {/* Event Cards */}
        <div className="space-y-5">
          {events.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group flex flex-col md:flex-row md:items-center gap-6 p-6 bg-espresso-light border border-gold/10 hover:border-gold/40 transition-all duration-400 cursor-pointer"
            >
              {/* Date column */}
              <div className="md:w-36 shrink-0 text-center md:text-left border-b md:border-b-0 md:border-r border-gold/15 pb-4 md:pb-0 md:pr-6">
                <div className="font-sans text-gold text-xs tracking-widest uppercase mb-1" style={{ letterSpacing: "0.2em" }}>
                  {event.day}
                </div>
                <div className="font-serif text-ivory/70 text-sm">{event.time}</div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif font-medium text-ivory text-xl mb-2 group-hover:text-gold transition-colors duration-300">
                      {event.title}
                    </h3>
                    <p className="font-sans text-ivory/45 text-sm leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                  <span className="shrink-0 font-sans text-xs tracking-wider uppercase text-gold/50 border border-gold/20 px-3 py-1" style={{ letterSpacing: "0.15em" }}>
                    {event.tag}
                  </span>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden md:block text-gold/30 group-hover:text-gold/70 group-hover:translate-x-1 transition-all duration-300 text-xl">
                →
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
