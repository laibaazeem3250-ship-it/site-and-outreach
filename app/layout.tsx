
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "../styles/variables.css";
import "../styles/site.css";
import ViewBeacon from "../components/ViewBeacon";
import { siteUrl } from "../lib/site-url";

// YOUR TURN start font
// Chapter 2.13: One family, two weights.
const font = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
});
// YOUR TURN end font

// YOUR TURN start site-metadata
// Chapter 3.8: Site metadata.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Laiba Azeem | BSCS Student & Developer",
    template: "%s | Laiba Azeem",
  },
  description:
    "Explore the portfolio of Laiba Azeem, a BSCS student at the University of Education, showcasing web development projects, technical skills, and learning experiences.",
  openGraph: {
    title: "Laiba Azeem | BSCS Student & Developer",
    description:
      "Explore web development projects, technical skills, and learning experiences by Laiba Azeem.",
    url: siteUrl(),
    siteName: "Laiba Azeem",
    type: "website",
  },
};
// YOUR TURN end site-metadata

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body style={{ fontSize: "var(--size-0)" }}>
        <header>
          <Link href="/" className="site-name">
            {/* YOUR TURN start site-name */}
            Laiba Azeem
            {/* YOUR TURN end site-name */}
          </Link>
          <nav aria-label="Main">
            <Link href="/">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Writing</Link>
          </nav>
        </header>
        {children}
        <footer>
          <p>Live at {siteUrl()}</p>
          {/* YOUR TURN start privacy-link */}
          <Link href="/privacy">Privacy</Link>
          {/* YOUR TURN end privacy-link */}
        </footer>
        <ViewBeacon />
      </body>
    </html>
  );
}
