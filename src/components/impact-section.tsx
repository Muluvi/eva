
"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Users, PlayCircle, Video } from 'lucide-react';
import { artistData } from '@/lib/data';

type StatCardProps = {
  label: string;
  value: number;
  Icon: React.ElementType;
  index: number;
};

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

const StatCard = ({ label, value, Icon, index }: StatCardProps) => {
    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: { 
            opacity: 1, 
            y: 0,
            scale: 1,
            transition: { 
                duration: 0.6, 
                delay: index * 0.15,
                ease: 'easeOut'
            } 
        }
    };
    
    return (
        <motion.div
            variants={cardVariants}
            className="relative group overflow-hidden rounded-2xl p-6 flex flex-col items-center justify-center text-center bg-background border border-border"
        >
            <div className="absolute -inset-px bg-gradient-to-r from-primary/20 via-primary/5 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(var(--primary-rgb),0.1),transparent_40%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10 flex flex-col items-center">
                <div className="p-3 bg-primary/10 rounded-full mb-4 border border-primary/20">
                    <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
                    <AnimatedCounter value={value} />+
                </h3>
                <p className="text-sm text-muted-foreground uppercase tracking-widest mt-1">
                    {label}
                </p>
            </div>
        </motion.div>
    );
};

export function ImpactSection() {
    const stats = [
        { label: 'Subscribers', value: artistData.youtubeStats.subscribers, Icon: Users },
        { label: 'Total Views', value: artistData.youtubeStats.totalViews, Icon: PlayCircle },
        { label: 'Videos', value: artistData.youtubeStats.totalVideos, Icon: Video },
    ];
    
    const containerRef = useRef<HTMLDivElement>(null);
    const inView = useInView(containerRef, { once: true, margin: "-100px" });

    return (
        <section id="impact" className="py-12 md:py-20 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    ref={containerRef}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.1 } }
                    }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto"
                >
                    {stats.map((stat, index) => (
                        <StatCard key={stat.label} {...stat} index={index} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

// Add this to globals.css if you need it:
// :root {
//     --primary-rgb: 60 97.7% 50.8%; /* Assuming primary is HSL(45, 90%, 55%) */
// }
// .dark {
//     --primary-rgb: 45 80% 70%;
// }
