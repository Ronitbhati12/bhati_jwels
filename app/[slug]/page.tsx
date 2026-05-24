import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Sparkles } from "lucide-react";

const placeholderPages = {
  wishlist: {
    eyebrow: "Curated Lists",
    title: "Wishlist Experience Coming Soon",
    description:
      "This prototype includes wishlist entry points in the UI, but saved favourites are not connected to storage yet. Explore the collection and use the shopping bag flow in the meantime.",
    ctaHref: "/products",
    ctaLabel: "Browse Creations",
  },
  contact: {
    eyebrow: "Maison Support",
    title: "Concierge Contact",
    description:
      "A dedicated contact experience can live here with consultation forms, atelier visits, and direct support options. For now, the storefront focuses on product discovery and the AI concierge demo.",
    ctaHref: "/about",
    ctaLabel: "Discover the Brand Story",
  },
  shipping: {
    eyebrow: "Client Services",
    title: "Shipping and Returns",
    description:
      "Bhati creations are presented as complimentary secure-delivery purchases with a 30-day return window. This placeholder page keeps the navigation complete while the full policy page is prepared.",
    ctaHref: "/checkout",
    ctaLabel: "Review Checkout Flow",
  },
  care: {
    eyebrow: "Aftercare",
    title: "Jewellery Care Guide",
    description:
      "A care guide can be expanded here with cleaning, storage, and annual servicing recommendations. The current build keeps this page as a styled placeholder so the customer care navigation is complete.",
    ctaHref: "/products",
    ctaLabel: "View Signature Pieces",
  },
  faq: {
    eyebrow: "Client Questions",
    title: "Frequently Asked Questions",
    description:
      "This space is reserved for questions about sourcing, shipping, sizing, and appointments. It is linked now so the repository ships with a fully connected navigation experience.",
    ctaHref: "/about",
    ctaLabel: "Learn About Bhati",
  },
  "book-appointment": {
    eyebrow: "Private Consultations",
    title: "Book an Appointment",
    description:
      "A future version can include a consultation scheduler for bridal appointments and high jewellery viewings. For this prototype, the route is ready and styled for easy expansion.",
    ctaHref: "/products?collection=bridal",
    ctaLabel: "Explore Bridal Pieces",
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy Policy Placeholder",
    description:
      "A formal privacy policy should be added before production launch. This placeholder page prevents broken links and gives the repository a cleaner handoff state.",
    ctaHref: "/",
    ctaLabel: "Return Home",
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms of Service Placeholder",
    description:
      "Terms for purchases, appointments, and digital experiences can be published here when the storefront is connected to real commerce systems.",
    ctaHref: "/",
    ctaLabel: "Return Home",
  },
} as const;

interface PlaceholderPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PlaceholderPage({
  params,
}: PlaceholderPageProps) {
  const { slug } = await params;
  const page = placeholderPages[slug as keyof typeof placeholderPages];

  if (!page) {
    notFound();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#080808] px-6 pt-32 pb-24">
      <section className="w-full max-w-3xl border border-[rgba(201,168,76,0.15)] bg-[#0A0A0A] p-10 text-center md:p-14">
        <div className="mb-6 inline-flex items-center gap-3">
          <Sparkles className="text-[#C9A84C]" size={16} />
          <p className="font-cinzel text-xs uppercase tracking-[0.35em] text-[#B8A88A]">
            {page.eyebrow}
          </p>
        </div>

        <h1 className="font-cormorant text-5xl text-[#F5F0E8] md:text-6xl">
          {page.title}
        </h1>

        <p className="mt-6 font-inter text-sm leading-loose text-[#B8A88A] md:text-base">
          {page.description}
        </p>

        <Link
          href={page.ctaHref}
          className="mt-10 inline-flex items-center justify-center gap-3 bg-[#C9A84C] px-8 py-4 font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-black transition-colors hover:bg-[#E4C97E]"
        >
          {page.ctaLabel}
          <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
