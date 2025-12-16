
'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export function ContactSection() {
    const contactImage = getPlaceholderImage('contact-bg');

  return (
    <section id="contact" className="relative overflow-hidden bg-background pt-16 md:pt-24">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-10 md:mb-12"
        >
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Get In Touch
          </h2>
          <p className="text-base md:text-lg text-foreground/80 max-w-2xl mx-auto">
            Let's connect for bookings, press inquiries, or general questions
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </motion.div>
      </div>

      {/* Image and Content Container */}
      {contactImage && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative aspect-video w-full overflow-hidden shadow-2xl shadow-primary/10 border-y border-border/30"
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
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          
          {/* Contact Content Overlay */}
          <div className="absolute inset-0 flex flex-col justify-end">
            <div className="container mx-auto px-4 md:px-6">
              <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="space-y-8 pb-12 md:pb-16"
              >
                  {/* Contact Card */}
                  <motion.div
                      className="group relative p-6 md:p-8 max-w-2xl mx-auto bg-card/80 backdrop-blur-md rounded-3xl border border-border/50 hover:border-accent/50 transition-all shadow-xl hover:shadow-2xl hover:shadow-accent/20"
                  >
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="relative z-10 space-y-4 md:space-y-6 text-center">
                          <h3 className="font-bold text-xl md:text-2xl text-foreground">
                            Contact & Management
                          </h3>
                          
                          <div className="space-y-3 md:space-y-4">
                              <a href={`mailto:${artistData.contact.email}`} className="flex items-center justify-center gap-3 text-accent font-medium transition-colors hover:text-accent-foreground text-base md:text-lg">
                                  <Mail className="w-5 h-5" />
                                  <span>{artistData.contact.email}</span>
                              </a>
                              <a href={`tel:${artistData.contact.phone}`} className="flex items-center justify-center gap-3 text-accent font-medium transition-colors hover:text-accent-foreground text-base md:text-lg">
                                  <Phone className="w-5 h-5" />
                                  <span>{artistData.contact.phone}</span>
                              </a>
                          </div>
                      </div>
                  </motion.div>
                  
                  {/* Location Info */}
                  <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.8 }}
                      transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                      className="text-center"
                  >
                      <div className="inline-flex items-center gap-3 px-4 py-2 md:px-6 md:py-3 bg-card/80 backdrop-blur-md rounded-full border border-border/50">
                          <MapPin className="w-4 h-4 md:w-5 md:h-5 text-accent" />
                          <span className="text-sm md:text-base text-foreground font-medium">Based in {artistData.contact.location}</span>
                      </div>
                  </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
