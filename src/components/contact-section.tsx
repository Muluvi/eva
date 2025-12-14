
'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Send, MapPin } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export function ContactSection() {
    const contactImage = getPlaceholderImage('contact-bg');

  return (
    <section id="contact" className="relative overflow-hidden bg-background">
      {/* Background Image */}
      {contactImage && (
        <div className="absolute inset-0">
            <Image
            src={contactImage.imageUrl}
            alt={contactImage.description}
            data-ai-hint={contactImage.imageHint}
            fill
            className="object-cover"
            quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-transparent to-accent/30 opacity-50" />
        </div>
      )}

      <div className="container mx-auto px-4 md:px-6 relative z-10 py-12 md:py-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
            Let's connect for bookings, press inquiries, or general questions
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </motion.div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto mb-12">
          {/* Booking */}
          <motion.a
            href={`mailto:${artistData.contact.booking}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative p-8 bg-card/80 backdrop-blur-md rounded-3xl border border-border/50 hover:border-accent/50 transition-all shadow-xl hover:shadow-2xl hover:shadow-accent/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10 space-y-4">
              <div className="w-16 h-16 bg-accent/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:bg-accent/30 group-hover:scale-110 transition-all">
                <Mail className="w-8 h-8 text-accent" />
              </div>
              
              <div>
                <h3 className="font-bold text-xl text-foreground mb-2">
                  Booking Inquiries
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Book Eva for your event, conference, or service
                </p>
                <p className="text-accent font-medium break-all">
                  {artistData.contact.booking}
                </p>
              </div>
            </div>
          </motion.a>

          {/* Press */}
          <motion.a
            href={`mailto:${artistData.contact.press}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative p-8 bg-card/80 backdrop-blur-md rounded-3xl border border-border/50 hover:border-accent/50 transition-all shadow-xl hover:shadow-2xl hover:shadow-accent/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10 space-y-4">
              <div className="w-16 h-16 bg-accent/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:bg-accent/30 group-hover:scale-110 transition-all">
                <Send className="w-8 h-8 text-accent" />
              </div>
              
              <div>
                <h3 className="font-bold text-xl text-foreground mb-2">
                  Press & Media
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Media inquiries, interviews, and press materials
                </p>
                <p className="text-accent font-medium break-all">
                  {artistData.contact.press}
                </p>
              </div>
            </div>
          </motion.a>

          {/* General */}
          <motion.a
            href={`tel:${artistData.contact.phone}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative p-8 bg-card/80 backdrop-blur-md rounded-3xl border border-border/50 hover:border-accent/50 transition-all shadow-xl hover:shadow-2xl hover:shadow-accent/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10 space-y-4">
              <div className="w-16 h-16 bg-accent/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:bg-accent/30 group-hover:scale-110 transition-all">
                <Phone className="w-8 h-8 text-accent" />
              </div>
              
              <div>
                <h3 className="font-bold text-xl text-foreground mb-2">
                  General Inquiries
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Questions, collaborations, and general messages
                </p>
                <p className="text-accent font-medium break-all">
                  {artistData.contact.email}
                </p>
                <p className="text-muted-foreground text-sm mt-2">
                  {artistData.contact.phone}
                </p>
              </div>
            </div>
          </motion.a>
        </div>
        
        {/* Location Info */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center"
        >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-card/80 backdrop-blur-md rounded-full border border-border/50">
                <MapPin className="w-5 h-5 text-accent" />
                <span className="text-foreground font-medium">Based in Nairobi, Kenya</span>
            </div>
        </motion.div>
      </div>
    </section>
  );
}
