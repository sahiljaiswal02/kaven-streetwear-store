import type { Metadata } from "next";
import { Anton, Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { CustomCursor } from "@/components/CustomCursor";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KAVEN — Curated Vintage. Raw Street.",
  description:
    "Curated vintage, archive denim, heavyweight streetwear, and limited drops. Enter the KAVEN warehouse.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-ink)] text-[var(--color-bone)] selection:bg-[var(--color-accent)] selection:text-[var(--color-accent-ink)]">
        <StoreProvider>
          <div className="film-grain-overlay" aria-hidden="true" />
          <CustomCursor />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
