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
  'Medical Product Distribution',
  'Structured Supply Coordination',
  'Commercial Agency Partnerships',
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
    label: 'Service Territory',
    value: 'To be confirmed by agency leadership',
    isPlaceholder: true,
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
    id: 'consumables',
    code: 'CAT — 01',
    title: 'Medical Consumables',
    status: 'Confirm stocked lines',
    description:
      'Submit enquiries regarding general single-use and recurring clinical consumables once verified product lists are published.',
    enquiryTopic: 'Medical Consumables',
  },
  {
    id: 'hospital-supplies',
    code: 'CAT — 02',
    title: 'Hospital & Clinical Supplies',
    status: 'Confirm stocked lines',
    description:
      'Structured trade enquiry channel for routine ward, clinic, and healthcare facility supply requirements.',
    enquiryTopic: 'Hospital & Clinical Supplies',
  },
  {
    id: 'diagnostic',
    code: 'CAT — 03',
    title: 'Diagnostic & Laboratory Lines',
    status: 'Confirm stocked lines',
    description:
      'Reach out to confirm availability across diagnostic or laboratory product requirements prior to quotation.',
    enquiryTopic: 'Diagnostic & Laboratory Lines',
  },
  {
    id: 'agency-lines',
    code: 'CAT — 04',
    title: 'Pharmaceutical & Agency Lines',
    status: 'Confirm representation',
    description:
      'Enquire about authorized agency or pharmaceutical lines handled by Life Care once principal details are confirmed.',
    enquiryTopic: 'Pharmaceutical & Agency Lines',
  },
  {
    id: 'facility-procurement',
    code: 'CAT — 05',
    title: 'Institutional Procurement',
    status: 'Enquiry open',
    description:
      'Dedicated coordination channel for healthcare organizations planning scheduled or multi-line supply discussions.',
    enquiryTopic: 'Institutional Procurement',
  },
  {
    id: 'general-trade',
    code: 'CAT — 06',
    title: 'Specific Product Requests',
    status: 'Enquiry open',
    description:
      'Looking for an unlisted item or evaluating a potential supply source? Share details for a direct response.',
    enquiryTopic: 'Specific Product Request',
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
