import React from 'react';
import { ArrowUpRight, ClipboardList } from 'lucide-react';
import { PRODUCT_ENQUIRY_CATEGORIES } from '../config/site.js';

export default function ProductsSection({ onOpenEnquiry }) {
  return (
    <section id="products" className="section" aria-labelledby="products-heading">
      <div className="container">
        <div className="split-header reveal">
          <div>
            <p className="eyebrow">Products &amp; Enquiry Scope</p>
            <h2 id="products-heading" className="section-title">
              Product enquiries, handled directly.
            </h2>
          </div>
          <p className="section-lead">
            Select an enquiry category below to share your requirement with our team. Every enquiry
            is reviewed directly for availability and commercial alignment.
          </p>
        </div>

        <div className="products-notice reveal" role="note">
          <ClipboardList aria-hidden="true" />
          <p>
            <strong>Catalogue placeholder:</strong> Specific product lists, stocked SKUs, and
            represented manufacturer brands are not yet listed publicly and will be added once
            verified. Use any enquiry link below to ask about current supply availability.
          </p>
        </div>

        <div className="catalogue-grid reveal">
          {PRODUCT_ENQUIRY_CATEGORIES.map((category) => (
            <article className="catalogue-cell" key={category.id}>
              <div>
                <div className="catalogue-cell__meta">
                  <span className="catalogue-cell__code">{category.code}</span>
                  <span className="catalogue-cell__status">{category.status}</span>
                </div>
                <h3 className="catalogue-cell__title">{category.title}</h3>
                <p className="catalogue-cell__desc">{category.description}</p>
              </div>
              <button
                type="button"
                className="catalogue-cell__action"
                onClick={() => onOpenEnquiry('Product Enquiry', category.enquiryTopic)}
              >
                Submit enquiry
                <ArrowUpRight aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="products-cta-bar reveal">
          <div>
            <h3>Looking for a specific product or supply requirement?</h3>
            <p>Share the item description or category and our team will respond once confirmed.</p>
          </div>
          <a
            href="#contact"
            className="btn btn--white"
            onClick={(event) => {
              event.preventDefault();
              onOpenEnquiry('Product Enquiry', 'Specific Product Availability');
            }}
          >
            Request Availability
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
