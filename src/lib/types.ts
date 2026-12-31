export type Status = "draft" | "published";
export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
}
export interface Reference {
  label: string;
  url: string;
}
export interface Article {
  id: string;
  slug: string;
  title: string;
  category_slug: string;
  intro: string;
  body: string;
  key_takeaways: string[];
  references: Reference[];
  author: string;
  medical_reviewer: string | null;
  review_status?: "draft_pending_review" | "pending_medical_review" | "reviewed" | "approved";
  image_url: string | null;
  published_at: string;
  last_reviewed_at: string | null;
  status: Status;
  featured: boolean;
  is_sponsored: boolean;
  sponsor_name: string | null;
  lang: string;
  is_sample?: boolean;
}
export interface Video {
  id: string;
  title: string;
  description: string;
  category_slug: string;
  video_url: string | null;
  thumbnail_url: string | null;
  published_at: string;
  status: Status;
  featured: boolean;
  is_sample?: boolean;
  verification_status?: "pending_verification" | "verified" | "unverified";
  verification_source?: string | null;
}
export interface Resource {
  id: string;
  title: string;
  description: string;
  category_slug: string;
  file_url: string | null;
  thumbnail_url?: string | null;
  source_name?: string | null;
  is_available: boolean;
  is_paid: boolean;
  price_cents: number | null;
  currency: string;
  published_at: string;
  status: Status;
  featured: boolean;
  is_sample?: boolean;
}
export interface Clinic {
  id: string;
  name: string;
  county: string;
  town: string;
  address?: string | null;
  facility_type: string;
  services: string[];
  phone: string | null;
  email: string | null;
  website?: string | null;
  opening_hours: string | null;
  map_url: string | null;
  verification_status: "pending_verification" | "unverified" | "verified";
  verification_source?: string | null;
  last_verified_at: string | null;
  status: Status;
}
export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
  source_label: string | null;
  source_url: string | null;
  category_slug: string;
  status: Status;
  reviewed: boolean;
  is_sample?: boolean;
}
export interface SocialLink {
  id: string;
  platform: string;
  handle: string | null;
  url: string | null;
  confirmed: boolean;
  sort_order: number;
}
