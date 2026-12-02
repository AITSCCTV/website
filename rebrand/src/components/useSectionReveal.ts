import { useEffect } from "react";

/** Reveal individual content blocks as they enter the reading area. */
export function useSectionReveal() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const entered = new Set<Element>();
    const running = new Map<Element, Animation>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const target = entry.target as HTMLElement;
        if (!entry.isIntersecting) { entered.delete(target); continue; }
        if (entry.intersectionRatio < .15 || entered.has(target)) continue;
        entered.add(target);
        if (reduced.matches) continue;
        running.get(target)?.cancel();
        const animation = target.animate([
          { opacity: 0, translate: '0 36px', offset: 0 },
          { opacity: .5, translate: '0 12px', offset: .55 },
          { opacity: 1, translate: '0 0', offset: 1 },
        ], { duration: 1800, easing: 'cubic-bezier(.2,.55,.3,1)', fill: 'backwards' });
        running.set(target, animation);
        animation.onfinish = () => running.delete(target);
      }
    }, { threshold: [0, .15], rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.hero-content, .feature-image, .feature-copy > *, .project-intro > *, .project-card, .product, .solutions > h2, .solutions > p, .solutions > .eyebrow, .cta > div > *').forEach(target => observer.observe(target));
    const cancel = () => { running.forEach(animation => animation.cancel()); running.clear(); };
    reduced.addEventListener('change', cancel);
    return () => { observer.disconnect(); cancel(); reduced.removeEventListener('change', cancel); };
  }, []);
}
