import type { Metadata, Viewport } from "next";
import { Golos_Text, Sofia_Sans_Extra_Condensed } from "next/font/google";
import "./globals.css";

const display = Sofia_Sans_Extra_Condensed({
  variable: "--font-sofia",
  subsets: ["cyrillic", "latin"],
  weight: "800",
});

const text = Golos_Text({
  variable: "--font-golos",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: "Фитнес-клуб «Апельсин» в Бийске",
  description:
    "Тренажёрный зал, групповые занятия, йога и персональные тренировки в Бийске. Запись в WhatsApp.",
};

export const viewport: Viewport = { themeColor: "#2b2d30" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
