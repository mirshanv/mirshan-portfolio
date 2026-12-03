
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

// Production website URL
const siteUrl = "https://mirshan-portfolio.vercel.app";

const description = `${site.name} — ${site.title}. ${site.experience} of experience building modern mobile and web applications using React Native, Expo, React.js and Next.js.`;

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: `${site.name} | React Native Developer Portfolio`,
    template: `%s | ${site.name}`,
  },

  description,

  applicationName: "Muhammed Mirshan Portfolio",

  keywords: [
    "Muhammed Mirshan V",
    "Mirshan V",
    "React Native Developer",
    "React Native Developer Kerala",
    "React Native Developer India",
    "Frontend Developer Kerala",
    "Frontend Developer India",
    "React.js Developer",
    "Next.js Developer",
    "Expo Developer",
    "TypeScript Developer",
    "Mobile App Developer",
    "React Native Portfolio",
    "Frontend Developer Portfolio",
    "Cezcon Solutions",
  ],

  authors: [
    {
      name: site.name,
      url: site.links.github,
    },
  ],

  creator: site.name,
  publisher: site.name,

  alternates: {
    canonical: "/",
  },

  // Add your Google Search Console verification code here
  verification: {
    google: "e__RZtcWnXz_8f8hd3c5G4bxyWVqGc6Uk9TdgCRFeyQ",
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: `${site.name} Portfolio`,
    title: `${site.name} | React Native Developer`,
    description,
    locale: "en_IN",

    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: `${site.name} - React Native Developer Portfolio`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} | React Native Developer`,
    description,
    images: ["/og.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
};

// Viewport settings
export const viewport: Viewport = {
  themeColor: "#080B12",
  width: "device-width",
  initialScale: 1,
};

// Theme script - prevents theme flashing
const themeScript = `
  try {
    var theme = localStorage.getItem("theme");
    document.documentElement.setAttribute(
      "data-theme",
      theme === "light" ? "light" : "dark"
    );
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Person structured data for search engines
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",

    name: site.name,

    url: siteUrl,

    image: `${siteUrl}/og.png`,

    jobTitle: site.title,

    description,

    address: {
      "@type": "PostalAddress",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },

    sameAs: [
      site.links.github,
    ],

    worksFor: {
      "@type": "Organization",
      name: "Cezcon Solutions",
    },
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${grotesk.variable}`}
    >
      <head>
        {/* Theme initialization */}
        <script
          dangerouslySetInnerHTML={{
            __html: themeScript,
          }}
        />

        {/* Person JSON-LD structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="min-h-screen overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
