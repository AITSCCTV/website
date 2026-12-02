import { useEffect } from "react";

/** Replay a gentle entrance only after a section has left the viewport. */
export function useSectionReveal() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const entered = new Set<Element>();
    const running = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) { entered.delete(entry.target); continue; }
        if (entry.intersectionRatio < .28 || entered.has(entry.target)) continue;
        entered.add(entry.target);
        if (reduced.matches) continue;
        const section = entry.target;
        const targets = section.querySelectorAll<HTMLElement>('.hero-content, .feature-copy, .feature-image, .project-intro, .project-grid, .product-grid, :scope > h2, :scope > p, :scope > .eyebrow, :scope.cta > div');
        targets.forEach((target, index) => {
          const animation = target.animate([
            { opacity: .15, translate: '0 20px' },
            { opacity: 1, translate: '0 0' },
          ], { duration: 640, delay: Math.min(index * 70, 210), easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
          running.add(animation);
          animation.onfinish = () => running.delete(animation);
        });
      }
    }, { threshold: [0, .28] });
    document.querySelectorAll('main > section').forEach(section => {
      // Preserve the existing hero entrance on initial load.
      if (section.id === 'home' && window.scrollY < 10) entered.add(section);
      observer.observe(section);
    });
    const cancel = () => { running.forEach(animation => animation.cancel()); running.clear(); };
    reduced.addEventListener('change', cancel);
    return () => { observer.disconnect(); cancel(); reduced.removeEventListener('change', cancel); };
  }, []);
}
