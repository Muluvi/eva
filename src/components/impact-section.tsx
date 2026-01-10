
"use client";

import { motion, useInView, useMotionValue, useSpring, animate, useTransform, MotionValue } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { artistData } from '@/lib/data';
import { Icons } from './icons';

const AnimatedCounter = ({ value, label }: { value: number, label: string }) => {
    const count = useMotionValue(0);
    const animatedCount = useSpring(count, { damping: 50, stiffness: 400 });
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (inView) {
            animate(count, value, { duration: 2, ease: "easeOut" });
        }
    }, [inView, count, value]);

    useEffect(() => {
        const unsubscribe = animatedCount.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = new Intl.NumberFormat('en-US', {
                    notation: 'compact',
                    compactDisplay: 'short'
                }).format(latest.toFixed(0));
            }
        });
        return unsubscribe;
    }, [animatedCount]);

    return (
        <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400"
            style={{
                textShadow: '0 2px 4px rgba(255,255,255,0.1), 0 4px 8px rgba(0,0,0,0.8)'
            }}
        >
          <span ref={ref} />
        </p>
    );
};

const StatCard = ({ 
    icon: Icon, 
    value, 
    label, 
    secondaryStat,
    color,
    url,
    index
}: {
    icon: React.ElementType,
    value: number,
    label: string,
    secondaryStat: string,
    color: string,
    url: string,
    index: number
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const { left, top, width, height } = ref.current.getBoundingClientRect();
        mouseX.set(e.clientX - left - width / 2);
        mouseY.set(e.clientY - top - height / 2);
    };

    const rotateX = useTransform(mouseY, [-62, 62], [10, -10]);
    const rotateY = useTransform(mouseX, [-77, 77], [-10, 10]);

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { 
                duration: 0.5, 
                delay: index * 0.15,
                ease: 'easeOut'
            } 
        }
    };

    return (
        <motion.div
            ref={ref}
            variants={cardVariants}
            style={{ rotateX, rotateY, perspective: '1000px' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => {
                mouseX.set(0);
                mouseY.set(0);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative w-[155px] h-[125px] rounded-2xl p-4 flex flex-col items-center justify-center text-center overflow-hidden"
        >
            {/* Animated Gradient Border */}
            <div className="absolute inset-0 z-0 animate-gradient-border" style={{'--border-color-1': `${color}80`, '--border-color-2': `${color}40`} as React.CSSProperties}></div>

            {/* Radial Background */}
            <div className="absolute inset-px bg-gradient-to-br from-[#1a1a1a] to-[#0a0a0a] rounded-2xl" />

            <div className="relative z-10 flex flex-col items-center justify-center">
                <motion.div
                    animate={{ translateY: [0, -5, 0] }}
                    transition={{ duration: 3, ease: 'easeInOut', repeat: Infinity, delay: index * 0.5 }}
                >
                    <Icon 
                        className="h-[55px] w-auto animate-pulse-glow"
                        style={{'--glow-color': `${color}99`} as React.CSSProperties}
                    />
                </motion.div>

                <div className="mt-3 leading-none">
                    <AnimatedCounter value={value} label={label}/>
                    <p className="text-[10px] uppercase text-gray-400 tracking-widest -mt-1">{label}</p>
                </div>
            </div>
        </motion.div>
    );
};

export function ImpactSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const inView = useInView(containerRef, { once: true, margin: "-100px" });

    const stats = [
        {
            platform: "YouTube",
            icon: Icons.Youtube,
            value: artistData.youtubeStats.subscribers,
            label: "Subscribers",
            secondaryStat: `${artistData.youtubeStats.viewsLabel} views`,
            color: '#FF0000',
            url: 'https://youtube.com/@evanyangasimusic'
        },
        {
            platform: "YouTube",
            icon: Icons.Youtube,
            value: artistData.youtubeStats.totalViews,
            label: "Views",
            secondaryStat: `${artistData.youtubeStats.subscribersLabel} subs`,
            color: '#FF0000',
            url: 'https://youtube.com/@evanyangasimusic'
        },
        {
            platform: "Spotify",
            icon: Icons.Spotify,
            value: artistData.spotifyStats.monthlyListeners,
            label: "Monthly Listeners",
            secondaryStat: `${artistData.spotifyStats.followersLabel} followers`,
            color: '#1DB954',
            url: artistData.streamingPlatforms.find(p => p.name === 'Spotify')?.url
        },
        {
            platform: "Spotify",
            icon: Icons.Spotify,
            value: artistData.spotifyStats.followers,
            label: "Followers",
            secondaryStat: `${artistData.spotifyStats.listenersLabel} listeners`,
            color: '#1DB954',
            url: artistData.streamingPlatforms.find(p => p.name === 'Spotify')?.url
        }
    ];

    return (
        <section id="impact" className="py-12 md:py-16 bg-black">
            <motion.div
                ref={containerRef}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="container mx-auto px-4 md:px-6 flex flex-col items-center"
            >
                <motion.h2 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mb-8"
                >
                    SOCIAL STATS
                </motion.h2>

                <div className="grid grid-cols-2 gap-4 max-w-[328px] mx-auto">
                    {stats.map((stat, index) => (
                        <StatCard 
                            key={stat.label}
                            icon={stat.icon}
                            value={stat.value}
                            label={stat.label}
                            secondaryStat={stat.secondaryStat}
                            color={stat.color}
                            url={stat.url || '#'}
                            index={index}
                        />
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
