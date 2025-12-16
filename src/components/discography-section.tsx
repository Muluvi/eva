
"use client";

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Icons, IconName } from './icons';
import { Separator } from './ui/separator';
import React from 'react';
import { Button } from './ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 15,
    },
  },
};

const SocialIcon = ({ platform }: { platform: typeof artistData.socialMedia[0] }) => {
    const Icon = Icons[platform.icon as IconName];

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 150, damping: 20 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const rotateX = useTransform(springY, [-0.5, 0.5], ['15deg', '-15deg']);
    const rotateY = useTransform(springX, [-0.5, 0.5], ['-15deg', '15deg']);
    const scale = useTransform(springY, [-0.5, 0.5], [1.15, 1.15]);

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXVal = e.clientX - rect.left;
        const mouseYVal = e.clientY - rect.top;
        const xPct = mouseXVal / width - 0.5;
        const yPct = mouseYVal / height - 0.5;
        mouseX.set(xPct);
        mouseY.set(yPct);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.a
            key={platform.name}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
                perspective: '1000px',
            }}
            whileHover={{ scale: 1.1, y: -8, transition: { type: 'spring', stiffness: 300 } }}
            whileTap={{ scale: 0.95 }}
            className="group relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-card/50 backdrop-blur-sm border border-border/50 transition-all duration-300 hover:border-accent/50 shadow-lg hover:shadow-2xl hover:shadow-accent/20"
            aria-label={`Follow on ${platform.name}`}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div style={{ transform: "translateZ(20px)" }}>
                <Icon className="h-8 md:h-10 text-foreground drop-shadow-lg group-hover:text-accent transition-colors duration-300" />
            </div>
        </motion.a>
    );
};


export function DiscographySection() {
    const albumImage = getPlaceholderImage('album-1');
    const streamingPlatforms = artistData.streamingPlatforms.filter(p => 
        ['Spotify', 'Apple Music', 'YouTube'].includes(p.name)
    );
    const socialPlatforms = artistData.socialMedia;

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 100, damping: 20 };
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
        <section id="sophomore-album" className="bg-secondary/30 relative overflow-hidden py-16 md:py-24">
             <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto"
                >
                    <motion.div
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{
                            rotateX,
                            rotateY,
                            transformStyle: 'preserve-3d',
                        }}
                        className="w-full"
                    >
                        <div style={{transform: "translateZ(20px)"}} className="bg-card/50 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-border/50">
                          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                              {/* Album Art */}
                              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg bg-black/20">
                                {albumImage && (
                                  <Image
                                      src={albumImage.imageUrl}
                                      alt={albumImage.description}
                                      data-ai-hint={albumImage.imageHint}
                                      fill
                                      className="object-contain p-4"
                                      sizes="(max-width: 768px) 100vw, 50vw"
                                  />
                                )}
                              </div>

                              {/* Content */}
                              <div className="text-center md:text-left space-y-6">
                                  <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                                      Beauty for Ashes
                                  </h2>
                                  <p className="text-lg text-muted-foreground">
                                      Stream the album now on your favorite platform.
                                  </p>

                                  <div className="flex justify-center md:justify-start items-center gap-6 pt-4">
                                      {streamingPlatforms.map((platform) => {
                                          const Icon = Icons[platform.icon as IconName];
                                          return (
                                              <motion.a
                                                  key={platform.name}
                                                  href={platform.url}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  whileHover={{ scale: 1.15, y: -5, transition: { type: 'spring', stiffness: 300 } }}
                                                  whileTap={{ scale: 0.95 }}
                                                  className="transform transition-transform"
                                                  aria-label={`Listen on ${platform.name}`}
                                              >
                                                  <Icon className="h-8 md:h-10 text-foreground drop-shadow-lg hover:drop-shadow-[0_0_8px_hsl(var(--accent))]" />
                                              </motion.a>
                                          );
                                      })}
                                  </div>
                              </div>
                          </div>
                        </div>
                    </motion.div>
                    
                    <Separator className="my-12 bg-border/50" />

                    <div className="text-center space-y-8 max-w-2xl mx-auto">
                        <p className="text-lg text-muted-foreground">
                            Click to Follow Eva Nyangasi and interact on...
                        </p>
                        <div className="flex justify-center items-center gap-4 md:gap-6 flex-wrap">
                           {socialPlatforms.map((platform) => (
                                <SocialIcon key={platform.name} platform={platform} />
                            ))}
                        </div>
                    </div>

                    <Separator className="my-12 bg-border/50" />

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="text-center space-y-6 max-w-2xl mx-auto"
                    >
                        <p className="text-lg text-muted-foreground">
                            Be part of the journey. Give feedback!
                        </p>
                        <Button asChild size="lg" className="rounded-full font-semibold text-base md:text-lg shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all hover:scale-105 group text-primary-foreground md:w-auto w-full">
                          <Link href={artistData.fanEngagement.url} target="_blank" rel="noopener noreferrer">
                              Join the Mailing List
                              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </Button>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}

    