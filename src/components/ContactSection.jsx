import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { CONTACT_DETAILS, ENQUIRY_TYPES } from '../config/site.js';
import { t } from '../i18n.js';

const EMPTY_FORM = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function ContactSection({ locale, enquiryType, enquiryTopic, onChangeEnquiryType }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (enquiryTopic) {
      setForm((prev) => ({ ...prev, subject: enquiryTopic }));
      setSubmittedData(null);
    }
  }, [enquiryTopic]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your name.';
    if (!form.organization.trim()) next.organization = 'Please enter your organization name.';
    if (!form.email.trim()) {
      next.email = 'Please enter a valid business email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please check the format of your email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please include a brief summary of your requirement or enquiry.';
    }
    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({ ...form, enquiryType });
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setSubmittedData(null);
    setErrors({});
  };

  return (
    <section id="contact" className="section section--grey" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div className="reveal">
          <p className="eyebrow">{t(locale, 'contact.eyebrow')}</p>
          <h2 id="contact-heading" className="section-title">
            {t(locale, 'contact.title')}
          </h2>
          <p className="contact-intro">{t(locale, 'contact.lead')}</p>

          <dl className="contact-list">
            {CONTACT_DETAILS.map((detail) => (
              <div className="contact-list__row" key={detail.label}>
                <dt className="contact-list__label">{detail.label}</dt>
                <dd className={'contact-list__value' + (detail.isPlaceholder ? ' contact-list__value--placeholder' : '')}>
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="contact-assurance">
            Verified contact channels will be connected here before public launch. No placeholder phone numbers or addresses are presented as active details.
          </p>
        </div>

        <div className="enquiry-card reveal">
          <h3 className="enquiry-card__title">Business Enquiry Preview</h3>
          <p className="enquiry-card__subtitle">
            This is a local interface preview only. It is not connected to an inbox or database.
          </p>
          <div className="preview-warning" role="note">
            <ShieldAlert aria-hidden="true" />
            <p>{t(locale, 'contact.previewWarning')}</p>
          </div>

          {submittedData ? (
            <div className="enquiry-success" role="status" aria-live="polite">
              <div className="enquiry-success__head">
                <CheckCircle2 aria-hidden="true" />
                <h4>Preview completed on this device</h4>
              </div>
              <p>
                Nothing has been sent to Life Care Medical Agency. This preview is held only in the current page session and is cleared when the page is closed or reset.
              </p>
              <div className="enquiry-success__summary">
                <strong>Type:</strong> {submittedData.enquiryType}
                <br />
                <strong>From:</strong> {submittedData.fullName} ({submittedData.organization})
                <br />
                {submittedData.subject && (
                  <>
                    <strong>Subject:</strong> {submittedData.subject}
                    <br />
                  </>
                )}
                <strong>Reply email:</strong> {submittedData.email}
              </div>
              <button type="button" className="btn btn--outline" onClick={handleReset}>
                Clear preview
              </button>
            </div>
          ) : (
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <span className="form-label">Enquiry Type</span>
                <div className="enquiry-type-group" role="group" aria-label="Select enquiry type">
                  {ENQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className={'enquiry-type-btn' + (enquiryType === type ? ' enquiry-type-btn--active' : '')}
                      onClick={() => onChangeEnquiryType(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="fullName">Full Name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={'form-control' + (errors.fullName ? ' form-control--error' : '')}
                    placeholder="Your name"
                    value={form.fullName}
                    onChange={handleFieldChange}
                    autoComplete="name"
                    required
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="organization">Organization</label>
                  <input
                    id="organization"
                    name="organization"
                    type="text"
                    className={'form-control' + (errors.organization ? ' form-control--error' : '')}
                    placeholder="Hospital, clinic, or company"
                    value={form.organization}
                    onChange={handleFieldChange}
                    autoComplete="organization"
                    required
                  />
                  {errors.organization && <span className="form-error">{errors.organization}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="email">Business Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={'form-control' + (errors.email ? ' form-control--error' : '')}
                    placeholder="name@organization.com"
                    value={form.email}
                    onChange={handleFieldChange}
                    autoComplete="email"
                    required
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="phone">Phone <span>(optional)</span></label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="form-control"
                    placeholder="Optional contact number"
                    value={form.phone}
                    onChange={handleFieldChange}
                    autoComplete="tel"
                  />
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="subject">Category or Subject <span>(optional)</span></label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className="form-control"
                  placeholder="Product availability or partnership discussion"
                  value={form.subject}
                  onChange={handleFieldChange}
                />
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="message">Requirement Details</label>
                <textarea
                  id="message"
                  name="message"
                  className={'form-control' + (errors.message ? ' form-control--error' : '')}
                  placeholder="Outline the product enquiry, approximate volumes, or partnership proposal."
                  value={form.message}
                  onChange={handleFieldChange}
                  required
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <div className="enquiry-footer">
                <p className="enquiry-disclaimer">
                  Preview only. Live routing is intentionally disabled until the official contact channel is confirmed.
                </p>
                <button type="submit" className="btn btn--primary">
                  Preview Enquiry
                  <ArrowUpRight aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
