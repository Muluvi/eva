
"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { artistData } from "@/lib/data";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

type VideoCarouselSectionProps = {
  videos: typeof artistData.videos;
  currentlyPlayingId: string | null;
  onPlayVideo: (id: string | null) => void;
};

export function VideoCarouselSection({
  videos,
  currentlyPlayingId,
  onPlayVideo,
}: VideoCarouselSectionProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  // Pause carousel autoplay when a video is played
  useEffect(() => {
    const autoplayPlugin = api?.plugins()?.autoplay;
    if (!autoplayPlugin) return;
    
    if (currentlyPlayingId) {
        if (autoplayPlugin.isPlaying()) {
            autoplayPlugin.stop();
        }
    }
  }, [currentlyPlayingId, api]);

  const handlePlayClick = (videoId: string, index: number) => {
    api?.scrollTo(index);
    onPlayVideo(videoId);
  };
  
  const selectedVideo = videos[current];

  return (
    <section id="videos" className="bg-background relative overflow-hidden py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="font-headline text-4xl sm:text-5xl font-bold text-primary mb-4">
            Music Videos
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl shadow-black/30 border-2 border-border/50">
            {currentlyPlayingId === selectedVideo.id ? (
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            ) : (
                <div className="w-full h-full">
                    <Image
                        src={selectedVideo.thumbnailUrl}
                        alt={`Thumbnail for ${selectedVideo.title}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        quality={100}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>
            )}
          </div>
          <div className="mt-6 text-center">
            <h3 className="text-xl font-bold font-headline text-foreground">
              {selectedVideo.title}
            </h3>
          </div>
        </motion.div>

        <div className="max-w-5xl mx-auto mt-12">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
                Autoplay({
                  delay: 4000,
                  stopOnInteraction: true,
                }),
            ]}
            className="w-full"
          >
            <CarouselContent>
              {videos.map((video, index) => (
                <CarouselItem key={video.id} className="md:basis-1/2 lg:basis-1/3 group">
                  <div
                    onClick={() => handlePlayClick(video.id, index)}
                    className="relative aspect-video rounded-lg overflow-hidden cursor-pointer shadow-md hover:shadow-xl hover:shadow-primary/20 transition-all border border-border/50 hover:border-primary/30"
                  >
                    <Image
                      src={video.thumbnailUrl}
                      alt={`Thumbnail for ${video.title}`}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="33vw"
                      quality={90}
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <PlayCircle className="w-12 h-12 text-white/70 group-hover:text-white transition-colors" />
                    </div>
                     <div className="absolute bottom-2 left-3 right-3">
                        <p className="font-semibold text-sm text-white truncate text-shadow">{video.title}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
