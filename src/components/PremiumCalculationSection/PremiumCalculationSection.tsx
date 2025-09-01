import React from 'react';
import {
  Box,
  Typography,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  useMediaQuery,
  useTheme,
  Container
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { PremiumTableRow } from '../../types/carInsurance';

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

const ResponsiveTableContainer = styled(TableContainer)(({ theme }) => ({
  borderRadius: 10,
  border: `1px solid ${theme.palette.grey[200]}`,
  marginLeft: 0,
  marginTop: theme.spacing(2),
  [theme.breakpoints.up('md')]: {
    marginLeft: theme.spacing(5)
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '12px'
  }
}));

const StyledTable = styled(Table)(({ theme }) => ({
  minWidth: 300,
  [theme.breakpoints.down('sm')]: {
    minWidth: 280
  }
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  border: `1px solid ${theme.palette.grey[200]}`,
  padding: theme.spacing(2),
  fontSize: '13px',
  fontWeight: 500,
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(1.5),
    fontSize: '12px'
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1),
    fontSize: '11px'
  }
}));

const HeaderCell = styled(StyledTableCell)(({ theme }) => ({
  backgroundColor: '#e1e0d1',
  fontWeight: 500,
  color: theme.palette.common.black,
  [theme.breakpoints.down('sm')]: {
    fontSize: '10px',
    fontWeight: 600
  }
}));

const DataCell = styled(StyledTableCell)(({ theme }) => ({
  fontSize: '14px',
  fontWeight: 400,
  color: theme.palette.text.primary,
  [theme.breakpoints.down('md')]: {
    fontSize: '13px'
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '12px'
  }
}));

const StepNumber = styled(Typography)(({ theme }) => ({
  fontSize: '30px',
  fontWeight: 700,
  color: theme.palette.primary.main,
  lineHeight: 1,
  minWidth: 40,
  [theme.breakpoints.down('md')]: {
    fontSize: '24px',
    minWidth: 32
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '20px',
    minWidth: 28
  }
}));

const FactorItem = styled(ListItem)(({ theme }) => ({
  padding: 0,
  alignItems: 'flex-start',
  marginBottom: theme.spacing(1),
  [theme.breakpoints.down('sm')]: {
    marginBottom: theme.spacing(0.5)
  }
}));

const ComponentCard = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  borderRadius: 10,
  padding: theme.spacing(3),
  marginBottom: theme.spacing(3),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2.5)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    marginBottom: theme.spacing(2)
  }
}));

const FactorsCard = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  borderRadius: 10,
  padding: theme.spacing(3),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2.5)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2)
  }
}));

interface PremiumCalculationSectionProps {
  premiumTable: PremiumTableRow[];
}

