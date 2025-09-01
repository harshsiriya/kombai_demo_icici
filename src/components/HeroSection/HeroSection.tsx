import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Card,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Chip,
  Divider,
  useMediaQuery,
  useTheme,
  Container
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { HeroData, QuoteFormData } from '../../types/carInsurance';

const HeroContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  padding: theme.spacing(6, 3),
  minHeight: 600,
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4, 2),
    minHeight: 'auto'
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 2)
  }
}));

const BenefitCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(270deg, rgba(255,255,255,1) 109.13%, rgba(255,242,235,1) 0%)',
  borderRadius: 10,
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  boxShadow: 'none',
  border: 'none',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5),
    gap: theme.spacing(1.5)
  }
}));

const NewChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  fontSize: '9px',
  fontWeight: 800,
  height: 20,
  [theme.breakpoints.down('sm')]: {
    fontSize: '8px',
    height: 18
  }
}));

const QuoteCard = styled(Card)(({ theme }) => ({
  borderRadius: 10,
  border: `1px solid ${theme.palette.grey[300]}`,
  padding: theme.spacing(3),
  boxShadow: 'none',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2.5)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2)
  }
}));

const GetQuoteButton = styled(Button)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  fontSize: '18px',
  fontWeight: 500,
  padding: theme.spacing(1.5, 4),
  borderRadius: 8,
  textTransform: 'none',
  '&:hover': {
    backgroundColor: theme.palette.primary.dark
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '16px',
    padding: theme.spacing(1.2, 3)
  }
}));

const ResponsiveImage = styled('img')(({ theme }) => ({
  maxWidth: 410,
  width: '100%',
  height: 'auto',
  [theme.breakpoints.down('lg')]: {
    maxWidth: 350
  },
  [theme.breakpoints.down('md')]: {
    maxWidth: 300
  },
  [theme.breakpoints.down('sm')]: {
    maxWidth: 250
  }
}));

