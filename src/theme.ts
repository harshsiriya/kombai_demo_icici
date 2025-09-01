import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#ec6625', // Orange color used throughout the design
      light: '#f26624',
      dark: '#ae2120',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#00305b', // Dark blue color used in sections
      light: '#065e9e',
      dark: '#001a33',
      contrastText: '#ffffff'
    },
    success: {
      main: '#26ba40', // Green color for live chat and checkmarks
      contrastText: '#ffffff'
    },
    warning: {
      main: '#faa61a', // Yellow/orange for star ratings
      contrastText: '#000000'
    },
    text: {
      primary: '#282828', // Main text color
      secondary: '#6c6c6c', // Secondary text color
      disabled: '#838383' // Disabled/placeholder text
    },
    background: {
      default: '#ffffff',
      paper: '#f8f6f6' // Light background for sections
    },
    grey: {
      50: '#f8f6f6',
      100: '#eaeaea',
      200: '#d8d4d3',
      300: '#c9c9c9',
      400: '#b2b2b2',
      500: '#6c6c6c',
      600: '#575757',
      700: '#434343',
      800: '#2d2d2d',
      900: '#282828'
    },
    divider: '#c9c9c9'
  },
  typography: {
    fontFamily: 'Mulish, Roboto, sans-serif',
    fontSize: 14,
    fontWeightLight: 400,
    fontWeightRegular: 500,
    fontWeightMedium: 600,
    fontWeightBold: 700,
    h1: {
      fontSize: 'clamp(32px, 5vw, 48px)',
      fontWeight: 900,
      fontFamily: 'Mulish, sans-serif',
      lineHeight: 1.2
    },
    h2: {
      fontSize: 'clamp(24px, 4vw, 36px)',
      fontWeight: 700,
      fontFamily: 'Mulish, sans-serif',
      lineHeight: 1.2
    },
    h3: {
      fontSize: 'clamp(20px, 3.5vw, 28px)',
      fontWeight: 600,
      fontFamily: 'Mulish, sans-serif',
      lineHeight: 1.3
    },
    h4: {
      fontSize: 'clamp(16px, 2.5vw, 20px)',
      fontWeight: 700,
      fontFamily: 'Mulish, sans-serif',
      lineHeight: 1.3
    },
    h5: {
      fontSize: 'clamp(14px, 2vw, 18px)',
      fontWeight: 700,
      fontFamily: 'Mulish, sans-serif',
      lineHeight: 1.4
    },
    h6: {
      fontSize: 'clamp(12px, 1.5vw, 16px)',
      fontWeight: 700,
      fontFamily: 'Mulish, sans-serif',
      lineHeight: 1.4
    },
    body1: {
      fontSize: 'clamp(14px, 2vw, 16px)',
      fontWeight: 400,
      lineHeight: 1.5,
      fontFamily: 'Mulish, sans-serif'
    },
    body2: {
      fontSize: 'clamp(12px, 1.5vw, 14px)',
      fontWeight: 400,
      fontFamily: 'Mulish, sans-serif',
      lineHeight: 1.4
    },
    button: {
      fontSize: 'clamp(14px, 2vw, 16px)',
      fontWeight: 600,
      fontFamily: 'Mulish, sans-serif',
      textTransform: 'none'
    }
  },
  shape: {
    borderRadius: 10
  },
  shadows: [
    'none',
    '0px 1px 2px rgba(0, 0, 0, 0.08)',
    '0px 2px 4px rgba(0, 0, 0, 0.08)',
    '-5px 0px 10px rgba(0, 0, 0, 0.10)',
    '5px 0px 10px rgba(0, 0, 0, 0.10)',
    '0px 4px 8px rgba(0, 0, 0, 0.12)',
    '0px 6px 12px rgba(0, 0, 0, 0.15)',
    '0px 8px 16px rgba(0, 0, 0, 0.15)',
    '0px 12px 24px rgba(0, 0, 0, 0.15)',
    '0px 16px 32px rgba(0, 0, 0, 0.15)',
    '0px 20px 40px rgba(0, 0, 0, 0.15)',
    '0px 24px 48px rgba(0, 0, 0, 0.15)',
    '0px 28px 56px rgba(0, 0, 0, 0.15)',
    '0px 32px 64px rgba(0, 0, 0, 0.15)',
    '0px 36px 72px rgba(0, 0, 0, 0.15)',
    '0px 40px 80px rgba(0, 0, 0, 0.15)',
    '0px 44px 88px rgba(0, 0, 0, 0.15)',
    '0px 48px 96px rgba(0, 0, 0, 0.15)',
    '0px 52px 104px rgba(0, 0, 0, 0.15)',
    '0px 56px 112px rgba(0, 0, 0, 0.15)',
    '0px 60px 120px rgba(0, 0, 0, 0.15)',
    '0px 64px 128px rgba(0, 0, 0, 0.15)',
    '0px 68px 136px rgba(0, 0, 0, 0.15)',
    '0px 72px 144px rgba(0, 0, 0, 0.15)',
    '0px 76px 152px rgba(0, 0, 0, 0.15)'
  ]
});

export default theme;