export function triggerConfetti(options?: { particleCount?: number; spread?: number; origin?: { y: number } }) {
  try {
    // Dynamic import to handle SSR or missing canvas element safely
    import('canvas-confetti').then((confettiModule) => {
      const confettiFn = confettiModule.default || confettiModule;
      confettiFn(options || { particleCount: 50, spread: 60, origin: { y: 0.6 } });
    }).catch(() => {
      // Fallback
    });
  } catch (err) {
    // Graceful fallback
  }
}
