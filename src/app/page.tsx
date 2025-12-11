import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { VideoSection } from '@/components/video-section';
import { ServicesSection } from '@/components/services-section';
import { ConnectSection } from '@/components/connect-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { BookingButton } from '@/components/booking-button';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <BiographySection />
        <DiscographySection />
        <VideoSection />
        <ServicesSection />
        <ConnectSection />
        <ContactSection />
      </main>
      <Footer />
      <BookingButton />
    </div>
  );
}
