import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-script",
});

export const metadata: Metadata = {
  title: "Yoseph | Visual Artist",
  description: "Original paintings in oil, acrylic, and mixed media exploring light, shadow, and surface."
};

export const instant = false

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${caveat.variable} bg-[#0d0d0d] font-sans text-white antialiased selection:bg-white/20`}
      >
        <Suspense fallback={<div className="flex min-h-screen flex-col items-center justify-center bg-[#0d0d0d] px-6 text-zinc-100">Loading...</div>}>
          {children}
        </Suspense>
      </body>
    </html>
  );
}




