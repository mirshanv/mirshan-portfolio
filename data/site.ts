/**
 * Central, editable site configuration.
 * Items marked PLACEHOLDER should be replaced with your real details.
 */
export const site = {
  name: "Muhammed Mirshan V",
  shortName: "Muhammed Mirshan",
  title: "React Native Developer & Frontend Engineer",
  role: "React Native Developer | Frontend Developer",
  experience: "4+ Years",
  location: "Kerala, India",
  intro:
    "I build modern mobile and web applications with a focus on performance, usability and beautiful user experiences.",
  links: {
    github: "https://github.com/mirshanv",
    // PLACEHOLDER — replace with your real LinkedIn profile URL
    linkedin: "https://www.linkedin.com/in/mirshan-muhammed-6aa442225/",
    // PLACEHOLDER — replace with your real WhatsApp number (country code + number, digits only)
    whatsapp: "https://wa.me/7902275687",
  },
  // PLACEHOLDER — replace with your real email address
  email: "mirshanmuhammed5067@gmail.com",
} as const;

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const education = [
  { degree: "BCA", institution: "IGASC, Koolivayal", level: "Bachelor's Degree" },
  { degree: "Higher Secondary", institution: "GHS Meppadi", level: "Higher Secondary" },
  { degree: "SSLC", institution: "GVHSS Vellarmala", level: "Secondary School" },
] as const;
