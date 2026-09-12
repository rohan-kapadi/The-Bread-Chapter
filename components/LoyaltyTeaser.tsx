"use client";

import { motion } from "framer-motion";
import { GoldDivider, SectionEyebrow, AnimatedSection } from "@/components/ui/brand-elements";
import { trackEvent } from "@/lib/analytics";

export default function LoyaltyTeaser() {
  return (
    <section
      id="loyalty"
      className="relative py-24 overflow-hidden"
      aria-label="Loyalty Programme"
    >
      {/* Background — deep espresso with gold shimmer */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #1a1208 0%, #2A2118 50%, #1e1810 100%)",
        }}
      />
      {/* Subtle gold radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 30% 50%, rgba(176,141,69,0.12) 0%, transparent 55%),
            radial-gradient(ellipse at 70% 50%, rgba(176,141,69,0.08) 0%, transparent 55%)
          `,
        }}
      />

      <div className="section-container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Eyebrow */}
          <AnimatedSection>
            <SectionEyebrow className="mb-4 text-gold-light">Coming Soon</SectionEyebrow>
            <GoldDivider className="max-w-xs mx-auto mb-8" />

            <h2
              className="font-serif font-light text-ivory mb-5"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)", lineHeight: "1.1" }}
            >
              Join the
              <br />
              <span className="italic text-gold">Inner Circle</span>
            </h2>

            <p className="font-sans text-ivory/50 text-base leading-relaxed max-w-md mx-auto mb-10">
              Earn rewards with every cup. Exclusive offers, birthday benefits, and early access
              to seasonal brews — reserved for our most loyal guests.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {[
                "✦ Earn Points",
                "✦ Redeem Rewards",
                "✦ Birthday Perks",
                "✦ Seasonal Access",
              ].map((feature) => (
                <span
                  key={feature}
                  className="font-sans text-xs border border-gold/20 text-ivory/50 px-4 py-2 tracking-wider"
                  style={{ letterSpacing: "0.1em" }}
                >
                  {feature}
                </span>
              ))}
            </div>

            {/* Notify CTA */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center max-w-sm mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 w-full sm:w-auto px-5 py-3.5 bg-transparent border border-gold/25 text-ivory placeholder-ivory/30 font-sans text-sm focus:outline-none focus:border-gold/60 transition-colors duration-300"
                id="loyalty-email"
                aria-label="Email for loyalty waitlist"
              />
              <button
                id="loyalty-notify"
                className="btn-primary whitespace-nowrap w-full sm:w-auto"
                onClick={() => {
                  const emailInput = document.getElementById("loyalty-email") as HTMLInputElement | null;
                  const email = emailInput?.value || "";
                  trackEvent("loyalty_signup_click", { email });
                  alert("Thank you! We've added you to the waitlist.");
                  if (emailInput) emailInput.value = "";
                }}
              >
                Notify Me
              </button>
            </div>

            {/* Footnote */}
            <p className="mt-5 font-sans text-ivory/25 text-xs" style={{ letterSpacing: "0.05em" }}>
              No spam. Just coffee news and rewards.
            </p>
          </AnimatedSection>
        </div>

        {/* Decorative horizontal rules */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex items-center gap-6 mt-16 max-w-xs mx-auto"
        >
          <div className="flex-1 h-px bg-gold opacity-15" />
          <span className="text-gold opacity-30 text-xs">✦</span>
          <div className="flex-1 h-px bg-gold opacity-15" />
        </motion.div>
      </div>
    </section>
  );
}
