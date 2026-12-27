import React, { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { languageCode } from './i18n.js';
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
  const [locale, setLocale] = useState('en');

  useEffect(() => {
    document.documentElement.lang = languageCode(locale);
  }, [locale]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.hero-stagger', {
          y: 34,
          opacity: 0,
          duration: 0.95,
          stagger: 0.12,
          clearProps: 'transform,opacity',
        })
        .from('.hero__signal', {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.8,
        }, '-=0.45');

      gsap.fromTo('.hero__image',
        { scale: 1.08 },
        {
          scale: 1.19,
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.55,
          },
        }
      );

      gsap.to('.hero__orb--one', {
        x: 34, y: -28, duration: 7.5, ease: 'sine.inOut', repeat: -1, yoyo: true,
      });
      gsap.to('.hero__orb--two', {
        x: -26, y: 22, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true,
      });

      const progress = document.querySelector('.scroll-progress__bar');
      if (progress) {
        gsap.to(progress, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        });
      }

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(element,
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.78,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: element,
              start: 'top 91%',
              once: true,
            },
          }
        );
      });

      ['.stages-grid > *', '.catalogue-grid > *', '.tracks-grid > *'].forEach((selector) => {
        gsap.fromTo(selector,
          { y: 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.62,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity,visibility',
            scrollTrigger: {
              trigger: selector.split(' >')[0],
              start: 'top 88%',
              once: true,
            },
          }
        );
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

      <Navbar
        locale={locale}
        onLocaleChange={setLocale}
        onOpenEnquiry={handleOpenEnquiry}
      />

      <main id="main-content">
        <Hero locale={locale} onOpenEnquiry={handleOpenEnquiry} />
        <AboutSection locale={locale} onOpenEnquiry={handleOpenEnquiry} />
        <DistributionSection locale={locale} />
        <ProductsSection locale={locale} onOpenEnquiry={handleOpenEnquiry} />
        <PartnershipsSection locale={locale} onOpenEnquiry={handleOpenEnquiry} />
        <ContactSection
          locale={locale}
          enquiryType={enquiryType}
          enquiryTopic={enquiryTopic}
          onChangeEnquiryType={setEnquiryType}
        />
      </main>

      <Footer locale={locale} onOpenEnquiry={handleOpenEnquiry} />
    </>
  );
}
