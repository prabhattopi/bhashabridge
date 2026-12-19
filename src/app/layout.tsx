import type { Metadata } from "next";
import {
  Inter,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Tamil,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

const notoBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "600", "700"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BhashaBridge — Code-Switching Concept Unlocker",
  description:
    "Accessible STEM and technical learning tool for regional-medium students. Explains dense English passages in natural Hinglish, Marathi-English, Bangla-English, or Tamil-English while keeping technical keywords intact.",
  keywords: [
    "AccessED Hacks",
    "code-switching",
    "education accessibility",
    "regional-medium students",
    "Hinglish",
    "Marathi",
    "Bengali",
    "Tamil",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-font-scale="md"
      data-contrast="normal"
      className={`${inter.variable} ${notoDevanagari.variable} ${notoBengali.variable} ${notoTamil.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main learning content
        </a>
        {children}
      </body>
    </html>
  );
}
