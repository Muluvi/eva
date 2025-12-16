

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
import { GallerySection } from '@/components/gallery-section';

function TestamentOfFaithSection() {
    return (
        <section className="bg-background py-24">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl mx-auto text-center space-y-6"
                >
                    <h3 className="font-headline text-2xl font-bold text-foreground">A Testament of Faith</h3>
                    <p className="text-muted-foreground leading-relaxed">{artistData.biography.music}</p>
                    <p className="text-muted-foreground leading-relaxed">{artistData.biography.testimony}</p>
                </motion.div>
            </div>
        </section>
    );
}

function SectionSeparator() {
    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <Separator className="bg-border/50" />
            </div>
        </div>
    );
}


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SingleVideoSection videoId="VjxyMDtmWgg" />
        <SectionSeparator />
        <BiographySection />
        <SectionSeparator />
        <ParallaxSection imageId="parallax-2" />
        <SectionSeparator />
        <SingleVideoSection videoId="wmtenin689Y" />
        <SectionSeparator />
        <TestamentOfFaithSection />
        <SectionSeparator />
        <SingleVideoSection videoId="fFGvWgeHDzk" />
        <SectionSeparator />
        <DiscographySection />
        <SectionSeparator />
        <GallerySection />
        <SectionSeparator />
        <SingleVideoSection videoId="gcBIZUwD1lI" />
        <SectionSeparator />
        <ServicesSection />
        <SectionSeparator />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
