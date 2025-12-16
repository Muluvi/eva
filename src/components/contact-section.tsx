'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export function ContactSection() {
  const contactImage = getPlaceholderImage('contact-bg');

  return (
    <section id="contact" className="relative w-full">
      {/* Full-width image */}
      {contactImage && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="relative w-full h-[60vh] md:h-[80vh]"
        >
          <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            data-ai-hint={contactImage.imageHint}
            fill
            className="w-full h-full object-cover"
            quality={90}
            sizes="100vw"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </motion.div>
      )}

      {/* Centered Content Container Over Image */}
      <div className="absolute inset-0 flex items-end justify-center">
        <div className="container mx-auto px-4 md:px-6">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                className="py-12 md:py-16"
            >
                <div className="relative z-10 space-y-2 text-center max-w-sm mx-auto">
                    <h3 className="font-bold text-md text-white/90">
                        Contact & Management
                    </h3>

                    <div className="space-y-1">
                    <a
                        href={`mailto:${artistData.contact.email}`}
                        className="flex items-center justify-center gap-2 text-white/70 font-medium transition-colors hover:text-white text-sm"
                    >
                        <Mail className="w-4 h-4" />
                        <span>{artistData.contact.email}</span>
                    </a>
                    <a
                        href={`tel:${artistData.contact.phone}`}
                        className="flex items-center justify-center gap-2 text-white/70 font-medium transition-colors hover:text-white text-sm"
                    >
                        <Phone className="w-4 h-4" />
                        <span>{artistData.contact.phone}</span>
                    </a>
                    </div>

                    <div className="flex justify-center pt-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                        <MapPin className="w-4 h-4 text-white/70" />
                        <span className="text-xs text-white font-medium">
                        Based in {artistData.contact.location}
                        </span>
                    </div>
                    </div>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
