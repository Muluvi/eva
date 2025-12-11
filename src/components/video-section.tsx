
"use client";

import { motion } from 'framer-motion';
import { Play, Youtube, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export function VideoSection() {
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  return (
    <section id="videos" className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, delay: 4 }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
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

        {/* Videos Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {artistData.videos.map((video, idx) => {
            const thumbnail = getPlaceholderImage(video.thumbnailId);
            if (!thumbnail) return null;

            return (
                <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative"
                >
                {playingVideo === video.id ? (
                    // Embedded YouTube Player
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
                    // Video Thumbnail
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
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-16 h-16 md:w-20 md:h-20 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-primary transition-all shadow-2xl"
                        >
                        <Play className="w-8 h-8 md:w-10 md:h-10 text-primary-foreground ml-1" fill="currentColor" />
                        </motion.div>
                    </div>

                    {/* YouTube Logo */}
                    <div className="absolute top-4 left-4">
                        <div className="w-10 h-10 bg-[#FF0000] rounded-lg flex items-center justify-center shadow-lg">
                        <Youtube className="w-6 h-6 text-white" fill="currentColor" />
                        </div>
                    </div>

                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity" />
                    </div>
                )}

                {/* Video Title */}
                <div className="mt-4 space-y-2 text-center md:text-left">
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
            )
          })}
        </div>
      </div>
    </section>
  );
}
