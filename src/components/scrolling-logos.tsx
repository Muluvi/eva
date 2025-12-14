
"use client";

import { motion } from 'framer-motion';
import { Icons, IconName } from './icons';

type ScrollingLogosProps = {
  items: {
    name: string;
    url: string;
    icon: string;
  }[];
  speed?: number;
};

const marqueeVariants = {
  animate: {
    x: [0, '-50%'],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: 'loop',
        duration: 30, // Adjust duration for speed
        ease: 'linear',
      },
    },
  },
};

export function ScrollingLogos({ items }: ScrollingLogosProps) {
  const extendedItems = [...items, ...items]; // Duplicate items for seamless loop

  return (
    <div className="relative w-full overflow-hidden py-8">
      <motion.div
        className="flex whitespace-nowrap"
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
                    className="flex-shrink-0 mx-8 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
                    aria-label={item.name}
                    style={{ height: '40px' }} // Uniform height
                >
                    <Icon className="h-full w-auto object-contain" />
                </a>
            );
        })}
      </motion.div>
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-secondary/30 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-secondary/30 to-transparent" />
    </div>
  );
}
