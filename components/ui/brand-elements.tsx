"use client";

import { motion } from "framer-motion";

// ─── Corner Flourish SVG ──────────────────────────────────────────────────────
export function CornerFlourish({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      style={{ transform: flip ? "scale(-1, -1)" : undefined }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 4 C4 4, 20 4, 30 14 C40 24, 40 40, 40 40"
        stroke="#B08D45"
        strokeWidth="1"
        strokeOpacity="0.6"
        fill="none"
      />
      <path
        d="M4 4 C4 4, 4 20, 14 30 C24 40, 40 40, 40 40"
        stroke="#B08D45"
        strokeWidth="1"
        strokeOpacity="0.6"
        fill="none"
      />
      <circle cx="4" cy="4" r="2" fill="#B08D45" fillOpacity="0.5" />
      <circle cx="40" cy="40" r="1.5" fill="#B08D45" fillOpacity="0.4" />
      <path
        d="M8 4 C8 4, 14 6, 18 10"
        stroke="#B08D45"
        strokeWidth="0.5"
        strokeOpacity="0.4"
        fill="none"
      />
      <path
        d="M4 8 C4 8, 6 14, 10 18"
        stroke="#B08D45"
        strokeWidth="0.5"
        strokeOpacity="0.4"
        fill="none"
      />
    </svg>
  );
}

// ─── Gold Divider with Center Diamond ────────────────────────────────────────
export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="flex-1 h-px bg-gold opacity-35" />
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z"
          fill="#B08D45"
          fillOpacity="0.65"
        />
      </svg>
      <div className="flex-1 h-px bg-gold opacity-35" />
    </div>
  );
}

// ─── Section Eyebrow ─────────────────────────────────────────────────────────
export function SectionEyebrow({
  children,
  className = "",
  light = false,
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}) {
  return (
    <p
      className={`eyebrow ${light ? "text-gold-light" : "text-gold"} ${className}`}
    >
      {children}
    </p>
  );
}

// ─── Section Title ────────────────────────────────────────────────────────────
export function SectionTitle({
  children,
  className = "",
  light = false,
  size = "default",
}: {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
  size?: "sm" | "default" | "lg";
}) {
  const sizeClass =
    size === "sm"
      ? "text-3xl md:text-4xl"
      : size === "lg"
      ? "text-5xl md:text-6xl lg:text-7xl"
      : "text-4xl md:text-5xl lg:text-6xl";

  return (
    <h2
      className={`font-serif font-light ${sizeClass} ${
        light ? "text-ivory" : "text-espresso"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

// ─── Animated Section Wrapper ────────────────────────────────────────────────
export function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Badge ────────────────────────────────────────────────────────────────────
export function Badge({
  type,
  children,
}: {
  type: "signature" | "bestseller";
  children: React.ReactNode;
}) {
  return (
    <span className={type === "signature" ? "badge-signature" : "badge-bestseller"}>
      {children}
    </span>
  );
}

// ─── Price Tag ────────────────────────────────────────────────────────────────
export function PriceTag({
  price,
  light = false,
}: {
  price: number;
  light?: boolean;
}) {
  return (
    <span
      className={`font-serif font-medium text-xl ${
        light ? "text-gold-light" : "text-gold"
      }`}
    >
      ₹{price}
    </span>
  );
}

// ─── Icon Badge (Unified Icon Container) ──────────────────────────────────────
import { LucideIcon } from "lucide-react";

export function IconBadge({
  icon: Icon,
  className = "",
  size = "md",
  variant = "dark",
}: {
  icon: LucideIcon;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "light" | "dark" | "gold";
}) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12", // 48px
    lg: "w-20 h-20", // 80px
  };
  const iconSizes = {
    sm: 16,
    md: 24,
    lg: 32,
  };
  const bgClasses = {
    light: "bg-beige-light border border-gold/15 text-gold",
    dark: "bg-espresso-light border border-gold/15 text-gold",
    gold: "bg-gold text-ivory",
  };
  return (
    <div className={`rounded-full flex items-center justify-center shrink-0 ${sizeClasses[size]} ${bgClasses[variant]} ${className}`}>
      <Icon size={iconSizes[size]} strokeWidth={1.5} />
    </div>
  );
}
