import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-display",
  display: "swap",
});

// high-contrast editorial serif, used only for the hero wordmark
const wordmark = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-wordmark",
  display: "swap",
  // next/font ships no fallback metrics for Bodoni Moda; skip the warning
  adjustFontFallback: false,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammed Abdul Moid: engineer, builder, writer",
  description:
    "Backend and data engineer. Founder & CTO of RoundtableCI; ContextIQ and the ICCMM-26 paper on agentic retrieval; PrepHelp, ForkLore and experiments from the lab.",
  openGraph: {
    title: "Mohammed Abdul Moid: engineer, builder, writer",
    description: "A constellation of things I build.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${wordmark.variable} ${mono.variable}`}>
      <body className="grain">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
