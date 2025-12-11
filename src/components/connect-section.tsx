'use client';

import { motion } from 'framer-motion';
import { Instagram, Facebook, Youtube, ExternalLink } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { SpotifyLogo, AppleMusicLogo } from './icons';

const platformIcons: { [key: string]: React.ElementType } = {
  Spotify: SpotifyLogo,
  'Apple Music': AppleMusicLogo,
};


export function ConnectSection() {
  return (
    <section id="connect" className="py-20 md:py-32 bg-secondary/20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-48 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
          animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
            Listen & Connect
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stream my music on your favorite platforms and stay connected
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </motion.div>

        {/* Streaming Platforms */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold font-headline text-foreground text-center mb-8">
            Stream My Music
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {artistData.streamingPlatforms.map((platform, idx) => {
                const Icon = platformIcons[platform.name];
                return (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group relative p-8 bg-card rounded-3xl border border-border hover:border-primary/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden"
                style={{ 
                  background: `linear-gradient(135deg, ${platform.color}1A 0%, hsl(var(--card)) 70%)`
                }}
              >
                {/* Hover Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                  {/* Logo */}
                  <div className="h-16 flex items-center justify-center">
                    {Icon ? <Icon className="h-12 text-foreground/90" /> : <p>{platform.name}</p>}
                  </div>
                  
                  {/* Platform Name */}
                  <p className="text-center font-semibold text-foreground text-lg">
                    Listen on {platform.name}
                  </p>
                  
                  {/* External Link Icon */}
                  <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary transition-colors">
                    <span>Play Music</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </motion.a>
            )})}
          </div>
        </motion.div>

        {/* Social Media */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold font-headline text-foreground text-center mb-8">
            Follow My Journey
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {artistData.socialMedia.map((social, idx) => {
              const Icon = social.icon === 'instagram' ? Instagram :
                          social.icon === 'facebook' ? Facebook : Youtube;

              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow on ${social.name}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative p-5 bg-card rounded-full border border-border hover:border-primary transition-all shadow-lg hover:shadow-xl"
                >
                  <Icon className="w-8 h-8 text-foreground/80 group-hover:text-primary transition-colors" />

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
