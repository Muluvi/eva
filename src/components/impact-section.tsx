
"use client";

import { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel, { EmblaCarouselType } from 'embla-carousel-react';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { useRef } from 'react';
import { artistData } from '@/lib/data';
import { Icons, IconName } from './icons';
import { cn } from '@/lib/utils';

const TWEEN_FACTOR = 1.2;

const AnimatedCounter = ({ to, inView }: { to: number; inView: boolean }) => {
    const count = useMotionValue(0);

    useEffect(() => {
        if (inView) {
            const controls = animate(count, to, {
                duration: 2.5,
                ease: "easeOut"
            });
            return controls.stop;
        }
    }, [inView, count, to]);

    const display = useSpring(count, { damping: 50, stiffness: 400 });

    useEffect(() => {
        const unsubscribe = display.on("change", (latest) => {
            const element = ref.current;
            if (element) {
                element.textContent = new Intl.NumberFormat('en-US').format(parseFloat(latest.toFixed(0)));
            }
        });
        return unsubscribe;
    }, [display]);

    const ref = useRef<HTMLSpanElement>(null);
    return <span ref={ref}>0</span>;
};

const PlusCounter = ({ to, inView }: { to: number; inView: boolean }) => {
    const count = useMotionValue(0);

    useEffect(() => {
        if (inView) {
            const controls = animate(count, to, {
                duration: 2.5,
                ease: "easeOut"
            });
            return controls.stop;
        }
    }, [inView, count, to]);
    
    const display = useSpring(count, { damping: 50, stiffness: 400 });

    useEffect(() => {
        const unsubscribe = display.on("change", (latest) => {
            const element = ref.current;
            if (element) {
                element.textContent = `${new Intl.NumberFormat('en-US').format(parseFloat(latest.toFixed(0)))}+`;
            }
        });
        return unsubscribe;
    }, [display]);
    
    const ref = useRef<HTMLSpanElement>(null);
    return <span ref={ref}>0+</span>;
};

const StatCard = ({
    platform,
    index,
    inView: cardInView,
    isSelected
}: {
    platform: typeof artistData.socialStats[0];
    index: number;
    inView: boolean;
    isSelected: boolean;
}) => {
    const Icon = Icons[platform.icon as IconName];
    const isPlus = platform.stat.endsWith('+');
    const statNumber = parseInt(platform.stat.replace(/[,+]/g, ''));
    
    const shouldAnimate = cardInView && isSelected;

    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                delay: 0.2 + index * 0.15,
                ease: [0.25, 1, 0.5, 1]
            }
        }
    };

    return (
        <motion.a
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariants}
            className="relative flex flex-col items-center justify-between p-8 md:p-10 h-[480px] w-full bg-black/50 backdrop-blur-2xl rounded-3xl overflow-hidden group"
            style={{
                '--glow-color': platform.color,
                '--gradient-from': platform.gradientFrom,
                '--gradient-to': platform.gradientTo,
            } as React.CSSProperties}
        >
            <div className="absolute inset-0 border-[3px] border-transparent bg-gradient-to-br from-[var(--gradient-from)] to-[var(--gradient-to)] bg-clip-border rounded-3xl animate-gradient-border opacity-70 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-radial-vignette opacity-80" />
            
            <div className="w-full flex flex-col items-center text-center z-10">
                <motion.div
                    className="w-36 h-auto"
                    style={{ filter: `drop-shadow(0 0 25px var(--glow-color))` }}
                    animate={{ translateY: [0, -10, 0] }}
                    transition={{
                        duration: 4 + index * 0.2,
                        ease: 'easeInOut',
                        repeat: Infinity
                    }}
                >
                    <Icon className="w-full h-auto" />
                </motion.div>
                {platform.username && (
                    <div className="mt-6 bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                        <p className="text-[10px] text-white/50 font-medium">{platform.username}</p>
                    </div>
                )}
            </div>

            <div className="flex flex-col items-center text-center z-10">
                <motion.p
                    initial={{ scale: 0, opacity: 0 }}
                    animate={shouldAnimate ? { scale: [0, 1.2, 1], opacity: 1 } : {}}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                    className="font-black text-white leading-none tracking-tighter text-8xl"
                    style={{
                        textShadow: `0 3px 6px rgba(0,0,0,1), 0 6px 20px rgba(0,0,0,0.8), 0 0 60px var(--glow-color), 0 0 100px var(--glow-color)`
                    }}
                >
                    {isPlus ? <PlusCounter to={statNumber} inView={shouldAnimate} /> : <AnimatedCounter to={statNumber} inView={shouldAnimate} />}
                </motion.p>
                <p className="mt-3 text-xs font-light text-white/40 lowercase tracking-widest">{platform.label}</p>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 w-full text-center z-10">
                <p className="text-2xl font-bold text-white">
                    {platform.secondaryStat.split(' ')[0]}
                </p>
                <p className="text-[10px] text-white/60 lowercase mt-1">
                    {platform.secondaryStat.split(' ').slice(1).join(' ')}
                </p>
            </div>
        </motion.a>
    );
};


