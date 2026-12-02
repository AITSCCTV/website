import { useEffect } from "react";

/** Opacity and rise are scrubbed by document scroll position, never a timer. */
export function useSectionReveal() {
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const targets = Array.from(document.querySelectorAll<HTMLElement>('.feature-image, .feature-copy > *, .project-intro > *, .project-card, .product, .solutions > h2, .solutions > p, .solutions > .eyebrow, .cta > div > *'));
    const original = targets.map(target => ({ opacity: target.style.opacity, translate: target.style.translate }));
    let positions: number[] = [];
    let frame = 0;
    let needsMeasure = true;
    function update() {
      frame = 0;
      if (needsMeasure) {
        targets.forEach(target => { target.style.translate = 'none'; });
        positions = targets.map(target => target.getBoundingClientRect().top + scrollY);
        needsMeasure = false;
      }
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      targets.forEach((target, index) => {
        const end = Math.min(maxScroll, Math.max(0, positions[index] - innerHeight * .55));
        const start = Math.max(0, end - innerHeight * .4);
        const progress = reduced.matches || target.contains(document.activeElement) || end <= start
          ? 1 : Math.max(0, Math.min(1, (scrollY - start) / (end - start)));
        target.style.opacity = String(progress);
        target.style.translate = `0 ${(1 - progress) * 36}px`;
      });
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    function measure() { needsMeasure = true; schedule(); }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    targets.forEach(target => observer.observe(target));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    document.addEventListener('focusin', schedule);
    document.addEventListener('focusout', schedule);
    reduced.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      document.removeEventListener('focusin', schedule);
      document.removeEventListener('focusout', schedule);
      reduced.removeEventListener('change', schedule);
      targets.forEach((target, index) => {
        target.style.opacity = original[index].opacity;
        target.style.translate = original[index].translate;
      });
    };
  }, []);
}
