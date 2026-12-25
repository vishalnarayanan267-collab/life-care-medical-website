/**
 * Central site configuration for Life Care Medical Agency.
 *
 * IMPORTANT: Do not add unverified products, manufacturer brands, customers,
 * certifications, founding years, metrics, or contact details here.
 * Keep placeholder fields marked until confirmed by the company owner.
 */

export const BRAND = {
  name: 'Life Care Medical Agency',
  wordmarkPrimary: 'LIFE CARE',
  wordmarkSecondary: 'MEDICAL AGENCY',
  /**
   * Drop the exact official Life Care handshake logo file into `public/images/`
   * and set `officialLogoPath` to e.g. '/images/life-care-logo.png' (or .svg / .webp).
   * BrandLogo will render the exact file unmodified with preserved aspect ratio.
   */
  officialLogoPath: '/images/life-care-logo.png',
  officialLogoFooterPath: '/images/life-care-logo-footer.png',
  officialLogoAlt: 'Life Care Medical Agency — We Care, We Support, We Heal',
  tagline: 'We Care · We Support · We Heal — dependable medical distribution and supply partnerships.',
};

export const NAV_LINKS = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'distribution', label: 'Distribution', href: '#distribution' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'partnerships', label: 'Partnerships', href: '#partnerships' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_PILLARS = [
  'Disposable Medical Supplies',
  'Surgical & Neurosurgical Products',
  'Hospital & Clinical Supply Enquiries',
];

export const PROFILE_ITEMS = [
  {
    label: 'Primary Business',
    value: 'Medical product distribution and healthcare supply coordination',
  },
  {
    label: 'Who We Work With',
    value: 'Healthcare buyers, institutional procurement teams, and supply principals',
  },
  {
    label: 'Business Base',
    value: 'Madurai, Tamil Nadu',
  },
  {
    label: 'Licensing & Registration',
    value: 'Verified regulatory details to be added prior to launch',
    isPlaceholder: true,
  },
];

export const DISTRIBUTION_STAGES = [
  {
    step: '01',
    title: 'Requirement Intake',
    description:
      'Healthcare buyers share product requirements, anticipated volumes, and preferred timelines so our team can assess the enquiry accurately.',
  },
  {
    step: '02',
    title: 'Availability & Alignment',
    description:
      'We coordinate directly with supply channels to review availability, commercial terms, and practical fulfilment options before committing.',
  },
  {
    step: '03',
    title: 'Order & Documentation',
    description:
      'Clear communication around order confirmation, standard commercial documentation, and dispatch scheduling keeps expectations aligned.',
  },
  {
    step: '04',
    title: 'Ongoing Support',
    description:
      'Distribution works best over time. We maintain a consistent point of contact for repeat requirements, updates, and account coordination.',
  },
];

/**
 * Editable enquiry category placeholders.
 * Confirm exact stocked lines and approved manufacturers before publishing as a catalogue.
 */
export const PRODUCT_ENQUIRY_CATEGORIES = [
  {
    id: 'disposables',
    code: 'LINE — 01',
    title: 'Disposable Medical Supplies',
    status: 'Product enquiry',
    description:
      'Enquiries for disposable medical supplies used across hospitals, clinics, and healthcare facilities. Share the required item and quantity for confirmation.',
    enquiryTopic: 'Disposable Medical Supplies',
  },
  {
    id: 'spine-neuro',
    code: 'LINE — 02',
    title: 'Spine & Neurosurgical Implants',
    status: 'Product enquiry',
    description:
      'Product enquiries for spine and neurosurgical implant requirements. Availability and product specifications are confirmed directly.',
    enquiryTopic: 'Spine & Neurosurgical Implants',
  },
  {
    id: 'surgical-instruments',
    code: 'LINE — 03',
    title: 'Surgical Instruments',
    status: 'Product enquiry',
    description:
      'Enquiries for surgical instruments and related medical product requirements from healthcare buyers.',
    enquiryTopic: 'Surgical Instruments',
  },
  {
    id: 'medical-products',
    code: 'LINE — 04',
    title: 'Medical Products',
    status: 'Product enquiry',
    description:
      'For other medical product requirements not listed here, send the product name, specifications, and quantity.',
    enquiryTopic: 'Other Medical Products',
  },
  {
    id: 'brands',
    code: 'BRANDS — 05',
    title: 'Brand & Product Enquiries',
    status: 'Confirm availability',
    description:
      'Ask about products associated with Helmer, Portex, Bio-Rad Medisys, Rivarp, Dolphin Sutures, and Viggo. Specific availability is confirmed per enquiry.',
    enquiryTopic: 'Brand / Product Availability',
  },
  {
    id: 'institutional',
    code: 'TRADE — 06',
    title: 'Institutional Supply Requirements',
    status: 'Enquiry open',
    description:
      'Hospitals, clinics, and healthcare organizations can share recurring or multi-item procurement requirements for direct discussion.',
    enquiryTopic: 'Institutional Supply Requirement',
  },
];

export const PARTNERSHIP_TRACKS = [
  {
    id: 'buyers',
    label: 'For Healthcare Buyers',
    title: 'Reliable supply coordination for procurement teams',
    description:
      'We serve as a responsive commercial contact for healthcare organizations seeking clear communication, honest availability updates, and dependable ordering support.',
    points: [
      'Direct enquiry handling without unnecessary friction',
      'Transparent updates on availability and scheduling',
      'Focused on long-term repeat business relationships',
    ],
    ctaLabel: 'Discuss a Supply Requirement',
    enquiryType: 'Product Enquiry',
    enquiryTopic: 'Ongoing Supply Requirement',
  },
  {
    id: 'principals',
    label: 'For Manufacturers & Principals',
    title: 'Agency and distribution collaboration',
    description:
      'We welcome introductory discussions with medical manufacturers, importers, and brand principals looking to establish disciplined regional representation or distribution links.',
    points: [
      'Structured commercial onboarding discussions',
      'Consistent communication and market feedback',
      'Long-term alignment built around mutual trust',
    ],
    ctaLabel: 'Propose a Partnership',
    enquiryType: 'Business Partnership',
    enquiryTopic: 'Distribution / Agency Partnership',
  },
];

export const CONTACT_DETAILS = [
  {
    label: 'Business Email',
    value: 'Official email address to be confirmed',
    isPlaceholder: true,
  },
  {
    label: 'Telephone',
    value: 'Official phone number to be confirmed',
    isPlaceholder: true,
  },
  {
    label: 'Office & Warehouse Address',
    value: 'Registered business address to be confirmed',
    isPlaceholder: true,
  },
  {
    label: 'Business Hours',
    value: 'Operating hours to be confirmed',
    isPlaceholder: true,
  },
];

export const ENQUIRY_TYPES = [
  'Product Enquiry',
  'Business Partnership',
  'General Business',
];
