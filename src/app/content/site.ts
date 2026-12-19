export type NavLink = { label: string; path: string; fragment?: string; exact?: boolean };

export const navLinks: NavLink[] = [
  { label: 'Home', path: '/', exact: true },
  { label: 'Product', path: '/product' },
  { label: 'Features', path: '/features' },
  { label: 'Industries', path: '/industries' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'About', path: '/about' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  { title: 'Product', links: [
    { label: 'RFQ Management', path: '/product', fragment: 'phase-1' },
    { label: 'Supplier Management', path: '/features' },
    { label: 'Quotation Management', path: '/product', fragment: 'phase-1' },
    { label: 'Purchase & Delivery', path: '/product', fragment: 'phase-2' },
    { label: 'Analytics', path: '/features', fragment: 'dashboard' },
  ] },
  { title: 'Company', links: [
    { label: 'About Us', path: '/about' },
    { label: 'Industries', path: '/industries' },
    { label: 'Contact', path: '/contact' },
  ] },
  { title: 'Resources', links: [
    { label: 'FAQ', path: '/faq' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Support', path: '/contact' },
  ] },
];

export const cta = {
  title: 'Your RFQs Deserve More Than',
  accent: 'Spreadsheets.',
  text: 'Manage sourcing, costing, margin, quotations, orders and delivery through one connected commercial platform.',
  tagline: 'Source Smarter. Calculate Better. Quote Faster.',
};

export const brand = {
  line: 'Procurement & Commercial Intelligence Platform',
  copyright: '© 2026 RFQ360 Pro. All Rights Reserved. Powered by Triasoft Software Solutions LLP.',
};
