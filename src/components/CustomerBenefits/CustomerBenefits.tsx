import React from 'react';
import { 
  Box, 
  Typography, 
  Stack, 
  Card, 
  useMediaQuery, 
  useTheme,
  Container
} from '@mui/material';
import { styled } from '@mui/material/styles';
import LocationIcon from '../icons/LocationIcon';
import InstantMotorIcon from '../icons/InstantMotorIcon';
import SupportIcon from '../icons/SupportIcon';
import { CustomerBenefit } from '../../types/carInsurance';

const SectionContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  padding: theme.spacing(6, 3),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4, 2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 2)
  }
}));

const BenefitCard = styled(Card)(({ theme }) => ({
  borderRadius: 10,
  padding: theme.spacing(3),
  height: 99,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  boxShadow: 'none',
  border: 'none',
  backgroundColor: theme.palette.common.white,
  [theme.breakpoints.down('md')]: {
    height: 'auto',
    minHeight: 80,
    padding: theme.spacing(2.5),
    gap: theme.spacing(1.5)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    gap: theme.spacing(1.5),
    minHeight: 70
  }
}));

const IconWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: 40,
  height: 40,
  [theme.breakpoints.down('sm')]: {
    minWidth: 32,
    height: 32
  }
}));

interface CustomerBenefitsProps {
  benefits: CustomerBenefit[];
}

const CustomerBenefits: React.FC<CustomerBenefitsProps> = ({ benefits }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  const getIcon = (iconType: string) => {
    const iconSize = isSmall ? { width: 24, height: 30 } : { width: 36, height: 46 };
    const instantIconSize = isSmall ? { width: 20, height: 32 } : { width: 31, height: 48 };
    const supportIconSize = isSmall ? { width: 28, height: 28 } : { width: 40, height: 40 };

    switch (iconType) {
      case 'location':
        return <LocationIcon {...iconSize} color="#ec6625" />;
      case 'instant':
        return <InstantMotorIcon {...instantIconSize} color="#ec6625" />;
      case 'support':
        return <SupportIcon {...supportIconSize} color="#ec6625" />;
      default:
        return null;
    }
  };

  return (
    <SectionContainer>
      <Container maxWidth="xl">
        <Stack spacing={4}>
          {/* Section Header */}
          <Stack spacing={2} alignItems="center" textAlign="center">
            <Typography 
              variant="h2"
              sx={{
                fontSize: { xs: '24px', sm: '28px', md: '36px' },
                lineHeight: { xs: 1.2, md: 1.1 }
              }}
            >
              Why our customers love us?
            </Typography>
            <Typography 
              variant="body1" 
              color="text.secondary"
              sx={{
                fontSize: { xs: '14px', sm: '16px' }
              }}
            >
              And, we think you will too.
            </Typography>
          </Stack>

          {/* Benefits Grid */}
          <Stack 
            direction={{ xs: 'column', md: 'row' }}
            spacing={3} 
            justifyContent="center"
            alignItems={{ xs: 'stretch', md: 'center' }}
          >
            {benefits.map((benefit, index) => (
              <BenefitCard 
                key={index} 
                sx={{ 
                  width: { xs: '100%', md: 433 },
                  maxWidth: { xs: '100%', sm: 500, md: 433 }
                }}
              >
                <IconWrapper>
                  {getIcon(benefit.iconType)}
                </IconWrapper>
                <Stack sx={{ flex: 1 }}>
                  <Typography 
                    variant="h4" 
                    color="primary.main" 
                    sx={{ 
                      mb: 0.5,
                      fontSize: { xs: '16px', sm: '18px', md: '20px' },
                      lineHeight: 1.2
                    }}
                  >
                    {benefit.title}
                    {benefit.iconType === 'location' && (
                      <Typography 
                        component="span" 
                        variant="body2" 
                        color="primary.main" 
                        sx={{ 
                          fontSize: { xs: '8px', sm: '9px' }, 
                          ml: 0.5 
                        }}
                      >
                        C
                      </Typography>
                    )}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.primary"
                    sx={{
                      fontSize: { xs: '12px', sm: '14px' },
                      lineHeight: 1.3
                    }}
                  >
                    {benefit.subtitle}
                  </Typography>
                </Stack>
              </BenefitCard>
            ))}
          </Stack>
        </Stack>
      </Container>
    </SectionContainer>
  );
};

export default CustomerBenefits;