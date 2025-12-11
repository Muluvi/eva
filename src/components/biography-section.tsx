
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
    <section id="biography" className="py-20 md:py-32 bg-secondary/30 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-4">
            About Eva
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-20">
          {/* Left Column - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            {/* Short Bio */}
            <motion.div variants={itemVariants}>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                {artistData.biography.short}
              </p>
            </motion.div>

            {/* The Journey */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
                <Music className="w-8 h-8 text-primary" />
                The Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {artistData.biography.journey}
              </p>
            </motion.div>

            {/* The Music */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
                <Award className="w-8 h-8 text-primary" />
                The Music
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {artistData.biography.music}
              </p>
            </motion.div>

            {/* Quote */}
            <motion.div
              variants={itemVariants}
              className="relative p-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl border border-primary/20"
            >
              <Quote className="absolute top-4 left-4 w-12 h-12 text-primary/30" />
              <p className="text-lg md:text-xl font-medium text-foreground italic pl-8 leading-relaxed">
                "{artistData.biography.quote}"
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column - Image & Visual Elements */}
          {profileImage && (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
            >
                {/* Main Profile Image */}
                <div className="relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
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

                {/* Floating Decorative Elements */}
                <motion.div
                className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                />
            </motion.div>
          )}
        </div>

        {/* The Testimony */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="space-y-6 mb-20"
        >
          <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground flex items-center gap-3">
            <Heart className="w-8 h-8 text-primary" />
            The Testimony
          </h3>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl">
            {artistData.biography.testimony}
          </p>
        </motion.div>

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
                className="group relative p-6 bg-card rounded-2xl border border-border hover:border-primary/50 transition-all shadow-lg hover:shadow-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity" />
                <div className="relative z-10 space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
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
