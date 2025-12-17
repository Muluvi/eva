
"use client";

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Icons, IconName } from './icons';
import React from 'react';
import { Button } from './ui/button';
import Link from 'next/link';
import { Pointer } from 'lucide-react';
import { ScrollingLogos } from './scrolling-logos';

export function DiscographySection() {
    const albumImage = getPlaceholderImage('album-1');
    const streamingPlatforms = artistData.streamingPlatforms.filter(p => 
        ['Spotify', 'Apple Music', 'YouTube'].includes(p.name)
    );
    const socialPlatforms = artistData.socialMedia;

    return (
        <section id="sophomore-album" className="bg-secondary/30 relative overflow-hidden py-20 md:py-28">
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
                        className="w-full bg-card/50 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-2xl border border-border/50"
                    >
                          <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-center">
                              {/* Album Art */}
                              <motion.div 
                                className="relative aspect-square rounded-2xl overflow-hidden shadow-lg bg-black/20"
                                style={{ transformStyle: 'preserve-3d' }}
                                whileHover={{ scale: 1.05, rotateY: 10, transition: { type: 'spring', stiffness: 300 } }}
                              >
                                {albumImage && (
                                  <Image
                                      src={albumImage.imageUrl}
                                      alt={albumImage.description}
                                      data-ai-hint={albumImage.imageHint}
                                      fill
                                      className="object-contain p-4"
                                      sizes="(max-width: 768px) 100vw, 50vw"
                                      quality={100}
                                      style={{ transform: 'translateZ(20px)' }}
                                  />
                                )}
                              </motion.div>

                              {/* Content */}
                              <div className="text-center md:text-left space-y-3 md:space-y-4">
                                  <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
                                      Beauty for Ashes
                                  </h2>
                                  <p className="text-base md:text-lg text-muted-foreground">
                                      Stream the album now on your favorite platform.
                                  </p>

                                  <div className="flex justify-center md:justify-start items-center gap-4 md:gap-6 pt-2">
                                      {streamingPlatforms.map((platform) => {
                                          const Icon = Icons[platform.icon as IconName];
                                          return (
                                              <motion.a
                                                  key={platform.name}
                                                  href={platform.url}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  whileHover={{ scale: 1.2, y: -5, transition: { type: 'spring', stiffness: 300 } }}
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
                    </motion.div>
                    
                    <div className="text-center space-y-2 mt-8 md:mt-12">
                        <p className="text-base text-muted-foreground px-4">
                            Click to Follow Eva Nyangasi and interact on...
                        </p>
                        <ScrollingLogos items={socialPlatforms} />
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="text-center space-y-4 max-w-2xl mx-auto mt-6 md:mt-10"
                    >
                        <p className="text-base md:text-lg text-muted-foreground">
                            Be part of the journey. Give feedback!
                        </p>
                        <Link href={artistData.fanEngagement.url} target="_blank" rel="noopener noreferrer" className="inline-block group">
                            <motion.div
                                className="relative inline-flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-lg text-primary-foreground bg-primary shadow-lg transition-all"
                                whileHover={{ scale: 1.1, y:-5, boxShadow: '0 10px 20px -5px hsla(var(--primary), 0.4)' }}
                                whileTap={{ scale: 0.95 }}
                                animate={{
                                    boxShadow: [
                                        "0 0 0 0 hsla(var(--primary), 0.0)",
                                        "0 0 25px 0px hsla(var(--primary), 0.5)",
                                        "0 0 0 0 hsla(var(--primary), 0.0)",
                                    ],
                                }}
                                transition={{
                                    duration: 3,
                                    ease: "easeInOut",
                                    repeat: Infinity,
                                }}
                            >
                                <Pointer className="w-6 h-6 text-primary-foreground group-hover:animate-ping-once" fill="currentColor"/>
                                <span>Click to Give Feedback</span>
                            </motion.div>
                        </Link>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}
