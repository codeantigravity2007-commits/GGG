import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { AnimatePresence } from "framer-motion";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "GGG - Get Groom Glow | Premium Sneaker Store",
  description: "Exclusive sneaker collection for those who want to glow. Shop the latest drops and premium brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-brand-black text-white antialiased`}>
        <Navbar />
        <main className="min-h-screen pt-20 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <PageTransition>
              {children}
            </PageTransition>
          </AnimatePresence>
        </main>
        <Footer />
      </body>
    </html>
  );
}
