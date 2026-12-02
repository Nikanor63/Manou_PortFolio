import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const display = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: "Portfolio Loua Emmanuel",
  description: "Un portfolio créatif en construction : design, développement web et curiosité.",
  icons: { icon: "/icon/icone.webp" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" data-theme="dark">
      <body className={`${manrope.variable} ${display.variable}`}>{children}</body>
    </html>
  );
}
