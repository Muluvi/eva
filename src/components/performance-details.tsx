
"use client";

import { motion } from 'framer-motion';
import { Languages, Music4, Target, Globe } from 'lucide-react';
import { artistData } from '@/lib/data';

const DetailItem = ({ icon: Icon, title, value }: { icon: React.ElementType, title: string, value: string }) => (
    <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
            <Icon className="w-6 h-6 text-primary/80" />
        </div>
        <div>
            <h4 className="font-semibold text-foreground">{title}</h4>
            <p className="text-muted-foreground">{value}</p>
        </div>
    </div>
);

export function PerformanceDetails() {
  const { performanceDetails } = artistData;

  if (!performanceDetails) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="max-w-4xl mx-auto mt-16 p-8 bg-primary/5 border border-border/50 rounded-2xl"
    >
      <h3 className="font-headline text-2xl font-bold text-foreground mb-6 text-center">
        Performance Details
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        <DetailItem icon={Languages} title="Languages" value={performanceDetails.languages} />
        <DetailItem icon={Music4} title="Performance Formats" value={performanceDetails.formats} />
        <DetailItem icon={Target} title="Target Venues" value={performanceDetails.venues} />
        <DetailItem icon={Globe} title="Geographic Reach" value={performanceDetails.reach} />
      </div>
    </motion.div>
  );
}
