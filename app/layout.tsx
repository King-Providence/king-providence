
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kingprovidence.com"),

  title: "King Providence | Digital Builder & Developer",

  description:
    "King Providence builds modern websites, e-commerce experiences, conversion-focused landing pages and practical digital systems.",

  keywords: [
    "King Providence",
    "Website Development",
    "E-commerce Development",
    "Digital Solutions",
    "Landing Pages",
    "Digital Systems",
    "Automation",
  ],

  authors: [{ name: "King Providence" }],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "King Providence | Build Systems That Work",
    description:
      "Building useful digital experiences, websites and systems that solve real problems.",
    url: "https://www.kingprovidence.com",
    siteName: "King Providence",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
