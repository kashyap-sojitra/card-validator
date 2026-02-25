import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  preload: false,
});

export const metadata: Metadata = {
  title: "CardVerify — Instant Credit & Debit Card Validation API",
  description:
    "Real-time credit & debit card network detection, Luhn algorithm validation, and fraud prevention — all in one powerful API. Trusted by 10,000+ developers.",
  keywords: [
    "card validation",
    "credit card API",
    "Luhn algorithm",
    "payment verification",
    "card network detection",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrains.variable} antialiased noise-overlay`}
      >
        {children}
      </body>
    </html>
  );
}
