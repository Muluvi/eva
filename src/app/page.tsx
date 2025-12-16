
'use client';

import { useState } from 'react';
import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { ServicesSection } from '@/components/services-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { artistData } from '@/lib/data';
import { ParallaxSection } from '@/components/parallax-section';
import { SingleVideoSection } from '@/components/video-section';
import { BookOpenText } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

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
  const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState<string | null>(null);
  const videos = artistData.videos;

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <SingleVideoSection
          video={videos[0]}
          isPlaying={currentlyPlayingVideo === videos[0].id}
          onPlay={() => setCurrentlyPlayingVideo(videos[0].id)}
          isPriority={true}
        />
        <BiographySection />
        <SingleVideoSection
          video={videos[1]}
          isPlaying={currentlyPlayingVideo === videos[1].id}
          onPlay={() => setCurrentlyPlayingVideo(videos[1].id)}
          isPriority={false}
        />
        <ParallaxSection imageId="parallax-1" />
        <TestamentOfFaithSection />
        <SingleVideoSection
          video={videos[2]}
          isPlaying={currentlyPlayingVideo === videos[2].id}
          onPlay={() => setCurrentlyPlayingVideo(videos[2].id)}
          isPriority={false}
        />
        <DiscographySection />
        <SingleVideoSection
          video={videos[3]}
          isPlaying={currentlyPlayingVideo === videos[3].id}
          onPlay={() => setCurrentlyPlayingVideo(videos[3].id)}
          isPriority={false}
        />
        <ServicesSection />
        <div className="container mx-auto px-4 md:px-6">
          <Separator className="bg-border/50" />
        </div>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
