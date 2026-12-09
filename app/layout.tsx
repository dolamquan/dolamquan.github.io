import type { Metadata, Viewport } from "next";
import { Archivo, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quan Do · ML for systems, LLM evaluation, responsible AI",
  description:
    "Quan Do, Computer Science & Engineering at Santa Clara University. Research on coherence-aware reinforcement learning cache replacement, LLM evaluation, and responsible AI.",
  authors: [{ name: "Quan Do" }],
};

export const viewport: Viewport = {
  themeColor: "#fbfbf9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${serif.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
