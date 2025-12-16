
'use client';

import { motion } from 'framer-motion';
import { Heart, User, Disc3, Video, Mail } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  const navItems = [
    { href: '#biography', label: 'Biography', icon: User },
    { href: '#sophomore-album', label: 'Music & Connection', icon: Disc3 },
    { href: '#videos', label: 'Videos', icon: Video },
    { href: '#contact', label: 'Contact', icon: Mail },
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
        <div className="grid md:grid-cols-2 gap-8 mb-8">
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
            <nav className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors text-sm group"
                  >
                    <Icon className="w-4 h-4 text-white/50 group-hover:text-accent transition-colors" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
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
