import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abassibrahim.xyz"),
  title: "Abass Ibrahim — Interactive 3D Portfolio",
  description:
    "Step into Abass Ibrahim's world — an interactive 3D portfolio island. Full-Stack Developer & IT Specialist in Lagos, Nigeria. Explore projects, career, and writing.",
  alternates: { canonical: "https://abassibrahim.xyz" },
  openGraph: {
    title: "Abass Ibrahim — Interactive 3D Portfolio",
    description:
      "An explorable 3D world portfolio by Abass Ibrahim — Full-Stack Developer & IT Specialist.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${mono.variable}`}>{children}</body>
    </html>
  );
}
