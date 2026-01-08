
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
import { SingleVideoSection } from '@/components/video-section';
import { ConnectSection } from '@/components/connect-section';
import { MediaFeaturesSection } from '@/components/media-features-section';

export default function Home() {
  const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState<string | null>(null);

  const handlePlay = (videoId: string) => {
    setCurrentlyPlayingVideo(currentlyPlayingVideo === videoId ? null : videoId);
  };

  return (
    <>
      <main>
        <ClientOnly>
          <Header />
        </ClientOnly>
        
        <HeroSection />

        <SingleVideoSection 
            video={artistData.videos[0]} 
            isPlaying={currentlyPlayingVideo === artistData.videos[0].id}
            onPlay={() => handlePlay(artistData.videos[0].id)}
        />
        
        <BiographySection />
        
        <ClientOnly>
            <SocialGridSection />
        </ClientOnly>

        <SingleVideoSection 
            video={artistData.videos[1]} 
            isPlaying={currentlyPlayingVideo === artistData.videos[1].id}
            onPlay={() => handlePlay(artistData.videos[1].id)}
        />

        <ClientOnly>
            <DiscographySection />
        </ClientOnly>

        <SingleVideoSection 
            video={artistData.videos[2]} 
            isPlaying={currentlyPlayingVideo === artistData.videos[2].id}
            onPlay={() => handlePlay(artistData.videos[2].id)}
        />

        <ClientOnly>
          <MediaFeaturesSection />
        </ClientOnly>
        
        <SingleVideoSection 
            video={artistData.videos[3]} 
            isPlaying={currentlyPlayingVideo === artistData.videos[3].id}
            onPlay={() => handlePlay(artistData.videos[3].id)}
        />
        
        <ClientOnly>
          <ContactSection />
        </ClientOnly>

        <ClientOnly>
            <ConnectSection />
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
