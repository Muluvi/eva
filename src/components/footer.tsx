
'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { artistData } from '@/lib/data';
import Link from 'next/link';
import { Icons, IconName } from './icons';

export function Footer() {
  const navItems = [
    { href: '#biography', label: 'Biography' },
    { href: '#sophomore-album', label: 'Music & Connection' },
    { href: '#videos', label: 'Videos' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer className="relative py-12 bg-primary/95 text-primary-foreground backdrop-blur-sm overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="font-headline text-2xl font-bold text-accent">
              Eva Nyangasi
            </h3>
            <p className="text-white/70 text-sm">
              Gospel Artist | Worship Leader | Songwriter
            </p>
            <p className="text-white/60 text-xs">
              Beauty for Ashes Ministry
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <h4 className="font-bold text-white">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-white/70 hover:text-accent transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            <h4 className="font-bold text-white">Connect</h4>
            <div className="flex gap-4">
              {artistData.socialMedia.map((social) => {
                const Icon = Icons[social.icon as IconName];
                return (
                  <Link
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all p-2 group"
                    aria-label={social.name}
                  >
                    <Icon className={`w-6 h-6 text-white/80 group-hover:text-accent-foreground transition-colors ${social.icon === 'Tiktok' ? 'text-white/80' : ''}`} />
                  </Link>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60"
        >
          <p>
            &copy; {new Date().getFullYear()} Eva Nyangasi. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-accent fill-accent" /> by Firebase Studio
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
