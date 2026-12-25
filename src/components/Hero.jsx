import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HERO_PILLARS } from '../config/site.js';

export default function Hero({ onOpenEnquiry }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <img
          className="hero__image"
          src="/images/hero-warehouse.jpg"
          alt=""
          width="1600"
          height="893"
        />
        <div className="hero__scrim" />
      </div>

      <div className="container hero__content">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light hero-stagger">
            Medical Distribution · Madurai, Tamil Nadu
          </p>
          <h1 id="hero-heading" className="hero__title hero-stagger">
            Medical supplies and surgical solutions for healthcare providers.
          </h1>
          <p className="hero__subtitle hero-stagger">
            Life Care Medical Agency supports healthcare procurement with disposable medical supplies,
            surgical instruments, spine and neurosurgical implants, and other medical products.
          </p>
          <div className="hero__actions hero-stagger">
            <a
              href="#contact"
              className="btn btn--white"
              onClick={(event) => {
                event.preventDefault();
                onOpenEnquiry('Product Enquiry', '');
              }}
            >
              Send a Product Enquiry
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="#partnerships" className="btn btn--ghost-light">
              Business Partnerships
            </a>
          </div>
        </div>
      </div>

      <div className="hero__bar">
        <div className="container hero__bar-inner">
          <ul className="hero__pillars">
            {HERO_PILLARS.map((pillar) => (
              <li key={pillar}>{pillar}</li>
            ))}
          </ul>
          <a href="#about" className="hero__scroll">
            Scroll to overview
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
