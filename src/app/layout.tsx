import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Reed Detail Co | Professional Garage Detail Cleaning",
  description:
    "Need a Reed? Call Reed Detail Co. Professional garage detail cleaning — deep cleans, floor scrubbing, pressure washing, and more.",
  keywords:
    "garage cleaning, garage detail cleaning, garage floor scrubbing, garage pressure washing, Reed Detail Co",
  openGraph: {
    title: "Reed Detail Co | Professional Garage Detail Cleaning",
    description: "Need a Reed? Call Reed Detail Co. Professional garage detail cleaning that delivers results you have to see to believe.",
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
