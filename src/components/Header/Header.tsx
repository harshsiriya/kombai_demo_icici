import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
  Box,
  Chip,
  Divider,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
  Collapse
} from '@mui/material';
import { styled } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '../icons/PhoneIcon';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { NavigationItem } from '../../types/carInsurance';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(180deg, #f17d01 0%, #ae2120 100%)',
  boxShadow: 'none'
}));

const TopBar = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[50],
  borderBottom: `1px solid ${theme.palette.grey[300]}`,
  padding: theme.spacing(1.5, 0),
  [theme.breakpoints.down('md')]: {
    padding: theme.spacing(1, 0)
  }
}));

const LiveChatChip = styled(Chip)(({ theme }) => ({
  backgroundColor: theme.palette.success.main,
  color: theme.palette.common.white,
  borderRadius: '14px',
  fontSize: '12px',
  height: 24,
  '& .MuiChip-avatar': {
    backgroundColor: theme.palette.success.main,
    width: 10,
    height: 10
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '10px',
    height: 20
  }
}));

const NavButton = styled(Button)(({ theme }) => ({
  color: theme.palette.common.white,
  fontWeight: 600,
  fontSize: '14px',
  textTransform: 'none',
  padding: theme.spacing(1, 2),
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)'
  },
  [theme.breakpoints.down('lg')]: {
    fontSize: '12px',
    padding: theme.spacing(0.5, 1)
  }
}));

const LoginButton = styled(Button)(({ theme }) => ({
  color: theme.palette.common.white,
  fontWeight: 600,
  fontSize: '15px',
  textTransform: 'none',
  [theme.breakpoints.down('md')]: {
    fontSize: '14px'
  }
}));

const MobileDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: 280,
    backgroundColor: theme.palette.common.white
  }
}));

const DrawerHeader = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(2),
  background: 'linear-gradient(180deg, #f17d01 0%, #ae2120 100%)',
  color: theme.palette.common.white
}));

interface HeaderProps {
  contactNumber: string;
  navigationItems: NavigationItem[];
  onNavigationClick?: (item: string) => void;
}

const Header: React.FC<HeaderProps> = ({
  contactNumber,
  navigationItems,
  onNavigationClick
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.down('lg'));
  const isSmall = useMediaQuery(theme.breakpoints.down('sm'));
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<{ [key: string]: boolean }>({});

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleExpandToggle = (item: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const topBarItems = [
    'Renewals',
    'Support', 
    'Info Centre',
    'Investor Relations'
  ];

  return (
    <>
      {/* Top Contact Bar */}
      <TopBar sx={{ display: { xs: 'none', sm: 'block' } }}>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ 
            maxWidth: 1440, 
            mx: 'auto', 
            px: { xs: 2, sm: 3 }
          }}
        >
          <Stack direction="row" alignItems="center" spacing={{ xs: 1, sm: 2 }}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <PhoneIcon 
                width={isTablet ? 24 : 30} 
                height={isTablet ? 14 : 18} 
                color="#282828" 
              />
              <Typography 
                variant="body2" 
                fontWeight={700} 
                color="text.primary"
                sx={{ fontSize: { xs: '12px', sm: '14px' } }}
              >
                {contactNumber}
              </Typography>
            </Stack>
            
            <Divider orientation="vertical" flexItem sx={{ height: 12, my: 'auto' }} />
            
            <Button
              variant="text"
              size="small"
              sx={{ 
                color: 'text.primary', 
                fontWeight: 600, 
                fontSize: { xs: '11px', sm: '13px' },
                minWidth: 'auto',
                px: 1
              }}
            >
              Call Back
            </Button>
            
            <Divider orientation="vertical" flexItem sx={{ height: 12, my: 'auto' }} />
            
            <LiveChatChip
              avatar={<Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: 'success.main' }} />}
              label="Live Chat"
              size="small"
            />
          </Stack>

          <Stack 
            direction="row" 
            alignItems="center" 
            spacing={{ xs: 1, sm: 2 }}
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            {topBarItems.map((item) => (
              <Button
                key={item}
                variant="text"
                endIcon={<KeyboardArrowDownIcon />}
                sx={{ 
                  color: 'text.primary', 
                  fontWeight: 600, 
                  fontSize: { xs: '11px', sm: '13px' },
                  minWidth: 'auto',
                  px: 1
                }}
              >
                {item}
              </Button>
            ))}
          </Stack>
        </Stack>
      </TopBar>

      {/* Main Navigation */}
      <StyledAppBar position="static">
        <Toolbar sx={{ 
          maxWidth: 1440, 
          mx: 'auto', 
          width: '100%', 
          px: { xs: 2, sm: 3 },
          minHeight: { xs: 56, sm: 64 }
        }}>
          <Box sx={{ mr: { xs: 2, sm: 4 } }}>
            <img 
              src="/images/icici-logo.svg" 
              alt="ICICI Lombard" 
              style={{ 
                height: isMobile ? 28 : 33, 
                width: isMobile ? 134 : 158 
              }}
            />
          </Box>

          {/* Desktop Navigation */}
          <Stack 
            direction="row" 
            spacing={isTablet ? 1 : 2} 
            sx={{ 
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' }
            }}
          >
            {navigationItems.map((item, index) => (
              <NavButton
                key={index}
                endIcon={<KeyboardArrowDownIcon />}
                onClick={() => onNavigationClick?.(item.label)}
                sx={{
                  fontWeight: item.active ? 700 : 600,
                  textDecoration: item.active ? 'underline' : 'none'
                }}
              >
                {item.label}
              </NavButton>
            ))}
          </Stack>

          {/* Desktop Login */}
          <LoginButton 
            endIcon={<KeyboardArrowDownIcon />}
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            Login
          </LoginButton>

          {/* Mobile Menu Button */}
          <Box sx={{ flexGrow: 1 }} />
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="end"
            onClick={handleDrawerToggle}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </StyledAppBar>

      {/* Mobile Navigation Drawer */}
      <MobileDrawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true
        }}
      >
        <DrawerHeader>
          <Typography variant="h6" fontWeight={600}>
            Menu
          </Typography>
          <IconButton onClick={handleDrawerToggle} sx={{ color: 'inherit' }}>
            <CloseIcon />
          </IconButton>
        </DrawerHeader>
        
        <List>
          {navigationItems.map((item, index) => (
            <ListItem key={index} disablePadding>
              <ListItemButton
                onClick={() => {
                  onNavigationClick?.(item.label);
                  handleExpandToggle(item.label);
                }}
                sx={{
                  backgroundColor: item.active ? 'rgba(236, 102, 37, 0.1)' : 'transparent'
                }}
              >
                <ListItemText 
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: item.active ? 700 : 500,
                    color: item.active ? 'primary.main' : 'text.primary'
                  }}
                />
                {expandedItems[item.label] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </ListItemButton>
            </ListItem>
          ))}
          
          <Divider sx={{ my: 1 }} />
          
          <ListItem disablePadding>
            <ListItemButton>
              <ListItemText 
                primary="Login"
                primaryTypographyProps={{
                  fontWeight: 600,
                  color: 'primary.main'
                }}
              />
            </ListItemButton>
          </ListItem>

          {/* Mobile Top Bar Items */}
          <Divider sx={{ my: 1 }} />
          {topBarItems.map((item) => (
            <ListItem key={item} disablePadding>
              <ListItemButton onClick={() => handleExpandToggle(item)}>
                <ListItemText 
                  primary={item}
                  primaryTypographyProps={{
                    fontSize: '14px',
                    color: 'text.secondary'
                  }}
                />
                {expandedItems[item] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </MobileDrawer>
    </>
  );
};

export default Header;