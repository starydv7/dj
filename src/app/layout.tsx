import type { Metadata } from "next";
import { Playfair_Display, Outfit, DM_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ClientEffects from "@/components/ClientEffects";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VirtualCoworker.digital — Your World-Class Remote Team",
  description:
    "We handpick the top 3% of digital marketers, developers, and specialists — and embed them in your business within 72 hours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${outfit.variable} ${dmMono.variable}`}>
      <body>
        <CustomCursor />
        <ClientEffects />
        {children}
      </body>
    </html>
  );
}
