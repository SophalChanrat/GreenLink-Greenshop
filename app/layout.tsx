import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenLink — Verified Eco-Packaging Marketplace",
  description: "Cambodia's first verified eco-packaging marketplace. Infrastructure-aware. Honest about impact. Built for real circularity.",
  keywords: "eco packaging, Cambodia, sustainable, GreenLink, NF5, bagasse, bamboo, palm leaf",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
