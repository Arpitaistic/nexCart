/**
 * NexCart — Signup Page
 * ─────────────────────
 * Premium ecommerce onboarding experience with split-screen layout,
 * real-time validation, password strength indicator, and Framer Motion animations.
 */

import { useState, useMemo } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

// MUI
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import LinearProgress from '@mui/material/LinearProgress';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import CircularProgress from '@mui/material/CircularProgress';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme, alpha } from '@mui/material/styles';

// Icons
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

// Redux
import { signupUser } from '../../redux/slices/authSlice';

// ─── Constants ──────────────────────────────────────────────────

const HERO_IMAGE = '/images/signup-hero.png';

const AI_FEATURES = [
  'Personalized Suggestions',
  'Smart Cart Optimization',
  'Better Shopping Experience',
];

const BENEFITS = [
  {
    icon: AutoAwesomeRoundedIcon,
    title: 'Smart Recommendations',
    description: 'Get personalized product suggestions powered by AI.',
    color: '#2563EB',
  },
  {
    icon: FavoriteBorderRoundedIcon,
    title: 'Wishlist Tracking',
    description: 'Save products you love and get notified on deals.',
    color: '#EC4899',
  },
  {
    icon: LocalShippingOutlinedIcon,
    title: 'Faster Checkout',
    description: 'Manage orders and track shipments effortlessly.',
    color: '#F97316',
  },
];

// ─── Animation Variants ─────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─── Password Strength ─────────────────────────────────────────

const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: '', color: '#E5E7EB' };

  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;
  if (password.length >= 12) score++;

  const levels = [
    { label: 'Very Weak', color: '#EF4444' },
    { label: 'Weak', color: '#F97316' },
    { label: 'Fair', color: '#F59E0B' },
    { label: 'Strong', color: '#22C55E' },
    { label: 'Very Strong', color: '#16A34A' },
  ];

  const idx = Math.min(score, 5) - 1;
  if (idx < 0) return { score: 0, label: '', color: '#E5E7EB' };
  return { score: (score / 5) * 100, ...levels[idx] };
};

// ─── Google Icon SVG ────────────────────────────────────────────

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

// ═════════════════════════════════════════════════════════════════
// SIGNUP COMPONENT
// ═════════════════════════════════════════════════════════════════

