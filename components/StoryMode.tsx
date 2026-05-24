"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import Link from "next/link";

interface Story {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  link?: string;
}

const STORY_DURATION = 5000; // 5 seconds per story

export function StoryViewer({ 
  stories, 
  onClose,
  initialIndex = 0
}: { 
  stories: Story[], 
  onClose: () => void,
  initialIndex?: number
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const nextStory = useCallback(() => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setProgress(0);
    } else {
      onClose();
    }
  }, [currentIndex, stories.length, onClose]);

  const prevStory = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setProgress(0);
    }
  }, [currentIndex]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          nextStory();
          return 0;
        }
        return prev + (100 / (STORY_DURATION / 50));
      });
    }, 50);

    return () => clearInterval(interval);
  }, [currentIndex, isPaused, nextStory]);

  const currentStory = stories[currentIndex];

  return (
    <AnimatePresence>
      <motion.div 
        className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3 }}
      >
        <div className="relative w-full max-w-[450px] h-[100dvh] sm:h-[85vh] sm:rounded-2xl overflow-hidden bg-[#0A0A0A]">
          {/* Progress Bars */}
          <div className="absolute top-4 left-4 right-4 z-20 flex gap-1.5">
            {stories.map((_, idx) => (
              <div key={idx} className="h-0.5 flex-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-[#C9A84C]"
                  style={{ 
                    width: idx === currentIndex ? `${progress}%` : idx < currentIndex ? '100%' : '0%',
                    transition: idx === currentIndex ? 'width 50ms linear' : 'none'
                  }}
                />
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="absolute top-8 left-4 right-4 z-20 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-[#C9A84C] p-0.5 relative overflow-hidden bg-black">
                 <Image src="/vercel.svg" alt="Bhati Jewels" fill className="object-cover invert p-1" />
              </div>
              <span className="text-[#F5F0E8] font-cinzel text-sm tracking-wider font-semibold shadow-black">Bhati Jewels</span>
            </div>
            <div className="flex gap-4 items-center">
              <button onClick={() => setIsPaused(!isPaused)} className="text-white drop-shadow-md">
                {isPaused ? <Play size={20} /> : <Pause size={20} />}
              </button>
              <button onClick={onClose} className="text-white drop-shadow-md">
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Navigation Areas (Left/Right clicks) */}
          <div className="absolute inset-y-0 left-0 w-1/3 z-10" onClick={prevStory} onMouseDown={() => setIsPaused(true)} onMouseUp={() => setIsPaused(false)} onTouchStart={() => setIsPaused(true)} onTouchEnd={() => setIsPaused(false)} />
          <div className="absolute inset-y-0 right-0 w-2/3 z-10" onClick={nextStory} onMouseDown={() => setIsPaused(true)} onMouseUp={() => setIsPaused(false)} onTouchStart={() => setIsPaused(true)} onTouchEnd={() => setIsPaused(false)} />

          {/* Image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0.5, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={currentStory.image}
              alt={currentStory.title}
              fill
              className="object-cover"
              priority
            />
            {/* Gradient Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 pointer-events-none" />
          </motion.div>

          {/* Content */}
          <div className="absolute bottom-12 left-6 right-6 z-20 pointer-events-none text-center">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="font-cormorant text-4xl text-[#F5F0E8] mb-2 drop-shadow-lg">{currentStory.title}</h2>
              <p className="font-inter text-[#B8A88A] text-sm uppercase tracking-widest mb-6 drop-shadow-md">{currentStory.subtitle}</p>
              
              {currentStory.link && (
                <Link 
                  href={currentStory.link}
                  className="pointer-events-auto inline-flex items-center gap-2 group border border-[#C9A84C]/50 bg-black/40 backdrop-blur-md px-6 py-3 rounded-full hover:bg-[#C9A84C] hover:text-black hover:border-[#C9A84C] transition-all text-[#C9A84C] text-xs font-cinzel tracking-wider uppercase font-semibold"
                >
                  Discover More
                </Link>
              )}
            </motion.div>
          </div>
        </div>

        {/* Desktop Navigation Chevrons */}
        <button className="hidden sm:flex absolute left-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md items-center justify-center text-white hover:bg-white/20 transition-all z-50" onClick={(e) => { e.stopPropagation(); prevStory(); }}>
          <ChevronLeft size={24} />
        </button>
        <button className="hidden sm:flex absolute right-8 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md items-center justify-center text-white hover:bg-white/20 transition-all z-50" onClick={(e) => { e.stopPropagation(); nextStory(); }}>
          <ChevronRight size={24} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}

// Reusable animated stories row
export function StoryHighlights({ stories }: { stories: Story[] }) {
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);

  return (
    <>
      <div className="flex gap-6 overflow-x-auto pb-6 pt-2 custom-scrollbar snap-x">
        {stories.map((story, i) => (
          <div key={story.id} className="flex flex-col items-center gap-3 cursor-pointer group snap-start min-w-[100px]" onClick={() => setActiveStoryIndex(i)}>
            <div className="story-ring-border transition-transform duration-300 group-hover:scale-105">
              <div className="w-20 h-20 rounded-full bg-black border-[3px] border-black overflow-hidden relative">
                <Image src={story.image} alt={story.title} fill className="object-cover" />
              </div>
            </div>
            <span className="font-cinzel text-[10px] tracking-wider text-[#B8A88A] uppercase group-hover:text-[#C9A84C] transition-colors">{story.title}</span>
          </div>
        ))}
      </div>

      {activeStoryIndex !== null && (
        <StoryViewer 
          stories={stories} 
          initialIndex={activeStoryIndex}
          onClose={() => setActiveStoryIndex(null)} 
        />
      )}
    </>
  );
}
