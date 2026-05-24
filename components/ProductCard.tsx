"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { formatCategoryLabel } from "@/lib/products";
import { useCart } from "./CartProvider";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({ id, name, price, image, quantity: 1 });
  };

  return (
    <Link href={`/products/${id}`} className="group block">
      <motion.div 
        className="luxury-card rounded-md bg-[#111] border border-[rgba(201,168,76,0.1)] h-full flex flex-col"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0A] p-6 flex items-center justify-center">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          
          {/* Quick Actions Overlay */}
          <div className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center gap-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button 
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className="w-12 h-12 rounded-full bg-black/80 border border-[#C9A84C] flex items-center justify-center text-[#F5F0E8] hover:bg-[#C9A84C] hover:text-black transition-colors"
              aria-label="Add to wishlist"
            >
              <Heart size={20} />
            </button>
            <button 
              onClick={handleAddToCart}
              className="w-12 h-12 rounded-full bg-black/80 border border-[#C9A84C] flex items-center justify-center text-[#F5F0E8] hover:bg-[#C9A84C] hover:text-black transition-colors"
              aria-label="Add to cart"
            >
              <ShoppingBag size={20} />
            </button>
          </div>
        </div>

        <div className="p-6 flex flex-col flex-grow justify-between bg-gradient-to-t from-[#0A0A0A] to-[#111111]">
          <div>
            <p className="font-cinzel text-[10px] tracking-[0.2em] text-[#888] uppercase mb-2">
              {formatCategoryLabel(category)}
            </p>
            <h3 className="font-cormorant text-xl text-[#F5F0E8] group-hover:text-[#C9A84C] transition-colors line-clamp-2">
              {name}
            </h3>
          </div>
          <p className="font-inter text-sm text-[#B8A88A] mt-4">
            ${price.toLocaleString()}
          </p>
        </div>
      </motion.div>
    </Link>
  );
}
