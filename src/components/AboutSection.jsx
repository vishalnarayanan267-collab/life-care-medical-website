import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE_ITEMS } from '../config/site.js';

export default function AboutSection({ onOpenEnquiry }) {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <figure className="editorial-figure reveal">
          <div className="editorial-figure__frame">
            <img
              className="editorial-figure__img"
              src="/images/operations-inspection.jpg"
              alt="Operations coordinator reviewing sealed medical supply cartons and documentation"
              width="1100"
              height="825"
              loading="lazy"
            />
          </div>
          <figcaption className="editorial-figure__caption">
            <strong>Operational discipline</strong>
            <span>Clear verification and documentation at every stage.</span>
          </figcaption>
        </figure>

        <div className="reveal">
          <p className="eyebrow">About Life Care</p>
          <h2 id="about-heading" className="section-title">
            Built for healthcare organizations that value consistency.
          </h2>

          <div className="about-body">
            <p className="about-lead">
              Life Care Medical Agency operates as a focused medical distribution and supply
              partner, supporting healthcare businesses with dependable day-to-day coordination.
            </p>
            <p>
              In healthcare distribution, reliability is established through practical fundamentals:
              accurate enquiries, candid communication around availability, orderly documentation,
              and responsive follow-through after every order discussion.
            </p>
          </div>

          <dl className="profile-grid">
            {PROFILE_ITEMS.map((item) => (
              <div className="profile-item" key={item.label}>
                <dt className="profile-item__label">{item.label}</dt>
                <dd
                  className={`profile-item__value${
                    item.isPlaceholder ? ' profile-item__value--placeholder' : ''
                  }`}
                >
                  {item.value}
                </dd>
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
              Request a business introduction
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
