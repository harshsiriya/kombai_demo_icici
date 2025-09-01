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
  Breadcrumbs,
  Link,
  Divider,
  IconButton,
  useMediaQuery,
  useTheme,
  Container,
  Paper
} from '@mui/material';
import { styled } from '@mui/material/styles';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import { ProductData } from '../../types/carInsurance';

const ProductTableContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  padding: theme.spacing(4, 3),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(3, 2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2, 1)
  }
}));

const StyledTable = styled(Table)(({ theme }) => ({
  border: `1px solid ${theme.palette.grey[200]}`,
  borderRadius: 10,
  [theme.breakpoints.down('sm')]: {
    fontSize: '12px'
  }
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  border: `1px solid ${theme.palette.grey[200]}`,
  padding: theme.spacing(2),
  fontSize: '16px',
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(1.5),
    fontSize: '14px'
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1),
    fontSize: '12px'
  }
}));

const HeaderCell = styled(StyledTableCell)(({ theme }) => ({
  backgroundColor: '#dddccb',
  fontWeight: 500,
  color: theme.palette.common.black
}));

const BreadcrumbsContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  padding: theme.spacing(2, 3),
  borderTop: `1px solid ${theme.palette.grey[200]}`,
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5, 2)
  }
}));

const FooterContainer = styled(Box)(({ theme }) => ({
  backgroundColor: 'rgba(236, 233, 233, 0.98)',
  padding: theme.spacing(4, 3),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(3, 2)
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2)
  }
}));

const ResponsiveLogo = styled('img')(({ theme }) => ({
  height: 46,
  width: 199,
  [theme.breakpoints.down('sm')]: {
    height: 36,
    width: 155
  }
}));

const ResponsiveFooterLogo = styled('img')(({ theme }) => ({
  height: 14,
  width: 230,
  [theme.breakpoints.down('sm')]: {
    height: 12,
    width: 190
  }
}));

interface FooterProps {
  productData: ProductData[];
}

