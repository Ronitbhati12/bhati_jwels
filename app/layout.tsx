import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import { AIAssistant } from "@/components/AIAssistant";

export const metadata: Metadata = {
  title: "Bhati Jewels - Luxury Fine Jewellery",
  description:
    "Discover exceptional fine jewellery crafted with rare diamonds, sapphires, and precious metals. Experience Bhati Jewels - where luxury meets legacy.",
  keywords:
    "luxury jewellery, diamond rings, gold necklaces, fine jewellery, Bhati Jewels",
  openGraph: {
    title: "Bhati Jewels - Luxury Fine Jewellery",
    description: "Experience the art of fine jewellery craftsmanship.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#080808] text-[#F5F0E8] antialiased">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <AIAssistant />
        </CartProvider>
      </body>
    </html>
  );
}
