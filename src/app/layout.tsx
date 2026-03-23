import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

// Load Geist Sans font for body text
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Load Geist Mono font for code/monospace text
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata for SEO and browser tab
export const metadata: Metadata = {
  title: "Music Academy",
  description: "Made by Abhishek Verma",
};

/**
 * Root layout component for the entire application
 * Provides the HTML structure, fonts, and global navigation
 * Uses dark theme and full-height layout
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      // Apply font variables and dark theme globally
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        {/* Navigation bar positioned at the top center */}
        <div className="relative w-full flex items-center justify-center">
          <Navbar></Navbar>
        </div>
        {/* Main content area */}
        {children}
      </body>
    </html>
  );
}
