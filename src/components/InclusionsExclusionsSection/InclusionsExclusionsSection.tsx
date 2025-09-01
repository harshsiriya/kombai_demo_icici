import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Button
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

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

const PolicyButton = styled(Button)(({ theme }) => ({
  color: theme.palette.primary.main,
  textDecoration: 'underline',
  fontSize: '14px',
  fontWeight: 700,
  textTransform: 'none',
  padding: 0,
  minWidth: 'auto',
  '&:hover': {
    backgroundColor: 'transparent',
    textDecoration: 'underline'
  }
}));

const InclusionsExclusionsSection: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  const inclusions = [
    "Coverage for natural disasters like earthquakes, floods, fires and storms",
    "Cashless repairs in 5100+ network garages", 
    "Coverage for theft, accidents and terrorist activities",
    "No claim bonus up to 50%",
    "₹15 lakh Personal Accident Cover",
    "9 add ons to choose from",
    "Third-party legal liabilities cover",
    "Instant claim settlement via InstaSpect"
  ];

  return (
    <SectionContainer>
      <Stack spacing={4} sx={{ maxWidth: 1440, mx: 'auto' }}>
        <Typography variant="h2" textAlign="center" color="text.primary">
          What's included and what's not?
        </Typography>

        <StyledTabs
          value={selectedTab}
          onChange={handleTabChange}
          sx={{ alignSelf: 'flex-start' }}
        >
          <StyledTab label="Inclusions" />
          <StyledTab label="Exclusions" />
        </StyledTabs>

        <Divider />

        <Box>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>
            What's included:
          </Typography>

          <Stack direction="row" spacing={6}>
            {/* Left Column */}
            <List sx={{ flex: 1 }}>
              {inclusions.slice(0, 4).map((inclusion, index) => (
                <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 24 }}>
                    <CheckCircleIcon sx={{ color: 'success.main', fontSize: 14 }} />
                  </ListItemIcon>
                  <ListItemText 
                    primary={inclusion}
                    primaryTypographyProps={{
                      fontSize: '16px',
                      fontWeight: 400
                    }}
                  />
                </ListItem>
              ))}
            </List>

            {/* Right Column */}
            <List sx={{ flex: 1 }}>
              {inclusions.slice(4, 8).map((inclusion, index) => (
                <ListItem key={index + 4} sx={{ px: 0, py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 24 }}>
                    <CheckCircleIcon sx={{ color: 'success.main', fontSize: 14 }} />
                  </ListItemIcon>
                  <ListItemText 
                    primary={inclusion}
                    primaryTypographyProps={{
                      fontSize: '16px',
                      fontWeight: 400
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Stack>
        </Box>

        <Divider />

        <Box>
          <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, color: 'text.secondary' }}>
            Policy documents:
          </Typography>
          
          <Stack direction="row" alignItems="center" spacing={2} flexWrap="wrap">
            <PolicyButton>
              Private car package policy wordings
            </PolicyButton>
            <Divider orientation="vertical" flexItem sx={{ height: 14 }} />
            <PolicyButton>
              Stand-alone own damage private car insurance policy wording
            </PolicyButton>
            <Divider orientation="vertical" flexItem sx={{ height: 14 }} />
            <PolicyButton>
              Private car liability policy wording
            </PolicyButton>
          </Stack>
        </Box>
      </Stack>
    </SectionContainer>
  );
};

export default InclusionsExclusionsSection;