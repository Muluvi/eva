

'use client';

import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { ServicesSection } from '@/components/services-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { motion } from 'framer-motion';
import { artistData } from '@/lib/data';
import { ParallaxSection } from '@/components/parallax-section';
import { SingleVideoSection } from '@/components/video-section';
import { useState } from 'react';
import { BookOpenText } from 'lucide-react';

function TestamentOfFaithSection() {
    return (
        <section className="bg-background py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto text-center space-y-4 md:space-y-6"
                >
                    <h3 className="font-headline text-2xl md:text-3xl font-bold text-foreground flex items-center justify-center gap-3">
                        <BookOpenText className="w-6 h-6 text-primary" />
                        A Testament of Faith
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg">{artistData.biography.music}</p>
                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg">{artistData.biography.testimony}</p>
                </motion.div>
            </div>
        </section>
    );
}

export default function Home() {
  const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState<string | null>(null);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SingleVideoSection
          videoId="VjxyMDtmWgg"
          currentlyPlayingVideo={currentlyPlayingVideo}
          setCurrentlyPlayingVideo={setCurrentlyPlayingVideo}
        />
        <BiographySection />
        <ParallaxSection imageId="parallax-1" />
        <SingleVideoSection
          videoId="wmtenin689Y"
          currentlyPlayingVideo={currentlyPlayingVideo}
          setCurrentlyPlayingVideo={setCurrentlyPlayingVideo}
        />
        <TestamentOfFaithSection />
        <SingleVideoSection
          videoId="fFGvWgeHDzk"
          currentlyPlayingVideo={currentlyPlayingVideo}
          setCurrentlyPlayingVideo={setCurrentlyPlayingVideo}
        />
        <DiscographySection />
        <SingleVideoSection
          videoId="gcBIZUwD1lI"
          currentlyPlayingVideo={currentlyPlayingVideo}
          setCurrentlyPlayingVideo={setCurrentlyPlayingVideo}
        />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
