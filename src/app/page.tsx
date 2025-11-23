'use client';

import { useLayoutEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import About from "@/components/custom/About/About"
import Contact from "@/components/custom/Contact/Contact"
import Footer from "@/components/custom/Footer/Footer"
import Hero from "@/components/custom/Hero/Hero"
import ImageMarquee from "@/components/custom/ImageMarquee/ImageMarwuee"
import Navbar from "@/components/custom/Navbar/Navbar"
import Portfolio from "@/components/custom/Portfolio/Portfolio"
import Preloader from "@/components/custom/Preloader/Preloader"
import ServicesList from "@/components/custom/ServiceList/ServiceList"
import Stats from "@/components/custom/Stats/Stats"
import Workflow from "@/components/custom/WorkFlow/Workflow"
import Testimonials from '@/components/custom/Testimonials/Testimonials';

const Page = () => {
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  useLayoutEffect(() => {
    // Only initialize after preloader completes
    if (!preloaderComplete) return;

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    // Lenis request animation frame
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Connect Lenis with ScrollTrigger
    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    // Refresh ScrollTrigger after a short delay
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [preloaderComplete]);

  return (
    <div className="bg-black min-h-screen text-white">
      <Preloader onComplete={() => setPreloaderComplete(true)} />
      {preloaderComplete && (
        <>
          <Navbar />
          <Hero />
          <Stats />
          <About />
          <ServicesList />
          <Workflow />
          <ImageMarquee />
          <Portfolio />
          <Testimonials />
          <Contact />
          <Footer />
        </>
      )}
    </div>
  );
};

export default Page;