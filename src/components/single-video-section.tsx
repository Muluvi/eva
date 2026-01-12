
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { PlayCircle } from 'lucide-react';

type Video = {
  id: string;
  title: string;
  thumbnailUrl: string;
};

type SingleVideoSectionProps = {
  video: Video;
  isPlaying: boolean;
  onPlay: () => void;
};

export function SingleVideoSection({
  video,
  isPlaying,
  onPlay,
}: SingleVideoSectionProps) {
  if (!video) return null;

  return (
    <section id="videos" className="bg-background relative overflow-hidden py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-inner-strong shadow-primary/10 border border-border/20">
            {isPlaying ? (
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            ) : (
              <div className="w-full h-full cursor-pointer group" onClick={onPlay}>
                <Image
                  src={video.thumbnailUrl}
                  alt={`Thumbnail for ${video.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  quality={100}
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-transparent to-black/70" />
                <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <PlayCircle className="w-16 h-16 text-white/70 transition-all group-hover:text-white group-hover:scale-110 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]" />
                </div>
                <div className="absolute bottom-3 left-4 right-4 z-20">
                  <p className="font-semibold text-lg text-white truncate drop-shadow-md">
                    {video.title}
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
