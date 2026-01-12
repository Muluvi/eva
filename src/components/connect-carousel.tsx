
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Icons, IconName } from './icons';
import { cn } from '@/lib/utils';
import { artistData } from '@/lib/data';

type ConnectCarouselProps = {
  items: (typeof artistData.socialMedia);
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            type: 'spring',
            damping: 15,
            stiffness: 100,
        },
    },
};

export function ConnectCarousel({ items }: ConnectCarouselProps) {
  
  return (
    <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
    >
        {items.map((item, index) => {
            const Icon = Icons[item.icon as IconName];
            return (
                <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={itemVariants}
                    className="relative group flex items-center justify-center p-4"
                >
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full h-auto transition-all duration-300 max-w-[180px]"
                    >
                        <Icon className="w-full h-full object-contain" />
                    </motion.div>
                </motion.a>
            );
        })}
    </motion.div>
  );
}
