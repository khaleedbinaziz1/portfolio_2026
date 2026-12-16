import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import About from '@/components/site/About';
import Experience from '@/components/site/Experience';
import Projects from '@/components/Projects';

export const metadata: Metadata = {
  title: 'About',
  description: 'Khaled Bin Aziz: software engineer at Pixentix, founder of Inertia AI and MSc student in Chattogram, Bangladesh.',
};

export default function AboutPage() {
  return (
    <div className="v2">
      <Navigation />
      <main className="k-main">
        <About />
        <Projects />
        <Experience />
      </main>
      <Footer />
    </div>
  );
}
