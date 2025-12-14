
"use client";

import { motion } from 'framer-motion';
import { Play, Youtube } from 'lucide-react';
import { useState } from 'react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

type SingleVideoSectionProps = {
  videoId: 'VjxyMDtmWgg' | 'wmtenin689Y' | 'fFGvWgeHDzk' | 'gcBIZUwD1lI';
};

export function SingleVideoSection({ videoId }: SingleVideoSectionProps) {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const video = artistData.videos.find(v => v.id === videoId);

  if (!video) return null;

  const thumbnail = getPlaceholderImage(video.thumbnailId);
  if (!thumbnail) return null;

  return (
    <section id="videos" className="bg-background relative overflow-hidden py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative max-w-4xl mx-auto"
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
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 896px, 50vw"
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
