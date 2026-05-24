"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { StoryHighlights } from "@/components/StoryMode";
import { ProductCard } from "@/components/ProductCard";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  BEST_SELLERS,
  FEATURED_CATEGORIES,
  HOME_STORIES,
} from "@/lib/products";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const collectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP animations for text reveal
    const ctx = gsap.context(() => {
      gsap.from(".hero-text-reveal", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        stagger: 0.2,
        ease: "power4.out",
        delay: 0.2
      });

      gsap.from(".section-title", {
        scrollTrigger: {
          trigger: ".section-title",
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col w-full bg-[#080808]">
      
      {/* 1. Hero Section */}
      <section ref={heroRef} className="relative h-[100dvh] w-full overflow-hidden flex items-center justify-center">
        <motion.div style={{ y }} className="absolute inset-0 z-0">
          <Image
            src="/modal.jpg"
            alt="Bhati Jewels Luxury"
            fill
            className="object-cover"
            priority
          />
          {/* Vignette effect */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#080808_120%)]" />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>

        <div className="relative z-10 text-center px-4 flex flex-col items-center mt-20">
          <div className="overflow-hidden mb-4">
            <p className="hero-text-reveal font-inter text-[#C9A84C] tracking-[0.4em] uppercase text-xs md:text-sm font-medium">
              The Art of Elevation
            </p>
          </div>
          <div className="overflow-hidden mb-8">
            <h1 className="hero-text-reveal font-cormorant text-5xl md:text-7xl lg:text-8xl text-[#F5F0E8] font-medium leading-tight drop-shadow-2xl">
              Elegance Beyond Time
            </h1>
          </div>
          <div className="overflow-hidden">
            <Link 
              href="/products" 
              className="hero-text-reveal inline-flex flex-col items-center group cursor-pointer"
            >
              <span className="font-cinzel tracking-widest text-[#B8A88A] uppercase text-xs pb-2 border-b border-[#C9A84C]/30 group-hover:border-[#C9A84C] group-hover:text-[#C9A84C] transition-all duration-500">
                Explore The Collection
              </span>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#C9A84C] to-transparent" />
        </motion.div>
      </section>

      {/* 2. Story Highlights (Instagram Style) */}
      <section ref={storyRef} className="py-12 bg-[#0A0A0A] border-t border-b border-[rgba(201,168,76,0.1)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-8">
             <Sparkles className="text-[#C9A84C]" size={16} />
             <h2 className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#B8A88A]">Bhati Stories</h2>
          </div>
          <StoryHighlights stories={HOME_STORIES} />
        </div>
      </section>

      {/* 3. Featured Categories */}
      <section ref={collectionRef} className="py-32 max-w-7xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          <h2 className="section-title font-cormorant text-4xl md:text-5xl text-[#F5F0E8]">Discover The Collections</h2>
          <div className="w-12 h-[1px] bg-[#C9A84C] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[800px] md:h-[600px]">
          {FEATURED_CATEGORIES.map((cat, idx) => (
            <Link 
              href={cat.link} 
              key={idx}
              className={`relative overflow-hidden group rounded-sm bg-[#111] ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute bottom-8 left-8">
                <h3 className="font-cinzel text-xl tracking-widest uppercase text-[#F5F0E8] mb-2">{cat.name}</h3>
                <span className="flex items-center gap-2 font-inter text-xs text-[#C9A84C] uppercase tracking-wider group-hover:translate-x-2 transition-transform duration-300">
                  Shop Now <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Best Sellers */}
      <section className="py-32 bg-[#0A0A0A] w-full">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <p className="font-cinzel text-xs tracking-[0.3em] uppercase text-[#C9A84C] mb-4">Curated Selection</p>
              <h2 className="font-cormorant text-4xl md:text-5xl text-[#F5F0E8]">Iconic Creations</h2>
            </div>
            <Link href="/products" className="hidden md:flex items-center gap-2 font-inter text-xs text-[#B8A88A] hover:text-[#C9A84C] tracking-widest uppercase transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BEST_SELLERS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <Link href="/products" className="md:hidden flex justify-center items-center gap-2 mt-12 font-inter text-xs text-[#B8A88A] hover:text-[#C9A84C] tracking-widest uppercase transition-colors">
            View All <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* 5. Brand Heritage */}
      <section className="py-32 relative flex items-center justify-center min-h-[60vh] overflow-hidden">
        <div className="absolute inset-0 w-full h-full z-0 opacity-40">
           <Image src="/story-earrings.png" alt="Heritage background" fill className="object-cover" />
           <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
        </div>
        
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <Sparkles className="mx-auto text-[#C9A84C] mb-8" size={32} />
          <h2 className="font-cormorant text-3xl md:text-5xl text-[#F5F0E8] leading-relaxed mb-8">
            &ldquo;We do not merely craft jewellery; we forge legacies of light, capturing eternity in every facet.&rdquo;
          </h2>
          <p className="font-inter text-[#B8A88A] text-sm md:text-base leading-loose max-w-2xl mx-auto mb-10">
            Founded on the obsession with perfection, Bhati Jewels represents the pinnacle of high jewellery making. Our master artisans blend century-old techniques with avant-garde design.
          </p>
          <Link href="/about" className="inline-block border border-[#C9A84C] px-8 py-4 font-cinzel text-xs tracking-widest uppercase text-[#F5F0E8] hover:bg-[#C9A84C] hover:text-black transition-colors">
            Explore Our Heritage
          </Link>
        </div>
      </section>

    </div>
  );
}
