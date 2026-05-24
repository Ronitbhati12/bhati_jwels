"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-[#080808]">
      
      {/* Hero */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-banner.png"
            alt="Bhati Jewels Legacy"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
        </div>
        <div className="relative z-10 text-center mt-20 px-6">
          <p className="font-cinzel text-xs tracking-[0.4em] text-[#C9A84C] uppercase mb-4">Maison Bhati</p>
          <h1 className="font-cormorant text-5xl md:text-7xl text-[#F5F0E8] max-w-4xl mx-auto leading-tight">
            A Century of Uncompromising Elegance
          </h1>
        </div>
      </section>

      {/* The Story */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-center">
        <Sparkles className="mx-auto text-[#C9A84C] mb-8" size={24} />
        <p className="font-inter text-[#B8A88A] leading-loose text-lg mb-10">
          Founded in 1920 by Master Jeweler Viktor Bhati, our maison was built on a singular, unwavering philosophy: that a piece of jewellery is not merely an ornament, but a legacy captured in light. 
        </p>
        <p className="font-inter text-[#888] leading-loose text-base">
          For over four generations, our ateliers have been sanctuaries of innovation and tradition. Every diamond is ethically sourced and rigorously selected, ensuring that only the top 0.1% of the world&rsquo;s gems ever grace a Bhati creation. From the initial sketch to the final polish, our artisans pour thousands of hours into pushing the boundaries of high jewellery design.
        </p>
      </section>

      {/* Artisan Showcase */}
      <section className="py-24 bg-[#0A0A0A] border-y border-[rgba(201,168,76,0.15)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px]">
              <Image src="/story-necklace.png" alt="Artisan Craftsmanship" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
            <div>
              <h2 className="font-cormorant text-4xl mb-6 text-[#F5F0E8]">The Art of the Impossible</h2>
              <p className="font-inter text-[#B8A88A] leading-loose mb-8">
                The creation of a Bhati piece is a dialogue between the stone and the artisan. We do not force metals into shape; we coax them, bringing out the inherent brilliance of the materials. Our signature &lsquo;Invisible Setting&rsquo; allows diamonds to merge seamlessly, creating an uninterrupted river of light.
              </p>
              <div className="w-16 h-[1px] bg-[#C9A84C]" />
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
