import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Card,
  Rating,
  Button,
  IconButton,
  Divider,
  useMediaQuery,
  useTheme,
  Container,
  Avatar
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StarIcon from '@mui/icons-material/Star';
import { ReviewsData } from '../../types/carInsurance';

const SectionContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  padding: theme.spacing(6, 3),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4, 2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 2)
  }
}));

const ReviewCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 10,
  boxShadow: 'none',
  border: 'none',
  backgroundColor: theme.palette.common.white,
  minHeight: 200,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  position: 'relative',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2.5),
    minHeight: 180
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    minHeight: 160
  }
}));

const NavigationButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  boxShadow: '-5px 0px 10px rgba(0, 0, 0, 0.10)',
  width: 50,
  height: 50,
  '&:hover': {
    backgroundColor: theme.palette.grey[50]
  },
  [theme.breakpoints.down('md')]: {
    width: 40,
    height: 40
  },
  [theme.breakpoints.down('sm')]: {
    width: 36,
    height: 36
  }
}));

const MobileNavigationButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  width: 44,
  height: 44,
  '&:hover': {
    backgroundColor: theme.palette.primary.dark
  },
  '&:disabled': {
    backgroundColor: theme.palette.grey[300],
    color: theme.palette.grey[500]
  }
}));

const ReadAllButton = styled(Button)(({ theme }) => ({
  color: theme.palette.primary.main,
  textDecoration: 'underline',
  fontSize: '16px',
  fontWeight: 700,
  textTransform: 'none',
  '&:hover': {
    backgroundColor: 'transparent',
    textDecoration: 'underline'
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '14px'
  }
}));

const RatingContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  borderRadius: 12,
  padding: theme.spacing(3),
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2)
  }
}));

const QuoteIcon = styled(Box)(({ theme }) => ({
  width: 49,
  height: 41,
  backgroundColor: theme.palette.primary.main,
  borderRadius: 4,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'absolute',
  bottom: theme.spacing(2),
  right: theme.spacing(2),
  [theme.breakpoints.down('sm')]: {
    width: 36,
    height: 30,
    bottom: theme.spacing(1.5),
    right: theme.spacing(1.5)
  }
}));

interface ReviewsSectionProps {
  reviewsData: ReviewsData;
  onReviewNavigation?: (direction: 'prev' | 'next') => void;
}

