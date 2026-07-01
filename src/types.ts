export interface CoreModule {
  id: string;
  title: string;
  description: string;
  details: string[];
  features: string[];
  icon: string;
}

export interface SpecialtyModule {
  title: string;
  category: 'Clinical' | 'Administrative' | 'Financial' | 'Operations';
  description: string;
  icon: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}

export interface IntegrationItem {
  title: string;
  category: 'Odoo Native' | 'Hardware' | 'Standards';
  description: string;
  icon: string;
}

export interface PricingPlan {
  title: string;
  price: string;
  period: string;
  includes: string[];
  cta: string;
  badge?: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  facility: string;
  location: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LeadSubmission {
  id: string;
  type: 'demo' | 'sales';
  organization: string; // Map to Hospital Name / Organization
  contactPerson: string;
  email: string;
  phone: string;
  facilityType?: string;
  branches?: string;
  message?: string;
  requirements?: string;
  status: 'New' | 'Contacted' | 'Demo Scheduled' | 'Qualified' | 'Closed Won';
  createdAt: string;
}
