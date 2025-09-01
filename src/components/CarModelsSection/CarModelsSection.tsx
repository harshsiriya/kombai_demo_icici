import React from 'react';
import { 
  Box, 
  Typography, 
  Stack, 
  Card, 
  Chip,
  useMediaQuery,
  useTheme,
  Container
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { CarModel } from '../../types/carInsurance';

const SectionContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.secondary.main,
  padding: theme.spacing(6, 3),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4, 2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 2)
  }
}));

const CarModelCard = styled(Card)(({ theme }) => ({
  borderRadius: 10,
  padding: theme.spacing(2),
  minHeight: 78,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  boxShadow: 'none',
  border: 'none',
  backgroundColor: theme.palette.common.white,
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  '&:hover': {
    boxShadow: theme.shadows[2],
    transform: 'translateY(-2px)'
  },
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(1.5),
    minHeight: 70,
    gap: theme.spacing(1.5)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5),
    minHeight: 65,
    gap: theme.spacing(1)
  }
}));

const PopularSearchesSection = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  padding: theme.spacing(6, 3),
  position: 'relative',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4, 2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 2)
  }
}));

const ResponsiveImage = styled('img')(({ theme }) => ({
  width: '100%',
  height: 'auto',
  maxWidth: 290,
  [theme.breakpoints.down('lg')]: {
    maxWidth: 250
  },
  [theme.breakpoints.down('md')]: {
    maxWidth: 200
  },
  [theme.breakpoints.down('sm')]: {
    maxWidth: 180
  }
}));

const CarImage = styled('img')(({ theme }) => ({
  maxWidth: '100%',
  maxHeight: '100%',
  objectFit: 'contain',
  [theme.breakpoints.down('sm')]: {
    maxWidth: '90%',
    maxHeight: '90%'
  }
}));

const SearchChip = styled(Chip)(({ theme }) => ({
  fontSize: '12px',
  fontWeight: 500,
  height: 28,
  cursor: 'pointer',
  backgroundColor: theme.palette.common.white,
  border: `1px solid ${theme.palette.grey[200]}`,
  '&:hover': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    borderColor: theme.palette.primary.main
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '11px',
    height: 24
  }
}));

interface CarModelsSectionProps {
  carModels: CarModel[];
}

