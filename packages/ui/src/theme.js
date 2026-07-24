import { createTheme } from '@mui/material/styles';

const baseThemeOptions = {
  typography: {
    fontFamily: '"Outfit", "Inter", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 900, letterSpacing: '-0.04em', lineHeight: 1.1 },
    h2: { fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.2 },
    h3: { fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.3 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '1rem', letterSpacing: '0.02em' },
  },
  shape: {
    borderRadius: 24, // Very rounded for modern feel
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 50, // Pill shaped buttons
          padding: '12px 32px',
          boxShadow: '0px 10px 20px -5px rgba(225, 29, 72, 0.4)', // Glowing shadow
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-3px)',
            boxShadow: '0px 15px 25px -5px rgba(225, 29, 72, 0.6)',
          },
        },
        outlined: {
          boxShadow: 'none',
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
            boxShadow: '0px 8px 15px rgba(0,0,0,0.1)',
          }
        },
        text: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
            backgroundColor: 'rgba(255,255,255,0.1)',
          }
        }
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 32,
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.1)',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
          '&:hover': {
            transform: 'translateY(-10px)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'transparent',
          boxShadow: 'none',
          backdropFilter: 'blur(10px)',
        }
      }
    }
  },
};

export const lightTheme = createTheme({
  ...baseThemeOptions,
  palette: {
    mode: 'light',
    primary: { main: '#E11D48', light: '#FB7185', dark: '#9F1239', contrastText: '#ffffff' }, // Rose/Crimson red
    secondary: { main: '#0F172A', light: '#334155', dark: '#020617', contrastText: '#ffffff' }, // Slate dark
    background: { default: '#F8FAFC', paper: '#ffffff' },
    text: { primary: '#0F172A', secondary: '#64748B' },
  },
  components: {
    ...baseThemeOptions.components,
    MuiCard: {
      styleOverrides: {
        root: {
          ...baseThemeOptions.components.MuiCard.styleOverrides.root,
          background: 'rgba(255, 255, 255, 0.8)',
          border: '1px solid rgba(255,255,255,0.8)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
          '&:hover': {
            transform: 'translateY(-10px)',
            boxShadow: '0 30px 60px rgba(225,29,72,0.15)',
            border: '1px solid rgba(225,29,72,0.3)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          ...baseThemeOptions.components.MuiAppBar.styleOverrides.root,
          background: 'rgba(248, 250, 252, 0.8)',
          borderBottom: '1px solid rgba(0,0,0,0.05)',
        }
      }
    }
  },
});

export const darkTheme = createTheme({
  ...baseThemeOptions,
  palette: {
    mode: 'dark',
    primary: { main: '#E11D48', light: '#FB7185', dark: '#9F1239', contrastText: '#ffffff' },
    secondary: { main: '#FFFFFF', light: '#F8FAFC', dark: '#CBD5E1', contrastText: '#0F172A' },
    background: { default: '#020617', paper: '#0F172A' }, // Deep space black
    text: { primary: '#F8FAFC', secondary: '#94A3B8' },
  },
  components: {
    ...baseThemeOptions.components,
    MuiCard: {
      styleOverrides: {
        root: {
          ...baseThemeOptions.components.MuiCard.styleOverrides.root,
          background: 'rgba(15, 23, 42, 0.6)',
          border: '1px solid rgba(255,255,255,0.05)',
        },
      },
    },
  },
});
