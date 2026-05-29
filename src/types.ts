export interface Service {
  id: string;
  title: string;
  category: "engineering" | "cloud" | "automation" | "consulting";
  description: string;
  fullDetails: string;
  iconName: string; // Lucide icon reference
  priceEstimate: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  isPopular?: boolean;
}

export interface InquiryLog {
  id: string;
  name: string;
  email: string;
  company: string;
  selectedService: string;
  budget: string;
  details: string;
  createdAt: string;
  aiProposal?: string;
  aiTimeline?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}
