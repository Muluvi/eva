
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

        <ClientOnly>
          <VideoCarouselSection
            videos={artistData.videos}
            currentlyPlayingId={currentlyPlayingVideo}
            onPlayVideo={handlePlay}
          />
        </ClientOnly>

        <BiographySection />
        
        <ParallaxSection imageId="eva-2" />

        <ClientOnly>
            <ConnectSection />
        </ClientOnly>

        <ParallaxSection imageId="eva-3" />

        <ClientOnly>
          <VideoCarouselSection
            videos={[...artistData.videos].reverse()} // Show videos in a different order
            currentlyPlayingId={currentlyPlayingVideo}
            onPlayVideo={handlePlay}
          />
        </ClientOnly>

        <ParallaxSection imageId="eva-4" />

        <ClientOnly>
            <SocialGridSection />
        </ClientOnly>

        <ParallaxSection imageId="eva-5" />
        
        <ClientOnly>
          <VideoCarouselSection
            videos={[artistData.videos[2], artistData.videos[3], artistData.videos[0], artistData.videos[1], artistData.videos[4]]} // Different order again
            currentlyPlayingId={currentlyPlayingVideo}
            onPlayVideo={handlePlay}
          />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-6" />

        <ClientOnly>
          <MediaFeaturesSection />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-7" />

        <ClientOnly>
          <VideoCarouselSection
            videos={[artistData.videos[4], ...artistData.videos.slice(0,4)]} // And again
            currentlyPlayingId={currentlyPlayingVideo}
            onPlayVideo={handlePlay}
          />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-8" />
        
        <ClientOnly>
          <ContactSection />
        </ClientOnly>

        {/* Other sections at the end */}
        <ClientOnly>
            <DiscographySection />
        </ClientOnly>
        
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
