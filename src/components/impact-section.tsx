
"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { motion, useInView, useMotionValue, animate, useSpring, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { artistData } from '@/lib/data';
import { Icons, IconName } from './icons';
import { cn } from '@/lib/utils';

const AnimatedCounter = ({ to, inView }: { to: number; inView: boolean }) => {
    const count = useMotionValue(0);
    const rounded = useSpring(count, { damping: 50, stiffness: 400 });

    useEffect(() => {
        if (inView) {
            const controls = animate(count, to, {
                duration: 2,
                ease: "easeOut"
            });
            return () => controls.stop();
        } else {
            count.set(0);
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
                duration: 2,
                ease: "easeOut"
            });
            return () => controls.stop();
        } else {
            count.set(0);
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

const StatItem = ({ platform, inView, isSelected }: { platform: typeof artistData.socialStats[0], inView: boolean, isSelected: boolean }) => {
    const Icon = Icons[platform.icon as IconName];
    const isPlus = platform.stat.endsWith('+');
    const statNumber = parseInt(platform.stat.replace(/[,+]/g, ''));

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } },
        exit: { opacity: 0, scale: 0.8, transition: { duration: 0.3, ease: 'easeIn' } }
    };

    return (
        <motion.a 
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center text-center w-full flex-shrink-0 group"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
        >
            <motion.div
                className="relative w-full max-w-[320px] sm:max-w-[280px] md:max-w-[240px] h-auto p-4 rounded-full"
                style={{ '--glow-color': platform.color } as React.CSSProperties}
                animate={isSelected ? {
                    scale: [1, 1.05, 1],
                } : {}}
                transition={isSelected ? {
                    duration: 4,
                    ease: 'easeInOut',
                    repeat: Infinity
                } : {}}
            >
                <div 
                    className={cn(
                        "absolute inset-0 rounded-full bg-gradient-to-r from-primary via-purple-500 to-primary bg-[length:200%_200%] opacity-0 transition-opacity duration-700",
                        isSelected && "opacity-100 animate-gradient-border"
                    )}
                />
                 <div
                    className={cn("absolute inset-2 rounded-full", isSelected && "animate-pulse-glow")}
                />
                <div 
                    className="relative"
                >
                    <Icon className="w-full h-auto" />
                </div>
            </motion.div>
            
            <div
                className="font-black text-white leading-none tracking-tighter text-5xl mt-4 sm:mt-6"
                style={{ textShadow: `0 3px 6px rgba(0,0,0,1), 0 0 20px ${platform.color}, 0 0 60px ${platform.color}` }}
            >
                {isPlus ? <PlusCounter to={statNumber} inView={isSelected && inView} /> : <AnimatedCounter to={statNumber} inView={isSelected && inView} />}
            </div>
            <p className="mt-3 text-xs font-light text-white/40 uppercase tracking-widest">{platform.label}</p>
        </motion.a>
    );
};

export function ImpactSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const inView = useInView(sectionRef, { once: true, amount: 0.2 });

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' }, [Autoplay({ delay: 5000, stopOnInteraction: false })]);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi, setSelectedIndex]);

    useEffect(() => {
        if (!emblaApi) return;
        emblaApi.on('select', onSelect);
        onSelect();
        return () => { emblaApi.off('select', onSelect) };
    }, [emblaApi, onSelect]);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start']
    });

    const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

    return (
        <motion.section ref={sectionRef} style={{ y }} id="social-reach" className="bg-background py-12 md:py-20 relative w-full overflow-hidden">
             <div className="absolute inset-0 bg-black" />
            <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 50% 50%, ${artistData.socialStats[selectedIndex].color}1A 0%, transparent 50%)`,
                transition: 'background-image 0.7s ease-out'
            }} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-center mb-12 relative z-10"
            >
                <h2 className="font-headline text-3xl sm:text-5xl font-bold text-primary text-glow">
                    SOCIAL REACH
                </h2>
            </motion.div>
            
            <div className="overflow-hidden relative z-10" ref={emblaRef}>
                <div className="flex">
                    {artistData.socialStats.map((platform, index) => (
                        <div key={platform.name} className="flex-grow-0 flex-shrink-0 basis-full min-w-0">
                           <AnimatePresence>
                             {index === selectedIndex && (
                                <StatItem platform={platform} inView={inView} isSelected={index === selectedIndex} />
                             )}
                           </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}
