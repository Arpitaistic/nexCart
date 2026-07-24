import confetti from 'canvas-confetti';

export function triggerConfetti(options = {}) {
  try {
    confetti({
      particleCount: options.particleCount || 100,
      spread: options.spread || 70,
      origin: options.origin || { y: 0.6 },
      colors: ['#00e676', '#14b8a6', '#f59e0b', '#3b82f6', '#ec4899']
    });
  } catch (e) {
    // Ignore canvas fallback
  }
}
