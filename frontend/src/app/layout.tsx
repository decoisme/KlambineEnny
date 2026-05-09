import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sewa Baju Adat - Rental Pakaian Tradisional Indonesia",
  description: "Platform penyewaan baju adat dan pakaian tradisional Indonesia untuk berbagai acara dan kebutuhan",
  keywords: "sewa baju adat, rental pakaian tradisional, kostum adat, pakaian pengantin adat",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
