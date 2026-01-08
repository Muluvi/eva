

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
import { ParallaxSection } from '@/components/parallax-section';
import { SocialGridSection } from '@/components/social-grid-section';
import { DiscographySection } from '@/components/discography-section';
import { BiographySection } from '@/components/biography-section';
import { VideoCarouselSection } from '@/components/video-carousel-section';
import { GallerySection } from '@/components/gallery-section';

export default function Home() {
  const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState<string | null>(null);

  return (
    <>
      <main>
        <ClientOnly>
          <Header />
        </ClientOnly>
        
        <HeroSection />

        <div id="videos">
          <VideoCarouselSection
            videos={artistData.videos}
            currentlyPlayingId={currentlyPlayingVideo}
            onPlayVideo={setCurrentlyPlayingVideo}
          />
        </div>
        
        <ParallaxSection imageId="eva-4" />

        <BiographySection />
        
        <GallerySection />
        
        <ClientOnly>
          <DiscographySection />
        </ClientOnly>

        <FaithTestimonySection />
        
        <ParallaxSection imageId="eva-5" />
        
        <ClientOnly>
          <SocialGridSection />
          <ServicesSection />
          <ContactSection />
          <Footer />
        </ClientOnly>
      </main>
    </>
  );
}
