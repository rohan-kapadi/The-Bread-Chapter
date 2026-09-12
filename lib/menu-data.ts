// ─── Menu Data ────────────────────────────────────────────────────────────────
// Source: TBC MENU PDF — transcribed exactly

export type MenuCategory = "sip-slowly" | "sip-fresh" | "signature";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  isSignature?: boolean;
  isBestseller?: boolean;
  emoji?: string;
}

export const menuItems: MenuItem[] = [
  // ── SIP SLOWLY ──────────────────────────────────────────────
  {
    id: "espresso",
    name: "Espresso",
    description: "Bold, velvety espresso with an intense aroma and a lingering finish.",
    price: 196,
    category: "sip-slowly",
    emoji: "☕",
  },
  {
    id: "americano",
    name: "Americano",
    description: "Rich espresso gently extended with hot water for a smooth, balanced cup.",
    price: 236,
    category: "sip-slowly",
  },
  {
    id: "latte",
    name: "Latte",
    description: "Velvety steamed milk folded into rich espresso with a delicate creamy finish.",
    price: 276,
    category: "sip-slowly",
    isBestseller: true,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Bold espresso crowned with silky milk foam for timeless comfort.",
    price: 256,
    category: "sip-slowly",
    isBestseller: true,
  },
  {
    id: "mocha",
    name: "Mocha",
    description: "Rich chocolate and bold espresso blended beneath silky steamed milk.",
    price: 296,
    category: "sip-slowly",
  },

  // ── SIP FRESH ───────────────────────────────────────────────
  {
    id: "cafe-ginger-fizz",
    name: "Café Ginger Fizz",
    description: "Espresso meets sparkling ginger with a bright citrus finish.",
    price: 296,
    category: "sip-fresh",
    isBestseller: true,
  },
  {
    id: "espresso-tonique",
    name: "Espresso Tonique",
    description: "Crisp tonic water and espresso finished with refreshing citrus notes.",
    price: 280,
    category: "sip-fresh",
  },
  {
    id: "coke-espresso",
    name: "Coke Espresso",
    description: "Bold espresso paired with cola and a lively hint of citrus.",
    price: 350,
    category: "sip-fresh",
  },
  {
    id: "iced-americano",
    name: "Iced Americano",
    description: "Chilled espresso and water for a crisp, clean coffee experience.",
    price: 246,
    category: "sip-fresh",
  },
  {
    id: "honeyed-americano",
    name: "Honeyed Americano",
    description: "Chilled espresso lightly sweetened with honey for a smooth, refreshing finish.",
    price: 276,
    category: "sip-fresh",
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    description: "Smooth espresso and chilled milk crafted for effortless indulgence.",
    price: 286,
    category: "sip-fresh",
  },

  // ── THE BREAD CHAPTER SIGNATURE ─────────────────────────────
  {
    id: "tiramisu-tonic",
    name: "Tiramisu Tonic",
    description:
      "Our signature espresso tonic infused with delicate tiramisu notes and sparkling elegance.",
    price: 335,
    category: "signature",
    isSignature: true,
    isBestseller: true,
    emoji: "✦",
  },
];

export const menuCategories = [
  { id: "all", label: "All" },
  { id: "sip-slowly", label: "Sip Slowly" },
  { id: "sip-fresh", label: "Sip Fresh" },
  { id: "signature", label: "Signature" },
] as const;

export const signatureCollection = menuItems.filter(
  (item) => item.isSignature || item.isBestseller
).slice(0, 4);
