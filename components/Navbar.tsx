"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-espresso/95 backdrop-blur-md shadow-espresso border-b border-gold/10"
            : "bg-transparent"
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-18 md:h-20 py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" id="nav-logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/tbc-logo-round.png"
                alt="TBC Monogram"
                className="w-10 h-10 rounded-full object-cover border border-gold/40 shadow-gold group-hover:border-gold transition-colors duration-300"
              />
              <div>
                <div
                  className="font-serif text-sm font-light tracking-widest uppercase text-ivory group-hover:text-gold transition-colors duration-300"
                  style={{ letterSpacing: "0.2em" }}
                >
                  The Bread Chapter
                </div>
                <div
                  className="font-sans text-[10px] tracking-widest uppercase text-gold/70 mt-0.5"
                  style={{ letterSpacing: "0.2em" }}
                >
                  Aundh · Pune
                </div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`font-sans text-xs tracking-widest uppercase transition-all duration-300 pb-0.5 border-b border-transparent hover:border-gold hover:text-gold ${
                    scrolled ? "text-ivory/70 hover:text-gold" : "text-ivory/80 hover:text-gold"
                  }`}
                  style={{ letterSpacing: "0.18em" }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Button + Mobile Hamburger */}
            <div className="flex items-center gap-4">
              <a
                href="#menu"
                id="nav-explore-menu"
                className="hidden md:inline-flex btn-primary text-xs py-2.5 px-6"
              >
                Explore Menu
              </a>

              {/* Mobile hamburger */}
              <button
                id="nav-hamburger"
                className="md:hidden flex flex-col gap-1.5 p-2 cursor-pointer"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                <span
                  className={`w-6 h-0.5 bg-ivory transition-all duration-300 ${
                    menuOpen ? "rotate-45 translate-y-2 bg-gold" : ""
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-ivory transition-all duration-300 ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-ivory transition-all duration-300 ${
                    menuOpen ? "-rotate-45 -translate-y-2 bg-gold" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-espresso/98 backdrop-blur-md flex flex-col items-center justify-center"
          >
            {/* Close on background click */}
            <div
              className="absolute inset-0"
              onClick={() => setMenuOpen(false)}
            />

            <nav
              className="relative z-10 flex flex-col items-center gap-8"
              aria-label="Mobile navigation"
            >
              {/* Decorative divider top */}
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-16 bg-gold opacity-30" />
                <span className="text-gold opacity-50 text-xs">✦</span>
                <div className="h-px w-16 bg-gold opacity-30" />
              </div>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 + 0.1 }}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-3xl font-light text-ivory/80 hover:text-gold transition-colors duration-300"
                  style={{ letterSpacing: "0.05em" }}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="#menu"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-4"
              >
                Explore Menu
              </motion.a>

              {/* Decorative bottom */}
              <div className="flex items-center gap-3 mt-4">
                <div className="h-px w-16 bg-gold opacity-30" />
                <span className="text-gold opacity-50 text-xs">✦</span>
                <div className="h-px w-16 bg-gold opacity-30" />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
