
"use client";

import React, { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { Icons, IconName } from './icons';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

type MediaCarouselProps = {
  items: {
    name: string;
    url: string;
    icon: string;
  }[];
};

export function MediaCarousel({ items }: MediaCarouselProps) {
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
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {items.map((item, index) => {
            const Icon = Icons[item.icon as IconName];
            const isSelected = index === selectedIndex;
            return (
              <div key={`${item.name}-${index}`} className="flex flex-col items-center justify-center flex-grow-0 flex-shrink-0 basis-full md:basis-1/2 lg:basis-1/5 min-w-0 px-8">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center transition-all duration-500 ease-out w-full max-w-[240px] h-auto"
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
      <div className="absolute top-1/2 -translate-y-1/2 right-4 md:hidden text-primary/50 animate-pulse">
        <ChevronRight className="w-8 h-8" />
      </div>
    </div>
  );
}
