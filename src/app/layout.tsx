import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel, Space_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "ALEXANDROS | Autonomous Permission Infrastructure",
  description: "An agentic smart account system that verifies, delegates, and revokes authority in real time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} ${spaceMono.variable} antialiased bg-obsidian min-h-screen text-marble selection:bg-tyrian selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
