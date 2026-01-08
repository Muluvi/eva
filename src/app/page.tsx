
'use client';

import { useState } from 'react';
import { HeroSection } from '@/components/hero-section';
import { ServicesSection } from '@/components/services-section';
import { Header } from '@/components/header';
import { artistData } from '@/lib/data';
import { FaithTestimonySection } from '@/components/faith-testimony-section';
import { ContactSection } from '@/components/contact-section';
import { ClientOnly } from '@/components/client-only';
import { Footer } from '@/components/footer';
import { SocialGridSection } from '@/components/social-grid-section';
import { DiscographySection } from '@/components/discography-section';
import { BiographySection } from '@/components/biography-section';
import { ConnectSection } from '@/components/connect-section';
import { MediaFeaturesSection } from '@/components/media-features-section';
import { ParallaxSection } from '@/components/parallax-section';
import { VideoCarouselSection } from '@/components/video-carousel-section';

export default function Home() {
  const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState<string | null>(null);

  const handlePlay = (videoId: string | null) => {
    setCurrentlyPlayingVideo(videoId);
  };

  return (
    <>
      <main>
        <ClientOnly>
          <Header />
        </ClientOnly>
        
        <HeroSection />

        <BiographySection />
        
        <ParallaxSection imageId="eva-2" />

        <ClientOnly>
          <VideoCarouselSection
            videos={artistData.videos}
            currentlyPlayingId={currentlyPlayingVideo}
            onPlayVideo={handlePlay}
          />
        </ClientOnly>

        <ParallaxSection imageId="eva-3" />

        <ClientOnly>
            <SocialGridSection />
        </ClientOnly>

        <ParallaxSection imageId="eva-4" />

        <ClientOnly>
            <DiscographySection />
        </ClientOnly>

        <ParallaxSection imageId="eva-5" />

        <ClientOnly>
          <MediaFeaturesSection />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-6" />
        
        <ClientOnly>
          <ContactSection />
        </ClientOnly>

        <ParallaxSection imageId="eva-7" />

        <ClientOnly>
            <ConnectSection />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-8" />
        
        <FaithTestimonySection />
        
        <ClientOnly>
          <ServicesSection />
        </ClientOnly>
        
        <ClientOnly>
          <Footer />
        </ClientOnly>
      </main>
    </>
  );
}
