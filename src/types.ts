/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface DesignStyle {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
}

export interface PresetRoom {
  id: string;
  name: string;
  beforeImage: string;
  afterImage: string;
  tags: string[];
  description: string;
}

export interface TransformationTab {
  id: string;
  label: string;
  title: string;
  description: string;
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}

export interface VideoReview {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  videoUrl: string;
}

export interface PricingPlan {
  name: string;
  priceMonthly: number;
  priceYearly: number;
  description: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}
