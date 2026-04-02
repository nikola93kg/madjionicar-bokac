// Type definitions for the application

export interface NavLink {
  href: string;
  label: string;
}

export interface SocialLink {
  href: string;
  icon: string;
  label: string;
}

export interface ProgramCard {
  image: string;
  title: string;
  description: string;
}

export interface VideoItem {
  id: string;
  title: string;
  embedUrl: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  recaptchaToken?: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  general?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  error?: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface JsonLdSchema {
  '@context': string;
  '@type': string;
  [key: string]: any;
}
