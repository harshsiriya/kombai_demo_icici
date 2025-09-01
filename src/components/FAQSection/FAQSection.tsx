import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { FAQItem } from '../../types/carInsurance';

const SectionContainer = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  padding: theme.spacing(6, 3)
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  '& .MuiTabs-indicator': {
    backgroundColor: theme.palette.primary.main,
    height: 2
  }
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  textTransform: 'none',
  fontSize: '16px',
  fontWeight: 700,
  color: theme.palette.text.disabled,
  '&.Mui-selected': {
    color: theme.palette.primary.main
  }
}));

const StyledAccordion = styled(Accordion)(({ theme }) => ({
  boxShadow: 'none',
  border: 'none',
  '&:before': {
    display: 'none'
  },
  '&.Mui-expanded': {
    margin: 0
  }
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
  padding: theme.spacing(2, 0),
  '& .MuiAccordionSummary-content': {
    margin: 0
  },
  '&.Mui-expanded': {
    minHeight: 'auto'
  }
}));

interface FAQSectionProps {
  faqCategories: string[];
  faqData: FAQItem[];
}

const FAQSection: React.FC<FAQSectionProps> = ({ faqCategories, faqData }) => {
  const [selectedCategory, setSelectedCategory] = useState(0);
  const [expandedFAQ, setExpandedFAQ] = useState<string | false>(false);

  const handleCategoryChange = (_: React.SyntheticEvent, newValue: number) => {
    setSelectedCategory(newValue);
    setExpandedFAQ(false);
  };

  const handleFAQChange = (panel: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedFAQ(isExpanded ? panel : false);
  };

  const currentCategoryFAQs = faqData.filter(
    faq => faq.category === faqCategories[selectedCategory]
  );

  return (
    <SectionContainer>
      <Stack spacing={4} sx={{ maxWidth: 1440, mx: 'auto' }}>
        <Typography variant="h2" textAlign="center">
          Get answers to common questions about car insurance policy
        </Typography>

        <StyledTabs
          value={selectedCategory}
          onChange={handleCategoryChange}
          centered
          sx={{ mb: 3 }}
        >
          {faqCategories.map((category, index) => (
            <StyledTab key={index} label={category} />
          ))}
        </StyledTabs>

        <Divider />

        <Stack spacing={2}>
          {currentCategoryFAQs.map((faq, index) => (
            <StyledAccordion
              key={index}
              expanded={expandedFAQ === `panel${index}`}
              onChange={handleFAQChange(`panel${index}`)}
            >
              <StyledAccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="h6">
                  {faq.question}
                </Typography>
              </StyledAccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <Typography variant="body1">
                  {faq.answer}
                </Typography>
              </AccordionDetails>
            </StyledAccordion>
          ))}

          {/* Sample additional FAQs for demonstration */}
          <StyledAccordion
            expanded={expandedFAQ === 'panel2'}
            onChange={handleFAQChange('panel2')}
          >
            <StyledAccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">
                What are the various types of vehicles that I can insure online?
              </Typography>
            </StyledAccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Typography variant="body1">
                You can insure a private car and two-wheeler online.
              </Typography>
            </AccordionDetails>
          </StyledAccordion>

          <StyledAccordion
            expanded={expandedFAQ === 'panel3'}
            onChange={handleFAQChange('panel3')}
          >
            <StyledAccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">
                How quickly can I buy/ renew car insurance online?
              </Typography>
            </StyledAccordionSummary>
            <AccordionDetails sx={{ pt: 0 }}>
              <Typography variant="body1">
                It takes just a few minutes to buy or renew car insurance online. You just have to enter the vehicle details,
                contact info and insured details, and pick the covers you need. Once you make the payment, you receive an
                instant car insurance policy.
              </Typography>
            </AccordionDetails>
          </StyledAccordion>
        </Stack>
      </Stack>
    </SectionContainer>
  );
};

export default FAQSection;