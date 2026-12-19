import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'RFQ360 Pro · Smart Procurement. Higher Profitability.', loadComponent: () => import('./pages/home.page').then((m) => m.HomePage) },
  { path: 'product', title: 'Product · RFQ360 Pro', loadComponent: () => import('./pages/product.page').then((m) => m.ProductPage) },
  { path: 'features', title: 'Features · RFQ360 Pro', loadComponent: () => import('./pages/features.page').then((m) => m.FeaturesPage) },
  { path: 'industries', title: 'Industries · RFQ360 Pro', loadComponent: () => import('./pages/industries.page').then((m) => m.IndustriesPage) },
  { path: 'pricing', title: 'Pricing · RFQ360 Pro', loadComponent: () => import('./pages/pricing.page').then((m) => m.PricingPage) },
  { path: 'about', title: 'About · RFQ360 Pro', loadComponent: () => import('./pages/about.page').then((m) => m.AboutPage) },
  { path: 'faq', title: 'FAQ · RFQ360 Pro', loadComponent: () => import('./pages/faq.page').then((m) => m.FaqPage) },
  { path: 'contact', title: 'Contact · RFQ360 Pro', loadComponent: () => import('./pages/contact.page').then((m) => m.ContactPage) },
  { path: '**', redirectTo: '' },
];
