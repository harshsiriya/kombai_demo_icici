import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Stack, 
  Card, 
  Button, 
  IconButton,
  useMediaQuery,
  useTheme,
  Container,
  Fade
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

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

const InfoCard = styled(Card)(({ theme }) => ({
  borderRadius: 20,
  padding: theme.spacing(4),
  boxShadow: 'none',
  border: 'none',
  backgroundColor: theme.palette.common.white,
  position: 'relative',
  [theme.breakpoints.down('md')]: {
    borderRadius: 15,
    padding: theme.spacing(3)
  },
  [theme.breakpoints.down('sm')]: {
    borderRadius: 12,
    padding: theme.spacing(2.5)
  }
}));

const CarInsuranceSection = styled(Box)(({ theme }) => ({
  backgroundColor: '#fff2eb',
  padding: theme.spacing(6, 3),
  position: 'relative',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4, 2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 2)
  }
}));

const NavigationButton = styled(IconButton)(({ theme }) => ({
  minWidth: 50,
  height: 50,
  borderRadius: '50%',
  backgroundColor: theme.palette.common.white,
  boxShadow: '-5px 0px 10px rgba(0, 0, 0, 0.10)',
  '&:hover': {
    backgroundColor: theme.palette.grey[50]
  },
  '&:disabled': {
    backgroundColor: theme.palette.grey[200],
    color: theme.palette.grey[400]
  },
  [theme.breakpoints.down('md')]: {
    minWidth: 40,
    height: 40
  },
  [theme.breakpoints.down('sm')]: {
    minWidth: 36,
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

const ResponsiveImage = styled('img')(({ theme }) => ({
  width: '100%',
  height: 'auto',
  maxWidth: 450,
  [theme.breakpoints.down('lg')]: {
    maxWidth: 380
  },
  [theme.breakpoints.down('md')]: {
    maxWidth: 320
  },
  [theme.breakpoints.down('sm')]: {
    maxWidth: 280
  }
}));

const PolicyImage = styled('img')(({ theme }) => ({
  width: '100%',
  height: 'auto',
  maxWidth: 170,
  [theme.breakpoints.down('md')]: {
    maxWidth: 140
  },
  [theme.breakpoints.down('sm')]: {
    maxWidth: 120
  }
}));

const InformationSections: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [currentPolicyIndex, setCurrentPolicyIndex] = useState(0);

  // Mock data for different policy types (can be moved to props later)
  const policyTypes = [
    {
      title: "Comprehensive car insurance policy",
      image: "/images/comprehensive-car.svg",
      description1: "Comprehensive car insurance, also known as a private car package policy, is a type of auto insurance that provides complete coverage for your vehicle. It is an optional car insurance policy but is highly recommended for car owners who want the best protection for their four-wheelers.",
      description2: "Comprehensive car insurance covers damage caused by natural disasters, accidents, theft, fire, and other such incidents. It covers damages to both your vehicle and third-party vehicles and property. This car insurance policy also covers third-party liabilities, which will cover any legal costs or compensation you may be liable for in case of an accident caused due to your fault. In addition, some comprehensive policies also offer additional benefits such as roadside assistance, towing service and more. Even though comprehensive insurance policies tend to be more expensive than Third-Party Liability or Standalone Own Damage policies, but they offer broader coverage."
    },
    {
      title: "Third-party car insurance policy",
      image: "/images/comprehensive-car.svg", // Using same image as placeholder
      description1: "Third-party car insurance is a mandatory insurance policy that covers damages caused to third parties in case of an accident. This policy is legally required for all vehicle owners in India and provides financial protection against legal liabilities.",
      description2: "This policy covers bodily injury or death of third parties, damage to third-party property, and legal expenses arising from accidents. While it doesn't cover damages to your own vehicle, it's essential for legal compliance and provides basic financial protection against third-party claims."
    }
  ];

  const handlePolicyNavigation = (direction: 'prev' | 'next') => {
    if (direction === 'next') {
      setCurrentPolicyIndex((prev) => (prev + 1) % policyTypes.length);
    } else {
      setCurrentPolicyIndex((prev) => (prev - 1 + policyTypes.length) % policyTypes.length);
    }
  };

  const currentPolicy = policyTypes[currentPolicyIndex];

  return (
    <>
      {/* What is car insurance section */}
      <SectionContainer>
        <Container maxWidth="xl">
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: 4, md: 6 }}
            alignItems="center"
          >
            <Box sx={{ 
              flex: { md: 1 },
              width: { xs: '100%', md: 'auto' },
              display: 'flex',
              justifyContent: 'center'
            }}>
              <ResponsiveImage 
                src="/images/car-illustration.svg" 
                alt="Car Insurance"
              />
            </Box>
            
            <Box sx={{ 
              flex: { md: 1 },
              width: { xs: '100%', md: 'auto' }
            }}>
              <Typography 
                variant="h2" 
                sx={{ 
                  mb: { xs: 2, md: 3 },
                  fontSize: { xs: '24px', sm: '28px', md: '36px' },
                  lineHeight: { xs: 1.2, md: 1.1 },
                  textAlign: { xs: 'center', md: 'left' }
                }}
              >
                What is car insurance?
              </Typography>
              <Typography 
                variant="body1" 
                sx={{ 
                  lineHeight: { xs: 1.5, md: 1.6 },
                  fontSize: { xs: '14px', sm: '15px', md: '16px' },
                  textAlign: { xs: 'left', md: 'left' }
                }}
              >
                A comprehensive car insurance policy, also known as motor package insurance, saves you money 
                when your car is damaged in an accident or natural calamity. It also covers your vehicle against theft 
                and burglary. At times, you may end up hurting others or damaging property in an accident. A car 
                insurance policy covers such third-party liabilities as well. If you own a car in India, having third party 
                car insurance is a must for you. That's why it's crucial to buy and renew your policy on time to stay 
                on the right side of the law and be covered against car damages. At an affordable premium, our 
                reliable car insurance policy protects you against all these risks so that you can drive worry-free. 
                Apart from comprehensive car insurance, third-party only and own-damage only car insurance 
                policies are also available. You can choose the policy type as per your needs.
              </Typography>
            </Box>
          </Stack>
        </Container>
      </SectionContainer>

      {/* What are the different types section */}
      <CarInsuranceSection>
        <Container maxWidth="xl">
          <Stack spacing={{ xs: 3, md: 4 }}>
            <Typography 
              variant="h2" 
              textAlign="center" 
              sx={{ 
                mb: { xs: 2, md: 4 },
                fontSize: { xs: '24px', sm: '28px', md: '36px' },
                lineHeight: { xs: 1.2, md: 1.1 },
                px: { xs: 1, sm: 2 }
              }}
            >
              What are the different types of car insurance policies?
            </Typography>

            {/* Desktop Layout */}
            {!isMobile && (
              <Box sx={{ position: 'relative' }}>
                <Stack direction="row" alignItems="center" spacing={3}>
                  <NavigationButton 
                    onClick={() => handlePolicyNavigation('prev')}
                    disabled={policyTypes.length <= 1}
                  >
                    <ArrowBackIcon />
                  </NavigationButton>

                  <Box sx={{ flex: 1 }}>
                    <Fade in={true} key={currentPolicyIndex}>
                      <InfoCard>
                        <Stack direction="row" spacing={4}>
                          <Box sx={{ 
                            width: { md: 170, lg: 170 },
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}>
                            <PolicyImage 
                              src={currentPolicy.image}
                              alt={currentPolicy.title}
                            />
                          </Box>
                          
                          <Stack sx={{ flex: 1 }} spacing={2}>
                            <Typography 
                              variant="h4"
                              sx={{ 
                                fontSize: { md: '18px', lg: '20px' },
                                lineHeight: 1.3
                              }}
                            >
                              {currentPolicy.title}
                            </Typography>
                            <Typography 
                              variant="body1" 
                              sx={{ 
                                mb: 2,
                                fontSize: { md: '14px', lg: '16px' },
                                lineHeight: 1.5
                              }}
                            >
                              {currentPolicy.description1}
                            </Typography>
                            <Typography 
                              variant="body1"
                              sx={{ 
                                fontSize: { md: '14px', lg: '16px' },
                                lineHeight: 1.5
                              }}
                            >
                              {currentPolicy.description2}
                            </Typography>
                          </Stack>
                        </Stack>
                      </InfoCard>
                    </Fade>
                  </Box>

                  <NavigationButton 
                    onClick={() => handlePolicyNavigation('next')}
                    disabled={policyTypes.length <= 1}
                    sx={{ boxShadow: '5px 0px 10px rgba(0, 0, 0, 0.10)' }}
                  >
                    <ArrowForwardIcon />
                  </NavigationButton>
                </Stack>
              </Box>
            )}

            {/* Mobile Layout */}
            {isMobile && (
              <Stack spacing={3}>
                <Fade in={true} key={currentPolicyIndex}>
                  <InfoCard>
                    <Stack spacing={3}>
                      <Box sx={{ 
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center'
                      }}>
                        <PolicyImage 
                          src={currentPolicy.image}
                          alt={currentPolicy.title}
                        />
                      </Box>
                      
                      <Stack spacing={2}>
                        <Typography 
                          variant="h4"
                          textAlign="center"
                          sx={{ 
                            fontSize: { xs: '16px', sm: '18px' },
                            lineHeight: 1.3,
                            fontWeight: 600
                          }}
                        >
                          {currentPolicy.title}
                        </Typography>
                        <Typography 
                          variant="body1" 
                          sx={{ 
                            fontSize: { xs: '13px', sm: '14px' },
                            lineHeight: 1.5,
                            textAlign: 'left'
                          }}
                        >
                          {currentPolicy.description1}
                        </Typography>
                        <Typography 
                          variant="body1"
                          sx={{ 
                            fontSize: { xs: '13px', sm: '14px' },
                            lineHeight: 1.5,
                            textAlign: 'left'
                          }}
                        >
                          {currentPolicy.description2}
                        </Typography>
                      </Stack>
                    </Stack>
                  </InfoCard>
                </Fade>

                {/* Mobile Navigation */}
                {policyTypes.length > 1 && (
                  <Stack direction="row" justifyContent="center" spacing={2}>
                    <MobileNavigationButton 
                      onClick={() => handlePolicyNavigation('prev')}
                    >
                      <ArrowBackIcon fontSize="small" />
                    </MobileNavigationButton>
                    <MobileNavigationButton 
                      onClick={() => handlePolicyNavigation('next')}
                    >
                      <ArrowForwardIcon fontSize="small" />
                    </MobileNavigationButton>
                  </Stack>
                )}

                {/* Pagination dots */}
                {policyTypes.length > 1 && (
                  <Stack direction="row" justifyContent="center" spacing={1}>
                    {policyTypes.map((_, index) => (
                      <Box
                        key={index}
                        sx={{
                          width: { xs: 6, sm: 8 },
                          height: { xs: 6, sm: 8 },
                          borderRadius: '50%',
                          bgcolor: index === currentPolicyIndex 
                            ? 'primary.main' 
                            : 'grey.300',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onClick={() => setCurrentPolicyIndex(index)}
                      />
                    ))}
                  </Stack>
                )}
              </Stack>
            )}
          </Stack>
        </Container>
      </CarInsuranceSection>
    </>
  );
};

export default InformationSections;