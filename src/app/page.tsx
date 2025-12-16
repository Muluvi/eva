

import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { ServicesSection } from '@/components/services-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { artistData } from '@/lib/data';
import { ParallaxSection } from '@/components/parallax-section';
import { VideoSectionManager } from '@/components/video-section-manager';
import { BookOpenText } from 'lucide-react';

function TestamentOfFaithSection() {
    return (
        <section className="bg-background py-16 md:py-24">
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div 
                    className="max-w-3xl mx-auto text-center space-y-4 md:space-y-6"
                >
                    <h3 className="font-headline text-3xl md:text-4xl font-bold text-foreground flex items-center justify-center gap-3">
                        <BookOpenText className="w-8 h-8 text-primary" />
                        A Testament of Faith
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg">{artistData.biography.music}</p>
                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg">{artistData.biography.testimony}</p>
                </div>
            </div>
        </section>
    );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <VideoSectionManager videos={artistData.videos} />
        <BiographySection />
        <ParallaxSection imageId="parallax-1" />
        <TestamentOfFaithSection />
        <DiscographySection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
