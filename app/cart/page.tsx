"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartProvider";
import { Trash2, Minus, Plus, ArrowRight, ShieldCheck } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 min-h-[70vh] flex flex-col items-center justify-center bg-[#080808] px-6 text-center">
        <h1 className="font-cormorant text-4xl text-[#F5F0E8] mb-6">Your Shopping Bag</h1>
        <p className="font-inter text-[#888] mb-10">Your shopping bag is currently empty.</p>
        <Link 
          href="/products" 
          className="bg-[#C9A84C] text-black px-8 py-4 font-cinzel text-xs tracking-widest uppercase font-bold hover:bg-[#E4C97E] transition-colors"
        >
          Discover Creations
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        
        <h1 className="font-cormorant text-4xl md:text-5xl text-[#F5F0E8] mb-12">Shopping Bag</h1>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Cart Items List */}
          <div className="flex-1">
            <div className="hidden border-b border-[rgba(201,168,76,0.3)] pb-4 mb-6 sm:grid sm:grid-cols-12 gap-4">
              <span className="col-span-6 font-cinzel text-[10px] tracking-widest uppercase text-[#888]">Creation</span>
              <span className="col-span-2 text-center font-cinzel text-[10px] tracking-widest uppercase text-[#888]">Price</span>
              <span className="col-span-2 text-center font-cinzel text-[10px] tracking-widest uppercase text-[#888]">Quantity</span>
              <span className="col-span-2 text-right font-cinzel text-[10px] tracking-widest uppercase text-[#888]">Total</span>
            </div>

            <div className="flex flex-col gap-8">
              {items.map((item) => (
                <div key={item.id} className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center border-b border-[rgba(201,168,76,0.1)] pb-8 last:border-0">
                  
                  {/* Image & Title */}
                  <div className="col-span-1 border-b border-[rgba(201,168,76,0.1)] pb-8 last:border-0 sm:col-span-6 flex gap-6 items-center">
                    <div className="w-24 h-24 bg-[#0A0A0A] border border-[rgba(201,168,76,0.2)] relative shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover p-2" />
                    </div>
                    <div className="flex flex-col gap-2">
                       <Link href={`/products/${item.id}`} className="font-cormorant text-xl text-[#F5F0E8] hover:text-[#C9A84C] transition-colors line-clamp-2">
                         {item.name}
                       </Link>
                       <p className="font-inter text-xs text-[#888] uppercase tracking-wider">SKU: {item.id.toUpperCase()}</p>
                       <button onClick={() => removeItem(item.id)} className="text-[#555] hover:text-red-500 self-start mt-2 flex items-center gap-2 text-xs font-inter transition-colors">
                         <Trash2 size={12} /> Remove
                       </button>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="col-span-2 text-center hidden sm:block font-inter text-[#B8A88A]">
                    ${item.price.toLocaleString()}
                  </div>

                  {/* Quantity */}
                  <div className="col-span-3 sm:col-span-2 flex justify-center">
                    <div className="flex items-center border border-[rgba(201,168,76,0.3)] bg-[#0A0A0A] w-max">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-[#888] hover:text-[#C9A84C] transition-colors">
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center font-inter text-sm text-[#F5F0E8]">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-[#888] hover:text-[#C9A84C] transition-colors">
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Mobile Price & Total */}
                  <div className="col-span-3 sm:hidden flex justify-between items-center font-inter text-[#F5F0E8]">
                    <span className="text-[#888] text-sm">Price: ${item.price.toLocaleString()}</span>
                    <span className="font-semibold text-lg">${(item.price * item.quantity).toLocaleString()}</span>
                  </div>

                  {/* Total */}
                  <div className="col-span-2 text-right hidden sm:block font-inter text-lg text-[#F5F0E8]">
                    ${(item.price * item.quantity).toLocaleString()}
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[400px] shrink-0">
            <div className="bg-[#0A0A0A] border border-[rgba(201,168,76,0.2)] p-8 sticky top-32">
              <h2 className="font-cinzel text-lg tracking-widest text-[#F5F0E8] uppercase mb-8 border-b border-[#333] pb-4">Order Summary</h2>
              
              <div className="flex flex-col gap-4 mb-8">
                <div className="flex justify-between font-inter text-sm text-[#888]">
                  <span>Subtotal</span>
                  <span>${totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between font-inter text-sm text-[#888]">
                  <span>Complimentary Shipping</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between font-inter text-sm text-[#888]">
                  <span>Taxes</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>
              
              <div className="w-full h-[1px] bg-[rgba(201,168,76,0.2)] mb-8" />
              
              <div className="flex justify-between items-center mb-10">
                <span className="font-cinzel text-sm tracking-widest text-[#F5F0E8] uppercase">Total</span>
                <span className="font-cormorant text-3xl text-[#C9A84C]">${totalPrice.toLocaleString()}</span>
              </div>

              <Link 
                href="/checkout"
                className="w-full flex items-center justify-center gap-3 bg-[#C9A84C] text-black py-4 font-cinzel text-xs tracking-widest uppercase font-bold hover:bg-[#E4C97E] transition-colors mb-6"
              >
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
              
              <div className="flex items-center justify-center gap-2 text-[#555] font-inter text-[10px] uppercase tracking-wider">
                <ShieldCheck size={14} /> Secure Encrypted Payment
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
