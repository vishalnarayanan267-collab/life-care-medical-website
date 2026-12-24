import React from 'react';
import { BRAND } from '../config/site.js';

/**
 * Renders the exact official Life Care Medical Agency logo unmodified
 * (original artwork, colours, and aspect ratio strictly preserved).
 */
export default function BrandLogo({ variant = 'header' }) {
  const isFooter = variant === 'footer';
  const className = isFooter ? 'brand-logo brand-logo--footer' : 'brand-logo';

  return (
    <a className={className} href="#top" aria-label={BRAND.name}>
      {isFooter ? (
        <img
          className="brand-logo__img"
          src={BRAND.officialLogoFooterPath}
          alt={BRAND.officialLogoAlt}
          decoding="async"
        />
      ) : (
        <>
          <img
            className="brand-logo__img"
            src={BRAND.officialLogoPath}
            alt={BRAND.officialLogoAlt}
            decoding="sync"
          />
          <span className="brand-wordmark" aria-hidden="true">
            <span className="brand-wordmark__primary">{BRAND.wordmarkPrimary}</span>
            <span className="brand-wordmark__secondary">{BRAND.wordmarkSecondary}</span>
          </span>
        </>
      )}
    </a>
  );
}
