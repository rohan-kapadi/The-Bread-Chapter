"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GoldDivider, SectionEyebrow, AnimatedSection, Badge, PriceTag } from "@/components/ui/brand-elements";
import { menuItems, menuCategories, type MenuCategory } from "@/lib/menu-data";
import { trackEvent } from "@/lib/analytics";

export default function DigitalMenu() {
  const [activeCategory, setActiveCategory] = useState<"all" | MenuCategory>("all");

  const filtered =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const categoryLabel: Record<MenuCategory, string> = {
    "sip-slowly": "Sip Slowly",
    "sip-fresh": "Sip Fresh",
    signature: "Signature",
  };

  return (
    <section
      id="menu"
      className="section-padding bg-espresso relative overflow-hidden"
      aria-label="Digital Menu"
    >
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 0%, rgba(176,141,69,0.12) 0%, transparent 50%)`,
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <AnimatedSection className="text-center mb-14">
          <SectionEyebrow className="mb-4 text-gold-light">Our Menu</SectionEyebrow>
          <GoldDivider className="max-w-xs mx-auto mb-6" />
          <h2
            className="font-serif font-light text-ivory"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            The Full Menu
          </h2>
          <p className="mt-4 font-sans text-ivory/50 text-base max-w-md mx-auto leading-relaxed">
            Every item crafted with care. Every sip a chapter worth savouring.
          </p>
        </AnimatedSection>

        {/* Category Filter Tabs */}
        <AnimatedSection delay={0.1}>
          <div className="flex items-center justify-center gap-0 mb-12 overflow-x-auto pb-2">
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                id={`menu-tab-${cat.id}`}
                onClick={() => {
                  setActiveCategory(cat.id as "all" | MenuCategory);
                  trackEvent("gallery_filter_click", { category: cat.id, section: "digital_menu" });
                }}
                className={`menu-tab ${activeCategory === cat.id ? "active" : ""} text-ivory/50`}
                aria-pressed={activeCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative bg-espresso-light border border-gold/10 hover:border-gold/40 transition-all duration-400 hover:-translate-y-1 hover:shadow-gold"
              >
                {/* Top visual area */}
                <div className="relative h-36 overflow-hidden bg-gradient-to-br from-espresso via-espresso-light to-[#3a2818]">
                  {/* Shimmer effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(ellipse at 50% 100%, rgba(176,141,69,0.12) 0%, transparent 60%)",
                      }}
                    />
                  </div>

                  {/* Category label top-right */}
                  <div className="absolute top-3 right-3">
                    <span
                      className="font-sans text-gold/40 text-xs tracking-widest uppercase"
                      style={{ letterSpacing: "0.2em" }}
                    >
                      {categoryLabel[item.category] ?? item.category}
                    </span>
                  </div>

                  {/* Badges top-left */}
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {item.isSignature && <Badge type="signature">Signature</Badge>}
                    {!item.isSignature && item.isBestseller && (
                      <Badge type="bestseller">Bestseller</Badge>
                    )}
                  </div>

                  {/* Center icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-3xl opacity-20 group-hover:opacity-30 transition-opacity duration-400">
                      {item.emoji ?? "☕"}
                    </div>
                  </div>

                  {/* Bottom gradient fade */}
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-espresso-light to-transparent" />
                </div>

                {/* Card Body */}
                <div className="p-5">
                  <h3 className="font-serif font-medium text-ivory text-lg mb-1.5 group-hover:text-gold transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="font-sans text-ivory/45 text-sm leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <PriceTag price={item.price} light />
                    <button
                      id={`menu-add-${item.id}`}
                      className="inline-flex items-center gap-1.5 font-sans text-xs tracking-widest uppercase text-gold/70 hover:text-gold border border-gold/20 hover:border-gold/50 px-4 py-2 transition-all duration-300"
                      aria-label={`Add ${item.name} to cart`}
                      style={{ letterSpacing: "0.12em" }}
                      onClick={() => trackEvent("add_to_cart_click", { itemId: item.id, itemName: item.name, section: "digital_menu" })}
                    >
                      + Add
                    </button>
                  </div>
                </div>

                {/* Left accent bar on hover */}
                <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-top" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Items count */}
        <AnimatedSection className="text-center mt-10" delay={0.3}>
          <p className="font-sans text-ivory/30 text-xs tracking-widest uppercase" style={{ letterSpacing: "0.2em" }}>
            {filtered.length} item{filtered.length !== 1 ? "s" : ""} · All prices in INR · Inclusive of taxes
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