const Footer: React.FC<FooterProps> = ({ productData }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <>
      {/* Product Information Table */}
      <ProductTableContainer>
        <Container maxWidth="xl">
          <Box sx={{ overflowX: 'auto' }}>
            <TableContainer component={Paper} elevation={0}>
              <StyledTable>
                <TableHead>
                  <TableRow>
                    <HeaderCell>Product</HeaderCell>
                    <HeaderCell>Product Code</HeaderCell>
                    <HeaderCell>UIN Code</HeaderCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {productData.map((product, index) => (
                    <TableRow key={index}>
                      <StyledTableCell sx={{ color: 'black' }}>
                        {product.product}
                      </StyledTableCell>
                      <StyledTableCell sx={{ color: 'black' }}>
                        {product.code}
                      </StyledTableCell>
                      <StyledTableCell sx={{ color: 'black' }}>
                        {product.uin}
                      </StyledTableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </StyledTable>
            </TableContainer>
          </Box>
        </Container>
      </ProductTableContainer>

      {/* Breadcrumbs */}
      <BreadcrumbsContainer>
        <Container maxWidth="xl">
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={{ xs: 2, sm: 0 }}
          >
            <Breadcrumbs
              separator={<NavigateNextIcon fontSize="small" />}
              sx={{ 
                '& .MuiBreadcrumbs-separator': { color: 'text.primary' },
                fontSize: { xs: '12px', sm: '14px' }
              }}
            >
              <Link 
                color="text.primary" 
                href="#" 
                underline="none"
                sx={{ fontSize: { xs: '12px', sm: '14px' } }}
              >
                Home
              </Link>
              <Link 
                color="text.primary" 
                href="#" 
                underline="none"
                sx={{ fontSize: { xs: '12px', sm: '14px' } }}
              >
                Motor Insurance
              </Link>
              <Typography 
                color="text.primary"
                sx={{ fontSize: { xs: '12px', sm: '14px' } }}
              >
                Car Insurance
              </Typography>
            </Breadcrumbs>

            <Link
              href="#"
              color="primary.main"
              sx={{ 
                textDecoration: 'underline', 
                fontSize: { xs: '12px', sm: '13px' }, 
                fontWeight: 700 
              }}
            >
              Disclaimers
            </Link>
          </Stack>
        </Container>
      </BreadcrumbsContainer>

      {/* Main Footer */}
      <FooterContainer>
        <Container maxWidth="xl">
          <Stack spacing={4}>
            <Stack 
              direction={{ xs: 'column', md: 'row' }} 
              spacing={{ xs: 4, md: 6 }}
            >
              {/* Company Info */}
              <Stack spacing={2} sx={{ flex: { md: 1 } }}>
                <Box sx={{ mb: 2 }}>
                  <ResponsiveLogo 
                    src="/images/icici-footer-logo.svg" 
                    alt="ICICI Lombard"
                  />
                </Box>
                
                <Typography 
                  variant="body2" 
                  color="text.primary" 
                  sx={{ fontSize: { xs: '13px', sm: '15px' } }}
                >
                  ICICI Lombard General Insurance Company Limited,
                </Typography>
                
                <Typography 
                  variant="body2" 
                  color="text.primary" 
                  sx={{ 
                    fontSize: { xs: '10px', sm: '11px' }, 
                    lineHeight: { xs: '16px', sm: '18px' }
                  }}
                >
                  ICICI Lombard House, 414, Veer Savarkar Marg, Near Siddhi Vinayak Temple, Prabhadevi, Mumbai - 400025.
                </Typography>
                
                <Typography 
                  variant="body2" 
                  color="text.primary" 
                  sx={{ fontSize: { xs: '10px', sm: '11px' } }}
                >
                  Email: customersupport@icicilombard.com Fax no - 022 61961323
                </Typography>

                <Box sx={{ mt: 2 }}>
                  <ResponsiveFooterLogo 
                    src="/images/footer-additional-logo.svg" 
                    alt="Additional Logo"
                  />
                </Box>

                {/* Social Media Icons */}
                <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                  <IconButton 
                    size="small" 
                    sx={{ 
                      color: 'text.primary',
                      p: { xs: 0.5, sm: 1 }
                    }}
                  >
                    <FacebookIcon fontSize={isSmall ? 'small' : 'medium'} />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    sx={{ 
                      color: 'text.primary',
                      p: { xs: 0.5, sm: 1 }
                    }}
                  >
                    <LinkedInIcon fontSize={isSmall ? 'small' : 'medium'} />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    sx={{ 
                      color: 'text.primary',
                      p: { xs: 0.5, sm: 1 }
                    }}
                  >
                    <TwitterIcon fontSize={isSmall ? 'small' : 'medium'} />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    sx={{ 
                      color: 'text.primary',
                      p: { xs: 0.5, sm: 1 }
                    }}
                  >
                    <YouTubeIcon fontSize={isSmall ? 'small' : 'medium'} />
                  </IconButton>
                  <IconButton 
                    size="small" 
                    sx={{ 
                      color: 'text.primary',
                      p: { xs: 0.5, sm: 1 }
                    }}
                  >
                    <InstagramIcon fontSize={isSmall ? 'small' : 'medium'} />
                  </IconButton>
                </Stack>
              </Stack>

              {/* Company Description */}
              <Stack spacing={2} sx={{ flex: { md: 2 } }}>
                <Typography 
                  variant="body1" 
                  color="text.primary" 
                  sx={{ 
                    fontSize: { xs: '11px', sm: '12px' }, 
                    lineHeight: { xs: '18px', sm: '20px' }
                  }}
                >
                  ICICI Lombard General Insurance Ltd. is one of the largest private sector general insurance company in India offering insurance coverage for motor, health, 
                  travel, home, student travel and more. Policies can be purchased and renewed online as well. Immediate issuance of policy copy online.
                </Typography>
                
                <Typography 
                  variant="body1" 
                  color="text.primary" 
                  sx={{ 
                    fontSize: { xs: '11px', sm: '12px' }, 
                    lineHeight: { xs: '18px', sm: '20px' }
                  }}
                >
                  ICICI trade logo displayed above belongs to ICICI Bank and is used by ICICI Lombard GIC Ltd. under license and Lombard logo belongs to ICICI Lombard GIC 
                  Ltd assigned by Northbridge Financial Corporation solely for the territory of India. Insurance is the subject matter of the solicitation. The advertisement 
                  contains only an indication of cover offered. For more details on risk factors, terms, conditions and exclusions, please read the sales brochure carefully 
                  before concluding a sale. CIN: L67200MH2000PLC129408
                </Typography>
                
                <Stack 
                  direction="row" 
                  alignItems="center" 
                  spacing={1}
                  sx={{ mt: { xs: 1, sm: 2 } }}
                >
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    sx={{ fontSize: { xs: '14px', sm: '16px' } }}
                  >
                    Group companies
                  </Typography>
                  <KeyboardArrowDownIcon 
                    sx={{ 
                      color: 'text.secondary', 
                      fontSize: { xs: 14, sm: 16 }
                    }} 
                  />
                </Stack>
                
                <Divider sx={{ 
                  width: { xs: 200, sm: 256 },
                  mt: { xs: 1, sm: 2 }
                }} />
              </Stack>
            </Stack>
          </Stack>
        </Container>
      </FooterContainer>
    </>
  );
};

export default Footer;