
'use client';

import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { Icons, IconName } from './icons';

export function ConnectSection() {
  return (
    <section id="connect" className="bg-secondary/20 relative overflow-hidden">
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

      <div className="container mx-auto px-4 md:px-6 relative z-10 py-12 md:py-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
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
          className="mb-12"
        >
          <h3 className="text-2xl font-bold font-headline text-foreground text-center mb-8">
            Stream My Music
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 max-w-5xl mx-auto">
            {artistData.streamingPlatforms.map((platform, idx) => {
                return (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="group relative"
              >
                  <div className="h-24 w-48 relative">
                    <Image 
                      src={platform.logo} 
                      alt={`${platform.name} logo`} 
                      fill
                      className="object-contain transition-transform group-hover:scale-105"
                      style={{ filter: 'drop-shadow(0px 8px 15px rgba(0,0,0,0.3))' }}
                      sizes="192px"
                    />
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
              const Icon = Icons[social.icon as IconName];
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
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative p-4 bg-gradient-to-br from-card to-secondary/50 rounded-full border border-border/50 hover:border-accent transition-all shadow-lg hover:shadow-xl hover:shadow-accent/20 h-20 w-20 flex items-center justify-center"
                >
                  <Icon className={`w-10 h-10 text-foreground/80 group-hover:text-accent transition-colors ${social.icon === 'Tiktok' ? 'text-foreground/80' : ''}`} />

                  {/* Hover Glow Effect */}
                  <div className="absolute inset-0 bg-accent/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
