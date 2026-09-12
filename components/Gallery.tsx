"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { GoldDivider, SectionEyebrow, AnimatedSection } from "@/components/ui/brand-elements";
import { trackEvent } from "@/lib/analytics";

const categories = ["All", "Coffee", "Food", "Interior", "People"] as const;
type Category = (typeof categories)[number];

// Gallery items — authentic photography across all categories
const galleryItems = [
  {
    id: "g1",
    category: "Interior" as Category,
    label: "Sunlit Courtyard Patio",
    span: "tall", // tall = 2x height
    src: "/images/ambience-interior.jpg",
  },
  {
    id: "g2",
    category: "Coffee" as Category,
    label: "Handcrafted Latte Art",
    span: "normal",
    src: "/images/drink-specialty-coffee.jpg",
  },
  {
    id: "g3",
    category: "Food" as Category,
    label: "Savory Delicacies",
    span: "normal",
    src: "/images/food-artisan-bread.jpg",
  },
  {
    id: "g4",
    category: "Interior" as Category,
    label: "Evening Under the Umbrellas",
    span: "wide", // wide = spans 2 columns
    src: "/images/ambience-patio.jpg",
  },
  {
    id: "g5",
    category: "Coffee" as Category,
    label: "Iced Brew & Croissant",
    span: "normal",
    src: "/images/drink-iced-beverage.jpg",
  },
  {
    id: "g6",
    category: "Food" as Category,
    label: "Handcrafted Gateau",
    span: "normal",
    src: "/images/food-pastry-spread.jpg",
  },
  {
    id: "g7",
    category: "Coffee" as Category,
    label: "The Espresso Bar",
    span: "normal",
    src: "/images/aesthetic-detail.jpg",
  },
  {
    id: "g8",
    category: "Food" as Category,
    label: "Artisanal Breads & Sourdough",
    span: "normal",
    src: "/images/insta-breads-spread.jpg",
  },
  {
    id: "g9",
    category: "Interior" as Category,
    label: "Your New Chapter Begins",
    span: "normal",
    src: "/images/insta-wall-sign.jpg",
  },
  {
    id: "g10",
    category: "Food" as Category,
    label: "Celebrated In Flavours",
    span: "normal",
    src: "/images/insta-croissant-flavours.jpg",
  },
  {
    id: "g11",
    category: "People" as Category,
    label: "Moments That Matter",
    span: "wide",
    src: "/images/gallery_people_cafe_1787057447789.png",
  },
];

// Blank placeholder gradient styles for missing images
const blankGradients = [
  "from-[#2A1A0E] to-[#1a1410]",
  "from-[#1E1810] to-[#2A2118]",
  "from-[#251510] to-[#3a2010]",
  "from-[#0E1A0E] to-[#1a2418]",
  "from-[#1a1218] to-[#2a1a24]",
];

function GalleryCard({ item, index }: { item: (typeof galleryItems)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="relative overflow-hidden group cursor-pointer"
      style={{
        gridColumn: item.span === "wide" ? "span 2" : "span 1",
        gridRow: item.span === "tall" ? "span 2" : "span 1",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image or Blank Placeholder */}
      <div className="relative w-full h-full min-h-[220px]">
        {item.src ? (
          <Image
            src={item.src}
            alt={item.label}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          // Styled blank placeholder
          <div
            className={`absolute inset-0 bg-gradient-to-br ${blankGradients[index % blankGradients.length]}`}
          >
            {/* Subtle ornament in center */}
            <div className="absolute inset-0 flex items-center justify-center opacity-10">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path d="M24 4L26.5 17.5L40 20L26.5 22.5L24 36L21.5 22.5L8 20L21.5 17.5L24 4Z"
                  fill="#B08D45" />
              </svg>
            </div>
          </div>
        )}

        {/* Dark overlay — stronger on hover */}
        <div
          className={`absolute inset-0 transition-all duration-500 ${
            hovered ? "bg-espresso/70" : "bg-espresso/20"
          }`}
        />

        {/* Category badge — top left */}
        <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
          <span
            className="font-sans text-gold/80 text-xs tracking-widest uppercase"
            style={{ letterSpacing: "0.2em" }}
          >
            {item.category}
          </span>
        </div>

        {/* Label + Arrow — center on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <span className="font-serif text-ivory text-xl font-light mb-2">
                {item.label}
              </span>
              <span className="font-sans text-gold text-xs tracking-widest uppercase flex items-center gap-2">
                Explore <span className="text-base">→</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Corner accent — always visible */}
        <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-gold/30 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      className="section-padding bg-espresso relative overflow-hidden"
      aria-label="Gallery"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `radial-gradient(ellipse at 20% 80%, rgba(176,141,69,0.2) 0%, transparent 50%)`,
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14">
          <AnimatedSection>
            <SectionEyebrow className="mb-4 text-gold-light">Gallery</SectionEyebrow>
            <GoldDivider className="max-w-xs mb-6" />
            <h2
              className="font-serif font-light text-ivory"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              Inside
              <br />
              <span className="italic text-gold">the chapter</span>
            </h2>
          </AnimatedSection>

          {/* Category Filter */}
          <AnimatedSection delay={0.15}>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    trackEvent("gallery_filter_click", { category: cat, section: "gallery" });
                  }}
                  className={`font-sans text-xs tracking-widest uppercase px-4 py-2 border transition-all duration-300 ${
                    activeCategory === cat
                      ? "border-gold text-gold bg-gold/10"
                      : "border-gold/20 text-ivory/40 hover:border-gold/40 hover:text-ivory/70"
                  }`}
                  style={{ letterSpacing: "0.15em" }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Masonry-style CSS Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-3"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gridAutoRows: "220px",
            }}
          >
            {filtered.map((item, i) => (
              <GalleryCard key={item.id} item={item} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Note */}
        <AnimatedSection className="text-center mt-10" delay={0.2}>
          <p
            className="font-sans text-ivory/25 text-xs tracking-widest uppercase"
            style={{ letterSpacing: "0.2em" }}
          >
            Photography coming soon · Real café imagery
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
