import type { Messages } from "@/lib/i18n/messages";

export type PaymentMethodId = "birbank" | "abb" | "bob" | "coin";

type PaymentMethod = {
  id: PaymentMethodId;
  /** The same in every language. */
  name: string;
  /** Wide picture with empty space on the left for text. */
  banner: string;
  /** Close-up on the method's own colour. */
  picture: string;
  /** Both gradients end in the close-up's own colour, so its cut corner does not show. */
  cardBackground: string;
  heroBackground: string;
};

const IMAGES = "/images/payment-options";

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "birbank",
    name: "Birbank",
    banner: `${IMAGES}/birbank-panel.webp`,
    picture: `${IMAGES}/birbank-hero.webp`,
    cardBackground: "bg-[linear-gradient(#d4033f,#7d0027_55%)]",
    heroBackground: "bg-[linear-gradient(100deg,#7d0027,#c4033c_55%)]",
  },
  {
    id: "abb",
    name: "ABB",
    banner: `${IMAGES}/abb-panel.webp`,
    picture: `${IMAGES}/abb-hero.webp`,
    cardBackground: "bg-[linear-gradient(#004dce,#002a8c_55%)]",
    heroBackground: "bg-[linear-gradient(100deg,#002a8c,#0150d0_55%)]",
  },
  {
    id: "bob",
    name: "Bank of Baku",
    banner: `${IMAGES}/bob-panel.webp`,
    picture: `${IMAGES}/bob-hero-ellipse.webp`,
    cardBackground: "bg-[linear-gradient(#02a1f5,#004e96_55%)]",
    heroBackground: "bg-[linear-gradient(100deg,#004e96,#02a1f5_60%)]",
  },
  {
    id: "coin",
    name: "FitNest Coin",
    banner: `${IMAGES}/coin-panel.webp`,
    picture: `${IMAGES}/coin-hero-dark.webp`,
    cardBackground: "bg-[linear-gradient(#06263c,#0a3a55_70%)]",
    heroBackground: "bg-[linear-gradient(100deg,#011729,#02304a_60%)]",
  },
];

export const methodTexts = (t: Messages["paymentOptions"], id: PaymentMethodId) => ({
  title: t[`${id}Title`],
  description: t[`${id}Description`],
});
