
import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { SingleVideoSection } from '@/components/video-section';
import { ServicesSection } from '@/components/services-section';
import { ConnectSection } from '@/components/connect-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ParallaxSection } from '@/components/parallax-section';
import { FloatingBookingButton } from '@/components/floating-booking-button';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <SingleVideoSection videoId="VjxyMDtmWgg" />
      <BiographySection />
      <ParallaxSection imageId="parallax-1" />
      <DiscographySection />
      <SingleVideoSection videoId="wmtenin689Y" />
      <ServicesSection />
      <ParallaxSection imageId="parallax-2" />
      <ConnectSection />
      <SingleVideoSection videoId="fFGvWgeHDzk" />
      <ContactSection />
      <Footer />
      <FloatingBookingButton />
    </main>
  );
}
