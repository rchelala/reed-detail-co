import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Reed Detail Co | Professional Garage & Commercial Cleaning",
  description:
    "Need a Reed? Call Reed Detail Co. Professional garage and commercial cleaning services. We make your space shine.",
  keywords:
    "garage cleaning, commercial cleaning, detail cleaning, Reed Detail Co, professional cleaning service",
  openGraph: {
    title: "Reed Detail Co | Professional Garage & Commercial Cleaning",
    description: "Need a Reed? Call Reed Detail Co. Professional garage and commercial cleaning services.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
