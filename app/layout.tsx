import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-fredoka" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "FaBu Memorial Daycare & ELC | Daycare & Early Learning Centre in Bakoteh, The Gambia",
  description:
    "FaBu Memorial Daycare & Early Learning Centre (ELC) in Bakoteh, The Gambia — a safe, caring and fun place for babies, toddlers and preschoolers to learn and grow, with English, French and Arabic lessons.",
  openGraph: {
    title: "FaBu Memorial Daycare & ELC — Bakoteh",
    description: "A safe, loving place for your little ones to learn, play and grow.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#1f3a5f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`} suppressHydrationWarning>
      <head>
        {/* Enables scroll-in animations only when JavaScript is running */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
