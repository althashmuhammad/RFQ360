export type Tier = {
  name: string; subtitle: string; monthly: number; yearly: number; summary: string; features: string[]; cta: string; popular?: boolean;
};

export const pricingHero = {
  eyebrow: 'Pricing',
  title: 'Plans Built for',
  accent: 'Every Stage of Growth',
  lead: 'Simple USD pricing. Pay monthly, or pay yearly and get two months free.',
};

export const tiers: Tier[] = [
  { name: 'Silver', subtitle: 'RFQ Intelligence', monthly: 149, yearly: 1490, summary: 'Ideal for small trading and procurement teams.', cta: 'Start with Silver',
    features: ['Customer & Supplier RFQs', 'Supplier Responses', 'Landed Cost', 'Margin Calculation', 'Supplier Comparison', 'Customer Quotations', 'Revision History', 'Dashboard', 'Master Data', 'Role-Based Access', 'Up to 5 Users'] },
  { name: 'Gold', subtitle: 'Procurement & Delivery', monthly: 299, yearly: 2990, summary: 'Everything in Silver plus order & delivery management.', cta: 'Choose Gold', popular: true,
    features: ['Everything in Silver', 'Customer PO Management', 'Supplier Procurement', 'Supplier PO Workflow', 'Shipment Tracking', 'Delivery Management', 'Delivery Notes', 'Enhanced Reports', 'Advanced Workflow Controls', 'Up to 15 Users'] },
  { name: 'Platinum', subtitle: 'Complete Commercial Management', monthly: 499, yearly: 4990, summary: 'Everything in Gold plus full financial and delivery visibility.', cta: 'Choose Platinum',
    features: ['Everything in Gold', 'Accounts Summary', 'Delivery Summary', 'Profitability Reports', 'Advanced Dashboards', 'Customer & Supplier Performance', 'Commercial Analytics', 'Multiple Branch Support', 'Advanced Approval Workflows', 'Up to 30 Users'] },
  { name: 'Enterprise / AI Pro', subtitle: 'Procurement at Scale', monthly: 899, yearly: 8990, summary: 'For larger trading groups, distributors and enterprise customers.', cta: 'Contact Sales',
    features: ['Everything in Platinum', 'AI Procurement Modules', '50+ Users', 'Multi-Company Support', 'Custom Workflows', 'ERP & Accounting Integrations', 'API Access', 'SSO & Advanced Security', 'Custom Reporting', 'Dedicated Support & SLAs'] },
];

/** Effective monthly price when billed yearly, rounded to the dollar as on the published price list. */
export const effectiveMonthly = (tier: Tier) => Math.round(tier.yearly / 12);
export const yearlySaving = (tier: Tier) => tier.monthly * 12 - tier.yearly;
export const usd = (value: number) => '$' + value.toLocaleString('en-US');

export const addons: { name: string; price: string }[] = [
  { name: 'Additional Users', price: 'From SAR 1,500 / user / year' },
  { name: 'Additional Company', price: 'From SAR 6,000 / year' },
  { name: 'ERP Integration', price: 'From SAR 10,000' },
  { name: 'Custom API Integration', price: 'Custom Pricing' },
  { name: 'Custom Reports', price: 'Custom Pricing' },
  { name: 'Premium Support', price: 'From SAR 12,000 / year' },
  { name: 'Dedicated AWS Infrastructure', price: 'Custom Pricing' },
  { name: 'Custom Workflow Development', price: 'Custom Pricing' },
  { name: 'Future AI Modules', price: 'Available separately' },
];

export const implementation = [
  { title: 'Discovery', detail: 'We understand your existing RFQ and procurement workflow.' },
  { title: 'Configuration', detail: 'We configure your company, users, commercial policies and quotation templates.' },
  { title: 'Data Setup', detail: 'Customers, suppliers, products and master data are imported.' },
  { title: 'Training', detail: 'Your sales and procurement teams receive onboarding.' },
  { title: 'Go Live', detail: 'Start managing real RFQs through RFQ360 Pro.' },
  { title: 'Support', detail: 'Our team helps you optimize and expand the platform as your business grows.' },
];
