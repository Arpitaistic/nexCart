/**
 * NexCart — Root Application Component
 * ─────────────────────────────────────
 * Renders the application routes and global toast notifications.
 */

import AppRoutes from './routes/AppRoutes';
import { Toaster } from 'react-hot-toast';

const App = () => {
  return (
    <>
      <AppRoutes />
      <Toaster
        position="top-center"
        gutter={12}
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: '"Inter", sans-serif',
            fontSize: '0.875rem',
            fontWeight: 500,
            padding: '12px 20px',
            borderRadius: '12px',
            background: '#111827',
            color: '#FFFFFF',
            boxShadow: '0 8px 24px rgba(17, 24, 39, 0.16)',
          },
          success: {
            iconTheme: {
              primary: '#22C55E',
              secondary: '#FFFFFF',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#FFFFFF',
            },
          },
        }}
      />
    </>
  );
};

export default App;
