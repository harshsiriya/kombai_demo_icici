import React from 'react';
import { 
  Box, 
  Typography, 
  Stack, 
  Card, 
  Avatar,
  useMediaQuery,
  useTheme,
  Container
} from '@mui/material';
import { styled } from '@mui/material/styles';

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

const StepCard = styled(Card)(({ theme }) => ({
  borderRadius: 15,
  border: `1px solid #065e9e`,
  padding: theme.spacing(3),
  minHeight: 280,
  backgroundColor: 'transparent',
  color: theme.palette.common.white,
  boxShadow: 'none',
  transition: 'all 0.3s ease',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 25px rgba(6, 94, 158, 0.3)',
    backgroundColor: 'rgba(6, 94, 158, 0.1)'
  },
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2.5),
    minHeight: 240,
    borderRadius: 12
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    minHeight: 200,
    borderRadius: 10
  }
}));

const StepNumber = styled(Avatar)(({ theme }) => ({
  width: 60,
  height: 60,
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  fontSize: '24px',
  fontWeight: 700,
  marginBottom: theme.spacing(2),
  [theme.breakpoints.down('md')]: {
    width: 50,
    height: 50,
    fontSize: '20px'
  },
  [theme.breakpoints.down('sm')]: {
    width: 45,
    height: 45,
    fontSize: '18px'
  }
}));

const StepTitle = styled(Typography)(({ theme }) => ({
  color: theme.palette.common.white,
  lineHeight: '25px',
  fontWeight: 600,
  marginBottom: theme.spacing(1.5),
  [theme.breakpoints.down('md')]: {
    fontSize: '16px',
    lineHeight: '22px'
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '15px',
    lineHeight: '20px'
  }
}));

const StepDescription = styled(Typography)(({ theme }) => ({
  color: theme.palette.common.white,
  lineHeight: 1.5,
  opacity: 0.9,
  [theme.breakpoints.down('md')]: {
    fontSize: '14px',
    lineHeight: 1.4
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '13px',
    lineHeight: 1.4
  }
}));

const BottomText = styled(Typography)(({ theme }) => ({
  color: theme.palette.common.white,
  textAlign: 'center',
  marginTop: theme.spacing(4),
  lineHeight: 1.6,
  opacity: 0.9,
  [theme.breakpoints.down('md')]: {
    fontSize: '14px',
    marginTop: theme.spacing(3)
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '13px',
    lineHeight: 1.5,
    marginTop: theme.spacing(2)
  }
}));

interface StepCardComponentProps {
  step: {
    number: string;
    title: string;
    description: string;
  };
}

const StepCardComponent: React.FC<StepCardComponentProps> = ({ step }) => {
  return (
    <StepCard>
      <Stack spacing={2} sx={{ height: '100%' }}>
        <StepNumber>{step.number}</StepNumber>
        <StepTitle variant="h5">
          {step.title}
        </StepTitle>
        <StepDescription variant="body1">
          {step.description}
        </StepDescription>
      </Stack>
    </StepCard>
  );
};

const HowToChooseSection: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  const isExtraSmall = useMediaQuery(theme.breakpoints.down(480));

  const steps = [
    {
      number: "1",
      title: "What kind of coverage you need:",
      description: "Choose from options like liability, collision, comprehensive, or personal injury protection."
    },
    {
      number: "2", 
      title: "How much your car is worth:",
      description: "Make sure the cost of your insurance policy matches your vehicle's value."
    },
    {
      number: "3",
      title: "How you drive:",
      description: "Your driving habits, such as how often you drive and what type of driving you do, can affect the cost of the insurance if you opt for pay-as-you-drive or pay-how-you-drive policies."
    },
    {
      number: "4",
      title: "How much you're willing to pay out of pocket:",
      description: "Think about your budget and how much risk you're comfortable with. In case of an accident, if you're not comfortable spending money from your own pocket for your car repairs, opt for the Own Damage cover instead of a Third-party policy."
    },
    {
      number: "5",
      title: "Where you live:",
      description: "Car insurance online costs can differ based on traffic and crime in your area."
    },
    {
      number: "6",
      title: "Discounts:",
      description: "Look for discounts you might be eligible for, such as discounts for having multiple policies, being a safe driver, or driving less."
    }
  ];

  // Determine grid layout based on screen size
  const getGridColumns = () => {
    if (isExtraSmall) return 1;
    if (isSmall) return 1;
    if (isMobile) return 2;
    return 3;
  };

  const gridColumns = getGridColumns();
  
  // Create rows of steps based on grid columns
  const createStepRows = () => {
    const rows = [];
    for (let i = 0; i < steps.length; i += gridColumns) {
      rows.push(steps.slice(i, i + gridColumns));
    }
    return rows;
  };

  const stepRows = createStepRows();

  return (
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
            How to choose the right car insurance policy online?
          </Typography>

          {/* Steps Grid */}
          <Stack spacing={{ xs: 2, md: 3 }}>
            {stepRows.map((row, rowIndex) => (
              <Stack 
                key={rowIndex}
                direction={{ xs: 'column', sm: gridColumns > 1 ? 'row' : 'column', md: 'row' }}
                spacing={{ xs: 2, md: 3 }}
                justifyContent="center"
                alignItems="stretch"
                sx={{
                  '& > *': {
                    flex: { 
                      xs: '1', 
                      sm: gridColumns > 1 ? '1' : '1', 
                      md: '1' 
                    },
                    maxWidth: { 
                      xs: '100%', 
                      sm: gridColumns > 1 ? 'calc(50% - 12px)' : '100%', 
                      md: 426 
                    }
                  }
                }}
              >
                {row.map((step, index) => (
                  <StepCardComponent 
                    key={`${rowIndex}-${index}`} 
                    step={step}
                  />
                ))}
              </Stack>
            ))}
          </Stack>

          <BottomText variant="body1">
            Before buying car insurance online, read the policy details and fine print, and ask questions to clarify anything you need help understanding. 
            Regularly reviewing your car insurance policy can help ensure that it continues to meet your needs and that you're not overpaying for coverage you don't need.
          </BottomText>
        </Stack>
      </Container>
    </SectionContainer>
  );
};

export default HowToChooseSection;