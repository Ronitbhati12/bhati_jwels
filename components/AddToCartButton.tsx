"use client";

import type { Product } from "@/lib/products";
import { ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() =>
        addItem({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1,
        })
      }
      className="inline-flex items-center justify-center gap-3 bg-[#C9A84C] px-8 py-4 font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#E4C97E]"
    >
      <ShoppingBag size={16} />
      Add to Bag
    </button>
  );
}
