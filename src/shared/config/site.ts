export const site = {
  name: "KC AND CO.",
  tagline: "Ideas, engineered.",
  description:
    "An independent technology studio creating thoughtful digital experiences.",
  email: "hello@yourdomain.com", // TODO: replace with the real address
  location: "Your location", // TODO: replace with the real location
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
} as const;

export const services = [
  { title: "Web & Digital Products", text: "Websites and digital platforms designed for performance, clarity and growth." },
  { title: "Software Engineering", text: "Custom applications and systems built around real-world requirements." },
  { title: "Product Design", text: "Thoughtful interfaces and experiences where simplicity meets functionality." },
  { title: "Mobile Applications", text: "Seamless mobile experiences designed for everyday use." },
  { title: "AI & Automation", text: "Smarter workflows and intelligent solutions that simplify the way we work." },
] as const;

export const homeServices = [
  { title: "Digital Products", text: "We design and build digital products from the ground up." },
  { title: "Engineering", text: "Scalable software, thoughtfully architected and carefully developed." },
  { title: "Digital Experiences", text: "Intuitive interfaces that bring clarity to every interaction." },
  { title: "Intelligent Solutions", text: "Practical applications of AI and automation for a changing world." },
] as const;
