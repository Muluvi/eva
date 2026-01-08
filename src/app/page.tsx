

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
import { SingleVideoSection } from '@/components/video-section';
import { GallerySection } from '@/components/gallery-section';
import { ConnectSection } from '@/components/connect-section';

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
        
        <ParallaxSection imageId="eva-3" />

        <ClientOnly>
            <SocialGridSection />
        </ClientOnly>

        <ParallaxSection imageId="eva-4" />
        
        <ClientOnly>
            <ConnectSection />
        </ClientOnly>

        <ParallaxSection imageId="eva-5" />
        
        <SingleVideoSection 
            video={artistData.videos[1]} 
            isPlaying={currentlyPlayingVideo === artistData.videos[1].id}
            onPlay={() => handlePlay(artistData.videos[1].id)}
        />
        
        <ClientOnly>
            <DiscographySection />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-6" />

        <SingleVideoSection 
            video={artistData.videos[2]} 
            isPlaying={currentlyPlayingVideo === artistData.videos[2].id}
            onPlay={() => handlePlay(artistData.videos[2].id)}
        />
        
        <ParallaxSection imageId="hero-1" />

        {/* Placeholder for Media Features */}
        <section className="py-20 text-center">
            <h2 className="text-3xl font-bold text-primary">Media Features</h2>
            <p className="text-muted-foreground mt-4">Coming soon...</p>
        </section>

        <ParallaxSection imageId="hero-2" />

        <SingleVideoSection 
            video={artistData.videos[3]} 
            isPlaying={currentlyPlayingVideo === artistData.videos[3].id}
            onPlay={() => handlePlay(artistData.videos[3].id)}
        />
        
        <ParallaxSection imageId="hero-3" />

        <ClientOnly>
          <ContactSection />
        </ClientOnly>

        <ParallaxSection imageId="eva-1" />

        <div id="videos">
          <GallerySection />
        </div>
        
        <ParallaxSection imageId="eva-2" />
        
        <FaithTestimonySection />
        
        <ParallaxSection imageId="eva-3" />
        
        <ClientOnly>
          <ServicesSection />
        </ClientOnly>
        
        <ParallaxSection imageId="eva-4" />

        <ClientOnly>
          <Footer />
        </ClientOnly>
      </main>
    </>
  );
}
