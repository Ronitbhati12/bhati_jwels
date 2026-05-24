"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartProvider";
import { Lock, CreditCard } from "lucide-react";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock checkout process
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      clearCart();
    }, 2500);
  };

  if (success) {
    return (
      <div className="pt-40 pb-32 min-h-screen bg-[#080808] flex items-center justify-center px-6">
        <div className="text-center bg-[#0A0A0A] border border-[#C9A84C] p-12 max-w-2xl">
          <h1 className="font-cormorant text-5xl text-[#F5F0E8] mb-6 drop-shadow-lg text-center">Thank You</h1>
          <p className="font-cinzel tracking-[0.2em] text-[#C9A84C] uppercase text-xs mb-8">Order Confirmed</p>
          <p className="font-inter text-[#B8A88A] leading-relaxed mb-10">
            Your exceptional piece will be prepared with the utmost care by our artisans. A confirmation email with your concierge details and tracking information has been sent.
          </p>
          <Link 
            href="/products" 
            className="inline-block border border-[#C9A84C] hover:bg-[#C9A84C] hover:text-black py-3 px-8 text-xs font-cinzel tracking-widest uppercase text-[#C9A84C] transition-all"
          >
            Return to Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex items-center gap-3 mb-10 border-b border-[#333] pb-6">
          <Lock size={20} className="text-[#C9A84C]" />
          <h1 className="font-cinzel text-xl tracking-[0.3em] uppercase text-[#F5F0E8]">Secure Checkout</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Form Section */}
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="space-y-12">
              
              {/* Client Information */}
              <section>
                <h2 className="font-cormorant text-2xl text-[#F5F0E8] mb-6">Client Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">First Name</label>
                    <input required type="text" className="w-full bg-[#111] border border-[rgba(201,168,76,0.3)] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                  </div>
                  <div>
                    <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">Last Name</label>
                    <input required type="text" className="w-full bg-[#111] border border-[rgba(201,168,76,0.3)] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-[#111] border border-[rgba(201,168,76,0.3)] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                  </div>
                </div>
              </section>

              {/* Shipping Information */}
              <section>
                <h2 className="font-cormorant text-2xl text-[#F5F0E8] mb-6">Delivery Address</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">Street Address</label>
                    <input required type="text" className="w-full bg-[#111] border border-[rgba(201,168,76,0.3)] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2">
                      <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">City</label>
                      <input required type="text" className="w-full bg-[#111] border border-[rgba(201,168,76,0.3)] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                    </div>
                    <div>
                      <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">Postal Code</label>
                      <input required type="text" className="w-full bg-[#111] border border-[rgba(201,168,76,0.3)] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">Country</label>
                    <select className="w-full bg-[#111] border border-[rgba(201,168,76,0.3)] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors">
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>France</option>
                      <option>United Arab Emirates</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* Payment Section */}
              <section>
                <h2 className="font-cormorant text-2xl text-[#F5F0E8] mb-6 flex items-center gap-3">Payment <CreditCard className="text-[#888]" size={16}/></h2>
                <div className="bg-[#0A0A0A] p-6 border border-[#333] space-y-6">
                  <div>
                    <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">Card Number</label>
                    <input required type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-[#111] border border-[#222] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">Expiry Date (MM/YY)</label>
                      <input required type="text" placeholder="MM/YY" className="w-full bg-[#111] border border-[#222] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                    </div>
                    <div>
                      <label className="block font-inter text-[10px] text-[#888] uppercase tracking-widest mb-2">Security Code</label>
                      <input required type="text" placeholder="CVC" className="w-full bg-[#111] border border-[#222] p-3 text-sm text-[#F5F0E8] focus:outline-none focus:border-[#C9A84C] transition-colors" />
                    </div>
                  </div>
                </div>
              </section>

              <button 
                type="submit" 
                disabled={loading || items.length === 0}
                className="w-full bg-[#C9A84C] text-black py-4 font-cinzel text-xs tracking-widest uppercase font-bold hover:bg-[#E4C97E] transition-colors disabled:opacity-50 flex justify-center items-center"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                ) : (
                  `Place Order - $${totalPrice.toLocaleString()}`
                )}
              </button>
            </form>
          </div>

          {/* Minimal Order Summary */}
          <div className="w-full lg:w-[380px] shrink-0">
            <div className="sticky top-32 bg-[#0A0A0A] border border-[rgba(201,168,76,0.15)] p-6">
              <h3 className="font-cinzel text-xs tracking-[0.2em] text-[#F5F0E8] uppercase mb-6 border-b border-[#333] pb-4">Order Summary</h3>
              <div className="flex flex-col gap-4 mb-6 max-h-[40vh] overflow-y-auto custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 bg-[#111] relative shrink-0">
                      <Image src={item.image || "/story-ring.png"} alt={item.name || "Product"} fill className="object-cover p-1" />
                    </div>
                    <div className="flex flex-col justify-center w-full">
                      <p className="font-cormorant text-sm text-[#F5F0E8] line-clamp-1">{item.name}</p>
                      <div className="flex justify-between w-full mt-1 font-inter text-xs text-[#888]">
                         <span>Qty: {item.quantity}</span>
                         <span className="text-[#C9A84C]">${(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#333] pt-6 flex justify-between items-end">
                <span className="font-cinzel text-xs tracking-widest uppercase text-[#888]">Total</span>
                <span className="font-cormorant text-2xl text-[#F5F0E8]">${totalPrice.toLocaleString()}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
