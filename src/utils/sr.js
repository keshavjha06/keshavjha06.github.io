// Minimal stand-in for ScrollReveal: fades an element in the first time enough
// of it scrolls into view. Accepts the same options object (see srConfig in
// src/config.js).

const THRESHOLDS = Array.from({ length: 21 }, (_, i) => i / 20);

const offscreenTransform = ({ origin, distance, scale }) => {
  const sign = origin === 'bottom' || origin === 'right' ? '' : '-';
  const axis = origin === 'left' || origin === 'right' ? 'X' : 'Y';
  return `translate${axis}(${sign}${distance}) scale(${scale})`;
};

const reveal = (el, config) => {
  if (!el || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return;
  }

  const { duration, delay, easing, opacity, viewFactor } = config;
  el.style.opacity = opacity;
  el.style.transform = offscreenTransform(config);

  const observer = new IntersectionObserver(
    ([entry]) => {
      // Reveal once `viewFactor` of the element is visible, or, for elements
      // taller than the viewport, once it fills that share of the viewport.
      const viewportShare = entry.intersectionRect.height / (entry.rootBounds?.height || 1);
      if (
        !entry.isIntersecting ||
        (entry.intersectionRatio < viewFactor && viewportShare < viewFactor)
      ) {
        return;
      }
      observer.disconnect();

      el.style.transition = `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`;
      el.style.opacity = '';
      el.style.transform = '';
      // Hand transitions back to the element's own styles (e.g. hover effects).
      setTimeout(() => (el.style.transition = ''), duration + delay);
    },
    { threshold: THRESHOLDS },
  );
  observer.observe(el);
};

export default { reveal };
