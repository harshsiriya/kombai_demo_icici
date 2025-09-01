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
  Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { ComparisonData } from '../../types/carInsurance';

const SectionContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  padding: theme.spacing(6, 3)
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  border: 'none',
  boxShadow: 'none'
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  border: 'none',
  padding: theme.spacing(2, 3),
  verticalAlign: 'top'
}));

const HeaderCell = styled(StyledTableCell)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  fontWeight: 700,
  fontSize: '16px',
  color: theme.palette.text.primary
}));

const ContentCell = styled(StyledTableCell)(({ theme }) => ({
  fontSize: '16px',
  color: theme.palette.text.primary,
  lineHeight: 1.25
}));

interface ComparisonTableProps {
  comparisonData: ComparisonData;
}

const ComparisonTable: React.FC<ComparisonTableProps> = ({ comparisonData }) => {
  const maxRows = Math.max(comparisonData.comprehensive.length, comparisonData.thirdParty.length);

  return (
    <SectionContainer>
      <Stack spacing={4} sx={{ maxWidth: 1440, mx: 'auto' }}>
        <Typography variant="h2" textAlign="center">
          Comprehensive car insurance vs Third party car insurance
        </Typography>

        <StyledTableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <HeaderCell sx={{ width: '50%' }}>
                  Comprehensive Car Insurance
                </HeaderCell>
                <HeaderCell sx={{ width: '50%' }}>
                  Third-Party Car Insurance
                </HeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {Array.from({ length: maxRows }).map((_, index) => (
                <TableRow key={index}>
                  <ContentCell>
                    {comparisonData.comprehensive[index] || ''}
                  </ContentCell>
                  <ContentCell>
                    {comparisonData.thirdParty[index] || ''}
                  </ContentCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </StyledTableContainer>

        <Divider sx={{ my: 4 }} />

        <Stack spacing={3}>
          <Typography variant="body1">
            Comprehensive car insurance is a more comprehensive policy that covers not only third-party liabilities but also 
            damage to your own vehicle. On the other hand, third-party car insurance only covers legal liabilities in case of an 
            accident. Comprehensive car insurance also offers add-ons like zero depreciation and roadside assistance, whereas 
            third-party insurance only includes mandatory coverage as per law.
          </Typography>
          
          <Typography variant="body1">
            Comprehensive car insurance has a higher premium as compared to third-party insurance, but it provides complete 
            protection for your car. The choice between the two depends on your budget and the level of coverage you desire. You 
            can easily buy car insurance online or offline, but third-party insurance is mandatory and needs to be purchased before 
            registering a car.
          </Typography>
        </Stack>
      </Stack>
    </SectionContainer>
  );
};

export default ComparisonTable;