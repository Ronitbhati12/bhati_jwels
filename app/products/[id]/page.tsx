import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ProductCard } from "@/components/ProductCard";
import {
  formatCategoryLabel,
  formatCollectionLabel,
  getProductById,
  getRelatedProducts,
} from "@/lib/products";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product Not Found | Bhati Jewels",
    };
  }

  return {
    title: `${product.name} | Bhati Jewels`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id);

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-6">
        <Link
          href={`/products?category=${product.category}`}
          className="inline-flex items-center gap-2 font-inter text-sm text-[#B8A88A] transition-colors hover:text-[#C9A84C]"
        >
          <ArrowLeft size={16} />
          Back to {formatCategoryLabel(product.category)}
        </Link>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden border border-[rgba(201,168,76,0.15)] bg-[#0A0A0A]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex items-center gap-3">
              <Sparkles className="text-[#C9A84C]" size={16} />
              <p className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#B8A88A]">
                {formatCollectionLabel(product.collection)}
              </p>
            </div>

            <h1 className="font-cormorant text-5xl text-[#F5F0E8]">
              {product.name}
            </h1>

            <p className="mt-5 max-w-2xl font-inter text-base leading-loose text-[#B8A88A]">
              {product.shortDescription}
            </p>

            <p className="mt-8 font-cormorant text-4xl text-[#C9A84C]">
              ${product.price.toLocaleString()}
            </p>

            <p className="mt-8 max-w-2xl font-inter text-sm leading-loose text-[#888]">
              {product.description}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 border-y border-[rgba(201,168,76,0.12)] py-8 sm:grid-cols-2">
              <div>
                <p className="font-cinzel text-[10px] uppercase tracking-[0.25em] text-[#666]">
                  Metal
                </p>
                <p className="mt-2 font-inter text-sm text-[#F5F0E8]">
                  {product.metal}
                </p>
              </div>
              <div>
                <p className="font-cinzel text-[10px] uppercase tracking-[0.25em] text-[#666]">
                  Gemstone
                </p>
                <p className="mt-2 font-inter text-sm text-[#F5F0E8]">
                  {product.gemstone}
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <AddToCartButton product={product} />
              <Link
                href="/cart"
                className="inline-flex items-center justify-center border border-[rgba(201,168,76,0.3)] px-8 py-4 font-cinzel text-xs uppercase tracking-[0.2em] text-[#F5F0E8] transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
              >
                Review Bag
              </Link>
            </div>

            <div className="mt-8 inline-flex items-start gap-3 border border-[rgba(201,168,76,0.12)] bg-[#0A0A0A] p-5 font-inter text-sm leading-relaxed text-[#888]">
              <ShieldCheck className="mt-0.5 shrink-0 text-[#C9A84C]" size={18} />
              Complimentary secure shipping, 30-day returns, and certificates of
              authenticity accompany every Bhati creation.
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pt-20">
          <div className="mb-10">
            <p className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#B8A88A]">
              You May Also Love
            </p>
            <h2 className="mt-4 font-cormorant text-4xl text-[#F5F0E8]">
              Related Creations
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} {...relatedProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
