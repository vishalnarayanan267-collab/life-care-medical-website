import React from 'react';
import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react';
import { HERO_PILLARS } from '../config/site.js';
import { t } from '../i18n.js';

export default function Hero({ locale, onOpenEnquiry }) {
  return (
    <section id="top" className="hero hero--immersive" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden="true">
        <img
          className="hero__image"
          src="/images/hero-warehouse.jpg"
          alt=""
          width="1600"
          height="893"
          fetchPriority="high"
        />
        <div className="hero__scrim" />
        <div className="hero__mesh" />
        <span className="hero__orb hero__orb--one" />
        <span className="hero__orb hero__orb--two" />
      </div>

      <div className="container hero__content">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light hero-stagger">
            {t(locale, 'hero.eyebrow')}
          </p>
          <h1 id="hero-heading" className="hero__title hero-stagger">
            {t(locale, 'hero.title')}
          </h1>
          <p className="hero__subtitle hero-stagger">
            {t(locale, 'hero.subtitle')}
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
              {t(locale, 'hero.productCta')}
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="#partnerships" className="btn btn--ghost-light">
              {t(locale, 'hero.partnershipCta')}
              <MoveUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero__signal" aria-hidden="true" />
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
            {t(locale, 'hero.scroll')}
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
