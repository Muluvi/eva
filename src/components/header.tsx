
'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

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
        <header className="fixed top-0 left-0 right-0 z-40 h-20 bg-transparent" />
    );
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
        showHeaderBg
          ? 'bg-background/95 backdrop-blur-xl shadow-lg'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <div className="md:flex-1">
          {/* Logo could go here */}
        </div>

        <nav className="hidden md:flex items-center gap-6 justify-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                showHeaderBg ? 'text-foreground/80 hover:text-primary' : 'text-white/90 hover:text-white'
              )}
              style={{ textShadow: showHeaderBg ? 'none' : '1px 1px 4px rgba(0,0,0,0.7)'}}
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
        <div className="md:hidden bg-background/98 backdrop-blur-lg border-t border-border">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors py-2 text-center rounded-md hover:bg-secondary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
