import React from 'react';
import { CssBaseline } from '@mui/material';
import CarInsuranceLandingPage from './components/CarInsuranceLandingPage';
import { mockRootProps } from './carInsuranceMockData';

const App: React.FC = () => {
  const handleQuoteSubmit = (formData: any) => {
    console.log('Quote form submitted:', formData);
    // Handle form submission
  };

  const handleNavigationClick = (item: string) => {
    console.log('Navigation clicked:', item);
    // Handle navigation
  };

  const handleReviewNavigation = (direction: 'prev' | 'next') => {
    console.log('Review navigation:', direction);
    // Handle review carousel navigation
  };

  return (
    <>
      <CssBaseline />
      <CarInsuranceLandingPage
        {...mockRootProps}
        onQuoteSubmit={handleQuoteSubmit}
        onNavigationClick={handleNavigationClick}
        onReviewNavigation={handleReviewNavigation}
      />
    </>
  );
};

export default App;