const ReviewsSection: React.FC<ReviewsSectionProps> = ({ 
  reviewsData, 
  onReviewNavigation 
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  // Determine how many reviews to show based on screen size
  const reviewsPerView = isMobile ? 1 : 2;
  const totalPages = Math.ceil(reviewsData.reviews.length / reviewsPerView);

  const handleNavigation = (direction: 'prev' | 'next') => {
    if (direction === 'next') {
      setCurrentReviewIndex((prev) => 
        prev < reviewsData.reviews.length - reviewsPerView ? prev + 1 : 0
      );
    } else {
      setCurrentReviewIndex((prev) => 
        prev > 0 ? prev - 1 : Math.max(0, reviewsData.reviews.length - reviewsPerView)
      );
    }
    onReviewNavigation?.(direction);
  };

  const visibleReviews = reviewsData.reviews.slice(
    currentReviewIndex, 
    currentReviewIndex + reviewsPerView
  );

  const canGoPrev = currentReviewIndex > 0;
  const canGoNext = currentReviewIndex < reviewsData.reviews.length - reviewsPerView;

  return (
    <SectionContainer>
      <Container maxWidth="xl">
        <Stack spacing={{ xs: 3, md: 4 }}>
          {/* Header */}
          <Stack spacing={2} alignItems="center" textAlign="center">
            <Typography 
              variant="h2"
              sx={{
                fontSize: { xs: '24px', sm: '28px', md: '36px' },
                lineHeight: { xs: 1.2, md: 1.1 }
              }}
            >
              Ratings and reviews
            </Typography>
            
            <RatingContainer>
              <Stack 
                direction={{ xs: 'column', sm: 'row' }} 
                alignItems="center" 
                spacing={{ xs: 2, sm: 3 }}
              >
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography 
                    variant="h3" 
                    sx={{ 
                      fontSize: { xs: '24px', sm: '28px', md: '30px' }, 
                      fontWeight: 400 
                    }}
                  >
                    {reviewsData.rating}
                  </Typography>
                  <StarIcon sx={{ 
                    color: 'warning.main', 
                    fontSize: { xs: 24, sm: 26, md: 28 }
                  }} />
                </Stack>
                
                <Divider 
                  orientation={isSmall ? "horizontal" : "vertical"} 
                  flexItem 
                  sx={{ 
                    height: { sm: 26 }, 
                    width: { xs: 60, sm: 'auto' },
                    my: 'auto' 
                  }} 
                />
                
                <Stack alignItems={{ xs: 'center', sm: 'flex-start' }}>
                  <Typography 
                    variant="body2" 
                    color="text.primary"
                    sx={{ fontSize: { xs: '13px', sm: '14px' } }}
                  >
                    {reviewsData.totalReviews} reviews
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary"
                    sx={{ fontSize: { xs: '12px', sm: '14px' } }}
                  >
                    Based on {reviewsData.totalReviews} reviews
                  </Typography>
                </Stack>
              </Stack>
            </RatingContainer>
          </Stack>

          {/* Reviews Carousel */}
          <Box sx={{ position: 'relative' }}>
            {/* Desktop Navigation */}
            {!isMobile && (
              <Stack direction="row" alignItems="center" spacing={3}>
                <NavigationButton 
                  onClick={() => handleNavigation('prev')}
                  disabled={!canGoPrev}
                  sx={{ 
                    opacity: canGoPrev ? 1 : 0.5,
                    cursor: canGoPrev ? 'pointer' : 'not-allowed'
                  }}
                >
                  <ArrowBackIcon />
                </NavigationButton>

                <Stack direction="row" spacing={4} sx={{ flex: 1 }}>
                  {visibleReviews.map((review, index) => (
                    <ReviewCard key={currentReviewIndex + index} sx={{ flex: 1 }}>
                      <Stack spacing={2} sx={{ flex: 1 }}>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar 
                            sx={{ 
                              width: 40, 
                              height: 40, 
                              bgcolor: 'primary.main',
                              fontSize: '16px',
                              fontWeight: 600
                            }}
                          >
                            {review.name.charAt(0)}
                          </Avatar>
                          <Stack sx={{ flex: 1 }}>
                            <Typography 
                              variant="h6" 
                              color="primary.main"
                              sx={{ fontSize: '16px', fontWeight: 600 }}
                            >
                              {review.name}
                            </Typography>
                            <Rating 
                              value={review.rating} 
                              readOnly 
                              size="small"
                              sx={{ color: 'warning.main' }}
                            />
                          </Stack>
                        </Stack>
                        
                        <Typography 
                          variant="body1" 
                          sx={{ 
                            lineHeight: 1.5,
                            fontSize: { xs: '14px', md: '16px' },
                            flex: 1
                          }}
                        >
                          {review.review}
                        </Typography>
                      </Stack>
                      
                      <QuoteIcon>
                        <Typography 
                          variant="h4" 
                          color="white"
                          sx={{ fontSize: { xs: '20px', md: '24px' } }}
                        >
                          "
                        </Typography>
                      </QuoteIcon>
                    </ReviewCard>
                  ))}
                </Stack>

                <NavigationButton 
                  onClick={() => handleNavigation('next')}
                  disabled={!canGoNext}
                  sx={{ 
                    boxShadow: '5px 0px 10px rgba(0, 0, 0, 0.10)',
                    opacity: canGoNext ? 1 : 0.5,
                    cursor: canGoNext ? 'pointer' : 'not-allowed'
                  }}
                >
                  <ArrowForwardIcon />
                </NavigationButton>
              </Stack>
            )}

            {/* Mobile Layout */}
            {isMobile && (
              <Stack spacing={3}>
                <Box sx={{ overflow: 'hidden' }}>
                  {visibleReviews.map((review, index) => (
                    <ReviewCard key={currentReviewIndex + index}>
                      <Stack spacing={2} sx={{ flex: 1 }}>
                        <Stack direction="row" alignItems="center" spacing={2}>
                          <Avatar 
                            sx={{ 
                              width: { xs: 36, sm: 40 }, 
                              height: { xs: 36, sm: 40 }, 
                              bgcolor: 'primary.main',
                              fontSize: { xs: '14px', sm: '16px' },
                              fontWeight: 600
                            }}
                          >
                            {review.name.charAt(0)}
                          </Avatar>
                          <Stack sx={{ flex: 1 }}>
                            <Typography 
                              variant="h6" 
                              color="primary.main"
                              sx={{ fontSize: { xs: '14px', sm: '16px' }, fontWeight: 600 }}
                            >
                              {review.name}
                            </Typography>
                            <Rating 
                              value={review.rating} 
                              readOnly 
                              size="small"
                              sx={{ color: 'warning.main' }}
                            />
                          </Stack>
                        </Stack>
                        
                        <Typography 
                          variant="body1" 
                          sx={{ 
                            lineHeight: 1.5,
                            fontSize: { xs: '13px', sm: '14px' },
                            flex: 1,
                            pr: { xs: 5, sm: 6 }
                          }}
                        >
                          {review.review}
                        </Typography>
                      </Stack>
                      
                      <QuoteIcon>
                        <Typography 
                          variant="h4" 
                          color="white"
                          sx={{ fontSize: { xs: '16px', sm: '20px' } }}
                        >
                          "
                        </Typography>
                      </QuoteIcon>
                    </ReviewCard>
                  ))}
                </Box>

                {/* Mobile Navigation */}
                <Stack direction="row" justifyContent="center" spacing={2}>
                  <MobileNavigationButton 
                    onClick={() => handleNavigation('prev')}
                    disabled={!canGoPrev}
                  >
                    <ArrowBackIcon fontSize="small" />
                  </MobileNavigationButton>
                  <MobileNavigationButton 
                    onClick={() => handleNavigation('next')}
                    disabled={!canGoNext}
                  >
                    <ArrowForwardIcon fontSize="small" />
                  </MobileNavigationButton>
                </Stack>
              </Stack>
            )}
          </Box>

          {/* Pagination dots */}
          <Stack direction="row" justifyContent="center" spacing={1}>
            {Array.from({ length: totalPages }).map((_, index) => (
              <Box
                key={index}
                sx={{
                  width: { xs: 6, sm: 8 },
                  height: { xs: 6, sm: 8 },
                  borderRadius: '50%',
                  bgcolor: index === Math.floor(currentReviewIndex / reviewsPerView) 
                    ? 'primary.main' 
                    : 'grey.300',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onClick={() => setCurrentReviewIndex(index * reviewsPerView)}
              />
            ))}
          </Stack>

          <Stack alignItems="center">
            <ReadAllButton>
              Read all reviews
            </ReadAllButton>
          </Stack>
        </Stack>
      </Container>
    </SectionContainer>
  );
};

export default ReviewsSection;