
"use client";

import { motion } from 'framer-motion';
import { Quote, GraduationCap, Music, Award, Heart } from 'lucide-react';
import { artistData } from '@/lib/data';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function BiographySection() {
  const profileImage = getPlaceholderImage(artistData.images.profileId);
  return (
    <section id="biography" className="relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 py-12 md:py-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
            About Eva
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center mb-12">
          {/* Left Column - Image */}
          {profileImage && (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative lg:col-span-2"
            >
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-primary/20 border-4 border-card/80">
                <Image
                    src={profileImage.imageUrl}
                    alt={profileImage.description}
                    data-ai-hint={profileImage.imageHint}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
            </motion.div>
          )}

          {/* Right Column - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-6 lg:col-span-3"
          >
            <motion.div variants={itemVariants}>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                {artistData.biography.short}
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="font-headline text-2xl font-bold text-foreground flex items-center gap-3">
                <Music className="w-7 h-7 text-primary" />
                The Journey
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {artistData.biography.journey}
              </p>
            </motion.div>
            
            <motion.div
              variants={itemVariants}
              className="relative p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20"
            >
              <Quote className="absolute top-3 left-3 w-8 h-8 text-primary/30" />
              <p className="text-md font-medium text-foreground italic pl-6 leading-relaxed">
                "{artistData.biography.quote}"
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Achievements Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {artistData.achievements.map((achievement, idx) => {
            const Icon = {
                GraduationCap,
                Music,
                Award,
                Heart
            }[achievement.icon as 'GraduationCap' | 'Music' | 'Award' | 'Heart'] || Heart;

            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative p-6 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-primary/10"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />
                <div className="relative z-10 space-y-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="w-7 h-7 text-primary group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
