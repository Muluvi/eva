
"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { artistData } from '@/lib/data';
import { Icons, IconName } from './icons';

const AnimatedCounter = ({ to }: { to: number }) => {
    const count = useMotionValue(0);
    const animatedCount = useSpring(count, { damping: 50, stiffness: 400 });
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (inView) {
            animate(count, to, { duration: 2.5, ease: "easeOut" });
        }
    }, [inView, count, to]);
    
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

const PlusCounter = ({ to }: { to: number }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const count = useMotionValue(0);
    const animatedCount = useSpring(count, { damping: 50, stiffness: 400 });
    const inView = useInView(ref, { once: true, margin: "-50px" });
    
    useEffect(() => {
        if (inView) {
            animate(count, to, { duration: 2.5, ease: "easeOut" });
        }
    }, [inView, count, to]);

    useEffect(() => {
        const unsubscribe = animatedCount.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = `${new Intl.NumberFormat('en-US').format(latest.toFixed(0))}+`;
            }
        });
        return unsubscribe;
    }, [animatedCount]);

    return <span ref={ref} />;
};

const StatRow = ({ platform, index }: { platform: typeof artistData.socialStats[0], index: number }) => {
    const Icon = Icons[platform.icon as IconName];
    
    const rowVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                delay: 0.2 + index * 0.15,
                ease: "easeOut"
            }
        }
    };

    return (
        <motion.a
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            variants={rowVariants}
            className="relative flex flex-col py-6 cursor-pointer group"
            aria-label={`Visit Eva Nyangasi on ${platform.name}`}
        >
            <div className="flex items-center gap-4">
                <motion.div
                    className="relative"
                    animate={{ translateY: [0, -8, 0] }}
                    transition={{
                        duration: 3 + index * 0.2,
                        ease: 'easeInOut',
                        repeat: Infinity
                    }}
                >
                    <Icon 
                        className="w-14 h-auto"
                        style={{ filter: `drop-shadow(0 0 20px ${platform.color}B3)` }}
                    />
                </motion.div>
                <div>
                    <h3
                        className="text-xs font-bold uppercase tracking-widest"
                        style={{ color: platform.color }}
                    >
                        {platform.name}
                    </h3>
                    {platform.username && <p className="text-[9px] text-gray-400 -mt-1">{platform.username}</p>}
                </div>
            </div>

            <div className="mt-2">
                <p 
                    className="text-7xl font-black text-white leading-none tracking-tighter"
                    style={{
                        textShadow: `0 2px 4px rgba(0,0,0,0.9), 0 4px 12px rgba(0,0,0,0.7), 0 0 40px ${platform.color}80`
                    }}
                >
                    {platform.stat.endsWith('+') ? (
                        <PlusCounter to={parseInt(platform.stat.replace(/[,+]/g, ''))} />
                    ) : (
                        <AnimatedCounter to={parseInt(platform.stat.replace(/[,]/g, ''))} />
                    )}
                </p>
                <p className="text-xs text-gray-400 lowercase mt-1">{platform.label}</p>
            </div>
            
            <div className="absolute top-6 right-0 text-right">
                <p className="text-xs text-gray-500 font-medium">{platform.secondaryStat}</p>
            </div>

            <div className="absolute bottom-6 right-0 text-right">
                 {platform.tertiaryStat && <p className="text-[11px] text-gray-600">{platform.tertiaryStat}</p>}
            </div>

        </motion.a>
    );
};


export function ImpactSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const inView = useInView(containerRef, { once: true, amount: 0.3 });

    const containerVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };
    
    return (
        <section id="social-reach" className="bg-black py-8">
            <motion.div
                ref={containerRef}
                variants={containerVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                className="mx-auto max-w-lg bg-gradient-to-b from-[#0a0a0a] to-[#000000] rounded-2xl shadow-2xl shadow-primary/10 px-5"
            >
                <div className="text-center py-8">
                    <h2 className="text-2xl font-bold tracking-wider text-gradient bg-gradient-to-r from-purple-400 via-pink-500 to-red-500" style={{textShadow: '0 0 30px rgba(102, 126, 234, 0.5)'}}>
                        SOCIAL REACH
                    </h2>
                </div>

                <div className="flex flex-col">
                    {artistData.socialStats.map((platform, index) => (
                        <div key={platform.name}>
                            <StatRow platform={platform} index={index} />
                            {index < artistData.socialStats.length - 1 && (
                                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                            )}
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
