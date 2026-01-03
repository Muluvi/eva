
'use client';

import { useState } from 'react';
import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { ServicesSection } from '@/components/services-section';
import { Header } from '@/components/header';
import { artistData } from '@/lib/data';
import { ParallaxSection } from '@/components/parallax-section';
import { SingleVideoSection } from '@/components/video-section';
import { FaithTestimonySection } from '@/components/faith-testimony-section';
import { ContactSection } from '@/components/contact-section';
import { ClientOnly } from '@/components/client-only';
import { Footer } from '@/components/footer';

export default function Home() {
  const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState<string | null>(null);
  const videos = artistData.videos;

  return (
    <>
      <Header />
      <main>
        <HeroSection />

        <div id="videos">
            <SingleVideoSection
                video={videos[0]}
                isPlaying={currentlyPlayingVideo === videos[0].id}
                onPlay={() => setCurrentlyPlayingVideo(videos[0].id)}
                isPriority={true}
            />
        </div>
        
        <ParallaxSection imageId="parallax-1" />

        <BiographySection />

        <ParallaxSection imageId="bio-pic" />

        <FaithTestimonySection />
        
        <ParallaxSection imageId="parallax-2" />

        <SingleVideoSection
          video={videos[2]}
          isPlaying={currentlyPlayingVideo === videos[2].id}
          onPlay={() => setCurrentlyPlayingVideo(videos[2].id)}
          isPriority={false}
        />
        
        <ParallaxSection imageId="parallax-3" />

        <SingleVideoSection
          video={videos[1]}
          isPlaying={currentlyPlayingVideo === videos[1].id}
          onPlay={() => setCurrentlyPlayingVideo(videos[1].id)}
          isPriority={false}
        />

        <ClientOnly>
          <DiscographySection />
        </ClientOnly>

        <ParallaxSection imageId="contact-bg" />
        
        <ServicesSection />
        
        <ClientOnly>
          <ContactSection />
        </ClientOnly>
      </main>
      <Footer />
    </>
  );
}