const PremiumCalculationSection: React.FC<PremiumCalculationSectionProps> = ({ premiumTable }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  const factors = [
    "IDV – IDV is the maximum amount you can claim under your policy. The higher your car's market value, the higher your IDV and premium will be.",
    "Make and model - Higher-end models are insured at a higher price, simply because the cost of repairs/replacement for such vehicle is higher.",
    "Fuel type - Repairing petrol-fuelled cars is cheaper than those that run on diesel and CNG. As a result, they are also less expensive to insure.",
    "Year of manufacture – Certain new cars may be costly to cover since their spare parts may not be available yet.",
    "Location - Since urban areas have denser traffic, there's a greater probability of accidental damages. Thus, your premium may vary depending on your location.",
    "Claim history – If you have made no car insurance claims in the past year, you stand to gain a No Claim Bonus on your premium.",
    "Add-ons – A small additional cost will be included in your premium for the add-ons you pick."
  ];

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
            How is car insurance premium calculated?
          </Typography>

          <Stack 
            direction={{ xs: 'column', md: 'row' }} 
            spacing={{ xs: 4, md: 6 }}
          >
            {/* Left Column - Components */}
            <Box sx={{ flex: { md: 1 } }}>
              <ComponentCard>
                <Typography 
                  variant="h5" 
                  color="text.primary"
                  sx={{
                    fontSize: { xs: '16px', sm: '18px', md: '18px' },
                    fontWeight: 600,
                    mb: 3,
                    lineHeight: 1.3
                  }}
                >
                  Your car insurance premium includes three major components:
                </Typography>

                <Stack spacing={{ xs: 2.5, md: 3 }}>
                  {/* Component 1 */}
                  <Stack direction="row" spacing={{ xs: 1.5, md: 2 }} alignItems="flex-start">
                    <StepNumber>1</StepNumber>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        lineHeight: { xs: '22px', md: '27px' },
                        fontSize: { xs: '14px', sm: '15px', md: '16px' },
                        flex: 1
                      }}
                    >
                      Third-party liability premium – this is stipulated by the Insurance Regulatory 
                      and Development Authority of India (IRDAI), and it is directly proportional to 
                      your car's cubic capacity.
                    </Typography>
                  </Stack>

                  {/* Premium Table */}
                  <Box sx={{ 
                    ml: { xs: 0, md: 5 },
                    overflowX: 'auto',
                    '&::-webkit-scrollbar': {
                      height: 6
                    },
                    '&::-webkit-scrollbar-track': {
                      backgroundColor: theme.palette.grey[100]
                    },
                    '&::-webkit-scrollbar-thumb': {
                      backgroundColor: theme.palette.grey[400],
                      borderRadius: 3
                    }
                  }}>
                    <ResponsiveTableContainer component={Paper} elevation={0}>
                      <StyledTable size="small">
                        <TableHead>
                          <TableRow>
                            <HeaderCell>
                              <Typography 
                                variant="body2" 
                                fontWeight={600}
                                sx={{ fontSize: { xs: '10px', sm: '12px', md: '13px' } }}
                              >
                                Cubic capacity
                              </Typography>
                            </HeaderCell>
                            <HeaderCell>
                              <Typography 
                                variant="body2" 
                                fontWeight={600}
                                sx={{ 
                                  fontSize: { xs: '10px', sm: '12px', md: '13px' },
                                  lineHeight: 1.2
                                }}
                              >
                                Premium with effect from 1st June 2022 (Rs.)
                              </Typography>
                            </HeaderCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {premiumTable.map((row, index) => (
                            <TableRow key={index}>
                              <DataCell>
                                <Typography 
                                  variant="body2"
                                  sx={{ 
                                    fontSize: { xs: '11px', sm: '12px', md: '14px' },
                                    lineHeight: 1.3
                                  }}
                                >
                                  {row.capacity}
                                </Typography>
                              </DataCell>
                              <DataCell>
                                <Typography 
                                  variant="body2"
                                  fontWeight={600}
                                  color="primary.main"
                                  sx={{ fontSize: { xs: '11px', sm: '12px', md: '14px' } }}
                                >
                                  {row.premium}
                                </Typography>
                              </DataCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </StyledTable>
                    </ResponsiveTableContainer>
                  </Box>

                  {/* Component 2 */}
                  <Stack direction="row" spacing={{ xs: 1.5, md: 2 }} alignItems="flex-start">
                    <StepNumber>2</StepNumber>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        lineHeight: { xs: '22px', md: '27px' },
                        fontSize: { xs: '14px', sm: '15px', md: '16px' },
                        flex: 1
                      }}
                    >
                      Own damage premium – this is calculated as IDV X [Tariff Rate] – [Discounts] + Add on Covers
                    </Typography>
                  </Stack>

                  {/* Component 3 */}
                  <Stack direction="row" spacing={{ xs: 1.5, md: 2 }} alignItems="flex-start">
                    <StepNumber>3</StepNumber>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        lineHeight: { xs: '22px', md: '27px' },
                        fontSize: { xs: '14px', sm: '15px', md: '16px' },
                        flex: 1
                      }}
                    >
                      Personal accident cover premium + Additional covers
                    </Typography>
                  </Stack>
                </Stack>
              </ComponentCard>
            </Box>

            {/* Right Column - Factors */}
            <Box sx={{ flex: { md: 1 } }}>
              <FactorsCard>
                <Typography 
                  variant="h5" 
                  color="text.primary"
                  sx={{
                    fontSize: { xs: '16px', sm: '18px', md: '18px' },
                    fontWeight: 600,
                    mb: 3,
                    lineHeight: 1.3
                  }}
                >
                  Factors that affect these three components and your final car insurance price, include:
                </Typography>

                <List sx={{ p: 0 }}>
                  {factors.map((factor, index) => (
                    <FactorItem key={index}>
                      <ListItemIcon sx={{ 
                        minWidth: { xs: 16, sm: 20 }, 
                        mt: { xs: 0.3, sm: 0.5 }
                      }}>
                        <ArrowForwardIcon sx={{ 
                          fontSize: { xs: 8, sm: 10 }, 
                          color: 'text.primary' 
                        }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={factor}
                        primaryTypographyProps={{
                          fontSize: { xs: '13px', sm: '14px', md: '16px' },
                          fontWeight: 700,
                          lineHeight: { xs: '20px', sm: '22px', md: '25px' },
                          color: index < 2 || index === 5 || index === 6 ? 'text.primary' : '#231f1f'
                        }}
                      />
                    </FactorItem>
                  ))}
                </List>
              </FactorsCard>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </SectionContainer>
  );
};

export default PremiumCalculationSection;