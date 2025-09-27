import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import ScrollProgressWrapper from "@/components/scroll-progress-wrapper";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio - UI/UX Designer",
  description: "Minimalist portfolio showcasing UI/UX design expertise",
  generator: "Modern Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`antialiased dark ${GeistSans.variable} ${inter.variable}`}
    >
      <body className="font-sans min-h-screen">
        <ScrollProgressWrapper />
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  );
}