const Signup = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.auth);

  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isTablet = useMediaQuery(theme.breakpoints.between('md', 'lg'));

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const watchedPassword = watch('password');
  const strength = useMemo(() => getPasswordStrength(watchedPassword), [watchedPassword]);

  // Parallax handler for hero image
  const handleMouseMove = (e) => {
    if (isMobile) return;
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 20;
    const y = (clientY / window.innerHeight - 0.5) * 20;
    setMousePosition({ x, y });
  };

  const onSubmit = async (data) => {
    try {
      await dispatch(
        signupUser({
          name: data.fullName,
          email: data.email,
          password: data.password,
        })
      ).unwrap();
      toast.success('Account created successfully!');
      navigate('/');
    } catch (err) {
      toast.error(err || 'Signup failed. Please try again.');
    }
  };

  const handleGoogleSignup = () => {
    toast('Google signup coming soon!', { icon: '🚀' });
  };

  // ─── Shared input styles ────────────────────────────────────
  const inputSx = {
    '& .MuiOutlinedInput-root': {
      backgroundColor: '#F9FAFB',
      borderRadius: '12px',
      transition: 'all 0.25s ease',
      '&:hover': { backgroundColor: '#F3F4F6' },
      '&.Mui-focused': { backgroundColor: '#FFFFFF' },
    },
  };

  // ═══════════════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════════════

  return (
    <Box
      onMouseMove={handleMouseMove}
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
      }}
    >
      {/* ═══════════════════════════════════════════════════════════
          LEFT SIDE — Hero Image Panel
          ═══════════════════════════════════════════════════════════ */}
      <Box
        component={motion.div}
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        sx={{
          position: 'relative',
          width: { xs: '100%', md: '55%' },
          minHeight: { xs: '320px', sm: '400px', md: '100vh' },
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        {/* Background Image with Parallax */}
        <motion.div
          animate={{ x: mousePosition.x, y: mousePosition.y }}
          transition={{ type: 'spring', stiffness: 60, damping: 20 }}
          style={{
            position: 'absolute',
            inset: '-24px',
            zIndex: 0,
          }}
        >
          <Box
            component="img"
            src={HERO_IMAGE}
            alt="Premium lifestyle shopping experience"
            sx={{
              width: '110%',
              height: '110%',
              objectFit: 'cover',
              objectPosition: 'center',
              ml: '-5%',
              mt: '-5%',
            }}
          />
        </motion.div>

        {/* Gradient Overlays */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background: `
              linear-gradient(180deg, 
                rgba(17,24,39,0.10) 0%, 
                rgba(17,24,39,0.35) 50%, 
                rgba(17,24,39,0.80) 100%
              )
            `,
          }}
        />

        {/* NexCart Logo / Brand */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          sx={{
            position: 'absolute',
            top: { xs: 24, md: 40 },
            left: { xs: 24, md: 40 },
            zIndex: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 1.2,
          }}
        >
          <ShoppingBagOutlinedIcon sx={{ color: '#FFFFFF', fontSize: 28 }} />
          <Typography
            sx={{
              fontFamily: '"Poppins", sans-serif',
              fontWeight: 700,
              fontSize: '1.3rem',
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
            }}
          >
            NexCart
          </Typography>
        </Box>

        {/* Overlay Card — AI Recommendations */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          sx={{
            position: 'relative',
            zIndex: 2,
            mx: { xs: 2.5, md: 5 },
            mb: { xs: 3, md: 5 },
            p: { xs: 2.5, md: 3.5 },
            borderRadius: '20px',
            background: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            width: { xs: 'calc(100% - 40px)', md: 'auto' },
            maxWidth: '420px',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <AutoAwesomeRoundedIcon
              sx={{ color: '#F97316', fontSize: 22 }}
            />
            <Typography
              sx={{
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 600,
                fontSize: { xs: '0.95rem', md: '1.05rem' },
                color: '#FFFFFF',
              }}
            >
              NexCart AI Recommendations
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {AI_FEATURES.map((feature, i) => (
              <Box
                component={motion.div}
                key={feature}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.12, duration: 0.4 }}
                sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <CheckCircleOutlineRoundedIcon
                  sx={{ color: '#22C55E', fontSize: 18 }}
                />
                <Typography
                  sx={{
                    color: 'rgba(255,255,255,0.92)',
                    fontSize: '0.875rem',
                    fontWeight: 400,
                  }}
                >
                  {feature}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {/* ═══════════════════════════════════════════════════════════
          RIGHT SIDE — Form Panel
          ═══════════════════════════════════════════════════════════ */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: { xs: 'auto', md: '100vh' },
          px: { xs: 2.5, sm: 4, md: 5, lg: 8 },
          py: { xs: 5, md: 4 },
          overflowY: 'auto',
        }}
      >
        <Box sx={{ width: '100%', maxWidth: '440px' }}>
          {/* ── Header ───────────────────────────────────────── */}
          <motion.div variants={fadeInUp} initial="hidden" animate="visible" custom={0}>
            <Typography
              component="h1"
              sx={{
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 700,
                fontSize: { xs: '1.65rem', sm: '1.85rem' },
                color: '#111827',
                letterSpacing: '-0.025em',
                lineHeight: 1.2,
              }}
            >
              Create Your Account
            </Typography>
            <Typography
              sx={{
                mt: 1,
                fontSize: '0.9375rem',
                color: '#6B7280',
                lineHeight: 1.6,
                maxWidth: '380px',
              }}
            >
              Join NexCart and discover smarter shopping powered by intelligent recommendations.
            </Typography>
          </motion.div>

          {/* ── Form ─────────────────────────────────────────── */}
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            autoComplete="off"
            sx={{ mt: 3.5 }}
          >
            <motion.div variants={stagger} initial="hidden" animate="visible">
              {/* Full Name */}
              <motion.div variants={fadeInUp} custom={1}>
                <Controller
                  name="fullName"
                  control={control}
                  rules={{
                    required: 'Full name is required',
                    minLength: { value: 2, message: 'Name must be at least 2 characters' },
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="signup-fullname"
                      label="Full Name"
                      placeholder="John Doe"
                      error={!!errors.fullName}
                      helperText={errors.fullName?.message}
                      autoComplete="name"
                      aria-label="Full Name"
                      sx={{ mb: 2.2, ...inputSx }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <PersonOutlineRoundedIcon sx={{ color: '#9CA3AF', fontSize: 20 }} />
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  )}
                />
              </motion.div>

              {/* Email */}
              <motion.div variants={fadeInUp} custom={2}>
                <Controller
                  name="email"
                  control={control}
                  rules={{
                    required: 'Email is required',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: 'Enter a valid email address',
                    },
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="signup-email"
                      label="Email Address"
                      placeholder="you@example.com"
                      type="email"
                      error={!!errors.email}
                      helperText={errors.email?.message}
                      autoComplete="email"
                      aria-label="Email Address"
                      sx={{ mb: 2.2, ...inputSx }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <EmailOutlinedIcon sx={{ color: '#9CA3AF', fontSize: 20 }} />
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  )}
                />
              </motion.div>

              {/* Password */}
              <motion.div variants={fadeInUp} custom={3}>
                <Controller
                  name="password"
                  control={control}
                  rules={{
                    required: 'Password is required',
                    minLength: { value: 8, message: 'Must be at least 8 characters' },
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="signup-password"
                      label="Password"
                      placeholder="Create a strong password"
                      type={showPassword ? 'text' : 'password'}
                      error={!!errors.password}
                      helperText={errors.password?.message}
                      autoComplete="new-password"
                      aria-label="Password"
                      sx={{ mb: 0.5, ...inputSx }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <LockOutlinedIcon sx={{ color: '#9CA3AF', fontSize: 20 }} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => setShowPassword((p) => !p)}
                                edge="end"
                                size="small"
                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                tabIndex={-1}
                              >
                                {showPassword ? (
                                  <VisibilityOffOutlinedIcon sx={{ fontSize: 20, color: '#9CA3AF' }} />
                                ) : (
                                  <VisibilityOutlinedIcon sx={{ fontSize: 20, color: '#9CA3AF' }} />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  )}
                />

                {/* Password Strength Indicator */}
                <AnimatePresence>
                  {watchedPassword && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <Box sx={{ mt: 0.8, mb: 1.5, px: 0.5 }}>
                        <LinearProgress
                          variant="determinate"
                          value={strength.score}
                          sx={{
                            height: 4,
                            borderRadius: 4,
                            backgroundColor: '#F3F4F6',
                            '& .MuiLinearProgress-bar': {
                              borderRadius: 4,
                              backgroundColor: strength.color,
                              transition: 'transform 0.4s ease, background-color 0.3s ease',
                            },
                          }}
                        />
                        <Typography
                          sx={{
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            color: strength.color,
                            mt: 0.5,
                            textAlign: 'right',
                            letterSpacing: '0.03em',
                          }}
                        >
                          {strength.label}
                        </Typography>
                      </Box>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Confirm Password */}
              <motion.div variants={fadeInUp} custom={4}>
                <Controller
                  name="confirmPassword"
                  control={control}
                  rules={{
                    required: 'Please confirm your password',
                    validate: (value) =>
                      value === watchedPassword || 'Passwords do not match',
                  }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      id="signup-confirm-password"
                      label="Confirm Password"
                      placeholder="Re-enter your password"
                      type={showConfirmPassword ? 'text' : 'password'}
                      error={!!errors.confirmPassword}
                      helperText={errors.confirmPassword?.message}
                      autoComplete="new-password"
                      aria-label="Confirm Password"
                      sx={{ mb: 3, ...inputSx }}
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <LockOutlinedIcon sx={{ color: '#9CA3AF', fontSize: 20 }} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={() => setShowConfirmPassword((p) => !p)}
                                edge="end"
                                size="small"
                                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                                tabIndex={-1}
                              >
                                {showConfirmPassword ? (
                                  <VisibilityOffOutlinedIcon sx={{ fontSize: 20, color: '#9CA3AF' }} />
                                ) : (
                                  <VisibilityOutlinedIcon sx={{ fontSize: 20, color: '#9CA3AF' }} />
                                )}
                              </IconButton>
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  )}
                />
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={fadeInUp} custom={5}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  disabled={isLoading}
                  id="signup-submit"
                  component={motion.button}
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  sx={{
                    py: 1.6,
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    borderRadius: '12px',
                    backgroundColor: '#111827',
                    textTransform: 'none',
                    boxShadow: 'none',
                    '&:hover': {
                      backgroundColor: '#1F2937',
                      boxShadow: `0 8px 24px ${alpha('#111827', 0.25)}`,
                    },
                    '&.Mui-disabled': {
                      backgroundColor: '#D1D5DB',
                      color: '#FFFFFF',
                    },
                  }}
                >
                  {isLoading ? (
                    <CircularProgress size={22} sx={{ color: '#FFFFFF' }} />
                  ) : (
                    'Create Account'
                  )}
                </Button>
              </motion.div>

              {/* Divider */}
              <motion.div variants={fadeIn} custom={6}>
                <Divider
                  sx={{
                    my: 2.8,
                    fontSize: '0.8rem',
                    color: '#9CA3AF',
                    '&::before, &::after': { borderColor: '#F3F4F6' },
                  }}
                >
                  or
                </Divider>
              </motion.div>

              {/* Google Button */}
              <motion.div variants={fadeInUp} custom={7}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={handleGoogleSignup}
                  id="signup-google"
                  component={motion.button}
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  startIcon={<GoogleIcon />}
                  sx={{
                    py: 1.45,
                    fontSize: '0.9375rem',
                    fontWeight: 500,
                    borderRadius: '12px',
                    borderColor: '#E5E7EB',
                    borderWidth: '1.5px',
                    color: '#374151',
                    textTransform: 'none',
                    '&:hover': {
                      borderColor: '#D1D5DB',
                      borderWidth: '1.5px',
                      backgroundColor: '#F9FAFB',
                    },
                  }}
                >
                  Continue with Google
                </Button>
              </motion.div>
            </motion.div>
          </Box>

          {/* ── Sign In Link ─────────────────────────────────── */}
          <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={8}>
            <Typography
              sx={{
                mt: 3,
                textAlign: 'center',
                fontSize: '0.875rem',
                color: '#6B7280',
              }}
            >
              Already have an account?{' '}
              <Link
                component={RouterLink}
                to="/login"
                underline="none"
                id="signup-login-link"
                sx={{
                  fontWeight: 600,
                  color: '#2563EB',
                  transition: 'color 0.2s',
                  '&:hover': { color: '#1D4ED8' },
                }}
              >
                Sign In
              </Link>
            </Typography>
          </motion.div>

          {/* ═══════════════════════════════════════════════════════
              BENEFITS SECTION
              ═══════════════════════════════════════════════════════ */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            custom={0}
          >
            <Divider sx={{ my: 4, borderColor: '#F3F4F6' }} />

            <Typography
              sx={{
                fontFamily: '"Poppins", sans-serif',
                fontWeight: 600,
                fontSize: '1.05rem',
                color: '#111827',
                textAlign: 'center',
                mb: 2.5,
              }}
            >
              Benefits of Joining NexCart
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {BENEFITS.map((benefit, i) => {
                const Icon = benefit.icon;
                return (
                  <Box
                    component={motion.div}
                    key={benefit.title}
                    variants={scaleIn}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{
                      y: -2,
                      boxShadow: `0 6px 20px ${alpha(benefit.color, 0.12)}`,
                    }}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      p: 2,
                      borderRadius: '14px',
                      border: '1px solid #F3F4F6',
                      backgroundColor: '#FFFFFF',
                      cursor: 'default',
                      transition: 'border-color 0.25s ease',
                      '&:hover': {
                        borderColor: alpha(benefit.color, 0.3),
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: alpha(benefit.color, 0.08),
                        flexShrink: 0,
                      }}
                    >
                      <Icon sx={{ fontSize: 22, color: benefit.color }} />
                    </Box>
                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.875rem',
                          color: '#111827',
                          lineHeight: 1.3,
                        }}
                      >
                        {benefit.title}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '0.8rem',
                          color: '#6B7280',
                          lineHeight: 1.45,
                          mt: 0.2,
                        }}
                      >
                        {benefit.description}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </motion.div>

          {/* ── Footer ───────────────────────────────────────── */}
          <motion.div variants={fadeIn} initial="hidden" animate="visible" custom={10}>
            <Typography
              sx={{
                mt: 4,
                mb: 2,
                textAlign: 'center',
                fontSize: '0.75rem',
                color: '#9CA3AF',
                lineHeight: 1.6,
              }}
            >
              By creating an account, you agree to NexCart&apos;s{' '}
              <Link
                href="#"
                underline="hover"
                sx={{ color: '#6B7280', fontWeight: 500 }}
              >
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link
                href="#"
                underline="hover"
                sx={{ color: '#6B7280', fontWeight: 500 }}
              >
                Privacy Policy
              </Link>
              .
            </Typography>
          </motion.div>
        </Box>
      </Box>
    </Box>
  );
};

export default Signup;
