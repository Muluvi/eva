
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
import { SingleVideoSection } from '@/components/single-video-section';
import { ImpactSection } from '@/components/impact-section';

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
          <SingleVideoSection
            video={artistData.videos[0]}
            isPlaying={currentlyPlayingVideo === artistData.videos[0].id}
            onPlay={() => handlePlay(currentlyPlayingVideo === artistData.videos[0].id ? null : artistData.videos[0].id)}
          />
        </ClientOnly>

        <BiographySection />

        <ParallaxSection imageId="eva-2" />

        <ClientOnly>
            <SingleVideoSection
                video={artistData.videos[2]}
                isPlaying={currentlyPlayingVideo === artistData.videos[2].id}
                onPlay={() => handlePlay(currentlyPlayingVideo === artistData.videos[2].id ? null : artistData.videos[2].id)}
            />
        </ClientOnly>
        
        <ClientOnly>
          <ImpactSection />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-3" />

        <ClientOnly>
            <SingleVideoSection
                video={artistData.videos[1]}
                isPlaying={currentlyPlayingVideo === artistData.videos[1].id}
                onPlay={() => handlePlay(currentlyPlayingVideo === artistData.videos[1].id ? null : artistData.videos[1].id)}
            />
        </ClientOnly>

        <ClientOnly>
          <SocialGridSection />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-4" />
        
        <ClientOnly>
            <SingleVideoSection
                video={artistData.videos[3]}
                isPlaying={currentlyPlayingVideo === artistData.videos[3].id
                }
                onPlay={() => handlePlay(currentlyPlayingVideo === artistData.videos[3].id ? null : artistData.videos[3].id)}
            />
        </ClientOnly>

        <ClientOnly>
            <ConnectSection />
        </ClientOnly>

        <ParallaxSection imageId="eva-5" />

        <ClientOnly>
            <SingleVideoSection
                video={artistData.videos[4]}
                isPlaying={currentlyPlayingVideo === artistData.videos[4].id}
                onPlay={() => handlePlay(currentlyPlayingVideo === artistData.videos[4].id ? null : artistData.videos[4].id)}
            />
        </ClientOnly>
        
        <ClientOnly>
            <FaithTestimonySection />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-6" />

        <ClientOnly>
          <DiscographySection />
        </ClientOnly>

        <ClientOnly>
            <MediaFeaturesSection />
        </ClientOnly>

        <ClientOnly>
          <ServicesSection />
        </ClientOnly>
        
        <ClientOnly>
          <ContactSection />
        </ClientOnly>
        
        <ClientOnly>
          <Footer />
        </ClientOnly>
      </main>
    </>
  );
}
