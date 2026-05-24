"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { ShoppingBag, Search, Menu, X, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Collections", href: "/products" },
  { label: "Rings", href: "/products?category=rings" },
  { label: "Necklaces", href: "/products?category=necklaces" },
  { label: "Earrings", href: "/products?category=earrings" },
  { label: "Bracelets", href: "/products?category=bracelets" },
  { label: "Our Story", href: "/about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass-dark border-b border-[rgba(201,168,76,0.15)] py-3"
            : "bg-transparent py-6"
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-cinzel text-xs tracking-[0.2em] text-[#B8A88A] hover:text-[#C9A84C] transition-colors duration-300 uppercase"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className="flex flex-col items-center group">
            <span className="font-cinzel text-2xl tracking-[0.4em] gold-text font-semibold uppercase group-hover:opacity-90 transition-opacity">
              Bhati
            </span>
            <span className="font-cormorant text-[10px] tracking-[0.6em] text-[#888] uppercase mt-0.5">
              Jewels
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-cinzel text-xs tracking-[0.2em] text-[#B8A88A] hover:text-[#C9A84C] transition-colors duration-300 uppercase"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-[#B8A88A] hover:text-[#C9A84C] transition-colors"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <Link
              href="/wishlist"
              className="text-[#B8A88A] hover:text-[#C9A84C] transition-colors hidden sm:block"
            >
              <Heart size={18} />
            </Link>
            <Link
              href="/cart"
              className="relative text-[#B8A88A] hover:text-[#C9A84C] transition-colors"
            >
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#C9A84C] text-black text-[9px] font-bold flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </Link>
            <button
              className="lg:hidden text-[#B8A88A] hover:text-[#C9A84C] transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-[rgba(201,168,76,0.15)] overflow-hidden"
            >
              <div className="max-w-2xl mx-auto px-6 py-4">
                <input
                  autoFocus
                  type="text"
                  placeholder="Search jewellery..."
                  className="w-full bg-transparent border-b border-[rgba(201,168,76,0.3)] pb-2 text-[#F5F0E8] placeholder:text-[#555] font-cormorant text-xl outline-none focus:border-[#C9A84C] transition-colors"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed inset-0 z-[100] glass-dark flex flex-col"
          >
            <div className="flex justify-between items-center p-6">
              <span className="font-cinzel text-xl tracking-[0.4em] gold-text">
                Bhati Jewels
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="text-[#B8A88A]"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="flex flex-col gap-8 p-8 mt-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-cinzel text-2xl tracking-[0.3em] text-[#B8A88A] hover:text-[#C9A84C] transition-colors uppercase"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
