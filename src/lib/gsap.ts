import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

export { gsap, useGSAP };

// Check if user prefers reduced motion
export const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Animation configurations
export const animations = {
  fadeIn: {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: 'power2.out',
  },
  slideUp: {
    y: 30,
    opacity: 0,
    duration: 0.5,
    ease: 'power2.out',
  },
  scaleIn: {
    scale: 0.95,
    opacity: 0,
    duration: 0.4,
    ease: 'back.out(1.2)',
  },
  stagger: {
    amount: 0.3,
    from: 'start',
  },
};

// Counter animation helper
export const animateCounter = (
  element: HTMLElement | null,
  target: number,
  duration: number = 1.2,
  decimals: number = 0
) => {
  if (!element || prefersReducedMotion()) {
    if (element) element.textContent = target.toFixed(decimals);
    return;
  }

  gsap.to(
    { val: 0 },
    {
      val: target,
      duration,
      ease: 'power2.out',
      onUpdate: function () {
        element.textContent = this.targets()[0].val.toFixed(decimals);
      },
    }
  );
};
