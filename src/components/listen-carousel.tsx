
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Icons, IconName } from './icons';
import { cn } from '@/lib/utils';
import { artistData } from '@/lib/data';

type ListenCarouselProps = {
  items: (typeof artistData.streamingPlatforms);
};

export function ListenCarousel({ items }: ListenCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    containScroll: 'trimSnaps',
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const scrollProgress = useMotionValue(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);

  const onScroll = useCallback(() => {
    if (!emblaApi) return;
    scrollProgress.set(emblaApi.scrollProgress());
  }, [emblaApi, scrollProgress]);
  
  const onInit = useCallback(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
  }, [emblaApi]);


  useEffect(() => {
    if (!emblaApi) return;
    onInit();
    onSelect();
    onScroll();
    emblaApi.on('init', onInit);
    emblaApi.on('reInit', onInit);
    emblaApi.on('select', onSelect);
    emblaApi.on('scroll', onScroll);
    emblaApi.on('resize', onSelect);
  }, [emblaApi, onSelect, onScroll, onInit]);
  
  const platformColors: Record<string, string> = {
    Spotify: '#1DB954',
    'Apple Music': '#FFFFFF',
    SoundCloud: '#ff5500',
    YouTube: '#FF0000',
    Mixcloud: '#52AAD8',
    Tidal: '#000000',
  };

  const currentBgColor = platformColors[items[selectedIndex]?.name] || '#1A1A1A';

  return (
    <div className="relative pt-8 pb-4">
      {/* Background Effects */}
      <div 
        className="absolute inset-x-0 top-0 h-3/4 transition-colors duration-700"
        style={{
          background: `radial-gradient(ellipse 60% 80% at 50% 100%, ${currentBgColor}20, transparent 80%)`
        }}
      />
      <div 
        className="absolute inset-0 top-1/2 -translate-y-1/2 w-48 h-48 bg-primary rounded-full blur-3xl animate-ripple-pulse opacity-20 transition-all duration-700"
        style={{ left: `${20 + selectedIndex * 5}%`}}
      />
        
      <div className="overflow-hidden" ref={emblaRef} style={{ perspective: '1000px' }}>
        <div className="flex">
          {items.map((item, index) => {
            const Icon = Icons[item.icon as IconName];
            
            const canTransform = scrollSnaps.length > 0;

            const translateY = canTransform ? useTransform(scrollProgress, scrollSnaps, scrollSnaps.map((snap, i) => (i === index ? 0 : 30))) : useMotionValue(0);
            const opacity = canTransform ? useTransform(scrollProgress, scrollSnaps, scrollSnaps.map((snap, i) => (i === index ? 1 : 0.3))) : useMotionValue(1);
            const filter = canTransform ? useTransform(scrollProgress, scrollSnaps, scrollSnaps.map((snap, i) => (i === index ? 'blur(0px)' : 'blur(4px)'))) : useMotionValue('blur(0px)');
            const scale = canTransform ? useTransform(scrollProgress, scrollSnaps, scrollSnaps.map((snap, i) => (i === index ? 1.25 : 0.75))) : useMotionValue(1);
            const rotateY = canTransform ? useTransform(scrollProgress, scrollSnaps, scrollSnaps.map((snap, i) => (i === index ? 0 : (i < index ? -15 : 15)))) : useMotionValue(0);

            return (
              <div
                key={`${item.name}-${index}`}
                className="relative flex justify-center flex-grow-0 flex-shrink-0 basis-1/2 md:basis-1/3 lg:basis-1/5 min-w-0 px-2"
              >
                <motion.a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative w-full max-w-[200px] md:max-w-[180px] lg:max-w-[160px] h-auto will-change-transform"
                  aria-label={item.name}
                  style={{ translateY, opacity, filter }}
                >
                  <motion.div
                    className={cn(
                      "relative transition-transform duration-300 ease-out",
                      index === selectedIndex ? "z-10" : "z-0"
                    )}
                    style={{ scale, rotateY }}
                  >
                    <Icon className="w-full h-full object-contain drop-shadow-2xl" quality={100} />
                  </motion.div>
                </motion.a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
