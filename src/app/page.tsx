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
import { Header } from '@/components/header';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <SingleVideoSection videoId="VjxyMDtmWgg" />
      <BiographySection />
      <DiscographySection />
      <ParallaxImageSection imageId="parallax-1" />
      <SingleVideoSection videoId="wmtenin689Y" />
      <ServicesSection />
      <ParallaxImageSection imageId="parallax-2" />
      <SingleVideoSection videoId="fFGvWgeHDzk" />
      <ConnectSection />
      <SingleVideoSection videoId="gcBIZUwD1lI" />
      <ContactSection />
      <Footer />
      <FloatingBookingButton />
    </main>
  );
}
