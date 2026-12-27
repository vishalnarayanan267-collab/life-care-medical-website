import React from 'react';
import { Info, MapPin } from 'lucide-react';
import { DISTRIBUTION_STAGES } from '../config/site.js';
import { t } from '../i18n.js';

const REGIONS = ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana'];

export default function DistributionSection({ locale }) {
  return (
    <section
      id="distribution"
      className="section section--grey"
      aria-labelledby="distribution-heading"
    >
      <div className="container">
        <div className="split-header reveal">
          <div>
            <p className="eyebrow">{t(locale, 'distribution.eyebrow')}</p>
            <h2 id="distribution-heading" className="section-title">
              {t(locale, 'distribution.title')}
            </h2>
          </div>
          <p className="section-lead">{t(locale, 'distribution.lead')}</p>
        </div>

        <div className="coverage-card reveal">
          <div className="coverage-card__heading">
            <span className="coverage-card__icon"><MapPin size={18} aria-hidden="true" /></span>
            <div>
              <h3>{t(locale, 'distribution.coverageTitle')}</h3>
              <p>{t(locale, 'distribution.base')}</p>
            </div>
          </div>
          <div className="coverage-states">
            {REGIONS.map((region, index) => (
              <span className="coverage-state" key={region}>
                <span className="coverage-state__number">0{index + 1}</span>
                {region}
              </span>
            ))}
          </div>
          <div className="coverage-marquee" aria-hidden="true">
            <div className="coverage-marquee__track">
              {[...REGIONS, ...REGIONS].map((region, index) => (
                <span key={region + index}>{region}<i /></span>
              ))}
            </div>
          </div>
        </div>

        <figure className="distribution-banner reveal">
          <div className="distribution-banner__frame">
            <img
              className="distribution-banner__img"
              src="/images/distribution-staging.jpg"
              alt="Organized medical distribution staging area"
              width="1500"
              height="838"
              loading="lazy"
            />
          </div>
        </figure>

        <div className="stages-grid reveal">
          {DISTRIBUTION_STAGES.map((stage) => (
            <article className="stage-item" key={stage.step}>
              <span className="stage-item__num">{stage.step}</span>
              <h3 className="stage-item__title">{stage.title}</h3>
              <p className="stage-item__desc">{stage.description}</p>
            </article>
          ))}
        </div>

        <div className="note-strip reveal" role="note">
          <Info aria-hidden="true" />
          <p>{t(locale, 'distribution.note')}</p>
        </div>
      </div>
    </section>
  );
}
