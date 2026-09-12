"use client";

import { AnimatedSection, GoldDivider, SectionEyebrow, IconBadge } from "@/components/ui/brand-elements";
import { trackEvent } from "@/lib/analytics";
import { MapPin, Clock, Phone, MessageCircle, Wifi, BatteryCharging, Car, Wind } from "lucide-react";

export default function VisitUs() {
  return (
    <section
      id="visit"
      className="section-padding bg-beige-light relative overflow-hidden"
      aria-label="Visit Us"
    >
      <div className="section-container relative z-10">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <SectionEyebrow className="mb-4">Find Us</SectionEyebrow>
          <GoldDivider className="max-w-xs mx-auto mb-6" />
          <h2
            className="font-serif font-light text-espresso"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Come find us
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Map */}
          <AnimatedSection>
            <div className="relative h-80 lg:h-[420px] bg-espresso overflow-hidden border border-gold/15 shadow-gold">
              <iframe
                title="TBC - The Bread Chapter Location"
                src="https://maps.google.com/maps?q=18.5602916,73.8057191&hl=en&z=17&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "contrast(1.05) saturate(1.1)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full opacity-90 hover:opacity-100 transition-opacity duration-300"
              />
              {/* Corner accents */}
              <div className="pointer-events-none absolute top-3 left-3 w-6 h-6 border-t border-l border-gold/50" />
              <div className="pointer-events-none absolute bottom-3 right-3 w-6 h-6 border-b border-r border-gold/50" />
            </div>

            <a
              href="https://maps.app.goo.gl/SZxJR5dd9jXqSArw5"
              target="_blank"
              rel="noopener noreferrer"
              id="visit-get-directions"
              className="btn-primary w-full text-center mt-4 justify-center"
              onClick={() => trackEvent("get_directions_click", { section: "visit_us" })}
            >
              Get Directions on Google Maps ↗
            </a>
          </AnimatedSection>

          {/* Info */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-4">
                <IconBadge icon={MapPin} size="md" variant="light" className="mt-0.5" />
                <div>
                  <div className="font-sans text-xs tracking-widest uppercase text-gold mb-2" style={{ letterSpacing: "0.2em" }}>
                    Address & Landmark
                  </div>
                  <p className="font-serif text-espresso text-lg leading-snug">
                    TBC — The Bread Chapter
                    <br />
                    <span className="font-sans text-espresso/75 text-base">
                      DP Rd, Raagdari Society, Harmony Society,
                      <br />
                      Aundh, Pune, Maharashtra 411007
                    </span>
                  </p>
                  <div className="mt-1 font-sans text-xs text-espresso/50">
                    Plus Code: <span className="font-mono text-espresso/70">HR64+47 Pune</span>
                  </div>
                </div>
              </div>

              <div className="h-px w-full bg-gold opacity-15" />

              {/* Hours */}
              <div className="flex gap-4">
                <IconBadge icon={Clock} size="md" variant="light" className="mt-0.5" />
                <div>
                  <div className="font-sans text-xs tracking-widest uppercase text-gold mb-2" style={{ letterSpacing: "0.2em" }}>
                    Opening Hours
                  </div>
                  <div className="space-y-1.5">
                    {[
                      { day: "Monday – Thursday", hours: "9:00 AM – 10:00 PM" },
                      { day: "Friday – Saturday", hours: "9:00 AM – 8:00 PM" },
                      { day: "Sunday", hours: "9:00 AM – 10:00 PM" },
                    ].map((row) => (
                      <div key={row.day} className="flex justify-between gap-6 font-sans text-sm">
                        <span className="text-espresso/70">{row.day}</span>
                        <span className="text-espresso font-medium">{row.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="h-px w-full bg-gold opacity-15" />

              {/* Contact */}
              <div className="flex gap-4">
                <IconBadge icon={Phone} size="md" variant="light" className="mt-0.5" />
                <div>
                  <div className="font-sans text-xs tracking-widest uppercase text-gold mb-2" style={{ letterSpacing: "0.2em" }}>
                    Contact & Reservations
                  </div>
                  <div className="space-y-2">
                    <a
                      href="tel:+918951059156"
                      id="visit-phone"
                      className="block font-sans text-espresso font-medium hover:text-gold transition-colors duration-300"
                    >
                      +91 89510 59156
                    </a>
                    <a
                      href="https://wa.me/918951059156"
                      id="visit-whatsapp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-sans text-sm text-espresso/80 hover:text-gold transition-colors duration-300"
                      onClick={() => trackEvent("whatsapp_chat_click", { section: "visit_us" })}
                    >
                      <MessageCircle size={16} className="text-gold" strokeWidth={1.5} /> Chat on WhatsApp (+91 89510 59156)
                    </a>
                  </div>
                </div>
              </div>

              <div className="h-px w-full bg-gold opacity-15" />

              {/* Amenities */}
              <div className="flex flex-wrap gap-2.5">
                {[
                  { name: "Dine-in & Takeaway", icon: Wind },
                  { name: "Garden Patio Seating", icon: Car },
                  { name: "Free Wi-Fi", icon: Wifi },
                  { name: "Charging Points", icon: BatteryCharging },
                ].map((amenity) => (
                  <span
                    key={amenity.name}
                    className="inline-flex items-center gap-2 font-sans text-xs border border-gold/25 bg-ivory/60 text-espresso/75 px-3 py-1.5 shadow-sm"
                  >
                    <amenity.icon size={13} className="text-gold" strokeWidth={1.5} />
                    {amenity.name}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
