import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BRAND, CONTACT_DETAILS, NAV_LINKS } from '../config/site.js';
import BrandLogo from './BrandLogo.jsx';

export default function Footer({ onOpenEnquiry }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <BrandLogo variant="footer" />
            <p className="footer-brand__desc">{BRAND.tagline}</p>
          </div>

          <div>
            <h2 className="footer-col__title">Navigation</h2>
            <ul className="footer-links">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-col__title">Enquiries</h2>
            <ul className="footer-links">
              <li>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenEnquiry('Product Enquiry', 'Product Availability');
                  }}
                >
                  Product Enquiries
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenEnquiry('Business Partnership', 'Distribution / Agency Partnership');
                  }}
                >
                  Business Partnerships
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    onOpenEnquiry('General Business', 'General Enquiry');
                  }}
                >
                  General Correspondence
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col__title">Official Details</h2>
            <ul className="footer-links">
              {CONTACT_DETAILS.slice(0, 3).map((item) => (
                <li key={item.label} className={item.isPlaceholder ? 'is-placeholder' : undefined}>
                  {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </span>
          <a href="#top" className="footer-top-link">
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
