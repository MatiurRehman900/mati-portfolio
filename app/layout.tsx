import type { Metadata, Viewport } from "next";
import "./globals.css";
import { github, linkedin, siteUrl } from "@/lib/data";

const title = "Mati ur Rehman — Senior Frontend Developer & Team Lead";
const description =
  "Senior Frontend Developer and Team Lead in Lahore with 5+ years building React, Next.js, TypeScript and Node.js products for travel, fintech and enterprise clients.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Mati ur Rehman",
  authors: [{ name: "Mati ur Rehman", url: siteUrl }],
  creator: "Mati ur Rehman",
  keywords: [
    "Mati ur Rehman",
    "Senior Frontend Developer",
    "Frontend Team Lead",
    "React developer",
    "Next.js developer",
    "TypeScript",
    "Node.js",
    "React developer Lahore",
    "Frontend developer Pakistan",
    "Hire React developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Mati ur Rehman",
    locale: "en_US",
    type: "profile",
    firstName: "Mati ur",
    lastName: "Rehman",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "technology",
};

export const viewport: Viewport = { themeColor: "#07060f", colorScheme: "dark" };

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mati ur Rehman",
  url: siteUrl,
  jobTitle: "Senior Frontend Developer & Team Lead",
  worksFor: { "@type": "Organization", name: "Compilex Technologies" },
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of South Asia" },
  sameAs: [linkedin, github],
  knowsAbout: ["React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "Tailwind CSS", "Frontend architecture", "Team leadership"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* enables scroll animations only when JavaScript is available */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
