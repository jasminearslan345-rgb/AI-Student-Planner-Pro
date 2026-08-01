import confetti from 'canvas-confetti';

export function triggerCelebrationConfetti() {
  try {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#6C4DF6', '#7C3AED', '#10B981', '#F59E0B', '#3B82F6', '#EC4899']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#6C4DF6', '#7C3AED', '#10B981', '#F59E0B', '#3B82F6', '#EC4899']
      });
    }, 250);
  } catch (e) {
    console.error('Confetti trigger failed', e);
  }
}
