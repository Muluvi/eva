
"use client";

import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Youtube } from 'lucide-react';
import { useRef } from 'react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

type SingleVideoSectionProps = {
  videoId: 'VjxyMDtmWgg' | 'wmtenin689Y' | 'fFGvWgeHDzk' | 'gcBIZUwD1lI';
  currentlyPlayingVideo: string | null;
  setCurrentlyPlayingVideo: (id: string | null) => void;
};

export function SingleVideoSection({ videoId, currentlyPlayingVideo, setCurrentlyPlayingVideo }: SingleVideoSectionProps) {
  const video = artistData.videos.find(v => v.id === videoId);

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);


  if (!video) return null;

  const thumbnail = getPlaceholderImage(video.thumbnailId);
  if (!thumbnail) return null;

  const isPlaying = currentlyPlayingVideo === video.id;

  return (
    <section className="bg-background relative overflow-hidden py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="group relative max-w-4xl mx-auto"
        >
          {isPlaying ? (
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
              ref={containerRef}
              onClick={() => setCurrentlyPlayingVideo(video.id)}
              className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer bg-black shadow-xl hover:shadow-2xl hover:shadow-accent/20 transition-all border-2 border-transparent hover:border-accent/50"
            >
              <motion.div className="absolute inset-0" style={{ y }}>
                <Image
                  src={thumbnail.imageUrl}
                  alt={video.title}
                  data-ai-hint={thumbnail.imageHint}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 896px, 50vw"
                  quality={95}
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 bg-primary/80 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-accent transition-all shadow-2xl"
                >
                  <Play className="w-10 h-10 text-primary-foreground ml-1 group-hover:text-accent-foreground" fill="currentColor" />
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
