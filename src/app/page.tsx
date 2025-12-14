
import { HeroSection } from '@/components/hero-section';
import { BiographySection } from '@/components/biography-section';
import { DiscographySection } from '@/components/discography-section';
import { SingleVideoSection } from '@/components/video-section';
import { ServicesSection } from '@/components/services-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { ParallaxSection } from '@/components/parallax-section';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BiographySection />
        <ParallaxSection imageId="parallax-1" />
        <SingleVideoSection videoId="VjxyMDtmWgg" />
        <DiscographySection />
        <SingleVideoSection videoId="wmtenin689Y" />
        <ServicesSection />
        <ParallaxSection imageId="parallax-2" />
        <SingleVideoSection videoId="fFGvWgeHDzk" />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
