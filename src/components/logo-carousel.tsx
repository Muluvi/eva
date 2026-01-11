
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
};

export function LogoCarousel({ items }: LogoCarouselProps) {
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

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex">
        {items.map((item, index) => {
          const Icon = Icons[item.icon as IconName];
          const isSelected = index === selectedIndex;
          return (
            <div key={`${item.name}-${index}`} className="flex flex-col items-center justify-center flex-grow-0 flex-shrink-0 basis-1/2 md:basis-1/5 min-w-0 px-4">
              <motion.a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center transition-all duration-500 ease-out h-20"
                aria-label={item.name}
                animate={{
                  scale: isSelected ? 1 : 0.8,
                  opacity: isSelected ? 1 : 0.5,
                }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <Icon
                  className={cn(
                    "w-full h-full object-contain drop-shadow-xl transition-all duration-300",
                    isSelected ? "drop-shadow-[0_0_15px_hsl(var(--primary))]" : ""
                  )}
                />
              </motion.a>
            </div>
          );
        })}
      </div>
    </div>
  );
}