const CarModelsSection: React.FC<CarModelsSectionProps> = ({ carModels }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  const isExtraSmall = useMediaQuery(theme.breakpoints.down(480));

  const popularSearches = [
    "Health Insurance", "Bike Insurance", "Travel Insurance", "Vehicle Insurance", 
    "Car Insurance Blogs", "Zero Depreciation Car Insurance",
    "Car Insurance Calculator", "Comprehensive Car Insurance", "Roadside Assistance", 
    "Engine Protect Car Insurance", "Third-Party Car Insurance",
    "Cashless Car Insurance", "Model based Car Insurance", "Car Insurance In Ahmedabad", 
    "Car Insurance In Jaipur", "Car Insurance Coverage",
    "Second Hand Car Insurance", "Car Insurance In Nashik", "Consumable Car Insurance", 
    "IDV In Car Insurance", "Car Insurance In Gurgaon", "No Claim Bonus In Car Insurance"
  ];

  // Determine grid layout based on screen size
  const getGridColumns = () => {
    if (isExtraSmall) return 1;
    if (isSmall) return 2;
    if (isMobile) return 2;
    return 4;
  };

  const gridColumns = getGridColumns();
  
  // Create rows of car models based on grid columns
  const createCarModelRows = () => {
    const extendedModels = [...carModels];
    // Extend the array to have enough models for display
    while (extendedModels.length < 8) {
      extendedModels.push(...carModels.slice(0, Math.min(carModels.length, 8 - extendedModels.length)));
    }
    
    const rows = [];
    for (let i = 0; i < extendedModels.length; i += gridColumns) {
      rows.push(extendedModels.slice(i, i + gridColumns));
    }
    return rows.slice(0, Math.ceil(8 / gridColumns)); // Limit to show 8 models total
  };

  const carModelRows = createCarModelRows();

  return (
    <>
      {/* Popular Searches */}
      <PopularSearchesSection>
        <Container maxWidth="xl">
          <Stack spacing={{ xs: 3, md: 4 }}>
            <Stack 
              direction={{ xs: 'column', md: 'row' }} 
              alignItems={{ xs: 'center', md: 'flex-start' }}
              spacing={{ xs: 3, md: 4 }}
            >
              <Box sx={{ 
                width: { xs: '100%', md: 290 },
                maxWidth: { xs: 250, sm: 290 },
                display: 'flex',
                justifyContent: 'center'
              }}>
                <ResponsiveImage 
                  src="/images/character-illustration.svg" 
                  alt="Popular Searches"
                />
              </Box>
              
              <Stack sx={{ flex: 1, width: '100%' }}>
                <Typography 
                  variant="h2" 
                  sx={{ 
                    mb: 3,
                    fontSize: { xs: '24px', sm: '28px', md: '36px' },
                    lineHeight: { xs: 1.2, md: 1.1 },
                    textAlign: { xs: 'center', md: 'left' }
                  }}
                >
                  Popular Searches
                </Typography>
                
                {/* Responsive chip layout */}
                <Box sx={{ 
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: { xs: 1, sm: 1.5 },
                  justifyContent: { xs: 'center', md: 'flex-start' }
                }}>
                  {popularSearches.map((search, index) => (
                    <SearchChip
                      key={index}
                      label={search}
                      size="small"
                      variant="outlined"
                    />
                  ))}
                </Box>
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </PopularSearchesSection>

      {/* Car Models */}
      <SectionContainer>
        <Container maxWidth="xl">
          <Stack spacing={{ xs: 3, md: 4 }}>
            <Typography 
              variant="h2" 
              textAlign="center" 
              color="white"
              sx={{
                fontSize: { xs: '24px', sm: '28px', md: '36px' },
                lineHeight: { xs: 1.2, md: 1.1 },
                px: { xs: 1, sm: 2 }
              }}
            >
              Car Insurance for Popular Models in India
            </Typography>

            <Stack spacing={{ xs: 2, md: 3 }}>
              {carModelRows.map((row, rowIndex) => (
                <Stack 
                  key={rowIndex}
                  direction="row" 
                  spacing={{ xs: 1.5, sm: 2, md: 3 }}
                  justifyContent="center"
                  sx={{
                    flexWrap: { xs: 'wrap', md: 'nowrap' },
                    '& > *': {
                      flex: { xs: `0 0 calc(50% - ${theme.spacing(1)})`, sm: `0 0 calc(50% - ${theme.spacing(1)})`, md: '1' },
                      maxWidth: { xs: 'calc(50% - 8px)', sm: 'calc(50% - 8px)', md: 313 }
                    }
                  }}
                >
                  {row.map((model, index) => (
                    <CarModelCard key={`${rowIndex}-${index}`}>
                      <Box sx={{ 
                        width: { xs: 60, sm: 80, md: 100 }, 
                        height: { xs: 40, sm: 50, md: 56 }, 
                        display: 'flex', 
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <CarImage 
                          src={model.image} 
                          alt={model.name}
                        />
                      </Box>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontSize: { xs: '13px', sm: '14px', md: '16px' }, 
                          lineHeight: { xs: '16px', sm: '18px', md: '20px' },
                          fontWeight: 600,
                          flex: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {model.name}
                      </Typography>
                    </CarModelCard>
                  ))}
                </Stack>
              ))}
            </Stack>

            {/* Show more button for mobile */}
            {isMobile && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'white',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    fontSize: { xs: '13px', sm: '14px' },
                    '&:hover': {
                      color: 'grey.200'
                    }
                  }}
                >
                  View all car models
                </Typography>
              </Box>
            )}
          </Stack>
        </Container>
      </SectionContainer>
    </>
  );
};

export default CarModelsSection;