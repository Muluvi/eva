
'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

export function Header() {
  const { isScrolled } = useScrollProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const navItems = [
    { href: '#biography', label: 'Biography' },
    { href: '#videos', label: 'Videos' },
    { href: '#sophomore-album', label: 'Music & Connection' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact' },
  ];

  const showHeaderBg = isScrolled || mobileMenuOpen;

  if (!isMounted) {
    return (
        <header className="fixed top-0 left-0 right-0 z-40 h-14 md:h-20 bg-transparent" />
    );
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        showHeaderBg
          ? 'bg-background/80 backdrop-blur-lg shadow-md'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-14 md:h-20 items-center justify-between px-4 md:px-6">
        <div className="md:flex-1">
          {/* Logo could go here */}
        </div>

        <nav className="hidden md:flex items-center gap-6 justify-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm font-medium transition-colors',
                showHeaderBg ? 'text-foreground/70 hover:text-primary' : 'text-white/80 hover:text-white'
              )}
              style={{ textShadow: showHeaderBg ? 'none' : '1px 1px 4px rgba(0,0,0,0.5)'}}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex md:hidden flex-1 items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn(
              'transition-colors',
              showHeaderBg ? 'text-foreground hover:bg-muted' : 'text-white hover:bg-white/10'
            )}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
        <div className="hidden md:flex flex-1 justify-end" />

      </div>

      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ease: 'easeOut' }}
          className="md:hidden bg-background/95 backdrop-blur-md border-t border-border shadow-2xl"
        >
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navItems.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, ease: 'easeOut' }}
              >
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-foreground/80 hover:text-primary transition-colors py-2 text-center rounded-md hover:bg-secondary block"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
