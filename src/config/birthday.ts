export const BIRTHDAY_CONFIG = {
  recipientName: "Pakeeza",
  senderName: "Faizan",
  heroQuestion: "Are you excited for what's next?",
  balloonWords: ["You", "are", "so", "special"] as const,
  wishText: "Close your eyes & make a wish",
  bouquetTitle: "Your Rose Bouquet",
  envelopeTitle: "A Message From My Heart",
  letterGreeting: "Dear Pakeeza,",
  letterParagraphs: [
    "Happy Birthday to someone truly special!",
    "You are my Best, Always There, Sweet Soul, and I'm so grateful to have you in my life.",
    "My love for you grows deeper every day. You mean the world to me.",
    "On your special day, I wish you all the happiness, love, and joy that you deserve. May this year bring you countless beautiful moments and wonderful memories.",
    "Here's to celebrating you today and always!",
  ],
  letterClosing: "With love and best wishes,",
  giftTitle: "One Last Thing...",
  finalTitle: "Lots of love for you",
  finalSubtitle: "Once again, Happy Birthday",
} as const;

export const COUNTDOWN_CONFIG = {
  recipientName: "Pakeeza",
  targetDateIso: "2027-01-03T00:00:00+05:00",
  targetDisplay: "3rd January, 2027",
  surpriseUrl: "https://a-birthday-wish-webpage.vercel.app/",
} as const;

export const PRELOAD_IMAGES = [
  "/images/hero-bears.png",
  "/images/rose-bouquet.png",
  "/images/gift-box.png",
  "/images/letter-sticker.png",
  "/images/final-bears.png",
] as const;
