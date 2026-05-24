import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import {
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  COLLECTION_DESCRIPTIONS,
  COLLECTION_LABELS,
  ProductCategory,
  ProductCollection,
  getFilteredProducts,
} from "@/lib/products";

const categoryFilters: Array<{ label: string; href: string }> = [
  { label: "All", href: "/products" },
  { label: "Rings", href: "/products?category=rings" },
  { label: "Necklaces", href: "/products?category=necklaces" },
  { label: "Bracelets", href: "/products?category=bracelets" },
  { label: "Earrings", href: "/products?category=earrings" },
];

const collectionFilters: Array<{ label: string; href: string }> = [
  { label: "Bridal", href: "/products?collection=bridal" },
  { label: "High Jewellery", href: "/products?collection=high-jewellery" },
  { label: "Signature", href: "/products?collection=signature" },
  { label: "Red Carpet", href: "/products?collection=red-carpet" },
];

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string | string[];
    collection?: string | string[];
  }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : undefined;
  const collection =
    typeof params.collection === "string" ? params.collection : undefined;

  const products = getFilteredProducts({ category, collection });

  const title = collection
    ? COLLECTION_LABELS[collection as ProductCollection] ?? "Curated Collection"
    : category
      ? CATEGORY_LABELS[category as ProductCategory] ?? "All Creations"
      : "All Creations";

  const description = collection
    ? COLLECTION_DESCRIPTIONS[collection as ProductCollection] ??
      "Explore a curated edit of Bhati creations."
    : category
      ? CATEGORY_DESCRIPTIONS[category as ProductCategory] ??
        "Explore a curated edit of Bhati creations."
      : "Explore the complete Bhati universe of statement necklaces, ceremonial rings, sculptural bracelets, and luminous earrings.";

  return (
    <div className="min-h-screen bg-[#080808] pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-3">
            <Sparkles className="text-[#C9A84C]" size={16} />
            <p className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#B8A88A]">
              Bhati Collections
            </p>
          </div>
          <h1 className="font-cormorant text-5xl text-[#F5F0E8] md:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl font-inter text-sm leading-loose text-[#B8A88A] md:text-base">
            {description}
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-5">
          <div className="flex flex-wrap gap-3">
            {categoryFilters.map((filter) => (
              <Link
                key={filter.href}
                href={filter.href}
                className="border border-[rgba(201,168,76,0.25)] px-4 py-2 font-cinzel text-[10px] uppercase tracking-[0.2em] text-[#F5F0E8] transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
              >
                {filter.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            {collectionFilters.map((filter) => (
              <Link
                key={filter.href}
                href={filter.href}
                className="border border-[rgba(201,168,76,0.15)] bg-[#0A0A0A] px-4 py-2 font-inter text-xs text-[#B8A88A] transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
              >
                {filter.label}
              </Link>
            ))}
          </div>
        </div>

        {products.length > 0 ? (
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        ) : (
          <div className="mt-16 border border-[rgba(201,168,76,0.15)] bg-[#0A0A0A] p-10 text-center">
            <h2 className="font-cormorant text-3xl text-[#F5F0E8]">
              No creations matched this filter.
            </h2>
            <p className="mt-4 font-inter text-sm text-[#888]">
              Try a different category or return to the full collection view.
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex border border-[#C9A84C] px-6 py-3 font-cinzel text-xs uppercase tracking-[0.2em] text-[#C9A84C] transition-colors hover:bg-[#C9A84C] hover:text-black"
            >
              View All Creations
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
