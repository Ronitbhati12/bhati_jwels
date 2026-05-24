export type ProductCategory = "rings" | "necklaces" | "bracelets" | "earrings";
export type ProductCollection =
  | "bridal"
  | "high-jewellery"
  | "signature"
  | "red-carpet";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: ProductCategory;
  collection: ProductCollection;
  shortDescription: string;
  description: string;
  metal: string;
  gemstone: string;
  featured?: boolean;
}

export interface StoryHighlight {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  link: string;
}

export interface FeaturedCategory {
  name: string;
  image: string;
  link: string;
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  rings: "Rings",
  necklaces: "Necklaces",
  bracelets: "Bracelets",
  earrings: "Earrings",
};

export const CATEGORY_DESCRIPTIONS: Record<ProductCategory, string> = {
  rings:
    "Discover engagement and statement rings designed to turn milestones into heirlooms.",
  necklaces:
    "Explore sculptural necklaces with rare stones, luminous settings, and evening drama.",
  bracelets:
    "Shop refined cuffs and diamond wraps crafted for effortless day-to-night elegance.",
  earrings:
    "Browse drop earrings and halo silhouettes made to frame every celebration with light.",
};

export const COLLECTION_LABELS: Record<ProductCollection, string> = {
  bridal: "Bridal Collection",
  "high-jewellery": "High Jewellery",
  signature: "Signature Selection",
  "red-carpet": "Red Carpet Edit",
};

export const COLLECTION_DESCRIPTIONS: Record<ProductCollection, string> = {
  bridal:
    "Timeless rings and ceremonial pieces created for proposals, promises, and forever moments.",
  "high-jewellery":
    "Exceptional stones and elevated craftsmanship reserved for the house's rarest compositions.",
  signature:
    "A refined edit of the Bhati aesthetic, balancing sculptural forms with modern luxury.",
  "red-carpet":
    "Statement earrings, collars, and bracelets designed for gala entrances and spotlight moments.",
};

export const PRODUCTS: Product[] = [
  {
    id: "ring-1",
    name: "The Imperial Cut Diamond Ring",
    price: 12500,
    image: "/story-ring.png",
    category: "rings",
    collection: "bridal",
    shortDescription:
      "A balanced solitaire ring with an architectural setting and luminous pave shoulders.",
    description:
      "The Imperial Cut Diamond Ring celebrates timeless commitment with a bold center stone and hand-finished gold band. Designed for modern proposals, it pairs classic brilliance with a quietly dramatic silhouette.",
    metal: "18K Yellow Gold",
    gemstone: "Round Brilliant Diamond",
    featured: true,
  },
  {
    id: "ring-2",
    name: "Celestial Promise Solitaire",
    price: 9800,
    image: "/ring.jpg",
    category: "rings",
    collection: "bridal",
    shortDescription:
      "A refined solitaire ring shaped for intimate ceremonies and understated luxury.",
    description:
      "The Celestial Promise Solitaire features a precision-set diamond framed by an elegant cathedral mount. It is crafted to feel delicate on the hand while holding a distinctly ceremonial presence.",
    metal: "18K White Gold",
    gemstone: "Oval Diamond",
  },
  {
    id: "neck-1",
    name: "Ocean Heart Sapphire Necklace",
    price: 45000,
    image: "/story-necklace.png",
    category: "necklaces",
    collection: "high-jewellery",
    shortDescription:
      "A deep sapphire centerpiece suspended within a river of precision-set diamonds.",
    description:
      "The Ocean Heart Sapphire Necklace is composed as a modern high jewellery statement. Its sapphire focal stone is framed by layered diamonds that deliver movement, light play, and evening grandeur.",
    metal: "Platinum",
    gemstone: "Sapphire and Diamond",
    featured: true,
  },
  {
    id: "neck-2",
    name: "Aurora Cascade Diamond Collar",
    price: 62000,
    image: "/necklace.jpg",
    category: "necklaces",
    collection: "high-jewellery",
    shortDescription:
      "A dramatic collar necklace composed to echo the sweep of a couture neckline.",
    description:
      "Designed for gala styling, the Aurora Cascade Diamond Collar layers graduated stones with a fluid drape. The composition is engineered to feel sculptural up close and weightless in motion.",
    metal: "Platinum",
    gemstone: "Graduated Diamonds",
  },
  {
    id: "brace-1",
    name: "Eternity Gold Diamond Bracelet",
    price: 8900,
    image: "/story-bracelet.png",
    category: "bracelets",
    collection: "signature",
    shortDescription:
      "A slim diamond bracelet designed to stack beautifully or shine on its own.",
    description:
      "The Eternity Gold Diamond Bracelet brings a house signature to everyday dressing. Fine gold links and carefully spaced diamonds give it a crisp, elegant cadence on the wrist.",
    metal: "18K Yellow Gold",
    gemstone: "White Diamonds",
    featured: true,
  },
  {
    id: "brace-2",
    name: "Riviera Diamond Wrap Cuff",
    price: 13200,
    image: "/bracelet.jpg",
    category: "bracelets",
    collection: "signature",
    shortDescription:
      "A structured cuff with mirrored diamond lines and a confident evening profile.",
    description:
      "The Riviera Diamond Wrap Cuff offers a stronger silhouette while preserving the finesse of fine jewellery. It is intended for celebratory styling and pairs especially well with sleeveless tailoring.",
    metal: "18K Rose Gold",
    gemstone: "White Diamonds",
  },
  {
    id: "ear-1",
    name: "Starlight Ruby Drop Earrings",
    price: 15400,
    image: "/story-earrings.png",
    category: "earrings",
    collection: "red-carpet",
    shortDescription:
      "Ruby drop earrings that balance vibrant color with elongated diamond framing.",
    description:
      "The Starlight Ruby Drop Earrings are cut for movement and camera-ready brilliance. Ruby centers and tapered diamond surrounds create a striking vertical silhouette for formal wear.",
    metal: "18K White Gold",
    gemstone: "Ruby and Diamond",
    featured: true,
  },
  {
    id: "ear-2",
    name: "Nocturne Diamond Halo Earrings",
    price: 17600,
    image: "/modal.jpg",
    category: "earrings",
    collection: "red-carpet",
    shortDescription:
      "Halo-set evening earrings with luminous symmetry and a polished red carpet finish.",
    description:
      "The Nocturne Diamond Halo Earrings are crafted for black-tie styling, pairing radiant center stones with a crisp halo contour. They capture light beautifully from every angle without overwhelming the look.",
    metal: "Platinum",
    gemstone: "Diamonds",
  },
];

