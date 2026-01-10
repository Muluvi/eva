
"use client";

import { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { artistData } from '@/lib/data';
import { Icons, IconName } from './icons';
import { useMotionValue, animate } from 'framer-motion';
import { useSpring } from 'framer-motion';

const AnimatedCounter = ({ to, inView }: { to: number; inView: boolean }) => {
    const count = useMotionValue(0);
    const rounded = useSpring(count, { damping: 50, stiffness: 400 });

    useEffect(() => {
        if (inView) {
            const controls = animate(count, to, {
                duration: 2.5,
                ease: "easeOut"
            });
            return controls.stop;
        }
    }, [inView, count, to]);

    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        const unsubscribe = rounded.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = new Intl.NumberFormat('en-US').format(parseFloat(latest.toFixed(0)));
            }
        });
        return unsubscribe;
    }, [rounded]);

    return <span ref={ref}>0</span>;
};

const PlusCounter = ({ to, inView }: { to: number; inView: boolean }) => {
    const count = useMotionValue(0);
    const rounded = useSpring(count, { damping: 50, stiffness: 400 });
    
    useEffect(() => {
        if (inView) {
            const controls = animate(count, to, {
                duration: 2.5,
                ease: "easeOut"
            });
            return controls.stop;
        }
    }, [inView, count, to]);
    
    const ref = useRef<HTMLSpanElement>(null);
    useEffect(() => {
        const unsubscribe = rounded.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = `${new Intl.NumberFormat('en-US').format(parseFloat(latest.toFixed(0)))}+`;
            }
        });
        return unsubscribe;
    }, [rounded]);

    return <span ref={ref}>0+</span>;
};


const StatItem = ({ platform, inView }: { platform: typeof artistData.socialStats[0], inView: boolean }) => {
    const Icon = Icons[platform.icon as IconName];
    const isPlus = platform.stat.endsWith('+');
    const statNumber = parseInt(platform.stat.replace(/[,+]/g, ''));

    return (
        <a 
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center text-center w-64 flex-shrink-0 mx-8 group"
        >
            <div 
                className="relative w-36 h-auto transition-transform duration-300 group-hover:scale-110" 
                style={{ filter: `drop-shadow(0 0 25px ${platform.color})` }}
            >
                <Icon className="w-full h-auto" />
            </div>
            
            <div
                className="font-black text-white leading-none tracking-tighter text-8xl mt-6"
                style={{ textShadow: `0 3px 6px rgba(0,0,0,1), 0 0 60px ${platform.color}` }}
            >
                {isPlus ? <PlusCounter to={statNumber} inView={inView} /> : <AnimatedCounter to={statNumber} inView={inView} />}
            </div>
            <p className="mt-3 text-xs font-light text-white/40 lowercase tracking-widest">{platform.label}</p>
        </a>
    );
};

export function ImpactSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const inView = useInView(sectionRef, { once: true, amount: 0.2 });

    const marqueeVariants = {
        animate: {
            x: ['0%', '-100%'],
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
    
    // Duplicate the items for a seamless loop
    const extendedStats = [...artistData.socialStats, ...artistData.socialStats];

    return (
        <section ref={sectionRef} id="social-reach" className="bg-black py-12 md:py-20 relative w-full overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-center mb-16"
            >
                <h2 className="font-extrabold text-3xl md:text-4xl tracking-widest text-gradient bg-gradient-to-r from-purple-400 via-pink-500 to-red-500" style={{ textShadow: '0 0 40px rgba(102, 126, 234, 0.6)' }}>
                    SOCIAL REACH
                </h2>
            </motion.div>
            
            <div className="relative w-full flex overflow-hidden">
                <motion.div 
                    className="flex items-center whitespace-nowrap"
                    variants={marqueeVariants}
                    animate="animate"
                >
                    {extendedStats.map((platform, index) => (
                        <StatItem key={`${platform.name}-${index}`} platform={platform} inView={inView} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
