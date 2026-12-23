import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "@/lib/data";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Mati ur Rehman — Senior Frontend Developer & Team Lead",
  description: "Senior frontend developer and team lead in Lahore. React, Next.js and Node.js.",
  openGraph: {
    title: "Mati ur Rehman — Senior Frontend Developer & Team Lead",
    description: "Senior frontend developer and team lead in Lahore. React, Next.js and Node.js.",
    url: "/",
    siteName: "Mati ur Rehman",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* enables scroll animations only when JavaScript is available */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
