import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[rgba(201,168,76,0.15)] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <Link href="/" className="flex flex-col mb-6 group">
            <span className="font-cinzel text-xl tracking-[0.3em] gold-text font-semibold uppercase group-hover:opacity-90 transition-opacity">
              Bhati
            </span>
            <span className="font-cormorant text-[10px] tracking-[0.5em] text-[#888] uppercase mt-0.5">
              Jewels
            </span>
          </Link>
          <p className="font-cormorant text-[#888] text-lg leading-relaxed mb-6">
            Crafting timeless elegance since 1920. Every piece is a masterpiece of art, devotion, and rare beauty.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-[#B8A88A] hover:bg-[#C9A84C] hover:text-black hover:border-[#C9A84C] transition-all duration-300">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-[#B8A88A] hover:bg-[#C9A84C] hover:text-black hover:border-[#C9A84C] transition-all duration-300">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-[#B8A88A] hover:bg-[#C9A84C] hover:text-black hover:border-[#C9A84C] transition-all duration-300">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-[rgba(201,168,76,0.3)] flex items-center justify-center text-[#B8A88A] hover:bg-[#C9A84C] hover:text-black hover:border-[#C9A84C] transition-all duration-300">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-cinzel text-sm tracking-[0.2em] text-[#F5F0E8] uppercase mb-6">Collections</h3>
          <ul className="space-y-4">
            <li><Link href="/products?category=rings" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">Engagement Rings</Link></li>
            <li><Link href="/products?category=necklaces" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">High Jewellery Necklaces</Link></li>
            <li><Link href="/products?category=bracelets" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">Diamond Bracelets</Link></li>
            <li><Link href="/products?category=earrings" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">Statement Earrings</Link></li>
            <li><Link href="/products?collection=bridal" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">Bridal Collection</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-cinzel text-sm tracking-[0.2em] text-[#F5F0E8] uppercase mb-6">Customer Care</h3>
          <ul className="space-y-4">
            <li><Link href="/contact" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">Contact Us</Link></li>
            <li><Link href="/shipping" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">Shipping & Returns</Link></li>
            <li><Link href="/care" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">Jewellery Care</Link></li>
            <li><Link href="/faq" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">FAQ</Link></li>
            <li><Link href="/book-appointment" className="text-[#888] hover:text-[#C9A84C] transition-colors font-inter text-sm">Book an Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-cinzel text-sm tracking-[0.2em] text-[#F5F0E8] uppercase mb-6">Newsletter</h3>
          <p className="text-[#888] font-inter text-sm mb-4 leading-relaxed">
            Subscribe to receive exclusive access to our latest creations and high jewellery events.
          </p>
          <form className="flex">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent border border-[rgba(201,168,76,0.3)] border-r-0 px-4 py-3 w-full text-sm outline-none focus:border-[#C9A84C] text-[#F5F0E8] placeholder:text-[#555] transition-colors rounded-l-sm"
              required
            />
            <button 
              type="submit" 
              className="bg-[#C9A84C] text-black px-6 py-3 font-cinzel text-xs tracking-wider uppercase font-semibold hover:bg-[#E4C97E] transition-colors rounded-r-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-[rgba(201,168,76,0.1)] flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[#555] font-inter text-xs">
          &copy; {new Date().getFullYear()} Bhati Jewels. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link href="/privacy" className="text-[#555] hover:text-[#B8A88A] transition-colors font-inter text-xs">Privacy Policy</Link>
          <Link href="/terms" className="text-[#555] hover:text-[#B8A88A] transition-colors font-inter text-xs">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
