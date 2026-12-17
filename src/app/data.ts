export type Detail = { title: string; detail: string };
export type Feature = Detail & { description: string; icon: string; position: string };
export type Capability = Detail & { description: string; icon: string; angle: number };
export type NavGroup = { label: string; items: Detail[] };
export type DialogState = { kind: 'detail'; item: Detail } | { kind: 'demo' } | { kind: 'login' };
export type OpenRequest = { state: DialogState; trigger: HTMLElement };

export const features: Feature[] = [
  { title: 'Personalized Walkthrough', description: 'Tailored to your business', icon: 'calendar', position: 'xl:left-[11%] xl:top-[3vw] xl:w-[20%]', detail: 'Walk through your procurement process, from receiving an RFQ to preparing a quote and managing the resulting order.' },
  { title: 'Live Demo', description: 'See RFQ360 Pro in action', icon: 'bolt', position: 'xl:left-[41%] xl:top-0 xl:w-[18%]', detail: 'Follow a sample RFQ as it moves through quotation, review, and purchase order management.' },
  { title: 'Implementation Plan', description: 'Timeline, setup and integration', icon: 'layers', position: 'xl:right-[11%] xl:top-[3vw] xl:w-[20%]', detail: 'Discuss rollout milestones, data setup, integration requirements, and how to prepare your team for launch.' },
  { title: 'Explore Key Features', description: 'RFQ, Quote, PO, Contracts & more', icon: 'play', position: 'xl:left-[3%] xl:top-[12.5vw] xl:w-[20%]', detail: 'Explore how RFQs, quotations, purchase orders, and contracts fit together in one commercial workflow.' },
  { title: 'Talk to Our Experts', description: 'Get answers to your questions', icon: 'headset', position: 'xl:right-[3%] xl:top-[12.5vw] xl:w-[20%]', detail: 'Bring questions about approvals, sourcing, integrations, or how RFQ360 Pro could fit your business.' },
];

// Cards placed along the globe's rim from the xl breakpoint. angle: degrees from the top of the globe, negative = left.
export const capabilities: Capability[] = [
  { title: 'Professional Quotation Engine', description: 'Clear, branded quotations', icon: 'receipt', angle: -18, detail: 'Generate branded PDF customer quotes automatically with customizable terms, itemised breakdowns, and margin rules.' },
  { title: 'GCC & SABER Ready', description: 'Built for Gulf and Saudi requirements', icon: 'shield', angle: 18, detail: 'Built for Saudi Arabia and GCC markets with SAR multi-currency support, exchange rates, SABER costing, and customs charges.' },
  { title: 'Multi-Supplier Cost Comparison', description: 'Compare supplier offers side by side', icon: 'bars', angle: -40, detail: 'Side-by-side evaluation of supplier quotes on price, payment terms, Incoterms, delivery timelines, and profitability.' },
  { title: 'Order & Delivery Tracking', description: 'Follow every order to delivery', icon: 'truck', angle: 40, detail: 'Convert accepted quotes into customer POs, manage vendor purchase orders, track shipment milestones, and confirm final delivery.' },
  { title: 'RFQ & Sourcing Management', description: 'Create, send and track RFQs', icon: 'document', angle: -60, detail: 'Centralise customer inquiries, assign sales engineers, issue supplier RFQs, and track every request status in real time.' },
  { title: 'Commercial Analytics & Visibility', description: 'Costs, margins and status at a glance', icon: 'trend', angle: 60, detail: 'Real-time analytics on win rates, gross margin analysis, sales performance, and complete commercial visibility.' },
];

// The capabilities in the order the suite section lists them (same items as the hero rim cards).
const byTitle = (title: string) => capabilities.find((item) => item.title === title)!;
export const suite: Capability[] = [
  'RFQ & Sourcing Management',
  'Multi-Supplier Cost Comparison',
  'GCC & SABER Ready',
  'Professional Quotation Engine',
  'Order & Delivery Tracking',
  'Commercial Analytics & Visibility',
].map(byTitle);

