'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Music, X, Mail, Send, Phone } from 'lucide-react';
import { useState } from 'react';
import { artistData } from '@/lib/data';

export function FloatingBookingButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-primary text-primary-foreground rounded-full shadow-2xl hover:shadow-primary/50 z-40 flex items-center justify-center group overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-accent to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity" />
        <Music className="w-8 h-8 relative z-10 animate-float" />
        
        {/* Pulse Ring */}
        <span className="absolute inset-0 rounded-full animate-ping bg-primary opacity-75" />
      </motion.button>

      {/* Bottom Sheet */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Sheet Content */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-background rounded-t-3xl shadow-2xl z-50 max-h-[85vh] overflow-y-auto"
            >
              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground">
                      Book Eva Nyangasi
                    </h3>
                    <p className="text-muted-foreground mt-1">
                      Choose how you'd like to connect
                    </p>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-10 h-10 bg-muted rounded-full flex items-center justify-center hover:bg-muted/80 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Contact Options */}
                <div className="space-y-4">
                  {/* Booking */}
                  <motion.a
                    href={`mailto:${artistData.contact.booking}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    onClick={() => setIsOpen(false)}
                    className="group flex items-center gap-4 p-6 bg-gradient-to-r from-primary/10 to-transparent rounded-2xl border border-primary/20 hover:border-primary/50 transition-all"
                  >
                    <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all">
                      <Mail className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground mb-1">
                        Booking Inquiries
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Events, conferences, and services
                      </p>
                      <p className="text-sm text-primary font-medium break-all">
                        {artistData.contact.booking}
                      </p>
                    </div>
                  </motion.a>

                  {/* Press */}
                  <motion.a
                    href={`mailto:${artistData.contact.press}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    onClick={() => setIsOpen(false)}
                    className="group flex items-center gap-4 p-6 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all"
                  >
                    <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                      <Send className="w-7 h-7 text-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground mb-1">
                        Press & Media
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Interviews and press materials
                      </p>
                      <p className="text-sm text-muted-foreground font-medium break-all">
                        {artistData.contact.press}
                      </p>
                    </div>
                  </motion.a>

                  {/* General */}
                  <motion.a
                    href={`mailto:${artistData.contact.email}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    onClick={() => setIsOpen(false)}
                    className="group flex items-center gap-4 p-6 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all"
                  >
                    <div className="w-14 h-14 bg-muted rounded-xl flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                      <Phone className="w-7 h-7 text-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground mb-1">
                        General Inquiries
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Questions and collaborations
                      </p>
                      <p className="text-sm text-muted-foreground font-medium break-all">
                        {artistData.contact.email}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {artistData.contact.phone}
                      </p>
                    </div>
                  </motion.a>
                </div>

                {/* Additional Info */}
                <div className="mt-8 p-4 bg-muted/50 rounded-xl">
                  <p className="text-sm text-muted-foreground text-center">
                    Response time: Within 24-48 hours
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
