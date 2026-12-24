import React from 'react';
import { Info } from 'lucide-react';
import { DISTRIBUTION_STAGES } from '../config/site.js';

export default function DistributionSection() {
  return (
    <section
      id="distribution"
      className="section section--grey"
      aria-labelledby="distribution-heading"
    >
      <div className="container">
        <div className="split-header reveal">
          <div>
            <p className="eyebrow">Distribution &amp; Operations</p>
            <h2 id="distribution-heading" className="section-title">
              A straightforward process from enquiry to fulfilment.
            </h2>
          </div>
          <p className="section-lead">
            We emphasize clear commercial communication and predictable coordination so both
            healthcare buyers and supply partners know what happens at each step.
          </p>
        </div>

        <figure className="distribution-banner reveal">
          <div className="distribution-banner__frame">
            <img
              className="distribution-banner__img"
              src="/images/distribution-staging.jpg"
              alt="Organized medical distribution staging area with wrapped supply pallets ready for dispatch"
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
          <p>
            <strong>Operational details pending confirmation:</strong> Verified coverage regions,
            warehouse facilities, handling conditions, and lead-time parameters will be published
            here once confirmed by Life Care Medical Agency.
          </p>
        </div>
      </div>
    </section>
  );
}
