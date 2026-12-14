import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-fredoka" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "FABU Memorial Daycare | Loving Childcare in Bakoteh, The Gambia",
  description:
    "FABU Memorial Daycare in Bakoteh, The Gambia — a safe, caring and fun place for babies, toddlers and preschoolers to learn and grow.",
  openGraph: {
    title: "FABU Memorial Daycare — Bakoteh",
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
