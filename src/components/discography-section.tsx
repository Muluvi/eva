
"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { artistData } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { X, Play, Music2 } from 'lucide-react';

type Album = (typeof artistData.discography)[0];

export function DiscographySection() {
    const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

    const MotionCard = motion.div;

    return (
        <section id="discography" className="py-12 md:py-16 bg-secondary/30 relative overflow-hidden">
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
                        Discography
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        A collection of worship and testimony through music
                    </p>
                    <div className="w-24 h-1 bg-accent mx-auto mt-6" />
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {artistData.discography.map((album, index) => {
                        const image = getPlaceholderImage(album.id);
                        if (!image) return null;
                        
                        return (
                            <MotionCard
                                key={album.id}
                                className="overflow-hidden cursor-pointer group rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 bg-card"
                                onClick={() => setSelectedAlbum(album)}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                layoutId={`album-card-${album.id}`}
                            >
                                <div className="relative aspect-square">
                                    <Image
                                        src={image.imageUrl}
                                        alt={image.description}
                                        data-ai-hint={image.imageHint}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        sizes="(max-width: 768px) 50vw, (max-width: 1024px) 50vw, 25vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
                                        <div className="text-white">
                                            <h3 className="font-semibold font-headline text-xl drop-shadow-md">{album.title}</h3>
                                            <p className="text-sm opacity-80">{album.year}</p>
                                        </div>
                                    </div>
                                    <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                                        <Play className="w-5 h-5 text-white" />
                                    </div>
                                </div>
                            </MotionCard>
                        )
                    })}
                </div>

                <AnimatePresence>
                    {selectedAlbum && (
                        <motion.div 
                            className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <motion.div 
                                className="relative bg-card rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] grid lg:grid-cols-2 overflow-hidden"
                                layoutId={`album-card-${selectedAlbum.id}`}
                            >
                                <button onClick={() => setSelectedAlbum(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground z-20">
                                    <X className="w-6 h-6"/>
                                </button>

                                {/* Left: Album Art */}
                                <div className="relative aspect-square lg:aspect-auto">
                                    <Image 
                                        src={getPlaceholderImage(selectedAlbum.id)?.imageUrl || ''} 
                                        alt={getPlaceholderImage(selectedAlbum.id)?.description || ''}
                                        data-ai-hint={getPlaceholderImage(selectedAlbum.id)?.imageHint}
                                        fill 
                                        className="object-cover"
                                    />
                                     <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                </div>
                                
                                {/* Right: Details */}
                                <div className="p-8 lg:p-12 flex flex-col overflow-y-auto">
                                    <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0, transition:{delay:0.2, duration: 0.5}}}>
                                        <p className="text-sm text-accent font-semibold">{selectedAlbum.year}</p>
                                        <h2 className="font-headline text-4xl lg:text-5xl font-bold text-primary my-2">{selectedAlbum.title}</h2>
                                    
                                        <Separator className="my-6" />

                                        <h3 className="font-semibold text-lg flex items-center gap-2 mb-4"><Music2 className="w-5 h-5 text-primary"/> Tracklist</h3>
                                        <ol className="text-muted-foreground space-y-2.5 max-h-60 overflow-y-auto pr-4 custom-scrollbar">
                                            {selectedAlbum.tracklist.map((track, i) => 
                                                <li key={track} className="flex items-baseline gap-3">
                                                    <span className="text-xs text-primary font-mono">{String(i+1).padStart(2,'0')}</span>
                                                    <span className="truncate">{track}</span>
                                                </li>
                                            )}
                                        </ol>
                                        
                                        <Separator className="my-6" />

                                        <h3 className="font-semibold text-lg mb-4 text-center">Listen On</h3>
                                        <div className="flex justify-center gap-4">
                                            {artistData.streamingPlatforms.map(platform => {
                                                return (
                                                    <Link href={platform.url} key={platform.name} target="_blank" rel="noopener noreferrer">
                                                        <Button variant="outline" size="icon" className="h-14 w-14 rounded-full hover:bg-accent hover:text-accent-foreground transition-colors group">
                                                             <div className="w-7 h-7 relative">
                                                                <Image 
                                                                    src={platform.iconLogo}
                                                                    alt={`${platform.name} icon`}
                                                                    fill
                                                                    className="object-contain"
                                                                    sizes="28px"
                                                                />
                                                             </div>
                                                            <span className="sr-only">{platform.name}</span>
                                                        </Button>
                                                    </Link>
                                                )
                                            })}
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
}
