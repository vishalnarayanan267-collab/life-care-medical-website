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
            <span>Product enquiries and supply coordination.</span>
          </figcaption>
        </figure>

        <div className="reveal">
          <p className="eyebrow">About Life Care</p>
          <h2 id="about-heading" className="section-title">
            Medical distribution built around clear communication.
          </h2>

          <div className="about-body">
            <p className="about-lead">
              Based in Madurai, Life Care Medical Agency supplies medical products to healthcare businesses.
              Our product lines include disposable medical supplies, surgical instruments, spine and
              neurosurgical implants, and other medical products.
            </p>
            <p>
              We work with healthcare buyers on product enquiries and supply requirements. We aim to keep
              product discussions clear: understand the requirement, confirm specifications and
              availability, and communicate the next steps before an order is placed.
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
              Discuss a product requirement
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
