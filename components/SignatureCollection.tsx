"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GoldDivider, SectionEyebrow, AnimatedSection, Badge, PriceTag } from "@/components/ui/brand-elements";
import { menuItems } from "@/lib/menu-data";
import { trackEvent } from "@/lib/analytics";

// Top 4 signature/bestseller picks for the collection
const collection = [
  menuItems.find((i) => i.id === "tiramisu-tonic")!,
  menuItems.find((i) => i.id === "cappuccino")!,
  menuItems.find((i) => i.id === "latte")!,
  menuItems.find((i) => i.id === "cafe-ginger-fizz")!,
];

// Visual gradient for each card (fallback when no image)
const cardGradients = [
  "from-[#2A1A0E] via-[#3D2410] to-[#4A2E14]",
  "from-[#1E1208] via-[#2E1C0C] to-[#3A2410]",
  "from-[#261610] via-[#3A2214] to-[#4A2E1A]",
  "from-[#0E1A10] via-[#152212] to-[#1C2C16]",
];

// Real images for all signature items
const cardImages: (string | null)[] = [
  "/images/tiramisu-tonic.png",          // Tiramisu Tonic
  "/images/drink-specialty-coffee.jpg",  // Cappuccino
  "/images/drink-iced-beverage.jpg",     // Latte / Iced specialty
  "/images/food-artisan-bread.jpg",      // Café Ginger Fizz / Artisan bakery
];

export default function SignatureCollection() {
  return (
    <section
      id="signature"
      className="section-padding bg-ivory relative overflow-hidden"
      aria-label="Signature Collection"
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(ellipse at 20% 50%, rgba(176,141,69,0.06) 0%, transparent 60%),
                            radial-gradient(ellipse at 80% 50%, rgba(176,141,69,0.06) 0%, transparent 60%)`,
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <SectionEyebrow className="mb-4">Curated Favourites</SectionEyebrow>
          <GoldDivider className="max-w-xs mx-auto mb-6" />
          <h2 className="font-serif font-light text-espresso" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}>
            Signature Collection
          </h2>
          <p className="mt-4 font-sans text-espresso/60 text-base max-w-md mx-auto leading-relaxed">
            A curated selection of our most loved brews — each one crafted with intention.
          </p>
        </AnimatedSection>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collection.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
              className="product-card flex flex-col"
            >
              {/* Visual top — real image or styled blank */}
              <div className={`relative h-52 overflow-hidden ${!cardImages[i] ? `bg-gradient-to-b ${cardGradients[i]}` : ""}`}>
                {/* Real image */}
                {cardImages[i] && (
                  <Image
                    src={cardImages[i]!}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                )}

                {/* Blank icon for gradient cards */}
                {!cardImages[i] && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-5xl opacity-20">☕</div>
                  </div>
                )}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                  {item.isSignature && <Badge type="signature">Signature</Badge>}
                  {item.isBestseller && <Badge type="bestseller">Bestseller</Badge>}
                </div>

                {/* Bottom glow */}
                <div
                  className="absolute inset-0"
                  style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(176,141,69,0.12) 0%, transparent 50%)" }}
                />
                {/* Hover shimmer */}
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-colors duration-400" />
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="font-sans text-xs text-gold/60 tracking-widest uppercase"
                    style={{ letterSpacing: "0.2em" }}
                  >
                    {item.category === "sip-slowly"
                      ? "Sip Slowly"
                      : item.category === "sip-fresh"
                      ? "Sip Fresh"
                      : "Signature"}
                  </span>
                </div>

                <h3 className="font-serif font-medium text-espresso text-xl mb-2 leading-tight">
                  {item.name}
                </h3>

                <p className="font-sans text-espresso/60 text-sm leading-relaxed flex-1 mb-4">
                  {item.description}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-gold/15">
                  <PriceTag price={item.price} />
                  <button
                    id={`signature-add-${item.id}`}
                    className="btn-secondary text-xs py-2 px-4"
                    aria-label={`Add ${item.name} to cart`}
                    onClick={() => trackEvent("add_to_cart_click", { itemId: item.id, itemName: item.name, section: "signature_collection" })}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimatedSection className="text-center mt-14" delay={0.2}>
          <a
            href="#menu"
            className="btn-secondary"
            id="signature-view-full-menu"
            onClick={() => trackEvent("order_now_click", { section: "signature_collection_cta" })}
          >
            View Full Menu
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