export function ImpactSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const inView = useInView(sectionRef, { once: true, amount: 0.2 });

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [tweenValues, setTweenValues] = useState<number[]>([]);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const onScroll = useCallback(() => {
        if (!emblaApi) return;

        const engine = emblaApi.internalEngine();
        const scrollProgress = emblaApi.scrollProgress();

        const styles = emblaApi.scrollSnapList().map((scrollSnap, index) => {
            let diffToTarget = scrollSnap - scrollProgress;
            if (engine.options.loop) {
                engine.slideLooper.loopPoints.forEach(loopItem => {
                    const target = loopItem.target();
                    if (index === loopItem.index && target !== 0) {
                        const sign = Math.sign(target);
                        if (sign === -1) diffToTarget = scrollSnap - (1 + scrollProgress);
                        if (sign === 1) diffToTarget = scrollSnap + (1 - scrollProgress);
                    }
                });
            }
            return diffToTarget * (-1 / TWEEN_FACTOR) * 100;
        });
        setTweenValues(styles);
    }, [emblaApi, setTweenValues]);

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi, setSelectedIndex]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        onScroll();
        emblaApi.on('select', onSelect);
        emblaApi.on('scroll', onScroll);
        emblaApi.on('reInit', onScroll);
    }, [emblaApi, onSelect, onScroll]);


    return (
        <section ref={sectionRef} id="social-reach" className="bg-black py-12 md:py-20 relative overflow-hidden">
             <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-center mb-12 md:mb-16"
            >
                <h2 className="font-extrabold text-3xl md:text-4xl tracking-widest text-gradient bg-gradient-to-r from-purple-400 via-pink-500 to-red-500" style={{ textShadow: '0 0 40px rgba(102, 126, 234, 0.6)' }}>
                    SOCIAL REACH
                </h2>
            </motion.div>
            
            <div className="overflow-hidden" ref={emblaRef}>
                <motion.div 
                    className="flex" 
                    style={{ cursor: 'grab' }} 
                    whileTap={{ cursor: 'grabbing' }}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    {artistData.socialStats.map((platform, index) => (
                         <div className="flex-shrink-0 flex-grow-0 basis-full min-w-0 md:basis-1/3 lg:basis-1/4 px-2" key={platform.name}>
                             <div className="h-full transition-transform duration-500 ease-out" style={{ transform: `scale(${tweenValues[index] ? 1 - Math.abs(tweenValues[index] / 500) : 0.88})`, opacity: tweenValues[index] ? 1 - Math.abs(tweenValues[index] / 200) : 0.5 }}>
                                <StatCard platform={platform} index={index} inView={inView} isSelected={index === selectedIndex} />
                            </div>
                         </div>
                    ))}
                </motion.div>
            </div>
             <div className="flex justify-center gap-2 mt-8">
                {artistData.socialStats.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => emblaApi?.scrollTo(index)}
                        className={cn(
                            "w-2 h-2 rounded-full transition-all duration-300",
                            index === selectedIndex ? "w-6 bg-[var(--glow-color)] shadow-[0_0_10px_var(--glow-color)]" : "bg-white/20",
                        )}
                        style={{'--glow-color': artistData.socialStats[selectedIndex].color} as React.CSSProperties}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
