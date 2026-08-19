export type AvailabilityStatus = 'IN STOCK' | 'LIMITED STOCK' | 'OUT OF STOCK' | 'COMING SOON';

export type FitnessGoal = 'BUILD MUSCLE' | 'LOSE FAT' | 'PRE-WORKOUT' | 'RECOVERY' | 'STRENGTH' | 'ENDURANCE' | 'GENERAL WELLNESS';

export type ContactMethod = 'WhatsApp' | 'Phone Call' | 'Email';

export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory?: string;
  description: string;
  shortDescription: string;
  image: string;
  additionalImages?: string[];
  sizes: string[];
  flavors: string[];
  benefits: string[];
  highlights: string[];
  goals: FitnessGoal[];
  availability: AvailabilityStatus;
  featured: boolean;
  bestSeller: boolean;
  trending: boolean;
  displayOrder: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}

export interface Brand {
  id: string;
  name: string;
  logo?: string;
}

export type LeadStatus = 
  | 'NEW' 
  | 'CONTACTED' 
  | 'FOLLOW-UP' 
  | 'QUALIFIED' 
  | 'CONVERTED' 
  | 'CLOSED' 
  | 'NOT INTERESTED';

export interface LeadNote {
  id: string;
  date: string;
  content: string;
}

export interface LeadActivity {
  id: string;
  date: string;
  type: 'CREATED' | 'STATUS_CHANGE' | 'NOTE_ADDED' | 'ASSIGNED' | 'FOLLOW_UP_SCHEDULED';
  details: string;
}

export interface Lead {
  id: string;
  date: string;
  name: string;
  mobile: string;
  email: string;
  age?: string;
  goal: string;
  interest: string;
  experienceLevel: ExperienceLevel;
  budget?: string;
  message?: string;
  preferredContact: ContactMethod;
  status: LeadStatus;
  assignedTo?: string;
  lastContact?: string;
  followUpDate?: string;
  notes: LeadNote[];
  activity: LeadActivity[];
  source: 'RECOMMENDATION_FORM' | 'PRODUCT_ENQUIRY' | 'WHATSAPP' | 'DIRECT';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  image?: string;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  date: string;
  excerpt: string;
  content: string;
}

export interface CmsHero {
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage?: string;
}

export interface CmsSettings {
  whatsappNumber: string;
  whatsappMessageTemplate: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
}

export interface CmsData {
  hero: CmsHero;
  settings: CmsSettings;
}
