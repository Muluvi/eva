
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Icons, IconName } from './icons';
import { cn } from '@/lib/utils';
import { artistData } from '@/lib/data';

const platformColors: Record<string, string> = {
    Instagram: '#E1306C',
    Tiktok: '#FFFFFF',
    Facebook: '#1877F2',
    X: '#FFFFFF',
};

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
            const isPriority = item.name === 'Instagram' || item.name === 'Tiktok';
            const color = platformColors[item.name] || 'hsl(var(--primary))';

            return (
                <motion.a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={itemVariants}
                    className="relative group aspect-square flex items-center justify-center p-4"
                    style={{ '--glow-color': color } as React.CSSProperties}
                >
                    {/* Glass Container */}
                    <div className="absolute inset-0 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 transition-all duration-300 group-hover:bg-white/10" />

                    {/* Animated Gradient Border */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary via-purple-500 to-primary bg-[length:200%_200%] animate-gradient-border opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    <motion.div
                        animate={{
                            translateY: ['-6px', '6px'],
                        }}
                        transition={{
                            duration: Math.random() * 2 + 3,
                            ease: 'easeInOut',
                            repeat: Infinity,
                            repeatType: 'mirror',
                            delay: Math.random() * 1,
                        }}
                        className="relative z-10"
                    >
                        {/* Shimmer Effect */}
                        <div className="absolute -inset-4 w-[200%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Notification Dot */}
                        <div className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-background animate-ping-once" />
                        <div className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full ring-2 ring-background" />
                        
                        <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className={cn(
                                "w-full h-auto drop-shadow-[0_0_15px_var(--glow-color)] transition-all duration-300",
                                isPriority ? 'max-w-[220px]' : 'max-w-[180px]'
                            )}
                        >
                            <Icon className="w-full h-full object-contain" quality={100} />
                        </motion.div>
                    </motion.div>
                </motion.a>
            );
        })}
    </motion.div>
  );
}
