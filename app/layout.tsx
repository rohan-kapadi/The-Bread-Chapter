import type { Metadata } from "next";
import "./globals.css";
import AnalyticsTracker from "@/components/AnalyticsTracker";

export const metadata: Metadata = {
  title: "TBC — The Bread Chapter | Artisan Café & Bakery in Aundh, Pune",
  description:
    "Specialty coffee, artisanal sourdough, delicate pastries and handcrafted beverages at TBC - The Bread Chapter on DP Road, Aundh, Pune. A chapter worth slowing down for.",
  keywords: [
    "The Bread Chapter",
    "TBC Aundh",
    "café Aundh Pune",
    "specialty coffee Pune",
    "artisan bakery Pune",
    "DP Road café",
    "sourdough bakery Pune",
    "tbc_aundh",
    "best cafe in Aundh",
  ],
  openGraph: {
    title: "TBC — The Bread Chapter | Artisan Café & Bakery in Aundh, Pune",
    description:
      "A chapter worth slowing down for. Specialty coffee, artisanal sourdough & handcrafted delicacies in Aundh, Pune.",
    type: "website",
    locale: "en_IN",
    siteName: "The Bread Chapter",
  },
  twitter: {
    card: "summary_large_image",
    title: "TBC — The Bread Chapter | Aundh, Pune",
    description: "Specialty coffee, artisanal sourdough & handcrafted delicacies in Aundh.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CafeOrCoffeeShop",
              name: "TBC - The Bread Chapter",
              description:
                "Premium artisanal café and bakery in Aundh, Pune offering specialty coffee, naturally leavened sourdough, flaky pastries, and handcrafted beverages.",
              url: "https://thebreadchapter.in",
              telephone: "+918951059156",
              address: {
                "@type": "PostalAddress",
                streetAddress: "DP Rd, Raagdari Society, Harmony Society",
                addressLocality: "Aundh, Pune",
                postalCode: "411007",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "18.5602916",
                longitude: "73.8057191",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Sunday"],
                  opens: "09:00",
                  closes: "22:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Friday", "Saturday"],
                  opens: "09:00",
                  closes: "20:00",
                },
              ],
              servesCuisine: ["Specialty Coffee", "Artisan Bakery", "Sandwiches & Desserts"],
              priceRange: "₹200–400",
              sameAs: [
                "https://www.instagram.com/tbc_aundh/",
                "https://maps.app.goo.gl/SZxJR5dd9jXqSArw5",
              ],
            }),
          }}
        />
      </head>
      <body>
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
