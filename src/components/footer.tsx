
'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { artistData } from '@/lib/data';
import { Icons, IconName } from './icons';

export function Footer() {
  const socialPlatforms = artistData.socialMedia;

  return (
    <footer className="relative py-12 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center">
        {/* Social Icons */}
        <div className="flex items-center gap-4 mb-6 md:gap-6 md:mb-8">
            {socialPlatforms.map((platform, index) => {
                const Icon = Icons[platform.icon as IconName];
                return (
                    <motion.a
                        key={platform.name}
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2, y: -5 }}
                        whileTap={{ scale: 1.1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                        className="transform transition-transform group relative h-12 w-auto flex items-center"
                        style={{ animationDelay: `${index * 0.2}s` }}
                        aria-label={`Follow on ${platform.name}`}
                    >
                        <Icon className="h-full w-auto text-foreground drop-shadow-lg transition-all duration-300 group-hover:drop-shadow-[0_0_15px_hsl(var(--primary))]" />
                        <span className="absolute -inset-2 rounded-full bg-primary/50 opacity-0 group-hover:animate-ping-once" />
                    </motion.a>
                );
            })}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, ease: 'easeOut' }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground w-full"
        >
          <p>
            &copy; {new Date().getFullYear()} Eva Nyangasi. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-primary" fill="currentColor" /> by Firebase Studio
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
