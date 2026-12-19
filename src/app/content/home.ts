import { Detail } from '../data';

export type IconItem = Detail & { icon: string };

export const why = {
  eyebrow: 'Why RFQ360 Pro?',
  title: 'More Than',
  accent: 'RFQ Software',
  lead: 'RFQ360 Pro connects procurement activities with commercial intelligence.',
  items: [
    { title: 'Faster Quotations', icon: 'bolt', detail: 'Reduce time spent moving between emails, Excel sheets and documents.' },
    { title: 'Accurate Costing', icon: 'coins', detail: 'Know your real procurement cost before deciding your selling price.' },
    { title: 'Better Margins', icon: 'percent', detail: 'Apply commercial policies consistently.' },
    { title: 'Smarter Supplier Selection', icon: 'scale', detail: 'Compare suppliers using cost, delivery and profitability.' },
    { title: 'Complete Visibility', icon: 'dashboard', detail: 'Know exactly where every RFQ and quotation stands.' },
    { title: 'Better Accountability', icon: 'history', detail: 'Track assignments, changes, actions and revisions.' },
    { title: 'Standardized Processes', icon: 'book', detail: 'Reduce dependence on individual employees and manual calculations.' },
    { title: 'Scalable Platform', icon: 'layers', detail: 'Start with RFQ management and expand into purchasing, delivery and accounts.' },
  ] satisfies IconItem[],
};

export const gcc = {
  title: 'Built for Trading Businesses in',
  accent: 'Saudi Arabia and the GCC',
  lead: 'RFQ360 Pro supports commercial workflows commonly required by GCC trading and distribution businesses — making the platform particularly suitable for Saudi and GCC procurement environments.',
  items: ['SAR pricing', 'Multi-currency transactions', 'Exchange rates', 'SABER-related costing', 'Customs charges', 'Freight', 'Local transportation', 'Incoterms', 'Arabic-ready workflows', 'Multiple suppliers', 'International sourcing'],
};
