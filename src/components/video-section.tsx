"use client";

import { motion } from 'framer-motion';
import { Play, Youtube, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { getPlaceholderImage } from '@/lib/placeholder-images';

type SingleVideoSectionProps = {
  videoId: 'VjxyMDtmWgg' | 'wmtenin689Y' | 'fFGvWgeHDzk' | 'gcBIZUwD1lI';
  showHeadline?: boolean;
};

export function SingleVideoSection({ videoId, showHeadline = false }: SingleVideoSectionProps) {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);
  const video = artistData.videos.find(v => v.id === videoId);

  if (!video) return null;

  const thumbnail = getPlaceholderImage(video.thumbnailId);
  if (!thumbnail) return null;

  return (
    <section id="videos" className="py-20 md:py-32 bg-background/5 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {showHeadline && (
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
                    <Youtube className="w-8 h-8 text-primary" />
                </div>
                <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
                    Official Videos
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Experience the worship through visuals
                </p>
                <div className="w-24 h-1 bg-accent mx-auto mt-6" />
            </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative max-w-4xl mx-auto"
        >
          {playingVideo === video.id ? (
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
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
              className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer bg-card shadow-xl hover:shadow-2xl transition-all border border-border hover:border-primary/50"
            >
              <Image
                src={thumbnail.imageUrl}
                alt={video.title}
                data-ai-hint={thumbnail.imageHint}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 896px, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-16 h-16 md:w-20 md:h-20 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-primary transition-all shadow-2xl"
                >
                  <Play className="w-8 h-8 md:w-10 md:h-10 text-primary-foreground ml-1" fill="currentColor" />
                </motion.div>
              </div>
              <div className="absolute top-4 left-4">
                <div className="w-10 h-10 bg-[#FF0000] rounded-lg flex items-center justify-center shadow-lg">
                  <Youtube className="w-6 h-6 text-white" fill="currentColor" />
                </div>
              </div>
              <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity" />
            </div>
          )}

          <div className="mt-4 space-y-2 text-center">
            <h3 className="text-lg font-bold font-headline text-foreground group-hover:text-primary transition-colors">
              {video.title}
            </h3>
            <Link
              href={`https://youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              Watch on YouTube <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