interface HeroSectionProps {
  heroData: HeroData;
  onQuoteSubmit?: (formData: QuoteFormData) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ heroData, onQuoteSubmit }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [formData, setFormData] = useState<QuoteFormData>({
    carRegistration: '',
    mobile: '',
    email: '',
    agreeToTerms: false
  });

  const [errors, setErrors] = useState<Partial<QuoteFormData>>({});

  const validateForm = () => {
    const newErrors: Partial<QuoteFormData> = {};
    
    if (!formData.carRegistration.trim()) {
      newErrors.carRegistration = 'Car registration is required';
    }
    
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.mobile.replace(/\D/g, ''))) {
      newErrors.mobile = 'Please enter a valid 10-digit mobile number';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = true;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onQuoteSubmit?.(formData);
    }
  };

  const handleInputChange = (field: keyof QuoteFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <HeroContainer>
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 4, md: 6 }}
          alignItems={{ xs: 'center', md: 'flex-start' }}
        >
          {/* Left Content */}
          <Box sx={{ 
            flex: { md: 1 },
            width: { xs: '100%', md: 'auto' },
            textAlign: { xs: 'center', md: 'left' }
          }}>
            <Typography 
              variant="h1" 
              sx={{ 
                mb: 2,
                fontSize: { xs: '32px', sm: '40px', md: '48px' },
                lineHeight: { xs: 1.2, md: 1.1 }
              }}
            >
              {heroData.title}
            </Typography>
            
            <Typography 
              variant="h3" 
              sx={{ 
                mb: 1,
                fontSize: { xs: '20px', sm: '24px', md: '28px' }
              }}
            >
              Prices starting at just {heroData.pricing}
            </Typography>
            
            <Typography 
              variant="body2" 
              color="text.secondary" 
              sx={{ 
                mb: 3,
                fontSize: { xs: '13px', sm: '14px' }
              }}
            >
              {heroData.disclaimer}
            </Typography>
            
            <Divider sx={{ 
              width: { xs: 60, sm: 96 }, 
              mb: 4,
              mx: { xs: 'auto', md: 0 }
            }} />

            {/* Benefits */}
            <Stack spacing={2} sx={{ mb: 4 }}>
              {heroData.benefits.map((benefit, index) => (
                <BenefitCard key={index}>
                  <Box sx={{ 
                    width: { xs: 24, sm: 30 }, 
                    height: { xs: 24, sm: 30 }, 
                    bgcolor: 'primary.main', 
                    borderRadius: 1,
                    flexShrink: 0
                  }} />
                  <Stack sx={{ flex: 1 }}>
                    <Stack 
                      direction="row" 
                      alignItems="center" 
                      spacing={1}
                      sx={{ flexWrap: 'wrap' }}
                    >
                      <Typography 
                        variant="body1" 
                        fontWeight={600}
                        sx={{ 
                          fontSize: { xs: '14px', sm: '16px' },
                          lineHeight: 1.3
                        }}
                      >
                        {benefit.text}
                      </Typography>
                      {benefit.isNew && <NewChip label="NEW" size="small" />}
                    </Stack>
                  </Stack>
                </BenefitCard>
              ))}
            </Stack>
          </Box>

          {/* Car Illustration - Hidden on mobile, shown on tablet+ */}
          <Box sx={{ 
            flex: { md: 1 },
            display: { xs: 'none', sm: 'flex' },
            justifyContent: 'center',
            order: { xs: 2, md: 0 }
          }}>
            <ResponsiveImage 
              src="/images/hero-car.svg" 
              alt="Car Insurance"
            />
          </Box>

          {/* Quote Form */}
          <Box sx={{ 
            width: { xs: '100%', sm: 400, md: 425 },
            order: { xs: 1, md: 0 }
          }}>
            <QuoteCard>
              <Stack spacing={{ xs: 2.5, sm: 3 }}>
                <TextField
                  fullWidth
                  placeholder="Car registration no."
                  value={formData.carRegistration}
                  onChange={(e) => handleInputChange('carRegistration', e.target.value)}
                  error={!!errors.carRegistration}
                  helperText={errors.carRegistration}
                  sx={{ 
                    '& .MuiOutlinedInput-root': { 
                      borderRadius: 2,
                      fontSize: { xs: '14px', sm: '16px' }
                    }
                  }}
                />
                
                <TextField
                  fullWidth
                  placeholder="Mobile no."
                  value={formData.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                  error={!!errors.mobile}
                  helperText={errors.mobile}
                  sx={{ 
                    '& .MuiOutlinedInput-root': { 
                      borderRadius: 2,
                      fontSize: { xs: '14px', sm: '16px' }
                    }
                  }}
                />
                
                <TextField
                  fullWidth
                  placeholder="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  error={!!errors.email}
                  helperText={errors.email}
                  sx={{ 
                    '& .MuiOutlinedInput-root': { 
                      borderRadius: 2,
                      fontSize: { xs: '14px', sm: '16px' }
                    }
                  }}
                />
                
                <GetQuoteButton fullWidth onClick={handleSubmit}>
                  Get quote
                </GetQuoteButton>
                
                <Button
                  variant="text"
                  sx={{ 
                    color: 'primary.main', 
                    textDecoration: 'underline', 
                    fontSize: { xs: '13px', sm: '14px' }
                  }}
                >
                  Retrieve quote
                </Button>
                
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.agreeToTerms}
                      onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                      sx={{ color: errors.agreeToTerms ? 'error.main' : 'primary.main' }}
                    />
                  }
                  label={
                    <Typography 
                      variant="body2"
                      sx={{ fontSize: { xs: '12px', sm: '14px' } }}
                    >
                      I agree to the <span style={{ textDecoration: 'underline' }}>terms and conditions</span>
                    </Typography>
                  }
                />
                
                <Typography
                  variant="body2"
                  color="primary.main"
                  sx={{ 
                    textDecoration: 'underline', 
                    textAlign: 'center', 
                    cursor: 'pointer',
                    fontSize: { xs: '12px', sm: '14px' }
                  }}
                >
                  Renew your ICICI Lombard policy
                </Typography>
              </Stack>
            </QuoteCard>
          </Box>
        </Stack>
      </Container>
    </HeroContainer>
  );
};

export default HeroSection;