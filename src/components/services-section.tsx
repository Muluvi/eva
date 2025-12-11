
'use client';

import { motion } from 'framer-motion';
import { Mic2, MessageSquare, Music2 } from 'lucide-react';
import { artistData } from '@/lib/data';
import Link from 'next/link';

export function ServicesSection() {
  const icons = {
    Mic2,
    MessageSquare,
    Music2,
  };

  return (
    <section id="services" className="bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary">
            Ministry Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mt-2">
            Available for worship leading, speaking engagements, and special performances
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {artistData.services.map((service, idx) => {
            const Icon = icons[service.icon as keyof typeof icons];

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                whileHover={{ y: -10 }}
                className="group relative animate-float"
                style={{ animationDelay: `${idx * 250}ms`, animationDuration: '4s' }}
              >
                <div className="relative p-8 bg-gradient-to-br from-card to-card/50 rounded-3xl border border-border hover:border-primary/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden h-full">
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Icon */}
                  <div className="relative z-10 mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 space-y-4">
                    <h3 className="font-headline text-2xl font-bold text-foreground">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full opacity-0 group-hover:opacity-50 transition-opacity" />
                </div>

                {/* Glow Effect */}
                <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity -z-10" />
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-muted-foreground mb-6">
            Interested in booking Eva for your event?
          </p>
          <Link
            href="#contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl"
          >
            Get in Touch
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
