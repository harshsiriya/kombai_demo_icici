// Type definitions for the car insurance landing page

// Props types (data passed to components)
export interface HeroBenefit {
  text: string;
  isNew: boolean;
}

export interface NavigationItem {
  label: string;
  active: boolean;
}

export interface CustomerBenefit {
  title: string;
  subtitle: string;
  iconType: 'location' | 'instant' | 'support';
}

export interface ComparisonData {
  comprehensive: string[];
  thirdParty: string[];
}

export interface PremiumTableRow {
  capacity: string;
  premium: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Cover' | 'Premium' | 'Claims' | 'Policy';
}

export interface Review {
  name: string;
  rating: number;
  review: string;
}

export interface ReviewsData {
  rating: number;
  totalReviews: number;
  reviews: Review[];
}

export interface CarModel {
  name: string;
  image: string;
}

export interface ProductData {
  product: string;
  code: string;
  uin: string;
}

export interface HeroData {
  title: string;
  pricing: string;
  disclaimer: string;
  benefits: HeroBenefit[];
}

export interface RootProps {
  contactNumber: string;
  navigationItems: NavigationItem[];
  heroData: HeroData;
  customerBenefits: CustomerBenefit[];
  comparisonData: ComparisonData;
  premiumTable: PremiumTableRow[];
  faqCategories: string[];
  faqData: FAQItem[];
  reviewsData: ReviewsData;
  carModels: CarModel[];
  productData: ProductData[];
}

// Form data interface
export interface QuoteFormData {
  carRegistration: string;
  mobile: string;
  email: string;
  agreeToTerms: boolean;
}

// Component props interfaces
export interface CarInsuranceLandingPageProps extends RootProps {
  onQuoteSubmit?: (formData: QuoteFormData) => void;
  onNavigationClick?: (item: string) => void;
  onReviewNavigation?: (direction: 'prev' | 'next') => void;
}