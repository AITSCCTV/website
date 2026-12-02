import { useEffect } from "react";

/** Gate topic changes; preserve native scrolling within topics and into the footer. */
export function useSectionScroll(blocked: boolean) {
  useEffect(() => {
    const desktop = matchMedia('(min-width: 901px) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let accumulated = 0, lastWheel = 0, lockedUntil = 0, animation = 0;
    const tolerance = 8;

    function moveTo(target: number) {
      const start = window.scrollY;
      const began = performance.now();
      // Own the animation so subsequent wheel events cannot interrupt native smooth scrolling.
      function frame(now: number) {
        const progress = Math.min(1, (now - began) / 720);
        const eased = (1 - Math.cos(Math.PI * progress)) / 2;
        window.scrollTo({ top: start + (target - start) * eased, behavior: 'instant' });
        if (progress < 1) animation = requestAnimationFrame(frame);
        else animation = 0;
      }
      animation = requestAnimationFrame(frame);
    }

    function cancel() {
      cancelAnimationFrame(animation);
      animation = 0;
      accumulated = 0;
      lockedUntil = 0;
    }

    function wheel(event: WheelEvent) {
      if (blocked || !desktop.matches || reduced.matches || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (event.target instanceof Element && event.target.closest('dialog,.dropdown,.navigation.is-open')) return;
      const direction = Math.sign(event.deltaY);
      if (!direction) return;
      const now = performance.now(), gap = now - lastWheel;
      lastWheel = now;
      // Ignore momentum only while a section transition is settling.
      if (now < lockedUntil) { event.preventDefault(); return; }
      const position = window.scrollY;
      const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section'));
      const tops = sections.map(section => section.getBoundingClientRect().top + position);
      let index = 0;
      for (let i = 0; i < tops.length; i++) {
        if (tops[i] <= position + tolerance) index = i;
      }
      const section = sections[index];
      if (!section) return;
      const top = tops[index];
      const end = Math.min(max, top + section.offsetHeight - innerHeight);
      const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
      // The final section and footer are a continuous native scrolling area.
      if (index === sections.length - 1 && (direction > 0 || position > top + tolerance)) {
        accumulated = 0;
        return;
      }
      // Let native scrolling read content within a topic. Clamp only a wheel step
      // that would spill across its boundary, then gate the next topic separately.
      const remaining = direction > 0 ? end - position : position - top;
      if (remaining > tolerance) {
        accumulated = 0;
        if (Math.abs(pixels) > remaining) {
          event.preventDefault();
          window.scrollTo({top: direction > 0 ? end : top, behavior: 'instant'});
        }
        return;
      }
      const next = index + direction;
      if (next < 0 || next >= sections.length) { accumulated = 0; return; }
      const previousBottom = tops[next] + sections[next].offsetHeight - innerHeight;
      const target = Math.min(max, direction > 0 ? tops[next] : Math.max(tops[next], previousBottom));
      event.preventDefault();
      if (gap > 1500 || Math.sign(accumulated) !== direction) accumulated = 0;
      accumulated += Math.max(-120, Math.min(120, pixels));
      if (Math.abs(accumulated) < 300) return;
      accumulated = 0;
      lockedUntil = now + 780;
      moveTo(target);
    }
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', cancel);
    window.addEventListener('pointerdown', cancel);
    window.addEventListener('resize', cancel);
    return () => {
      cancel();
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', cancel);
      window.removeEventListener('pointerdown', cancel);
      window.removeEventListener('resize', cancel);
    };
  }, [blocked]);
}
