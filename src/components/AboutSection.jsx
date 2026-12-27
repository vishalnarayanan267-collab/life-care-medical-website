import React from 'react';
import { ArrowUpRight, UserRound } from 'lucide-react';
import { t } from '../i18n.js';

export default function AboutSection({ locale, onOpenEnquiry }) {
  const profileItems = [
    [t(locale, 'about.primaryLabel'), t(locale, 'about.primaryValue')],
    [t(locale, 'about.partnerLabel'), t(locale, 'about.partnerValue')],
    [t(locale, 'about.baseLabel'), t(locale, 'about.baseValue')],
    [t(locale, 'about.complianceLabel'), t(locale, 'about.complianceValue')],
  ];

  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <figure className="editorial-figure reveal">
            <div className="editorial-figure__frame">
              <img
                className="editorial-figure__img"
                src="/images/operations-inspection.jpg"
                alt="Medical supply operations and product documentation"
                width="1100"
                height="825"
                loading="lazy"
              />
              <span className="editorial-figure__index">01 / 03</span>
            </div>
            <figcaption className="editorial-figure__caption">
              <strong>Operational discipline</strong>
              <span>Product enquiries and supply coordination.</span>
            </figcaption>
          </figure>

          <div className="reveal">
            <p className="eyebrow">{t(locale, 'about.eyebrow')}</p>
            <h2 id="about-heading" className="section-title">
              {t(locale, 'about.title')}
            </h2>

            <div className="about-body">
              <p className="about-lead">{t(locale, 'about.lead')}</p>
              <p>{t(locale, 'about.body')}</p>
            </div>

            <dl className="profile-grid">
              {profileItems.map(([label, value]) => (
                <div className="profile-item" key={label}>
                  <dt className="profile-item__label">{label}</dt>
                  <dd className="profile-item__value">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="about-action">
              <a
                href="#contact"
                className="text-link"
                onClick={(event) => {
                  event.preventDefault();
                  onOpenEnquiry('General Business', 'Company Introduction');
                }}
              >
                {t(locale, 'hero.productCta')}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <section className="founder-card reveal" aria-labelledby="founder-heading">
          <div className="founder-card__mark" aria-hidden="true">
            <UserRound size={34} strokeWidth={1.2} />
            <span>LC</span>
          </div>
          <div className="founder-card__copy">
            <p className="eyebrow">{t(locale, 'about.founderEyebrow')}</p>
            <h3 id="founder-heading">{t(locale, 'about.founderTitle')}</h3>
            <p>{t(locale, 'about.founderBody')}</p>
            <span className="founder-card__status">{t(locale, 'about.founderStatus')}</span>
          </div>
          <div className="founder-card__side" aria-hidden="true">
            <span>01</span>
            <span>LEADERSHIP</span>
          </div>
        </section>
      </div>
    </section>
  );
}
