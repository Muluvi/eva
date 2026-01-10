
"use client";

import { motion } from 'framer-motion';
import { Icons, IconName } from './icons';
import React from 'react';
import { cn } from '@/lib/utils';

type ScrollingLogosProps = {
  items: {
    name: string;
    url: string;
    icon: string;
  }[];
  size?: 'small' | 'default';
};

const marqueeVariants = {
  animate: {
    x: [0, '-50%'],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: 'loop',
        duration: 20,
        ease: 'linear',
      },
    },
  },
};

export function ScrollingLogos({ items, size = 'default' }: ScrollingLogosProps) {
  const extendedItems = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden group py-4">
      <motion.div
          className="flex items-center whitespace-nowrap group-hover:[animation-play-state:paused]"
          variants={marqueeVariants}
          animate="animate"
      >
          {extendedItems.map((item, index) => {
              const Icon = Icons[item.icon as IconName];
              return (
                  <a
                      href={item.url}
                      key={`${item.name}-${index}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 mx-6 md:mx-10 flex items-center justify-center transition-all duration-300 transform group"
                      aria-label={item.name}
                  >
                      <Icon className={cn(
                        "w-auto h-auto object-contain drop-shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_hsl(var(--primary))]",
                        size === 'small' ? 'max-h-10 max-w-28' : 'max-h-12 max-w-40'
                      )} />
                  </a>
              );
          })}
      </motion.div>
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
