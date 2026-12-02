import { useEffect, useRef, useState } from "react";

export default function PageEffects({ lang }: { lang: 'th' | 'en' }) {
  const glow = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, x = 0, y = 0;
    let target: Element | null = null;
    let active: HTMLElement | null = null;
    function resetCard() { active?.style.removeProperty('transform'); active = null; }
    function draw() {
      frame = 0;
      if (!fine.matches || reduced.matches) { leave(); return; }
      const dark = target?.closest('.feature, .solutions, .projects, .footer');
      const photo = target?.closest('.feature-image, .project-picture, .product-picture');
      if (glow.current) {
        glow.current.style.transform = `translate3d(${x - 180}px,${y - 180}px,0)`;
        glow.current.style.opacity = dark && !photo && !document.querySelector('dialog[open]') ? '1' : '0';
      }
      const card = target?.closest<HTMLElement>('.project-card, .product') ?? null;
      if (card !== active) { resetCard(); active = card; }
      if (active) {
        const rect = active.getBoundingClientRect();
        const dx = Math.max(-.5, Math.min(.5, (x - rect.left) / rect.width - .5));
        const dy = Math.max(-.5, Math.min(.5, (y - rect.top) / rect.height - .5));
        active.style.transform = `perspective(1000px) rotateX(${-dy * 8}deg) rotateY(${dx * 8}deg) translateY(-3px)`;
      }
    }
    function move(event: PointerEvent) {
      x = event.clientX; y = event.clientY;
      target = event.target instanceof Element ? event.target : null;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function leave() { if (glow.current) glow.current.style.opacity = '0'; resetCard(); }
    function scroll() {
      const value = scrollY > 40;
      document.documentElement.classList.toggle('page-scrolled', value);
      setScrolled(scrollY > innerHeight * .65);
      leave();
    }
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('blur', leave);
    window.addEventListener('scroll', scroll, { passive: true });
    reduced.addEventListener('change', leave);
    fine.addEventListener('change', leave);
    scroll();
    return () => {
      cancelAnimationFrame(frame); leave();
      document.documentElement.classList.remove('page-scrolled');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('blur', leave);
      window.removeEventListener('scroll', scroll);
      reduced.removeEventListener('change', leave);
      fine.removeEventListener('change', leave);
    };
  }, []);
  return <>
    <div className="cursor-spotlight" ref={glow} aria-hidden="true" />
    {scrolled && <button className="back-to-top" aria-label={lang === 'th' ? 'กลับขึ้นด้านบน' : 'Back to top'} title={lang === 'th' ? 'กลับขึ้นด้านบน' : 'Back to top'} onClick={() => window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m5 12 7-7 7 7M12 5v15" /></svg>
    </button>}
  </>;
}