export const glance = [
  { value: 'End-to-End', label: 'Procurement' },
  { value: 'SAR / USD', label: 'Multi-Currency' },
  { value: 'Zero', label: 'Excel Dependence' },
  { value: 'SABER', label: '& GCC Ready' },
];

export const audiences = ['Trading Companies', 'Industrial Suppliers', 'Wholesale Distributors', 'GCC Sourcing Teams'];

export const navigation: NavGroup[] = [
  { label: 'Products', items: [
    { title: 'RFQ Management', detail: 'Capture requirements and organize incoming requests for quotation.' },
    { title: 'Quotations', detail: 'Prepare and review commercial quotes before sending them to customers.' },
    { title: 'Purchase Orders & Contracts', detail: 'Keep purchase orders and contract terms connected to your commercial workflow.' },
  ] },
  { label: 'Solutions', items: [
    { title: 'Procurement Teams', detail: 'Keep sourcing requests, supplier responses, and purchase decisions organized.' },
    { title: 'Commercial Teams', detail: 'Coordinate quoting, approvals, and order handoffs across your team.' },
  ] },
  { label: 'Industries', items: [
    { title: 'Trading', detail: 'Manage requests and quotes across suppliers and customers.' },
    { title: 'Distribution', detail: 'Coordinate sourcing, pricing, and purchase orders across your distribution workflow.' },
    { title: 'Industrial Supply', detail: 'Track detailed requirements and commercial terms for industrial orders.' },
  ] },
  { label: 'Resources', items: [features[0], features[2], features[4]] },
];

export const news: Detail = { title: "What's New", detail: 'Explore the RFQ360 Pro experience, from RFQs and quotations to purchase orders and contracts.' };

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const problem = {
  benefits: ['Reduce manual work', 'Improve quotation speed', 'Protect your margins', 'Gain complete visibility'],
  callout: {
    title: 'Sound familiar?',
    text: 'Supplier quotes buried in inboxes, landed-cost calculated in a dozen different spreadsheets, and no single place to see where every RFQ actually stands. RFQ360 Pro was built to fix exactly that.',
  },
};

export const workflow: Detail[] = [
  { title: 'Request', detail: 'Receive and manage customer RFQs.' },
  { title: 'Source', detail: 'Identify suppliers and issue supplier RFQs.' },
  { title: 'Receive', detail: 'Capture supplier pricing, delivery terms and commercial information.' },
  { title: 'Calculate', detail: 'Calculate the complete landed cost.' },
  { title: 'Analyze', detail: 'Apply commercial policies and calculate margins.' },
  { title: 'Select', detail: 'Compare supplier offers and select the best option.' },
  { title: 'Quote', detail: 'Generate professional customer quotations.' },
  { title: 'Win', detail: 'Convert approved quotations into customer orders.' },
  { title: 'Deliver', detail: 'Manage procurement, shipments and delivery.' },
  { title: 'Analyze', detail: 'Track profitability, delivery and business performance.' },
];

export type Phase = Detail & { label: string; tagline: string; icon: string; featured?: boolean };
export const phases: Phase[] = [
  { label: 'Phase 1', title: 'RFQ & Quotation Management', tagline: 'From Customer Request to Profitable Quotation', icon: 'document',
    detail: 'Transform complex RFQs into accurate, professional quotations through a structured workflow.' },
  { label: 'Phase 2', title: 'Order & Delivery Management', tagline: 'From Customer PO to Final Delivery', icon: 'truck',
    detail: 'Once the customer accepts the quotation, RFQ360 Pro continues the workflow.' },
  { label: 'Phase 3', title: 'Accounts & Business Visibility', tagline: 'Understand the Complete Commercial Picture', icon: 'trend', featured: true,
    detail: 'Bring financial and delivery visibility into one management view.' },
];
