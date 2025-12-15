
"use client";

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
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
        duration: 15,
        ease: 'linear',
      },
    },
  },
};

export function ScrollingLogos({ items }: ScrollingLogosProps) {
  const extendedItems = [...items, ...items];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], ['7.5deg', '-7.5deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-7.5deg', '7.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPct = x / width - 0.5;
    const yPct = y / height - 0.5;

    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative w-full"
    >
      <div
        style={{
          transform: "translateZ(50px)",
          transformStyle: "preserve-3d",
        }}
        className="relative w-full overflow-hidden py-8 bg-card/30 backdrop-blur-sm rounded-2xl border border-border/50"
      >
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
                      className="flex-shrink-0 mx-10 flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                      aria-label={item.name}
                      style={{ height: '50px' }}
                  >
                      <Icon className="h-full w-auto object-contain drop-shadow-xl" />
                  </a>
              );
          })}
        </motion.div>
        
        {/* Gradients for seamless loop */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-secondary/30 via-secondary/10 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-secondary/30 via-secondary/10 to-transparent" />

        {/* Interactive Glow */}
        <motion.div
          className="absolute -inset-4 rounded-2xl pointer-events-none"
          style={{
            background: useTransform(
              springX,
              (x) => `radial-gradient(at ${x * 50 + 50}% 50%, hsla(var(--accent) / 0.15), transparent 80%)`
            ),
          }}
        />
      </div>
    </motion.div>
  );
}
