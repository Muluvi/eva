
"use client";

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Icons, IconName } from './icons';
import { Separator } from './ui/separator';
import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';


export function DiscographySection() {
    const albumImage = getPlaceholderImage('album-1');
    const streamingPlatforms = artistData.streamingPlatforms.filter(p => 
        ['Spotify', 'Apple Music', 'YouTube'].includes(p.name)
    );
    const socialPlatforms = artistData.socialMedia.filter(p =>
        ['X', 'Facebook', 'Instagram', 'Tiktok', 'YouTube'].includes(p.name)
    );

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

    const autoplayPlugin = React.useRef(
        Autoplay({ delay: 2000, stopOnInteraction: true })
    );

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
                                              <a
                                                  key={platform.name}
                                                  href={platform.url}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  className="transform transition-transform hover:scale-110"
                                                  aria-label={`Listen on ${platform.name}`}
                                              >
                                                  <Icon className="h-10 text-foreground" />
                                              </a>
                                          );
                                      })}
                                  </div>
                              </div>
                          </div>
                        </div>
                    </motion.div>
                    
                    <Separator className="my-12 bg-border/50" />

                    <div className="text-center space-y-4 max-w-md mx-auto">
                        <p className="text-lg text-muted-foreground">
                            Click to Follow Eva Nyangasi and interact on...
                        </p>
                        <motion.div
                          initial={{ opacity: 0, y: 50 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{ duration: 0.8 }}
                          className="bg-card/40 backdrop-blur-sm rounded-2xl border border-border/30 p-4 ring-1 ring-inset ring-accent/10"
                        >
                           <Carousel
                                plugins={[autoplayPlugin.current]}
                                className="w-full"
                                opts={{
                                    align: "start",
                                    loop: true,
                                }}
                            >
                                <CarouselContent>
                                    {socialPlatforms.map((platform, index) => {
                                        const Icon = Icons[platform.icon as IconName];
                                        return (
                                            <CarouselItem key={index} className="basis-1/2 md:basis-1/3 flex justify-center">
                                                <a
                                                    href={platform.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group p-3 rounded-lg hover:bg-accent/10 transition-all duration-300 flex justify-center"
                                                    aria-label={`Follow on ${platform.name}`}
                                                >
                                                    <Icon className="h-10 w-24 object-contain drop-shadow-lg transition-all duration-300 group-hover:drop-shadow-[0_0_8px_hsl(var(--accent))] group-hover:scale-105" />
                                                </a>
                                            </CarouselItem>
                                        );
                                    })}
                                </CarouselContent>
                            </Carousel>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

