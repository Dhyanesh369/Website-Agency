import type { Metadata } from "next";
import { Cormorant_Garamond, Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "CUBHOY — Swiss-precision timepieces",
  description:
    "CUBHOY crafts dark, refined watches for those who measure moments in silence.",
  openGraph: {
    title: "CUBHOY",
    description: "Luxury watchmaking. Dark. Precise. Enduring.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorant.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-background text-foreground scroll-cinematic">
        <div className="noise-overlay" aria-hidden />
        <div className="gradient-fade">
          {children}
        </div>
      </body>
    </html>
  );
}

