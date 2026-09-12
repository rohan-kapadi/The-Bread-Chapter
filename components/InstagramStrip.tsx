"use client";

import { motion } from "framer-motion";
import { GoldDivider, SectionEyebrow, AnimatedSection } from "@/components/ui/brand-elements";
import { Camera } from "lucide-react";

// 8-cell grid with authentic photography from Instagram & café
const gridItems = [
  { id: "s1", src: "/images/insta-croissant-flavours.jpg", alt: "Artisan chocolate croissant with delicate mascarpone piping", hasImage: true },
  { id: "s2", src: "/images/insta-breads-spread.jpg", alt: "Freshly baked sourdough and artisanal loaves spread", hasImage: true },
  { id: "s3", src: "/images/insta-wall-sign.jpg", alt: "Warm café interior: your new chapter begins", hasImage: true },
  { id: "s4", src: "/images/ambience-patio.jpg", alt: "Serene garden patio seating under umbrella at night", hasImage: true },
  { id: "s5", src: "/images/drink-specialty-coffee.jpg", alt: "Handcrafted cappuccino with tulip latte art on timber table", hasImage: true },
  { id: "s6", src: "/images/food-pastry-spread.jpg", alt: "Double-layer chocolate and citrus mousse gateau", hasImage: true },
  { id: "s7", src: "/images/drink-iced-beverage.jpg", alt: "Chilled iced brew paired with buttery golden croissant", hasImage: true },
  { id: "s8", src: "/images/aesthetic-detail.jpg", alt: "Espresso machine brewing specialty coffee at the brew bar", hasImage: true },
];

export default function InstagramStrip() {
  return (
    <section
      id="instagram"
      className="section-padding bg-ivory relative overflow-hidden"
      aria-label="Follow us on Instagram"
    >
      {/* Background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, rgba(176,141,69,0.08) 0%, transparent 60%)`,
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <SectionEyebrow className="mb-4">Follow the Chapter</SectionEyebrow>
          <GoldDivider className="max-w-xs mx-auto mb-5" />
          <h2
            className="font-serif font-light text-espresso"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
          >
            <a
              href="https://www.instagram.com/tbc_aundh/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors duration-300"
            >
              @tbc_aundh
            </a>
          </h2>
          <p className="mt-3 font-sans text-espresso/60 text-sm max-w-md mx-auto">
            A chapter worth slowing down for.. ☕🥐 Freshly brewed & baked in Aundh, Pune.
          </p>
        </AnimatedSection>

        {/* Image Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 md:gap-3">
          {gridItems.map((item, i) => (
            <motion.a
              key={item.id}
              href="https://www.instagram.com/tbc_aundh/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="relative aspect-square overflow-hidden group cursor-pointer block border border-gold/10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Instagram hover overlay */}
              <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/50 transition-all duration-400 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-400 text-center px-2">
                  <Camera size={24} className="text-ivory mx-auto mb-1.5" strokeWidth={1.5} />
                  <div className="font-sans text-ivory/90 text-xs tracking-widest uppercase" style={{ letterSpacing: "0.15em" }}>
                    @tbc_aundh
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Follow CTA */}
        <AnimatedSection className="text-center mt-10" delay={0.2}>
          <a
            href="https://www.instagram.com/tbc_aundh/"
            id="instagram-follow"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Follow @tbc_aundh on Instagram ↗
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
