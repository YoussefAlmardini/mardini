import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Mardini - Developer & Artist Portfolio",
  description: "Portfolio of Youssef Almardini - Software Developer & Creative Artist",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${rajdhani.variable} antialiased`}
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        {/* Flying insects */}
        <div className="fly fly-1" aria-hidden="true"></div>
        <div className="fly fly-2" aria-hidden="true"></div>
        <div className="fly fly-3" aria-hidden="true"></div>
        <div className="fly fly-4" aria-hidden="true"></div>
        <div className="fly fly-5" aria-hidden="true"></div>
      </body>
    </html>
  );
}
