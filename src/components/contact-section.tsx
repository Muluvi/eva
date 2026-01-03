
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { useRef } from 'react';

export function ContactSection() {
  const contactImage = getPlaceholderImage('contact-bg');
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={containerRef} id="contact" className="relative w-full h-[70vh] md:h-[80vh] bg-background overflow-hidden">
      {contactImage && (
        <motion.div
          className="absolute inset-0"
          style={{ y }}
        >
          <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            data-ai-hint={contactImage.imageHint}
            fill
            className="object-cover object-top"
            quality={90}
            sizes="100vw"
          />
        </motion.div>
      )}
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-end justify-center">
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="pb-12 md:pb-16 text-center text-white"
        >
            <div className="relative z-10 space-y-1 max-w-sm mx-auto">
                <h3 className="font-semibold text-sm text-white/90">
                    Contact & Management
                </h3>

                <div className="space-y-0">
                <a
                    href={`mailto:${artistData.contact.email}`}
                    className="flex items-center justify-center gap-2 text-white/70 font-medium transition-colors hover:text-white text-xs"
                >
                    <Mail className="w-3 h-3" />
                    <span>{artistData.contact.email}</span>
                </a>
                <a
                    href={`tel:${artistData.contact.phone}`}
                    className="flex items-center justify-center gap-2 text-white/70 font-medium transition-colors hover:text-white text-xs"
                >
                    <Phone className="w-3 h-3" />
                    <span>{artistData.contact.phone}</span>
                </a>
                </div>

                <div className="flex justify-center pt-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                    <MapPin className="w-3 h-3 text-white/70" />
                    <span className="text-xs text-white font-medium">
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
