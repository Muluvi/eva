"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { Button } from './ui/button';

export function BookingButton() {
    const [isVisible, setIsVisible] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        const toggleVisibility = () => {
            if (window.scrollY > window.innerHeight * 0.8) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        toggleVisibility();
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    if (!isMounted) {
        return null;
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 50 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="fixed bottom-6 right-6 z-40"
                >
                    <Button asChild size="lg" className="rounded-full shadow-lg bg-accent text-accent-foreground hover:bg-accent/90 h-14 px-6">
                        <Link href="#contact">
                            <CalendarDays className="mr-2 h-5 w-5" />
                            Book Eva
                        </Link>
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
