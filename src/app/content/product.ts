import { Detail } from '../data';
import { IconItem } from './home';

export const productHero = {
  eyebrow: 'Product',
  title: 'One Platform.',
  accent: 'Three Powerful Phases.',
  lead: 'RFQ360 Pro grows with your business — start with RFQ management and expand into purchasing, delivery and accounts.',
};

export const phaseOne = {
  label: 'Phase 1', title: 'RFQ & Quotation Management', tagline: 'From Customer Request to Profitable Quotation', icon: 'document',
  detail: 'Transform complex RFQs into accurate, professional quotations through a structured workflow.',
  items: [
    { title: 'Customer RFQ Management', detail: 'Create, assign and track customer RFQs.' },
    { title: 'RFQ Line Item Management', detail: 'Assign individual items to different team members.' },
    { title: 'Supplier Sourcing', detail: 'Find and connect the right suppliers.' },
    { title: 'Supplier RFQ Management', detail: 'Create and send supplier RFQs.' },
    { title: 'Supplier Response Management', detail: 'Capture prices, currencies, lead times and commercial conditions.' },
    { title: 'Landed Cost Calculation', detail: 'Calculate the actual cost of procurement.' },
    { title: 'Smart Margin Calculation', detail: 'Apply margin rules based on commercial factors.' },
    { title: 'Supplier Comparison', detail: 'Compare multiple supplier offers.' },
    { title: 'Customer Quotation', detail: 'Generate professional customer quotations.' },
    { title: 'Quotation Revision', detail: 'Track revisions and commercial changes.' },
  ] satisfies Detail[],
};

export const phaseTwo = {
  label: 'Phase 2', title: 'Order & Delivery Management', tagline: 'From Customer PO to Final Delivery', icon: 'truck',
  detail: 'Once the customer accepts the quotation, RFQ360 Pro continues the workflow.',
  flow: ['Customer PO', 'Supplier Procurement', 'Supplier PO', 'Shipment', 'Delivery', 'Delivery Note'],
  note: 'Keep sales, procurement and delivery teams connected from order confirmation through final delivery.',
};

export const phaseThree = {
  label: 'Phase 3', title: 'Accounts & Business Visibility', tagline: 'Understand the Complete Commercial Picture', icon: 'trend',
  detail: 'Bring financial and delivery visibility into one management view.',
  metrics: ['Revenue', 'Purchasing', 'Profitability', 'Outstanding amounts', 'Delivery status', 'Customer transactions', 'Supplier transactions', 'Order performance', 'Commercial performance'],
  note: 'RFQ360 Pro helps management understand not only what was quoted, but what was actually purchased, delivered and earned.',
};

export const landedCost = {
  eyebrow: 'Deeper Look',
  title: 'Know Your True Cost',
  accent: 'Before You Quote',
  lead: 'Supplier purchase price is only one part of your cost. RFQ360 Pro calculates the complete landed cost by considering all procurement-related expenses.',
  factors: ['Purchase cost', 'Exchange rate', 'Customs duty', 'Freight', 'Bank charges', 'Documentation', 'SABER', 'Customs charges', 'Local transportation', 'Additional expenses', 'Incoterms'],
  callout: {
    title: 'Better Cost Visibility. Better Pricing Decisions.',
    text: 'Knowing your real landed cost helps your team protect margins, reduce pricing mistakes, avoid hidden costs, negotiate better, and create more accurate quotations.',
  },
};

export const margin = {
  eyebrow: 'Margin Intelligence',
  title: 'Protect Your Profit on',
  accent: 'Every Quotation',
  lead: 'Different customers and deals carry different levels of commercial risk. RFQ360 Pro allows you to define pricing rules based on:',
  factors: ['Customer Risk', 'Payment Terms', 'Lead Time', 'Base Margin', 'Additional Commercial Factors'],
  note: "Your sales team doesn't have to depend entirely on manual calculations or individual judgment.",
};

export const supplier = {
  eyebrow: 'Supplier Intelligence',
  title: 'Choose the Right Supplier,',
  accent: 'Not Just the Cheapest Supplier',
  lead: 'Compare multiple offers using commercial and operational factors.',
  factors: ['Price', 'Total landed cost', 'Delivery time', 'Availability', 'Compatibility', 'Supplier performance', 'Profitability'],
};

export const team = {
  eyebrow: 'Team Collaboration',
  title: 'Built for Your Entire',
  accent: 'Commercial Team',
  roles: [
    { title: 'Sales Team', icon: 'chat', detail: 'Manage customer RFQs, quotations, discounts and revisions.' },
    { title: 'Procurement Team', icon: 'cart', detail: 'Manage suppliers, supplier RFQs, responses and negotiation.' },
    { title: 'Commercial Team', icon: 'percent', detail: 'Review landed costs, margins and profitability.' },
    { title: 'Management', icon: 'trend', detail: 'Monitor RFQs, quotation performance and business results.' },
    { title: 'Administrators', icon: 'lock', detail: 'Manage users, roles, policies, master data and system configuration.' },
  ] satisfies IconItem[],
};
