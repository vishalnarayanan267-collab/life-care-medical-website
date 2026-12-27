import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../config/site.js';
import { LANGUAGES, t } from '../i18n.js';
import BrandLogo from './BrandLogo.jsx';

export default function Navbar({ locale, onLocaleChange, onOpenEnquiry }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-28% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', menuOpen);
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('nav-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleEnquiryClick = (event) => {
    event.preventDefault();
    setMenuOpen(false);
    onOpenEnquiry('Product Enquiry', '');
  };

  const languageControl = (
    <label className="language-control">
      <span className="sr-only">Choose website language</span>
      <select
        className="language-select"
        value={locale}
        onChange={(event) => onLocaleChange(event.target.value)}
        aria-label="Choose website language"
      >
        {LANGUAGES.map((language) => (
          <option key={language.value} value={language.value}>
            {language.label}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span className="scroll-progress__bar" />
      </div>

      <header className={'site-header' + (scrolled ? ' site-header--scrolled' : '')}>
        <div className="container site-header__inner">
          <BrandLogo variant="header" />

          <nav className="site-nav" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={'site-nav__link' + (activeId === link.id ? ' site-nav__link--active' : '')}
              >
                {t(locale, 'nav.' + link.id)}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            {languageControl}
            <a
              href="#contact"
              className="btn btn--primary site-header__cta"
              onClick={handleEnquiryClick}
            >
              {t(locale, 'nav.enquiry')}
              <ArrowUpRight aria-hidden="true" />
            </a>

            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="mobile-drawer__links" aria-label="Mobile links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={'mobile-drawer__link' + (activeId === link.id ? ' mobile-drawer__link--active' : '')}
                onClick={() => setMenuOpen(false)}
              >
                <span>{t(locale, 'nav.' + link.id)}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <a href="#contact" className="btn btn--primary" onClick={handleEnquiryClick}>
              {t(locale, 'nav.enquiry')}
              <ArrowUpRight aria-hidden="true" />
            </a>
            <p className="mobile-drawer__language-label">Website language</p>
            {languageControl}
            <p className="mobile-drawer__note">
              Life Care Medical Agency — medical product distribution and supply coordination from Madurai, Tamil Nadu.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
