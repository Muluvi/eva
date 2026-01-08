
'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Mic2, HeartHandshake, Users, Church } from 'lucide-react';
import { artistData } from '@/lib/data';
import { PerformanceDetails } from './performance-details';

const ServiceItem = ({ service, index }: { service: typeof artistData.services[0]; index: number }) => {
  const icons = {
    Mic2,
    HeartHandshake,
    Users,
    Church,
  };
  const Icon = icons[service.icon as keyof typeof icons] || Mic2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className="flex flex-col items-center text-center p-4"
    >
      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center ring-1 ring-inset ring-border/50 mb-4">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <h3 className="font-headline text-xl md:text-2xl font-bold text-foreground mb-2">
        {service.title}
      </h3>
      <p className="text-base text-muted-foreground leading-relaxed max-w-xs">
        {service.description}
      </p>
    </motion.div>
  );
};


export function ServicesSection() {
  return (
    <section id="services" className="bg-background relative overflow-hidden py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Ministry Focus
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            Available for worship leading, speaking engagements, and special performances
          </p>
          <div className="w-24 h-1 bg-primary mx-auto mt-6" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 max-w-5xl mx-auto">
          {artistData.services.map((service, idx) => (
            <ServiceItem key={idx} service={service} index={idx} />
          ))}
        </div>
        
        <PerformanceDetails />
      </div>
    </section>
  );
}
