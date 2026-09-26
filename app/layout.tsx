import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.ascendoratalentsolutions.co.in"),
  title: "Ascendora Talent Solutions | Trusted Recruitment & Staffing Partner",
  description:
    "Ascendora Talent Solutions provides recruitment and talent acquisition support connecting businesses with reliable, skilled professionals across industries — from fresh graduates to experienced hires.",
  keywords: [
    "Ascendora Talent Solutions",
    "staffing agency Dhanbad",
    "recruitment agency Jharkhand",
    "talent acquisition",
    "job placement",
    "candidate sourcing",
    "HR recruitment services",
    "hiring partner India",
  ],
  authors: [{ name: "Ascendora Talent Solutions" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Ascendora Talent Solutions | Trusted Recruitment & Staffing Partner",
    description:
      "Connecting the right talent with the right opportunities. Recruitment, workforce planning, employer branding, and HR analytics — since day one.",
    url: "https://www.ascendoratalentsolutions.co.in",
    siteName: "Ascendora Talent Solutions",
    images: [
      {
        url: "/header.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ascendora Talent Solutions | Trusted Recruitment & Staffing Partner",
    description:
      "Connecting the right talent with the right opportunities. Recruitment, workforce planning, employer branding, and HR analytics.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#ffffff" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}