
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
    <div className="w-full overflow-hidden py-4 group" style={{
        maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)'
    }}>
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
                        "w-auto object-contain drop-shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_hsl(var(--primary))]",
                        size === 'small' ? 'h-12' : 'h-14'
                      )} />
                  </a>
              );
          })}
      </motion.div>
    </div>
  );
}
