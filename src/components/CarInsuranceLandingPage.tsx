import React from 'react';
import { Box, ThemeProvider } from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import theme from '../theme';
import Header from './Header/Header';
import HeroSection from './HeroSection/HeroSection';
import CustomerBenefits from './CustomerBenefits/CustomerBenefits';
import InformationSections from './InformationSections/InformationSections';
import ComparisonTable from './ComparisonTable/ComparisonTable';
import HowToChooseSection from './HowToChooseSection/HowToChooseSection';
import InclusionsExclusionsSection from './InclusionsExclusionsSection/InclusionsExclusionsSection';
import BuyingTipsSection from './BuyingTipsSection/BuyingTipsSection';
import PremiumCalculationSection from './PremiumCalculationSection/PremiumCalculationSection';
import FAQSection from './FAQSection/FAQSection';
import ReviewsSection from './ReviewsSection/ReviewsSection';
import CarModelsSection from './CarModelsSection/CarModelsSection';
import Footer from './Footer/Footer';
import { CarInsuranceLandingPageProps } from '../types/carInsurance';

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

const CarInsuranceLandingPage: React.FC<CarInsuranceLandingPageProps> = ({
  contactNumber,
  navigationItems,
  heroData,
  customerBenefits,
  comparisonData,
  premiumTable,
  faqCategories,
  faqData,
  reviewsData,
  carModels,
  productData,
  onQuoteSubmit,
  onNavigationClick,
  onReviewNavigation
}) => {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
          <Header
            contactNumber={contactNumber}
            navigationItems={navigationItems}
            onNavigationClick={onNavigationClick}
          />
          
          <HeroSection
            heroData={heroData}
            onQuoteSubmit={onQuoteSubmit}
          />
          
          <CustomerBenefits benefits={customerBenefits} />
          
          <InformationSections />
          
          <ComparisonTable comparisonData={comparisonData} />
          
          <HowToChooseSection />
          
          <InclusionsExclusionsSection />
          
          <BuyingTipsSection />
          
          <PremiumCalculationSection premiumTable={premiumTable} />
          
          <FAQSection
            faqCategories={faqCategories}
            faqData={faqData}
          />
          
          <ReviewsSection
            reviewsData={reviewsData}
            onReviewNavigation={onReviewNavigation}
          />
          
          <CarModelsSection carModels={carModels} />
          
          <Footer productData={productData} />
        </Box>
      </ThemeProvider>
    </CacheProvider>
  );
};

export default CarInsuranceLandingPage;