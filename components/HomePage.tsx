'use client';

import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Preloader from '@/components/site/Preloader';
import SmoothScroll from '@/components/site/SmoothScroll';
import Hero from '@/components/site/Hero';
import Marquee from '@/components/site/Marquee';
import Work from '@/components/site/Work';
import About from '@/components/site/About';
import Experience from '@/components/site/Experience';
import Stack from '@/components/site/Stack';
import Contact from '@/components/site/Contact';

export default function HomePage() {
  return (
    <>
      <Preloader />
      <SmoothScroll />
      <Navigation />
      <main className="k-main">
        <Hero />
        <Marquee items={['Product engineering', 'AI agents', 'Dashboards & ERP', 'Civic tech', 'E-commerce', 'CS education']} />
        <Work />
        <About />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />
      <div className="k-grain" aria-hidden />
    </>
  );
}
