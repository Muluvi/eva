
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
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
  });

  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi, setSelectedIndex]);
  

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);
  
  const platformColors: Record<string, string> = {
    Spotify: '#1DB954',
    'Apple Music': '#FFFFFF',
    SoundCloud: '#ff5500',
    YouTube: '#FF0000',
    Mixcloud: '#52AAD8',
    Tidal: '#000000',
  };

  const currentBgColor = items[selectedIndex] ? platformColors[items[selectedIndex].name] || '#1A1A1A' : '#1A1A1A';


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
        
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {items.map((item, index) => {
            const Icon = Icons[item.icon as IconName];
            const isSelected = index === selectedIndex;
            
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
                   animate={{
                    scale: isSelected ? 1.25 : 0.75,
                    opacity: isSelected ? 1 : 0.3,
                    filter: isSelected ? 'blur(0px)' : 'blur(4px)',
                    y: isSelected ? 0 : 30,
                    rotateY: isSelected ? 0 : (index < selectedIndex ? -15 : 15),
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <Icon className="w-full h-full object-contain drop-shadow-2xl" quality={100} />
                </motion.a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
