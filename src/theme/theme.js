/**
 * NexCart — Material UI Theme Configuration
 * ──────────────────────────────────────────
 * Premium ecommerce theme with Poppins headings, Inter body text,
 * rounded components, soft shadows, and responsive breakpoints.
 *
 * Inspired by Amazon · Apple · Myntra · Nike · Zomato
 */

import { createTheme, alpha } from '@mui/material/styles';
import { colors } from './colors';

// ─── Font Stacks ────────────────────────────────────────────────
const HEADING_FONT = '"Poppins", "Helvetica Neue", Arial, sans-serif';
const BODY_FONT = '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif';

// ─── Shared Constants ───────────────────────────────────────────
const RADIUS = 12;
const BUTTON_RADIUS = 50; // pill-shaped
const INPUT_RADIUS = RADIUS;
const CARD_RADIUS = 16;

const theme = createTheme({
  // ─── Breakpoints ────────────────────────────────────────────
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },

  // ─── Palette ────────────────────────────────────────────────
  palette: {
    mode: 'light',
    primary: {
      main: colors.primary.main,
      light: colors.primary.light,
      dark: colors.primary.dark,
      contrastText: colors.primary.contrastText,
    },
    secondary: {
      main: colors.secondary.main,
      light: colors.secondary.light,
      dark: colors.secondary.dark,
      contrastText: colors.secondary.contrastText,
    },
    success: {
      main: colors.success.main,
      light: colors.success.light,
      dark: colors.success.dark,
      contrastText: colors.success.contrastText,
    },
    warning: {
      main: colors.warning.main,
      light: colors.warning.light,
      dark: colors.warning.dark,
      contrastText: colors.warning.contrastText,
    },
    error: {
      main: colors.error.main,
      light: colors.error.light,
      dark: colors.error.dark,
      contrastText: colors.error.contrastText,
    },
    info: {
      main: colors.info.main,
      light: colors.info.light,
      dark: colors.info.dark,
      contrastText: colors.info.contrastText,
    },
    background: {
      default: colors.background.surface,
      paper: colors.background.white,
    },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary,
      disabled: colors.text.disabled,
    },
    divider: colors.border.light,
    action: {
      hover: alpha(colors.primary.main, 0.04),
      selected: alpha(colors.primary.main, 0.08),
      focus: alpha(colors.primary.main, 0.12),
      disabled: colors.text.disabled,
      disabledBackground: colors.neutral[100],
    },
  },

  // ─── Typography ─────────────────────────────────────────────
  typography: {
    fontFamily: BODY_FONT,
    h1: {
      fontFamily: HEADING_FONT,
      fontSize: 'clamp(2rem, 4vw, 3rem)',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontFamily: HEADING_FONT,
      fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
      fontWeight: 700,
      lineHeight: 1.25,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontFamily: HEADING_FONT,
      fontSize: 'clamp(1.5rem, 2.5vw, 1.875rem)',
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: '-0.015em',
    },
    h4: {
      fontFamily: HEADING_FONT,
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.35,
      letterSpacing: '-0.01em',
    },
    h5: {
      fontFamily: HEADING_FONT,
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontFamily: HEADING_FONT,
      fontSize: '1.0625rem',
      fontWeight: 600,
      lineHeight: 1.45,
    },
    subtitle1: {
      fontFamily: BODY_FONT,
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.5,
      color: colors.text.secondary,
    },
    subtitle2: {
      fontFamily: BODY_FONT,
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.5,
      color: colors.text.secondary,
    },
    body1: {
      fontFamily: BODY_FONT,
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.6,
    },
    body2: {
      fontFamily: BODY_FONT,
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.6,
    },
    button: {
      fontFamily: BODY_FONT,
      fontSize: '0.875rem',
      fontWeight: 600,
      textTransform: 'none',
      letterSpacing: '0.01em',
    },
    caption: {
      fontFamily: BODY_FONT,
      fontSize: '0.75rem',
      fontWeight: 400,
      lineHeight: 1.5,
      color: colors.text.tertiary,
    },
    overline: {
      fontFamily: BODY_FONT,
      fontSize: '0.6875rem',
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      lineHeight: 1.5,
    },
  },

  // ─── Shape ──────────────────────────────────────────────────
  shape: {
    borderRadius: RADIUS,
  },

  // ─── Shadows (Soft Ecommerce Style) ────────────────────────
  shadows: [
    'none',
    `0 1px 2px ${alpha(colors.primary.main, 0.04)}`,
    `0 1px 3px ${alpha(colors.primary.main, 0.06)}, 0 1px 2px ${alpha(colors.primary.main, 0.04)}`,
    `0 4px 6px -1px ${alpha(colors.primary.main, 0.06)}, 0 2px 4px -2px ${alpha(colors.primary.main, 0.04)}`,
    `0 6px 12px -2px ${alpha(colors.primary.main, 0.08)}, 0 3px 7px -3px ${alpha(colors.primary.main, 0.05)}`,
    `0 10px 20px -3px ${alpha(colors.primary.main, 0.08)}, 0 4px 8px -4px ${alpha(colors.primary.main, 0.04)}`,
    `0 16px 32px -4px ${alpha(colors.primary.main, 0.1)}, 0 6px 12px -6px ${alpha(colors.primary.main, 0.05)}`,
    `0 20px 40px -4px ${alpha(colors.primary.main, 0.12)}, 0 8px 16px -8px ${alpha(colors.primary.main, 0.06)}`,
    `0 24px 48px -8px ${alpha(colors.primary.main, 0.14)}`,
    ...Array(16).fill('none'),
  ],

  // ─── Transitions ────────────────────────────────────────────
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      standard: 300,
      complex: 375,
      enteringScreen: 225,
      leavingScreen: 195,
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },

  // ─── Component Overrides ────────────────────────────────────
  components: {
    // ── Global Baseline ──────────────────────────────────────
    MuiCssBaseline: {
      styleOverrides: {
        '@import':
          "url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap')",
        '*, *::before, *::after': {
          boxSizing: 'border-box',
        },
        html: {
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          scrollBehavior: 'smooth',
        },
        body: {
          fontFamily: BODY_FONT,
          backgroundColor: colors.background.surface,
          color: colors.text.primary,
          scrollbarWidth: 'thin',
          scrollbarColor: `${colors.neutral[300]} transparent`,
          '&::-webkit-scrollbar': {
            width: '6px',
            height: '6px',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: colors.neutral[300],
            borderRadius: '3px',
            '&:hover': {
              backgroundColor: colors.neutral[400],
            },
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: 'transparent',
          },
        },
      },
    },

    // ── Buttons ──────────────────────────────────────────────
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        disableRipple: false,
      },
      styleOverrides: {
        root: {
          borderRadius: BUTTON_RADIUS,
          padding: '10px 28px',
          fontSize: '0.875rem',
          fontWeight: 600,
          fontFamily: BODY_FONT,
          lineHeight: 1.6,
          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-1px)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        sizeSmall: {
          padding: '6px 18px',
          fontSize: '0.8125rem',
        },
        sizeLarge: {
          padding: '14px 36px',
          fontSize: '1rem',
          fontWeight: 600,
        },
        containedPrimary: {
          backgroundColor: colors.primary.main,
          color: colors.primary.contrastText,
          '&:hover': {
            backgroundColor: colors.primary.light,
            boxShadow: `0 6px 20px ${alpha(colors.primary.main, 0.3)}`,
          },
        },
        containedSecondary: {
          backgroundColor: colors.secondary.main,
          color: colors.secondary.contrastText,
          '&:hover': {
            backgroundColor: colors.secondary.dark,
            boxShadow: `0 6px 20px ${alpha(colors.secondary.main, 0.3)}`,
          },
        },
        outlinedPrimary: {
          borderWidth: '1.5px',
          borderColor: colors.primary.main,
          '&:hover': {
            borderWidth: '1.5px',
            backgroundColor: alpha(colors.primary.main, 0.04),
          },
        },
        outlinedSecondary: {
          borderWidth: '1.5px',
          borderColor: colors.secondary.main,
          '&:hover': {
            borderWidth: '1.5px',
            backgroundColor: alpha(colors.secondary.main, 0.04),
          },
        },
        textPrimary: {
          '&:hover': {
            backgroundColor: alpha(colors.primary.main, 0.04),
          },
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS,
          transition: 'all 0.2s ease',
          '&:hover': {
            backgroundColor: alpha(colors.primary.main, 0.06),
          },
        },
      },
    },

    MuiLoadingButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: BUTTON_RADIUS,
        },
      },
    },

    // ── Cards ────────────────────────────────────────────────
    MuiCard: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderRadius: CARD_RADIUS,
          backgroundColor: colors.background.white,
          border: `1px solid ${colors.border.light}`,
          boxShadow: `0 1px 3px ${alpha(colors.primary.main, 0.04)}, 0 1px 2px ${alpha(colors.primary.main, 0.02)}`,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
          '&:hover': {
            borderColor: colors.border.default,
            boxShadow: `0 8px 24px ${alpha(colors.primary.main, 0.1)}, 0 4px 8px ${alpha(colors.primary.main, 0.04)}`,
            transform: 'translateY(-2px)',
          },
        },
      },
    },

    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '20px',
          '&:last-child': {
            paddingBottom: '20px',
          },
        },
      },
    },

    MuiCardActions: {
      styleOverrides: {
        root: {
          padding: '12px 20px',
        },
      },
    },

    MuiCardMedia: {
      styleOverrides: {
        root: {
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        },
      },
    },

    // ── Inputs ───────────────────────────────────────────────
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'medium',
        fullWidth: true,
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: INPUT_RADIUS,
          fontFamily: BODY_FONT,
          fontSize: '0.9375rem',
          backgroundColor: colors.background.white,
          transition: 'all 0.2s ease',
          '& fieldset': {
            borderColor: colors.border.light,
            borderWidth: '1.5px',
            transition: 'border-color 0.2s ease',
          },
          '&:hover fieldset': {
            borderColor: colors.border.dark,
          },
          '&.Mui-focused fieldset': {
            borderColor: colors.secondary.main,
            borderWidth: '2px',
            boxShadow: `0 0 0 3px ${alpha(colors.secondary.main, 0.1)}`,
          },
          '&.Mui-error fieldset': {
            borderColor: colors.error.main,
          },
          '&.Mui-error.Mui-focused fieldset': {
            boxShadow: `0 0 0 3px ${alpha(colors.error.main, 0.1)}`,
          },
        },
        input: {
          padding: '14px 16px',
          '&::placeholder': {
            color: colors.text.tertiary,
            opacity: 1,
          },
        },
        inputSizeSmall: {
          padding: '10px 14px',
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: BODY_FONT,
          fontSize: '0.9375rem',
          fontWeight: 500,
          color: colors.text.secondary,
          '&.Mui-focused': {
            color: colors.secondary.main,
          },
          '&.Mui-error': {
            color: colors.error.main,
          },
        },
      },
    },

    MuiFormHelperText: {
      styleOverrides: {
        root: {
          fontFamily: BODY_FONT,
          fontSize: '0.75rem',
          marginTop: '6px',
          marginLeft: '4px',
        },
      },
    },

    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: INPUT_RADIUS,
        },
      },
    },

    MuiAutocomplete: {
      styleOverrides: {
        paper: {
          borderRadius: INPUT_RADIUS,
          border: `1px solid ${colors.border.light}`,
          boxShadow: `0 10px 30px ${alpha(colors.primary.main, 0.1)}`,
          marginTop: '4px',
        },
        option: {
          borderRadius: 8,
          margin: '2px 6px',
          padding: '10px 12px',
          '&:hover': {
            backgroundColor: alpha(colors.secondary.main, 0.06),
          },
          '&[aria-selected="true"]': {
            backgroundColor: alpha(colors.secondary.main, 0.1),
          },
        },
      },
    },

    // ── App Bar ──────────────────────────────────────────────
    MuiAppBar: {
      defaultProps: {
        elevation: 0,
        color: 'inherit',
      },
      styleOverrides: {
        root: {
          backgroundColor: alpha(colors.background.white, 0.85),
          backdropFilter: 'blur(16px) saturate(180%)',
          WebkitBackdropFilter: 'blur(16px) saturate(180%)',
          borderBottom: `1px solid ${colors.border.light}`,
          color: colors.text.primary,
        },
      },
    },

    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '64px !important',
          padding: '0 24px !important',
        },
      },
    },

    // ── Navigation ───────────────────────────────────────────
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: `1px solid ${colors.border.light}`,
          backgroundColor: colors.background.white,
        },
      },
    },

    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          borderTop: `1px solid ${colors.border.light}`,
          backgroundColor: colors.background.white,
        },
      },
    },

    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: '44px',
        },
        indicator: {
          height: '3px',
          borderRadius: '3px 3px 0 0',
          backgroundColor: colors.secondary.main,
        },
      },
    },

    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: BODY_FONT,
          fontWeight: 600,
          fontSize: '0.875rem',
          textTransform: 'none',
          minHeight: '44px',
          padding: '8px 20px',
          color: colors.text.secondary,
          transition: 'color 0.2s ease',
          '&.Mui-selected': {
            color: colors.secondary.main,
          },
        },
      },
    },

    MuiBreadcrumbs: {
      styleOverrides: {
        root: {
          fontFamily: BODY_FONT,
          fontSize: '0.875rem',
        },
        separator: {
          color: colors.text.tertiary,
        },
      },
    },

    // ── Paper & Surfaces ─────────────────────────────────────
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        rounded: {
          borderRadius: CARD_RADIUS,
        },
      },
    },

    // ── Chips & Badges ───────────────────────────────────────
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontFamily: BODY_FONT,
          fontWeight: 500,
          fontSize: '0.8125rem',
          height: '32px',
        },
        sizeSmall: {
          height: '24px',
          fontSize: '0.75rem',
        },
        filled: {
          '&.MuiChip-colorSuccess': {
            backgroundColor: alpha(colors.success.main, 0.12),
            color: colors.success.dark,
          },
          '&.MuiChip-colorError': {
            backgroundColor: alpha(colors.error.main, 0.12),
            color: colors.error.dark,
          },
          '&.MuiChip-colorWarning': {
            backgroundColor: alpha(colors.warning.main, 0.12),
            color: colors.warning.dark,
          },
          '&.MuiChip-colorInfo': {
            backgroundColor: alpha(colors.info.main, 0.12),
            color: colors.info.dark,
          },
        },
      },
    },

    MuiBadge: {
      styleOverrides: {
        badge: {
          fontFamily: BODY_FONT,
          fontWeight: 600,
          fontSize: '0.6875rem',
          minWidth: '18px',
          height: '18px',
          padding: '0 5px',
        },
      },
    },

    // ── Dialogs & Modals ─────────────────────────────────────
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 20,
          boxShadow: `0 24px 48px ${alpha(colors.primary.main, 0.16)}`,
        },
      },
    },

    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: HEADING_FONT,
          fontWeight: 600,
          fontSize: '1.25rem',
          padding: '24px 24px 12px',
        },
      },
    },

    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '12px 24px 24px',
        },
      },
    },

    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: '12px 24px 20px',
          gap: '8px',
        },
      },
    },

    // ── Menus & Popovers ─────────────────────────────────────
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: RADIUS,
          border: `1px solid ${colors.border.light}`,
          boxShadow: `0 10px 30px ${alpha(colors.primary.main, 0.12)}`,
          marginTop: '4px',
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: BODY_FONT,
          fontSize: '0.9375rem',
          borderRadius: 8,
          margin: '2px 6px',
          padding: '10px 14px',
          transition: 'background-color 0.15s ease',
          '&:hover': {
            backgroundColor: alpha(colors.secondary.main, 0.06),
          },
          '&.Mui-selected': {
            backgroundColor: alpha(colors.secondary.main, 0.1),
            '&:hover': {
              backgroundColor: alpha(colors.secondary.main, 0.14),
            },
          },
        },
      },
    },

    MuiPopover: {
      styleOverrides: {
        paper: {
          borderRadius: RADIUS,
          border: `1px solid ${colors.border.light}`,
          boxShadow: `0 10px 30px ${alpha(colors.primary.main, 0.1)}`,
        },
      },
    },

    // ── Tooltips ─────────────────────────────────────────────
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: BODY_FONT,
          fontSize: '0.75rem',
          fontWeight: 500,
          backgroundColor: colors.primary.main,
          color: colors.primary.contrastText,
          borderRadius: 8,
          padding: '8px 14px',
          boxShadow: `0 4px 12px ${alpha(colors.primary.main, 0.25)}`,
        },
        arrow: {
          color: colors.primary.main,
        },
      },
    },

    // ── Avatars ──────────────────────────────────────────────
    MuiAvatar: {
      styleOverrides: {
        root: {
          fontFamily: HEADING_FONT,
          fontWeight: 600,
          fontSize: '0.9375rem',
          backgroundColor: colors.secondary.main,
          color: colors.secondary.contrastText,
        },
      },
    },

    // ── Alerts / Snackbars ───────────────────────────────────
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: RADIUS,
          fontFamily: BODY_FONT,
          fontSize: '0.875rem',
          alignItems: 'center',
        },
        standardSuccess: {
          backgroundColor: alpha(colors.success.main, 0.1),
          color: colors.success.dark,
          border: `1px solid ${alpha(colors.success.main, 0.2)}`,
        },
        standardError: {
          backgroundColor: alpha(colors.error.main, 0.1),
          color: colors.error.dark,
          border: `1px solid ${alpha(colors.error.main, 0.2)}`,
        },
        standardWarning: {
          backgroundColor: alpha(colors.warning.main, 0.1),
          color: colors.warning.dark,
          border: `1px solid ${alpha(colors.warning.main, 0.2)}`,
        },
        standardInfo: {
          backgroundColor: alpha(colors.info.main, 0.1),
          color: colors.info.dark,
          border: `1px solid ${alpha(colors.info.main, 0.2)}`,
        },
      },
    },

    MuiSnackbar: {
      styleOverrides: {
        root: {
          '& .MuiSnackbarContent-root': {
            borderRadius: RADIUS,
            fontFamily: BODY_FONT,
            backgroundColor: colors.primary.main,
          },
        },
      },
    },

    // ── Tables ───────────────────────────────────────────────
    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: CARD_RADIUS,
          border: `1px solid ${colors.border.light}`,
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: colors.background.sunken,
          '& .MuiTableCell-head': {
            fontFamily: BODY_FONT,
            fontWeight: 600,
            fontSize: '0.8125rem',
            color: colors.text.secondary,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            borderBottom: `2px solid ${colors.border.light}`,
            padding: '14px 16px',
          },
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          fontFamily: BODY_FONT,
          fontSize: '0.875rem',
          borderBottom: `1px solid ${colors.border.light}`,
          padding: '14px 16px',
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          transition: 'background-color 0.15s ease',
          '&:hover': {
            backgroundColor: alpha(colors.secondary.main, 0.03),
          },
          '&:last-child td': {
            borderBottom: 0,
          },
        },
      },
    },

    // ── Pagination ───────────────────────────────────────────
    MuiPagination: {
      styleOverrides: {
        root: {
          '& .MuiPaginationItem-root': {
            fontFamily: BODY_FONT,
            fontWeight: 500,
            borderRadius: 10,
            '&.Mui-selected': {
              backgroundColor: colors.secondary.main,
              color: colors.secondary.contrastText,
              '&:hover': {
                backgroundColor: colors.secondary.dark,
              },
            },
          },
        },
      },
    },

    // ── Skeleton Loaders ─────────────────────────────────────
    MuiSkeleton: {
      styleOverrides: {
        root: {
          backgroundColor: colors.background.skeleton,
        },
        rounded: {
          borderRadius: RADIUS,
        },
      },
    },

    // ── Switches / Checkboxes / Radios ───────────────────────
    MuiSwitch: {
      styleOverrides: {
        root: {
          padding: 8,
        },
        track: {
          borderRadius: 22,
          backgroundColor: colors.neutral[300],
          opacity: 1,
        },
        thumb: {
          boxShadow: `0 2px 4px ${alpha(colors.primary.main, 0.2)}`,
        },
      },
    },

    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: colors.border.default,
          '&.Mui-checked': {
            color: colors.secondary.main,
          },
        },
      },
    },

    MuiRadio: {
      styleOverrides: {
        root: {
          color: colors.border.default,
          '&.Mui-checked': {
            color: colors.secondary.main,
          },
        },
      },
    },

    // ── Accordion ────────────────────────────────────────────
    MuiAccordion: {
      defaultProps: {
        elevation: 0,
        disableGutters: true,
      },
      styleOverrides: {
        root: {
          borderRadius: `${RADIUS}px !important`,
          border: `1px solid ${colors.border.light}`,
          marginBottom: '8px',
          '&:before': {
            display: 'none',
          },
        },
      },
    },

    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          fontFamily: BODY_FONT,
          fontWeight: 600,
          fontSize: '0.9375rem',
          padding: '4px 20px',
          minHeight: '56px',
        },
      },
    },

    // ── Rating ───────────────────────────────────────────────
    MuiRating: {
      styleOverrides: {
        root: {
          color: colors.rating.filled,
        },
        iconEmpty: {
          color: colors.rating.empty,
        },
      },
    },

    // ── Linear Progress ──────────────────────────────────────
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          height: 6,
          backgroundColor: alpha(colors.secondary.main, 0.12),
        },
        bar: {
          borderRadius: 8,
        },
      },
    },

    // ── Divider ──────────────────────────────────────────────
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: colors.border.light,
        },
      },
    },

    // ── Stepper ──────────────────────────────────────────────
    MuiStepLabel: {
      styleOverrides: {
        label: {
          fontFamily: BODY_FONT,
          fontWeight: 500,
          '&.Mui-active': {
            fontWeight: 600,
          },
          '&.Mui-completed': {
            fontWeight: 600,
            color: colors.success.main,
          },
        },
      },
    },

    MuiStepIcon: {
      styleOverrides: {
        root: {
          '&.Mui-active': {
            color: colors.secondary.main,
          },
          '&.Mui-completed': {
            color: colors.success.main,
          },
        },
      },
    },

    // ── Container ────────────────────────────────────────────
    MuiContainer: {
      defaultProps: {
        maxWidth: 'lg',
      },
      styleOverrides: {
        root: {
          paddingLeft: '16px',
          paddingRight: '16px',
          '@media (min-width: 600px)': {
            paddingLeft: '24px',
            paddingRight: '24px',
          },
        },
      },
    },
  },
});

export default theme;
