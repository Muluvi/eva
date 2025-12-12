
import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { SingleVideoSection } from '@/components/video-section';
import { ServicesSection } from '@/components/services-section';
import { ConnectSection } from '@/components/connect-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { FloatingBookingButton } from '@/components/floating-booking-button';
import { Header } from '@/components/header';

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <SingleVideoSection videoId="VjxyMDtmWgg" />
      <BiographySection />
      <DiscographySection />
      <SingleVideoSection videoId="wmtenin689Y" />
      <ServicesSection />
      <SingleVideoSection videoId="fFGvWgeHDzk" />
      <ConnectSection />
      <SingleVideoSection videoId="gcBIZUwD1lI" />
      <ContactSection />
      <Footer />
      {/* <FloatingBookingButton /> */}
    </main>
  );
}
