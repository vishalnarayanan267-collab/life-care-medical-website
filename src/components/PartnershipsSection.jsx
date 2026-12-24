import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { PARTNERSHIP_TRACKS } from '../config/site.js';

export default function PartnershipsSection({ onOpenEnquiry }) {
  return (
    <section
      id="partnerships"
      className="section section--navy"
      aria-labelledby="partnerships-heading"
    >
      <div className="container">
        <div className="partnerships-top">
          <div className="reveal">
            <p className="eyebrow eyebrow--light">Business Partnerships</p>
            <h2 id="partnerships-heading" className="section-title">
              Long-term commercial relationships built on clarity.
            </h2>
            <p className="partnerships-top__lead">
              Whether you are sourcing products for a healthcare organization or exploring a
              distribution and agency relationship for your medical lines, Life Care Medical Agency
              welcomes direct business dialogue.
            </p>
          </div>

          <figure className="partnerships-photo partnerships-top__media reveal">
            <img
              className="partnerships-photo__img"
              src="/images/partnerships-meeting.jpg"
              alt="Two healthcare business professionals discussing a partnership agreement in a bright office"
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
