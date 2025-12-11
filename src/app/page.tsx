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
      <BiographySection />
      <SingleVideoSection videoId="VjxyMDtmWgg" showHeadline={true} />
      <DiscographySection />
      <SingleVideoSection videoId="wmtenin689Y" />
      <ParallaxImageSection imageId="parallax-1" />
      <ServicesSection />
      <SingleVideoSection videoId="fFGvWgeHDzk" />
      <ParallaxImageSection imageId="parallax-2" />
      <SingleVideoSection videoId="gcBIZUwD1lI" />
      <ConnectSection />
      <ContactSection />
      <Footer />
      <FloatingBookingButton />
    </main>
  );
}
