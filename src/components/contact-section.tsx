
'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export function ContactSection() {
  const contactImage = getPlaceholderImage('contact-bg');

  return (
    <section id="contact" className="bg-transparent pt-16 md:pt-24">
      {contactImage && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative aspect-[16/10] w-full"
        >
          <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            data-ai-hint={contactImage.imageHint}
            fill
            className="object-cover"
            quality={90}
            sizes="100vw"
          />
        </motion.div>
      )}

      {/* Centered Content Container Below Image */}
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="py-12 md:py-16"
        >
            <div className="relative z-10 space-y-2 text-center max-w-lg mx-auto">
                <h3 className="font-bold text-md text-foreground">
                Contact & Management
                </h3>

                <div className="space-y-1">
                <a
                    href={`mailto:${artistData.contact.email}`}
                    className="flex items-center justify-center gap-2 text-accent font-medium transition-colors hover:text-accent-foreground text-sm"
                >
                    <Mail className="w-4 h-4" />
                    <span>{artistData.contact.email}</span>
                </a>
                <a
                    href={`tel:${artistData.contact.phone}`}
                    className="flex items-center justify-center gap-2 text-accent font-medium transition-colors hover:text-accent-foreground text-sm"
                >
                    <Phone className="w-4 h-4" />
                    <span>{artistData.contact.phone}</span>
                </a>
                </div>

                <div className="flex justify-center pt-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-transparent rounded-full border border-border/30">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span className="text-xs text-foreground font-medium">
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
