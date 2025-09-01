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
  backgroundColor: theme.palette.common.white,
  padding: theme.spacing(6, 3),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(4, 2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(3, 2)
  }
}));

const TipCard = styled(Card)(({ theme }) => ({
  borderRadius: 10,
  padding: theme.spacing(3),
  minHeight: 187,
  display: 'flex',
  alignItems: 'flex-start',
  gap: theme.spacing(2),
  boxShadow: 'none',
  border: `1px solid ${theme.palette.grey[200]}`,
  backgroundColor: theme.palette.common.white,
  transition: 'all 0.3s ease',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[4],
    borderColor: theme.palette.primary.main
  },
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2.5),
    minHeight: 160,
    gap: theme.spacing(1.5)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    minHeight: 140,
    gap: theme.spacing(1.5),
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center'
  }
}));

const IconWrapper = styled(Avatar)(({ theme }) => ({
  width: 50,
  height: 50,
  backgroundColor: theme.palette.primary.main,
  fontSize: '24px',
  flexShrink: 0,
  [theme.breakpoints.down('md')]: {
    width: 45,
    height: 45,
    fontSize: '20px'
  },
  [theme.breakpoints.down('sm')]: {
    width: 40,
    height: 40,
    fontSize: '18px',
    marginBottom: theme.spacing(1)
  }
}));

const TipTitle = styled(Typography)(({ theme }) => ({
  marginBottom: theme.spacing(1),
  fontWeight: 600,
  [theme.breakpoints.down('md')]: {
    fontSize: '18px'
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '16px',
    marginBottom: theme.spacing(0.5)
  }
}));

const TipDescription = styled(Typography)(({ theme }) => ({
  lineHeight: 1.5,
  color: theme.palette.text.secondary,
  [theme.breakpoints.down('md')]: {
    fontSize: '14px',
    lineHeight: 1.4
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '13px',
    lineHeight: 1.4
  }
}));

interface TipCardComponentProps {
  tip: {
    title: string;
    description: string;
    icon: string;
  };
}

const TipCardComponent: React.FC<TipCardComponentProps> = ({ tip }) => {
  const theme = useTheme();
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <TipCard>
      <IconWrapper>
        {tip.icon}
      </IconWrapper>
      <Stack sx={{ 
        flex: 1,
        alignItems: { xs: 'center', sm: 'flex-start' },
        textAlign: { xs: 'center', sm: 'left' }
      }}>
        <TipTitle variant="h4">
          {tip.title}
        </TipTitle>
        <TipDescription variant="body1">
          {tip.description}
        </TipDescription>
      </Stack>
    </TipCard>
  );
};

const BuyingTipsSection: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  const tips = [
    {
      title: "Policy coverage",
      description: "Check the policy inclusions and exclusions thoroughly to know what's covered and what's not. Choose the right type of policy & coverage to ensure that you are well protected at the time of claim.",
      icon: "📋"
    },
    {
      title: "Add-ons", 
      description: "Add-ons come with great benefits at a nominal extra charge and each one of them serves a specific purpose. Evaluate them closely and pick the ones you need to cover your car against accidental damages reasonably.",
      icon: "➕"
    },
    {
      title: "Service benefits",
      description: "Availability of cashless garages, easy claims process and reliable customer support are a must.",
      icon: "🎧"
    },
    {
      title: "Right Insured Declared Value (IDV)",
      description: "While you can save on premium by choosing a lower IDV, it will serve you good at the time of claim if you get an IDV close to your car's market value while buying the policy.",
      icon: "₹"
    }
  ];

  // Determine grid layout based on screen size
  const getGridColumns = () => {
    if (isSmall) return 1;
    if (isMobile) return 1;
    return 2;
  };

  const gridColumns = getGridColumns();
  
  // Create rows of tips based on grid columns
  const createTipRows = () => {
    const rows = [];
    for (let i = 0; i < tips.length; i += gridColumns) {
      rows.push(tips.slice(i, i + gridColumns));
    }
    return rows;
  };

  const tipRows = createTipRows();

  return (
    <SectionContainer>
      <Container maxWidth="xl">
        <Stack spacing={{ xs: 3, md: 4 }}>
          <Typography 
            variant="h2" 
            textAlign="center"
            sx={{
              fontSize: { xs: '24px', sm: '28px', md: '36px' },
              lineHeight: { xs: 1.2, md: 1.1 },
              px: { xs: 1, sm: 2 }
            }}
          >
            Things to keep in mind while buying a car insurance policy
          </Typography>

          <Stack spacing={{ xs: 2, md: 3 }}>
            {tipRows.map((row, rowIndex) => (
              <Stack 
                key={rowIndex}
                direction={{ xs: 'column', md: 'row' }}
                spacing={{ xs: 2, md: 3 }}
                justifyContent="center"
                alignItems="stretch"
                sx={{
                  '& > *': {
                    flex: { xs: '1', md: '1' },
                    maxWidth: { xs: '100%', md: 652 }
                  }
                }}
              >
                {row.map((tip, index) => (
                  <TipCardComponent 
                    key={`${rowIndex}-${index}`} 
                    tip={tip}
                  />
                ))}
              </Stack>
            ))}
          </Stack>

          {/* Additional helpful note */}
          {/* <Box sx={{ 
            mt: { xs: 2, md: 4 },
            p: { xs: 2, md: 3 },
            backgroundColor: theme.palette.grey[50],
            borderRadius: 2,
            borderLeft: `4px solid ${theme.palette.primary.main}`
          }}>
            <Typography 
              variant="body2" 
              sx={{ 
                fontStyle: 'italic',
                color: 'text.secondary',
                fontSize: { xs: '13px', sm: '14px' },
                lineHeight: 1.5
              }}
            >
              💡 <strong>Pro Tip:</strong> Compare different insurance providers and their offerings before making a decision. 
              Read customer reviews and check the claim settlement ratio to ensure you choose a reliable insurer.
            </Typography>
          </Box> */}
        </Stack>
      </Container>
    </SectionContainer>
  );
};

export default BuyingTipsSection;