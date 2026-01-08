
"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import { artistData } from '@/lib/data';
import { PlayCircle } from 'lucide-react';

type SingleVideoSectionProps = {
  video: typeof artistData.videos[0];
  isPlaying: boolean;
  onPlay: () => void;
};

export function SingleVideoSection({ video, isPlaying, onPlay }: SingleVideoSectionProps) {
  return (
    <section className="bg-background relative overflow-hidden py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="group relative max-w-4xl mx-auto"
        >
          {isPlaying ? (
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-xl shadow-black/30 border-2 border-primary/30">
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
              onClick={onPlay}
              className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer bg-black shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all border-2 border-border/50 hover:border-primary/30"
            >
              <Image
                src={video.thumbnailUrl}
                alt={`Thumbnail for ${video.title}`}
                fill
                className="object-cover transition-transform group-hover:scale-105"
                sizes="100vw"
                quality={100}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                    <PlayCircle className="w-20 h-20 text-white/70 group-hover:text-white transition-colors drop-shadow-2xl" />
                    <span className="absolute inset-0 inline-flex h-full w-full rounded-full bg-primary/70 animate-ping-once opacity-75"></span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 space-y-2 text-center">
            <h3 className="text-xl font-bold font-headline text-foreground group-hover:text-primary transition-colors">
              {video.title}
            </h3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
