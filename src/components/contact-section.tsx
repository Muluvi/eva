
'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { artistData } from '@/lib/data';

export function ContactSection() {
  return (
    <section id="contact" className="relative w-full bg-background py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="p-8 md:p-12 bg-card/60 backdrop-blur-sm rounded-3xl max-w-2xl mx-auto text-center border border-border/50"
        >
            <div className="relative z-10 space-y-4">
                <h3 className="font-headline text-3xl font-bold text-primary">
                    Contact & Management
                </h3>

                <div className="space-y-1 pt-2">
                    <a
                        href={`mailto:${artistData.contact.email}`}
                        className="flex items-center justify-center gap-2 text-muted-foreground font-medium transition-colors hover:text-foreground"
                    >
                        <Mail className="w-4 h-4 text-primary" />
                        <span>{artistData.contact.email}</span>
                    </a>
                    <a
                        href={`tel:${artistData.contact.phone}`}
                        className="flex items-center justify-center gap-2 text-muted-foreground font-medium transition-colors hover:text-foreground"
                    >
                        <Phone className="w-4 h-4 text-primary" />
                        <span>{artistData.contact.phone}</span>
                    </a>
                </div>

                <div className="flex justify-center pt-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
                        <MapPin className="w-4 h-4 text-primary/80" />
                        <span className="text-sm text-foreground font-medium">
                        Based in {artistData.contact.location}
                        </span>
                    </div>
                </div>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
