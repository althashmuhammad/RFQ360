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
  { title: 'Professional Quotation Engine', description: 'Clear, branded quotations', icon: 'receipt', angle: -18, detail: 'Turn supplier prices into clear, branded customer quotations with your margins and terms applied.' },
  { title: 'GCC & SABER Ready', description: 'Built for Gulf and Saudi requirements', icon: 'shield', angle: 18, detail: 'Handle Gulf and Saudi requirements, including SABER conformity, as part of your quotation and order workflow.' },
  { title: 'Multi-Supplier Cost Comparison', description: 'Compare supplier offers side by side', icon: 'bars', angle: -40, detail: 'Line up offers from several suppliers side by side to compare prices, lead times and terms before you quote.' },
  { title: 'Order & Delivery Tracking', description: 'Follow every order to delivery', icon: 'truck', angle: 40, detail: 'Follow each purchase order from confirmation through shipment to delivery, in one place.' },
  { title: 'RFQ & Sourcing Management', description: 'Create, send and track RFQs', icon: 'document', angle: -60, detail: 'Create requests for quotation, send them to suppliers and track every response.' },
  { title: 'Commercial Analytics & Visibility', description: 'Costs, margins and status at a glance', icon: 'trend', angle: 60, detail: 'See costs, margins and the status of every RFQ, quote and order at a glance.' },
];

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