export const BEST_SELLERS = PRODUCTS.filter((product) => product.featured);

export const HOME_STORIES: StoryHighlight[] = [
  {
    id: "1",
    image: "/story-ring.png",
    title: "Engagement",
    subtitle: "The Promise Collection",
    link: "/products?category=rings",
  },
  {
    id: "2",
    image: "/story-necklace.png",
    title: "High Jewellery",
    subtitle: "Sapphire Dreams",
    link: "/products?category=necklaces",
  },
  {
    id: "3",
    image: "/story-bracelet.png",
    title: "Diamond Wraps",
    subtitle: "Golden Hour Shimmer",
    link: "/products?category=bracelets",
  },
  {
    id: "4",
    image: "/story-earrings.png",
    title: "Midnight Drops",
    subtitle: "Red Carpet Exclusive",
    link: "/products?category=earrings",
  },
];

export const FEATURED_CATEGORIES: FeaturedCategory[] = [
  {
    name: "Engagement Rings",
    image: "/story-ring.png",
    link: "/products?category=rings",
  },
  {
    name: "High Jewellery",
    image: "/story-necklace.png",
    link: "/products?category=necklaces",
  },
  {
    name: "Fine Bracelets",
    image: "/story-bracelet.png",
    link: "/products?category=bracelets",
  },
];

export function formatCategoryLabel(category: string) {
  return CATEGORY_LABELS[category as ProductCategory] ?? "All Creations";
}

export function formatCollectionLabel(collection: string) {
  return COLLECTION_LABELS[collection as ProductCollection] ?? "Curated Collection";
}

export function getFilteredProducts(filters: {
  category?: string;
  collection?: string;
}) {
  const { category, collection } = filters;

  return PRODUCTS.filter((product) => {
    const categoryMatch = category ? product.category === category : true;
    const collectionMatch = collection ? product.collection === collection : true;
    return categoryMatch && collectionMatch;
  });
}

export function getProductById(id: string) {
  return PRODUCTS.find((product) => product.id === id);
}

export function getRelatedProducts(productId: string) {
  const currentProduct = getProductById(productId);

  if (!currentProduct) {
    return [];
  }

  return PRODUCTS.filter(
    (product) =>
      product.id !== currentProduct.id &&
      (product.category === currentProduct.category ||
        product.collection === currentProduct.collection)
  ).slice(0, 3);
}
