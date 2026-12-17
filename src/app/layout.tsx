import type { Metadata } from "next";
import { Space_Grotesk, Hanken_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";
import { LogoFilters } from "@/components/Logo";

const heading = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading-src",
});

const body = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-src",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono-src",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://psyfilab.com"),
  title: {
    default: "Behavioural intelligence layer | PsyFi",
    template: "%s | PsyFi",
  },
  description:
    "PsyFi converts user behaviour into standardized decision signals so your fintech or healthtech can price risk, predict adherence, and improve acquisition quality with confidence.",
  openGraph: { siteName: "PsyFi", type: "website" },
};

/**
 * Runs before the page paints so there is no white flash in dark mode.
 * Uses the visitor's saved choice; if there is none, follows their device setting.
 * (To always start in light mode instead, delete the matchMedia part.)
 */
const THEME_SCRIPT = `try{var t=localStorage.getItem("psyfi-theme");if(t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${heading.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <LogoFilters />
        {children}
      </body>
    </html>
  );
}