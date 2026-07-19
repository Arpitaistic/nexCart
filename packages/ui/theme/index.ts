import { createTheme } from '@mui/material/styles';
import { colors, darkColors } from './colors';
import { typography } from './typography';

const commonSettings = {
  typography,
  shape: {
    borderRadius: 12, // Rounded cards as requested
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 24px',
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)', // Minimal, premium shadow
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Disable any glassmorphism/gradient default
        },
      },
    },
  },
};

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    ...colors,
  },
  ...commonSettings,
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    ...darkColors,
  },
  ...commonSettings,
  components: {
    ...commonSettings.components,
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.2)', // Darker shadow for dark mode
          backgroundColor: darkColors.background.paper,
        },
      },
    },
  },
});
