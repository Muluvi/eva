import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { VideoSection } from '@/components/video-section';
import { ServicesSection } from '@/components/services-section';
import { ConnectSection } from '@/components/connect-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { FloatingBookingButton } from '@/components/floating-booking-button';
import { ScrollProgress } from '@/components/scroll-progress';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <ScrollProgress />
      <Header />
      <HeroSection />
      <BiographySection />
      <DiscographySection />
      <VideoSection />
      <ServicesSection />
      <ConnectSection />
      <ContactSection />
      <Footer />
      <FloatingBookingButton />
    </main>
  );
}
