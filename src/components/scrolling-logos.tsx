
"use client";

import { motion } from 'framer-motion';
import { Icons, IconName } from './icons';
import React from 'react';

type ScrollingLogosProps = {
  items: {
    name: string;
    url: string;
    icon: string;
  }[];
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

export function ScrollingLogos({ items }: ScrollingLogosProps) {
  const extendedItems = [...items, ...items];

  return (
    <div className="relative w-full overflow-hidden py-8 group">
        <motion.div
            className="flex whitespace-nowrap group-hover:[animation-play-state:paused]"
            variants={marqueeVariants}
            animate="animate"
        >
            {extendedItems.map((item, index) => {
                const Icon = Icons[item.icon as IconName];
                return (
                    <motion.a
                        href={item.url}
                        key={`${item.name}-${index}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 mx-4 flex items-center justify-center transition-all duration-300 transform"
                        aria-label={item.name}
                        style={{ height: '60px' }} 
                        whileHover={{ scale: 1.2, y: -5, transition: { type: 'spring', stiffness: 300 } }}
                    >
                        <Icon className="h-full w-auto object-contain drop-shadow-xl transition-all duration-300 hover:drop-shadow-[0_0_12px_hsl(var(--accent))]" />
                    </motion.a>
                );
            })}
        </motion.div>
        
        {/* Gradients for seamless loop */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-secondary/30 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-secondary/30 to-transparent" />
    </div>
  );
}
