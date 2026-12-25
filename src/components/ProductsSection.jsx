import React from 'react';
import { ArrowUpRight, ClipboardList } from 'lucide-react';
import { PRODUCT_ENQUIRY_CATEGORIES } from '../config/site.js';

export default function ProductsSection({ onOpenEnquiry }) {
  return (
    <section id="products" className="section" aria-labelledby="products-heading">
      <div className="container">
        <div className="split-header reveal">
          <div>
            <p className="eyebrow">Medical Product Lines</p>
            <h2 id="products-heading" className="section-title">
              Find the product line you need.
            </h2>
          </div>
          <p className="section-lead">
            Explore the product categories handled by Life Care Medical Agency. Send the item name,
            specifications, and quantity so the team can confirm the relevant details.
          </p>
        </div>

        <div className="products-notice reveal" role="note">
          <ClipboardList aria-hidden="true" />
          <p>
            <strong>Product information:</strong> These are enquiry categories, not a live stock catalogue. Product specifications and current
            availability are confirmed individually before an order is accepted.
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
                Enquire about this line
                <ArrowUpRight aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="products-cta-bar reveal">
          <div>
            <h3>Need a product that is not listed?</h3>
            <p>Send the product name, specifications, and required quantity for a direct discussion.</p>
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
