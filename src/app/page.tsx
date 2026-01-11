
'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { artistData } from '@/lib/data';
import { Header } from '@/components/header';
import { ClientOnly } from '@/components/client-only';
import { Skeleton } from '@/components/ui/skeleton';

// Skeleton loaders for each section
const SectionSkeleton = () => <Skeleton className="h-96 w-full" />;

// Dynamically import all sections
const HeroSection = dynamic(() => import('@/components/hero-section').then(mod => mod.HeroSection));
const SingleVideoSection = dynamic(() => import('@/components/single-video-section').then(mod => mod.SingleVideoSection), { loading: () => <SectionSkeleton /> });
const BiographySection = dynamic(() => import('@/components/biography-section').then(mod => mod.BiographySection), { loading: () => <SectionSkeleton /> });
const ParallaxSection = dynamic(() => import('@/components/parallax-section').then(mod => mod.ParallaxSection), { loading: () => <SectionSkeleton /> });
const ImpactSection = dynamic(() => import('@/components/impact-section').then(mod => mod.ImpactSection), { loading: () => <SectionSkeleton /> });
const SocialGridSection = dynamic(() => import('@/components/social-grid-section').then(mod => mod.SocialGridSection), { loading: () => <SectionSkeleton /> });
const ConnectSection = dynamic(() => import('@/components/connect-section').then(mod => mod.ConnectSection), { loading: () => <SectionSkeleton /> });
const FaithTestimonySection = dynamic(() => import('@/components/faith-testimony-section').then(mod => mod.FaithTestimonySection), { loading: () => <SectionSkeleton /> });
const DiscographySection = dynamic(() => import('@/components/discography-section').then(mod => mod.DiscographySection), { loading: () => <SectionSkeleton /> });
const MediaFeaturesSection = dynamic(() => import('@/components/media-features-section').then(mod => mod.MediaFeaturesSection), { loading: () => <SectionSkeleton /> });
const ServicesSection = dynamic(() => import('@/components/services-section').then(mod => mod.ServicesSection), { loading: () => <SectionSkeleton /> });
const ContactSection = dynamic(() => import('@/components/contact-section').then(mod => mod.ContactSection), { loading: () => <SectionSkeleton /> });
const Footer = dynamic(() => import('@/components/footer').then(mod => mod.Footer), { loading: () => <SectionSkeleton /> });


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
