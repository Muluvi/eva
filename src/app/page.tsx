
'use client';

import { useState } from 'react';
import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { ServicesSection } from '@/components/services-section';
import { Header } from '@/components/header';
import { artistData } from '@/lib/data';
import { SingleVideoSection } from '@/components/video-section';
import { FaithTestimonySection } from '@/components/faith-testimony-section';
import { ContactSection } from '@/components/contact-section';
import { ClientOnly } from '@/components/client-only';
import { Footer } from '@/components/footer';
import { ParallaxSection } from '@/components/parallax-section';

export default function Home() {
  const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState<string | null>(null);
  const videos = artistData.videos;

  return (
    <>
      <Header />
      <main>
        <HeroSection />

        <ParallaxSection imageId="parallax-1" />

        <div id="videos">
            <SingleVideoSection
                video={videos[0]}
                isPlaying={currentlyPlayingVideo === videos[0].id}
                onPlay={() => setCurrentlyPlayingVideo(videos[0].id)}
            />
        </div>
        
        <ParallaxSection imageId="parallax-2" />

        <BiographySection />
        
        <ParallaxSection imageId="parallax-3" />

        <ClientOnly>
          <DiscographySection />
        </ClientOnly>
        
        <ParallaxSection imageId="parallax-4" />

        <FaithTestimonySection />
        
        <ParallaxSection imageId="parallax-5" />
        
        <SingleVideoSection
          video={videos[2]}
          isPlaying={currentlyPlayingVideo === videos[2].id}
          onPlay={() => setCurrentlyPlayingVideo(videos[2].id)}
        />
        
        <ParallaxSection imageId="parallax-6" />
        
        <SingleVideoSection
          video={videos[1]}
          isPlaying={currentlyPlayingVideo === videos[1].id}
          onPlay={() => setCurrentlyPlayingVideo(videos[1].id)}
        />

        <ParallaxSection imageId="parallax-7" />
        
        <ServicesSection />
        
        <ClientOnly>
          <ContactSection />
        </ClientOnly>
      </main>
      <ClientOnly>
        <Footer />
      </ClientOnly>
    </>
  );
}
