'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import type { Step } from './agents';
import './product-showcase.css';

const order = ['ava', 'zayn', 'cara', 'michael'];

// A silent recording of an agent at work. The steps below follow the video and jump to their moment when pressed.
export function Workflow({ steps, label }: { steps: Step[]; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const seek = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const { slug } = steps[active];
  const tour = steps.some((item) => item.slug !== steps[0].slug);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  // Plays only while it's on screen, and never after someone pauses it.
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) node.play().catch(() => {});
      else node.pause();
    }, { threshold: 0.2 });
    watch.observe(node);
    return () => watch.disconnect();
  }, [paused, slug]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const time = video.current?.currentTime ?? 0;
      const now = steps.findIndex((item) => item.slug === slug && time >= item.at && time < item.end);
      if (now >= 0) {
        setActive(now);
        const { at, end } = steps[now];
        list.current?.style.setProperty('--done', String(Math.min(1, (time - at) / (end - at))));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, slug, steps]);

  const go = (index: number) => {
    const next = steps[index];
    setActive(index);
    list.current?.style.setProperty('--done', '0');
    // A moment into the step, so a paused video shows the step and not the change between two screens.
    const time = next.at + (index && !tour ? 0.7 : 0);
    if (next.slug === slug && video.current) video.current.currentTime = time;
    else { seek.current = time; setReady(false); }
  };

  return (
    <div className="workflow" data-agent={order.indexOf(slug)}>
      <div className="ps-stage workflow-stage">
        <div className="workflow-screen">
          <picture>
            <source media="(max-width: 700px)" srcSet={`/products/${slug}-m.jpg`} />
            <img src={`/products/${slug}.jpg`} alt="" />
          </picture>
          <video
            key={slug}
            ref={video}
            className={ready ? 'is-ready' : undefined}
            muted
            playsInline
            loop={!tour}
            preload="metadata"
            aria-label={label}
            onLoadedMetadata={() => { if (seek.current !== null && video.current) video.current.currentTime = seek.current; seek.current = null; }}
            onPlaying={() => { setReady(true); setPlaying(true); }}
            onSeeked={() => setReady(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => tour && go((active + 1) % steps.length)}
          >
            <source media="(max-width: 700px)" src={`/products/${slug}-m.mp4`} type="video/mp4" />
            <source src={`/products/${slug}.mp4`} type="video/mp4" />
          </video>
        </div>
        <button type="button" className="workflow-toggle" onClick={() => setPaused(!paused)}>
          {paused ? <Play size={15} fill="currentColor" /> : <Pause size={15} fill="currentColor" />}
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>
      <ol className="workflow-steps" ref={list}>
        {steps.map((item, i) => (
          <li key={item.title} data-active={i === active || undefined}>
            <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => go(i)}>
              <b>{item.title}</b>
              <span>{item.copy}</span>
            </button>
            {item.href && <a href={item.href}>{item.link} <ArrowRight size={16} /></a>}
          </li>
        ))}
      </ol>
      <p className="workflow-note">Recorded in Hyperfleets and our demo TMS with sample data, with waits shortened. Still in development.</p>
    </div>
  );
}
