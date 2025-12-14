
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Youtube } from 'lucide-react';
import Image from 'next/image';
import { artistData } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export function VideoGallerySection() {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  return (
    <section id="videos" className="bg-background relative overflow-hidden py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
        >
            <h2 className="font-headline text-5xl font-bold text-primary">
                Music Videos
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
                Watch the latest music videos from Eva Nyangasi.
            </p>
            <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </motion.div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {artistData.videos.map((video) => {
              const thumbnail = getPlaceholderImage(video.thumbnailId);
              if (!thumbnail) return null;

              return (
                <CarouselItem key={video.id} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-2">
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.6 }}
                      className="group relative max-w-xl mx-auto"
                    >
                      {playingVideo === video.id ? (
                        <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl shadow-black/30">
                          <iframe
                            src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                            title={video.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                          />
                        </div>
                      ) : (
                        <div
                          onClick={() => setPlayingVideo(video.id)}
                          className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer bg-card shadow-xl hover:shadow-2xl hover:shadow-accent/20 transition-all border-2 border-transparent hover:border-accent/50"
                        >
                          <Image
                            src={thumbnail.imageUrl}
                            alt={video.title}
                            data-ai-hint={thumbnail.imageHint}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            quality={95}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="w-16 h-16 md:w-20 md:h-20 bg-primary/80 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-accent transition-all shadow-2xl"
                            >
                              <Play className="w-8 h-8 md:w-10 md:h-10 text-primary-foreground ml-1 group-hover:text-accent-foreground" fill="currentColor" />
                            </motion.div>
                          </div>
                          <div className="absolute top-4 left-4">
                            <div className="w-10 h-10 bg-[#FF0000] rounded-lg flex items-center justify-center shadow-lg">
                              <Youtube className="w-6 h-6 text-white" fill="currentColor" />
                            </div>
                          </div>
                          <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity" />
                        </div>
                      )}

                      <div className="mt-4 space-y-1 text-center">
                        <h3 className="text-lg font-bold font-headline text-foreground group-hover:text-primary transition-colors">
                          {video.title}
                        </h3>
                      </div>
                    </motion.div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
}
