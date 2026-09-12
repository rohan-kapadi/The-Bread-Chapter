"use client";

import { motion } from "framer-motion";
import { GoldDivider, SectionEyebrow, AnimatedSection } from "@/components/ui/brand-elements";

const reviews = [
  {
    id: "r1",
    name: "Dr Apurva Yelavi",
    initials: "AY",
    rating: 5,
    text: "Came in for a quick visit, ended up wanting to stay longer. Such a warm, easy-going place with a lovely vibe.. Definitely one of those cafés you’d happily come back to..",
    context: "Verified Google Review · 5/5",
  },
  {
    id: "r2",
    name: "Bhushan Shilar",
    initials: "BS",
    rating: 5,
    text: "Had a wonderful experience at The Bread Chapter ! The food was fresh, delicious, and well presented. The ambience was pleasant, and the service was friendly and attentive. A great place to relax and enjoy good food with family or friends. Highly recommended!",
    context: "Local Guide · 150+ reviews",
  },
  {
    id: "r3",
    name: "Akshay Gawade",
    initials: "AG",
    rating: 5,
    text: "Best ambience and food in town. Excellent sandwiches and desserts. A serene outdoor and indoor space for relaxing over handcrafted specialty coffee.",
    context: "Verified Google Review · 5/5",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-gold text-sm">★</span>
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="section-padding bg-ivory relative overflow-hidden"
      aria-label="Customer Reviews"
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, rgba(176,141,69,0.07) 0%, transparent 60%)`,
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <SectionEyebrow className="mb-4">Guest Experiences</SectionEyebrow>
          <GoldDivider className="max-w-xs mx-auto mb-6" />
          <h2
            className="font-serif font-light text-espresso"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            What people say
          </h2>

          {/* Trust badge */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="text-gold text-lg">★</span>
              ))}
            </div>
            <span className="font-serif text-espresso text-2xl font-light">4.6</span>
            <span className="font-sans text-espresso/60 text-sm">· Google Reviews · Aundh, Pune</span>
            <a
              href="https://maps.app.goo.gl/SZxJR5dd9jXqSArw5"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs text-gold hover:underline ml-1"
            >
              View on Google Maps ↗
            </a>
          </div>
        </AnimatedSection>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.13 }}
              className="group bg-beige-light border border-gold/15 hover:border-gold/40 p-8 transition-all duration-400 hover:shadow-gold hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Stars */}
                <Stars count={review.rating} />

                {/* Quote */}
                <p className="font-serif italic text-espresso/80 text-base md:text-lg leading-relaxed mt-5 mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div>
                {/* Divider */}
                <div className="h-px w-full bg-gold opacity-20 mb-5" />

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-espresso flex items-center justify-center">
                    <span className="font-sans text-gold text-xs font-medium">{review.initials}</span>
                  </div>
                  <div>
                    <div className="font-sans text-espresso text-sm font-medium">{review.name}</div>
                    <div className="font-sans text-espresso/50 text-xs">{review.context}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footnote */}
        <AnimatedSection className="text-center mt-10" delay={0.3}>
          <a
            href="https://maps.app.goo.gl/SZxJR5dd9jXqSArw5"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans text-xs text-espresso/60 hover:text-gold transition-colors duration-300"
          >
            Verified reviews from Google Maps · TBC - The Bread Chapter ↗
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
