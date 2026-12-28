/**
 * Single source of truth for site-wide settings.
 * Header, Footer, sitemap and metadata all read from here,
 * so you never have to fix the same link in three places.
 */
export const site = {
  name: "AniCare",
  tagline: "Understand your animals better",
  description:
    "AniCare helps pet owners and animal lovers understand animal behavior, emotions, health risks and daily care, with guides for 24+ animals.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  email: "hello@anicare.com",

  nav: [
    { name: "Home", href: "/" },
    { name: "Animals", href: "/animals" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about-us" },
    { name: "Contact", href: "/contact" },
  ],

  // Leave a URL empty and the icon will not be shown in the footer.
  socials: {
    facebook: "",
    instagram: "",
    twitter: "",
  },
};
