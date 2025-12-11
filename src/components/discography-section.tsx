"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { discography, streamingPlatforms } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { SpotifyIcon, AppleMusicIcon } from '@/components/icons';
import { Youtube } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
    spotify: SpotifyIcon,
    apple: AppleMusicIcon,
    youtube: Youtube,
};

type Album = (typeof discography)[0];

export function DiscographySection() {
    const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);

    const MotionCard = motion(Card);

    return (
        <section id="discography" className="py-20 lg:py-32 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Discography</h2>
                    <p className="mt-2 text-lg text-muted-foreground">Explore the sounds of worship and praise.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {discography.map((album, index) => {
                        const image = getPlaceholderImage(album.id);
                        if (!image) return null;
                        
                        return (
                            <MotionCard
                                key={album.id}
                                className="overflow-hidden cursor-pointer group rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
                                onClick={() => setSelectedAlbum(album)}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <CardContent className="p-0">
                                    <div className="relative aspect-square">
                                        <Image
                                            src={image.imageUrl}
                                            alt={image.description}
                                            data-ai-hint={image.imageHint}
                                            fill
                                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                                            sizes="(max-width: 768px) 50vw, 25vw"
                                        />
                                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors" />
                                    </div>
                                    <div className="p-4 bg-card">
                                        <h3 className="font-semibold font-headline text-lg">{album.title}</h3>
                                        <p className="text-sm text-muted-foreground">{album.year}</p>
                                    </div>
                                </CardContent>
                            </MotionCard>
                        )
                    })}
                </div>

                <Dialog open={!!selectedAlbum} onOpenChange={(isOpen) => !isOpen && setSelectedAlbum(null)}>
                    <DialogContent className="sm:max-w-[625px] p-0">
                        {selectedAlbum && (
                             <>
                                <DialogHeader className="p-6 pb-0">
                                    <DialogTitle className="font-headline text-2xl">{selectedAlbum.title}</DialogTitle>
                                    <DialogDescription>
                                        Released in {selectedAlbum.year}
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-6 p-6">
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
                                        <div className="relative aspect-square rounded-md overflow-hidden sm:col-span-1">
                                            <Image 
                                                src={getPlaceholderImage(selectedAlbum.id)?.imageUrl || ''} 
                                                alt={getPlaceholderImage(selectedAlbum.id)?.description || ''}
                                                data-ai-hint={getPlaceholderImage(selectedAlbum.id)?.imageHint}
                                                fill 
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <h4 className="font-semibold mb-2">Tracklist</h4>
                                            <ol className="text-sm text-muted-foreground space-y-1.5 max-h-48 overflow-y-auto pr-2">
                                                {selectedAlbum.tracklist.map(track => <li key={track} className="truncate">{track}</li>)}
                                            </ol>
                                        </div>
                                    </div>
                                    <Separator className="my-2" />
                                    <div>
                                        <h4 className="font-semibold mb-4 text-center">Listen On</h4>
                                        <div className="flex justify-center gap-4">
                                            {streamingPlatforms.map(platform => {
                                                const Icon = iconMap[platform.icon];
                                                return (
                                                    <Link href={platform.url} key={platform.name} target="_blank" rel="noopener noreferrer">
                                                        <Button variant="outline" size="icon" className="h-12 w-12 hover:bg-accent hover:text-accent-foreground transition-colors">
                                                            <Icon className="h-6 w-6" />
                                                            <span className="sr-only">{platform.name}</span>
                                                        </Button>
                                                    </Link>
                                                )
                                            })}
                                        </div>
                                    </div>
                                </div>
                             </>
                        )}
                    </DialogContent>
                </Dialog>
            </div>
        </section>
    );
}
