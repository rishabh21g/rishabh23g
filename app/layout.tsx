import type { Metadata } from "next";
import { Geist_Mono, Hanken_Grotesk, Inter, Lora } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { MotionConfig } from "framer-motion";
import { SITE_DESCRIPTION, SITE_KEYWORDS, SITE_TITLE, SITE_URL } from "@/lib/site";
import { RESUME } from "@/constants/RESUME";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: RESUME.basics.name,
  alternateName: RESUME.basics.handle,
  url: SITE_URL,
  image: `${SITE_URL}/avatar.jpg`,
  jobTitle: "CTO",
  worksFor: { "@type": "Organization", name: "Stealth Startup" },
  description: SITE_DESCRIPTION,
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  alumniOf: RESUME.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  knowsAbout: SITE_KEYWORDS.slice(SITE_KEYWORDS.indexOf("AI SDR")),
  sameAs: RESUME.basics.links
    .filter((l) => ["linkedin", "github", "twitter", "instagram"].includes(l.key))
    .map((l) => l.href),
};

 const inter = Inter({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Body text of the minimal site: a warm grotesk, easier to read than Inter on long copy
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

// Editorial serif for the minimal (Exa-style) home page; italics are the "cursive" accent
// Lora: a calm serif with a cursive italic (the hero name and tagline use it at 600 italic).
// Kept on the --font-instrument variable so every .exa-serif user picks it up.
const instrumentSerif = Lora({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

//Setup Geist Mono for mono and sans
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Rishabh Gupta",
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: "Rishabh Gupta Portfolio",
  category: "technology",
  authors: [{ name: "Rishabh Gupta", url: SITE_URL }],
  creator: "Rishabh Gupta",
  publisher: "Rishabh Gupta",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": [
        { url: "/llms.txt", title: "llms.txt" },
        { url: "/llms-full.txt", title: "llms-full.txt" },
      ],
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Rishabh Gupta Portfolio",
    firstName: "Rishabh",
    lastName: "Gupta",
    username: "rishabh21g",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@rishabh21g",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        inter.variable,       // Inject Inter CSS variable
        hanken.variable,      // Hanken Grotesk, body of the minimal site
        geistMono.variable,   // Inject Geist Mono CSS variable
        instrumentSerif.variable, // Lora on --font-instrument (serif headings)
        "font-sans"           // Ensures your globally defined sans font is the default
      )}
    >
      <body className="min-h-full flex flex-col dark theme-default">
        {/* Minimal page theme: apply the stored light/dark choice before first paint (no flash).
            Uses its own attribute so the classic site's `.dark` theme on <body> is unaffected. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("exa-theme");if(t==="dark"||t==="light")document.documentElement.dataset.exaTheme=t}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <MotionConfig reducedMotion="user">
          {children}
        </MotionConfig>
      </body>
    </html>
  );
}