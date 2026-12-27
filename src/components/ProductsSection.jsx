import React from 'react';
import { ArrowUpRight, ClipboardList } from 'lucide-react';
import { PRODUCT_ENQUIRY_CATEGORIES } from '../config/site.js';
import { t } from '../i18n.js';

export default function ProductsSection({ locale, onOpenEnquiry }) {
  return (
    <section id="products" className="section products-section" aria-labelledby="products-heading">
      <div className="container">
        <div className="split-header reveal">
          <div>
            <p className="eyebrow">{t(locale, 'products.eyebrow')}</p>
            <h2 id="products-heading" className="section-title">
              {t(locale, 'products.title')}
            </h2>
          </div>
          <p className="section-lead">{t(locale, 'products.lead')}</p>
        </div>

        <div className="products-notice reveal" role="note">
          <ClipboardList aria-hidden="true" />
          <p><strong>Product information:</strong> {t(locale, 'products.notice')}</p>
        </div>

        <div className="catalogue-grid">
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
                {t(locale, 'products.cardCta')}
                <ArrowUpRight aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="products-cta-bar reveal">
          <div>
            <h3>{t(locale, 'products.requestTitle')}</h3>
            <p>{t(locale, 'products.requestBody')}</p>
          </div>
          <a
            href="#contact"
            className="btn btn--white"
            onClick={(event) => {
              event.preventDefault();
              onOpenEnquiry('Product Enquiry', 'Specific Product Availability');
            }}
          >
            {t(locale, 'products.requestCta')}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
