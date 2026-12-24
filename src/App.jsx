import React, { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import AboutSection from './components/AboutSection.jsx';
import DistributionSection from './components/DistributionSection.jsx';
import ProductsSection from './components/ProductsSection.jsx';
import PartnershipsSection from './components/PartnershipsSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import Footer from './components/Footer.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [enquiryType, setEnquiryType] = useState('Product Enquiry');
  const [enquiryTopic, setEnquiryTopic] = useState('');

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero__image', {
        scale: 1.035,
        duration: 1.15,
        ease: 'power2.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.from(element, {
          y: 14,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: element,
            start: 'top 94%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const handleOpenEnquiry = useCallback((type, topic = '') => {
    setEnquiryType(type);
    setEnquiryTopic(topic);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Navbar onOpenEnquiry={handleOpenEnquiry} />

      <main id="main-content">
        <Hero onOpenEnquiry={handleOpenEnquiry} />
        <AboutSection onOpenEnquiry={handleOpenEnquiry} />
        <DistributionSection />
        <ProductsSection onOpenEnquiry={handleOpenEnquiry} />
        <PartnershipsSection onOpenEnquiry={handleOpenEnquiry} />
        <ContactSection
          enquiryType={enquiryType}
          enquiryTopic={enquiryTopic}
          onChangeEnquiryType={setEnquiryType}
        />
      </main>

      <Footer onOpenEnquiry={handleOpenEnquiry} />
    </>
  );
}
