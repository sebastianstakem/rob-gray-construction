import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rob Gray Construction | Premium Building & Renovation",
  description:
    "Expert residential and commercial construction services in the Pacific Northwest. Building excellence since 1999.",
  keywords: [
    "construction",
    "renovation",
    "building",
    "commercial",
    "residential",
    "Pacific Northwest",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
