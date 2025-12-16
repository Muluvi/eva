
'use client';

import * as React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Mic2, MessageSquare, Music2 } from 'lucide-react';
import { artistData } from '@/lib/data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

const ServiceCard = ({ service }: { service: typeof artistData.services[0] }) => {
  const icons = {
    Mic2,
    MessageSquare,
    Music2,
  };
  const Icon = icons[service.icon as keyof typeof icons];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(springY, [-0.5, 0.5], ['17.5deg', '-17.5deg']);
  const rotateY = useTransform(springX, [-0.5, 0.5], ['-17.5deg', '17.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = e.clientX - rect.left;
    const mouseYVal = e.clientY - rect.top;
    const xPct = mouseXVal / width - 0.5;
    const yPct = mouseYVal / height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };
  
  const glareX = useTransform(mouseX, [-0.6, 0.6], ["120%", "-20%"]);
  const glareY = useTransform(mouseY, [-0.6, 0.6], ["120%", "-20%"]);
  const glareOpacity = useTransform(
    mouseY,
    [-0.5, 0, 0.5],
    [0.5, 0.1, 0.5]
  );

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: 'preserve-3d',
      }}
      className="group relative h-full w-full"
    >
      <div
        style={{
          transform: 'translateZ(75px)',
          transformStyle: 'preserve-3d',
        }}
        className="relative p-6 md:p-8 bg-card/50 backdrop-blur-sm rounded-3xl border border-border/50 group-hover:border-accent/50 transition-all shadow-lg group-hover:shadow-2xl group-hover:shadow-accent/20 overflow-hidden h-full flex flex-col"
      >
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: useTransform(
              mouseY,
              [-1, 1],
              [
                "linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 100%)",
                "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.1) 100%)",
              ]
            ),
            opacity: useTransform(mouseY, [-0.5, 0, 0.5], [1, 0.5, 1]),
            transformStyle: "preserve-3d",
            transform: "translateZ(20px)",
          }}
        />
        
        <motion.div
            className="absolute inset-[-100px] pointer-events-none"
            style={{
                x: glareX,
                y: glareY,
                background: "radial-gradient(ellipse at center, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 60%)",
                opacity: glareOpacity,
                transformStyle: "preserve-3d",
                transform: "translateZ(50px) rotate(45deg)",
            }}
        />

        {/* Icon */}
        <div className="relative z-10 mb-4" style={{ transform: "translateZ(50px)" }}>
          <div className="w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-300 ring-1 ring-inset ring-border/50">
            <Icon className="w-7 h-7 md:w-8 md:h-8 text-primary group-hover:text-accent transition-colors" />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-3 flex-grow" style={{ transform: "translateZ(40px)" }}>
          <h3 className="font-headline text-xl md:text-2xl font-bold text-foreground">
            {service.title}
          </h3>
          <p className="text-base text-muted-foreground leading-relaxed">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};


export function ServicesSection() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <section id="services" className="bg-background relative overflow-hidden py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Ministry Services
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            Available for worship leading, speaking engagements, and special performances
          </p>
          <div className="w-24 h-1 bg-accent mx-auto mt-6" />
        </motion.div>

        {/* Services Carousel */}
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
        >
          <Carousel
            plugins={[plugin.current]}
            className="w-full max-w-xs md:max-w-4xl mx-auto"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            opts={{
              loop: true,
            }}
          >
            <CarouselContent>
              {artistData.services.map((service, idx) => (
                <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 md:p-4" style={{ perspective: '1000px' }}>
                    <ServiceCard service={service} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mt-12 md:mt-16"
        >
          <p className="text-base md:text-lg text-muted-foreground mb-6">
            Interested in booking Eva for your event?
          </p>
          <Button asChild size="lg" className="rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:shadow-accent/20 transition-all hover:scale-105">
            <Link href="#contact">Get in Touch</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
