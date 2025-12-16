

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
import { Separator } from '@/components/ui/separator';
import { ParallaxSection } from '@/components/parallax-section';
import { SingleVideoSection } from '@/components/video-section';
import { useState } from 'react';
import { BookOpenText, Disc3 } from 'lucide-react';

function TestamentOfFaithSection() {
    return (
        <section className="bg-background py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto text-center space-y-6"
                >
                    <h3 className="font-headline text-xl md:text-2xl font-bold text-foreground flex items-center justify-center gap-3">
                        <BookOpenText className="w-6 h-6 text-primary" />
                        A Testament of Faith
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{artistData.biography.music}</p>
                    <p className="text-muted-foreground leading-relaxed text-sm md:text-base">{artistData.biography.testimony}</p>
                </motion.div>
            </div>
        </section>
    );
}

function SectionSeparator() {
    return (
        <div className="bg-background py-4 md:py-8">
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-center gap-4">
                <Separator className="bg-border/50 flex-1" />
                <Disc3 className="w-5 h-5 text-accent animate-spin [animation-duration:5s]" />
                <Separator className="bg-border/50 flex-1" />
            </div>
        </div>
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
        <SectionSeparator />
        <BiographySection />
        <SectionSeparator />
        <ParallaxSection imageId="parallax-1" />
        <SectionSeparator />
        <SingleVideoSection
          videoId="wmtenin689Y"
          currentlyPlayingVideo={currentlyPlayingVideo}
          setCurrentlyPlayingVideo={setCurrentlyPlayingVideo}
        />
        <SectionSeparator />
        <TestamentOfFaithSection />
        <SectionSeparator />
        <SingleVideoSection
          videoId="fFGvWgeHDzk"
          currentlyPlayingVideo={currentlyPlayingVideo}
          setCurrentlyPlayingVideo={setCurrentlyPlayingVideo}
        />
        <SectionSeparator />
        <DiscographySection />
        <SectionSeparator />
        <SingleVideoSection
          videoId="gcBIZUwD1lI"
          currentlyPlayingVideo={currentlyPlayingVideo}
          setCurrentlyPlayingVideo={setCurrentlyPlayingVideo}
        />
        <SectionSeparator />
        <ServicesSection />
        <SectionSeparator />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
