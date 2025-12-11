"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
    { href: '#biography', label: 'Biography' },
    { href: '#discography', label: 'Music' },
    { href: '#contact', label: 'Contact' },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        if (!isMounted) return;

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Initial check

        return () => window.removeEventListener('scroll', handleScroll);
    }, [isMounted]);

    const showHeaderBg = isMounted && (isScrolled || isMenuOpen);

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
            showHeaderBg ? "bg-background/80 backdrop-blur-sm shadow-md" : "bg-transparent",
        )}>
            <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
                <Link href="#hero" className="text-2xl font-bold tracking-tight text-primary font-headline transition-colors hover:text-accent">
                    Eva Nyangasi
                </Link>
                <nav className="hidden md:flex items-center gap-6">
                    {navLinks.map(link => (
                        <Link key={link.href} href={link.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                            {link.label}
                        </Link>
                    ))}
                    <ThemeToggle />
                </nav>
                <div className="md:hidden flex items-center gap-2">
                    <ThemeToggle />
                    <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                </div>
            </div>
            {isMenuOpen && isMounted && (
                <div className="md:hidden">
                    <nav className="flex flex-col items-center gap-4 px-4 pb-4">
                        {navLinks.map(link => (
                            <Link key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-foreground/80 hover:text-primary transition-colors py-2 w-full text-center rounded-md hover:bg-secondary">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
}
