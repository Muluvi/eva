import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { SingleVideoSection } from '@/components/video-section';
import { ServicesSection } from '@/components/services-section';
import { ConnectSection } from '@/components/connect-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { FloatingBookingButton } from '@/components/floating-booking-button';
import { ParallaxImageSection } from '@/components/parallax-image-section';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <SingleVideoSection videoId="VjxyMDtmWgg" showHeadline={true} />
    </main>
  );
}
