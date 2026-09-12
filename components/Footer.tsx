import Link from "next/link";
import { Mail, MessageCircle, MapPin } from "lucide-react";

function InstagramIcon({ size = 18 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  // { label: "Events", href: "#events" },
  { label: "Visit Us", href: "#visit" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/tbc_aundh/", icon: InstagramIcon },
  { label: "WhatsApp", href: "https://wa.me/918951059156", icon: MessageCircle },
  { label: "Google Maps", href: "https://maps.app.goo.gl/SZxJR5dd9jXqSArw5", icon: MapPin },
  { label: "Email", href: "mailto:hello@thebreadchapter.in", icon: Mail },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-espresso border-t border-gold/10"
      aria-label="Footer"
    >
      {/* Main footer */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/tbc-logo-round.png"
                alt="TBC Monogram"
                className="w-10 h-10 rounded-full border border-gold/30 object-cover"
              />
              <div>
                <div className="font-serif text-ivory text-lg tracking-widest" style={{ letterSpacing: "0.2em" }}>
                  THE BREAD CHAPTER
                </div>
                <div className="h-px w-full bg-gold opacity-25 mt-1" />
              </div>
            </div>
            <p className="font-sans text-gold/80 text-xs tracking-wider uppercase mb-3">
              A chapter worth slowing down for..
            </p>
            <p className="font-sans text-ivory/40 text-sm leading-relaxed max-w-sm mb-6">
              Specialty coffee, artisanal bakery, fresh sourdough & handcrafted delicacies on DP Road, Aundh, Pune.
            </p>

            {/* Social */}
            <div className="flex gap-4 mt-8">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  id={`footer-social-${s.label.toLowerCase().replace(/[^a-z]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 border border-gold/20 flex items-center justify-center text-gold/60 hover:text-gold hover:border-gold/60 transition-all duration-300"
                >
                  <s.icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <div className="font-sans text-xs tracking-widest uppercase text-gold mb-5" style={{ letterSpacing: "0.2em" }}>
              Navigate
            </div>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-ivory/45 text-sm hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Info */}
          <div>
            <div className="font-sans text-xs tracking-widest uppercase text-gold mb-5" style={{ letterSpacing: "0.2em" }}>
              Visit
            </div>
            <div className="space-y-4 font-sans text-ivory/60 text-sm">
              <div>
                <div className="text-gold/80 text-xs uppercase tracking-wider mb-1">📍 Address</div>
                <div className="text-ivory/80 leading-snug">
                  DP Rd, Raagdari Society,
                  <br />
                  Aundh, Pune 411007
                </div>
              </div>
              <div>
                <div className="text-gold/80 text-xs uppercase tracking-wider mb-1">🕐 Hours</div>
                <div className="text-ivory/70 text-xs">Mon–Thu & Sun: 9am – 10pm</div>
                <div className="text-ivory/70 text-xs">Fri–Sat: 9am – 8pm</div>
              </div>
              <div>
                <div className="text-gold/80 text-xs uppercase tracking-wider mb-1">☎ Contact & Inquiries</div>
                <a href="tel:+918951059156" className="text-ivory/90 hover:text-gold transition-colors duration-300 block font-medium">
                  +91 89510 59156
                </a>
                <a
                  href="https://wa.me/918951059156"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold/70 hover:text-gold text-xs block mt-1 transition-colors duration-300"
                >
                  WhatsApp: +91 89510 59156 ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/8">
        <div className="section-container py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-sans text-ivory/25 text-xs" style={{ letterSpacing: "0.05em" }}>
              © {year} The Bread Chapter. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="#"
                className="font-sans text-ivory/25 text-xs hover:text-gold/60 transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="font-sans text-ivory/25 text-xs hover:text-gold/60 transition-colors duration-300"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
