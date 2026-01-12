
"use client";

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Icons, IconName } from './icons';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

type LogoCarouselProps = {
  items: {
    name: string;
    url: string;
    icon: string;
  }[];
  size?: 'default' | 'large';
};

export function LogoCarousel({ items, size = 'default' }: LogoCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [Autoplay({ delay: 4000, stopOnInteraction: false })]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
  }, [emblaApi, onSelect]);

  const baseSize = size === 'large' ? 'basis-1/2 md:basis-1/3 lg:basis-1/4' : 'basis-1/2 md:basis-1/4 lg:basis-1/5';
  const logoWidth = size === 'large' ? 'max-w-[220px]' : 'max-w-[180px]';

  return (
    <div className="overflow-hidden py-4" ref={emblaRef}>
      <div className="flex">
        {items.map((item, index) => {
          const Icon = Icons[item.icon as IconName];
          const isSelected = index === selectedIndex;
          return (
            <div key={`${item.name}-${index}`} className={cn("flex flex-col items-center justify-center flex-grow-0 flex-shrink-0 min-w-0 px-4", baseSize)}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("flex items-center justify-center transition-all duration-500 ease-out w-full h-auto", logoWidth)}
                aria-label={item.name}
              >
                <Icon
                  className={cn(
                    "w-full h-full object-contain drop-shadow-xl transition-all duration-300",
                    isSelected ? "opacity-100 scale-110 md:scale-100 drop-shadow-[0_0_15px_hsl(var(--primary))]" : "opacity-50 scale-80"
                  )}
                />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
