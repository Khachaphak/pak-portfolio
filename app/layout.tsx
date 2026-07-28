import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono, IBM_Plex_Sans_Thai } from "next/font/google";
import BackgroundFX from "@/components/BackgroundFX";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

const bodyFont = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Khachaphak Cheepsattayakorn | Portfolio",
  description: "Cooperative education web portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body className={`${display.variable} ${mono.variable} ${bodyFont.variable} antialiased`}>
        <BackgroundFX />
        {children}
      </body>
    </html>
  );
}
