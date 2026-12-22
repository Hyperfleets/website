'use client';

import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** The truck arrives dark. As you scroll, the roof lights come on, then the headlights. */
export function HeadlightReveal() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const set = (roof: number, lights: number) => {
      element.style.setProperty('--roof', roof.toFixed(3));
      element.style.setProperty('--lights', lights.toFixed(3));
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      set(1, 1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      // 0 when the truck fills the screen, 1 after one more screen of scrolling.
      const scrolled = -element.getBoundingClientRect().top / window.innerHeight;
      set(clamp((scrolled + 0.12) / 0.2), clamp((scrolled - 0.08) / 0.42));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={root} className="headlight-reveal" aria-labelledby="headlight-title">
      <div className="headlight-sticky">
        <div className="headlight-scene">
          <img loading="lazy" decoding="async" src="/truck-lights-off.webp" alt="A freight truck facing you as its headlights turn on" />
          <img className="truck-roof" loading="lazy" decoding="async" src="/truck-reveal.webp" alt="" />
          <img className="truck-lamps" loading="lazy" decoding="async" src="/truck-reveal.webp" alt="" />
        </div>
        <div className="truck-glow" aria-hidden="true">
          <i className="lamp lamp-left" />
          <i className="lamp lamp-right" />
          <i className="lamp-floor" />
        </div>
        <div className="headlight-copy">
          <span>FREIGHT OPERATIONS</span>
          <h2 id="headlight-title">Handle more freight<br />with the same team.</h2>
          <p>Automate back-office work without hiring more dispatchers.</p>
        </div>
        <ArrowDown className="reveal-arrow" aria-hidden="true" />
      </div>
    </section>
  );
}
