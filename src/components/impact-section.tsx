
"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { artistData } from '@/lib/data';
import { Icons } from './icons';
import { Separator } from './ui/separator';

const AnimatedCounter = ({ value }: { value: number }) => {
    const count = useMotionValue(0);
    const animatedCount = useSpring(count, { damping: 50, stiffness: 200 });
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (inView) {
            animate(count, value, {
                duration: 2,
                ease: "easeOut",
            });
        }
    }, [inView, count, value]);

    useEffect(() => {
        const unsubscribe = animatedCount.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = new Intl.NumberFormat('en-US').format(latest.toFixed(0));
            }
        });
        return unsubscribe;
    }, [animatedCount]);

    return <span ref={ref} />;
};

const StatItem = ({ label, value, index }: {label: string, value: number, index: number}) => {
    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { 
                duration: 0.6, 
                delay: index * 0.15,
                ease: 'easeOut'
            } 
        }
    };

    return (
        <motion.div variants={itemVariants} className="text-center">
            <h3 className="font-headline text-3xl md:text-4xl font-bold text-foreground">
                <AnimatedCounter value={value} />+
            </h3>
            <p className="text-sm text-muted-foreground uppercase tracking-widest mt-1">
                {label}
            </p>
        </motion.div>
    );
};

export function ImpactSection() {
    const youtubeStats = [
        { label: 'Subscribers', value: artistData.youtubeStats.subscribers },
        { label: 'Total Views', value: artistData.youtubeStats.totalViews },
    ];
    const spotifyStats = [
        { label: 'Monthly Listeners', value: artistData.spotifyStats.monthlyListeners },
        { label: 'Followers', value: artistData.spotifyStats.followers },
    ];
    
    const containerRef = useRef<HTMLDivElement>(null);
    const inView = useInView(containerRef, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } }
    };

    const logoVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } }
    };

    return (
        <section id="impact" className="py-12 md:py-16 bg-background">
            <motion.div
                ref={containerRef}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={containerVariants}
                className="container mx-auto px-4 md:px-6"
            >
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
                    {/* YouTube Stats */}
                    <div className="flex flex-col items-center gap-4">
                        <motion.div variants={logoVariants}>
                            <a href="https://youtube.com/@evanyangasimusic" target="_blank" rel="noopener noreferrer">
                                <Icons.Youtube className="h-8 w-auto" />
                            </a>
                        </motion.div>
                        
                        <div className="flex flex-col items-center gap-4">
                            {youtubeStats.map((stat, index) => (
                                <StatItem key={stat.label} {...stat} index={index} />
                            ))}
                        </div>
                    </div>

                    <Separator orientation="vertical" className="h-24 hidden md:block" />
                    <Separator orientation="horizontal" className="w-24 md:hidden" />

                    {/* Spotify Stats */}
                    <div className="flex flex-col items-center gap-4">
                        <motion.div variants={logoVariants}>
                            <a href={artistData.streamingPlatforms.find(p => p.name === 'Spotify')?.url} target="_blank" rel="noopener noreferrer">
                                <Icons.Spotify className="h-8 w-auto" />
                            </a>
                        </motion.div>
                        
                        <div className="flex flex-col items-center gap-4">
                            {spotifyStats.map((stat, index) => (
                                <StatItem key={stat.label} {...stat} index={index + youtubeStats.length} />
                            ))}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
