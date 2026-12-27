import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PARTNERSHIP_TRACKS } from '../config/site.js';
import { t } from '../i18n.js';

export default function PartnershipsSection({ locale, onOpenEnquiry }) {
  return (
    <section
      id="partnerships"
      className="section section--navy"
      aria-labelledby="partnerships-heading"
    >
      <div className="container">
        <div className="partnerships-top">
          <div className="reveal">
            <p className="eyebrow eyebrow--light">{t(locale, 'partnerships.eyebrow')}</p>
            <h2 id="partnerships-heading" className="section-title">
              {t(locale, 'partnerships.title')}
            </h2>
            <p className="partnerships-top__lead">{t(locale, 'partnerships.lead')}</p>
          </div>

          <figure className="partnerships-photo partnerships-top__media reveal">
            <img
              className="partnerships-photo__img"
              src="/images/partnerships-meeting.jpg"
              alt="Healthcare business professionals discussing a partnership"
              width="1100"
              height="825"
              loading="lazy"
            />
          </figure>
        </div>

        <div className="tracks-grid reveal">
          {PARTNERSHIP_TRACKS.map((track) => (
            <article className="track-panel" key={track.id}>
              <div>
                <span className="track-panel__label">{track.label}</span>
                <h3 className="track-panel__title">{track.title}</h3>
                <p className="track-panel__desc">{track.description}</p>
                <ul className="track-panel__list">
                  {track.points.map((point) => (
                    <li key={point}>
                      <Check aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                className="btn btn--ghost-light track-panel__cta"
                onClick={() => onOpenEnquiry(track.enquiryType, track.enquiryTopic)}
              >
                {track.ctaLabel}
                <ArrowUpRight aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
