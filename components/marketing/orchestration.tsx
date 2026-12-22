'use client';

import { useEffect, useRef } from 'react';
import { Check, ClipboardList, MapPin, TriangleAlert, Truck, Warehouse } from 'lucide-react';
import { Portrait } from './workforce';
import './orchestration.css';

const Ok = () => <span className="ps-ok" aria-hidden="true"><Check size={12} strokeWidth={3} /></span>;

const steps = [
  {
    title: 'Bring the operation into view.',
    copy: 'Connect order, warehouse and fleet information so dispatch can see what is ready, what is available and what has changed.',
    screen: (
      <div className="orch-view">
        <ul>
          <li><ClipboardList size={18} /><b>Orders</b><span>Atlanta, due 5:00 PM</span></li>
          <li><Warehouse size={18} /><b>Warehouse</b><span>22 pallets at dock 4</span></li>
          <li><MapPin size={18} /><b>Fleet</b><span>Truck 214, 12 miles away</span></li>
        </ul>
        <svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0C50 40 150 20 150 60M150 0V60M250 0C250 40 150 20 150 60" /></svg>
        <div className="orch-card">
          <h4>PO 77314, Nashville to Atlanta</h4>
          <dl>
            <div><dt>Ready</dt><dd>Loaded and waiting</dd></div>
            <div><dt>Available</dt><dd>Truck 214, Marcus</dd></div>
            <div className="is-new"><dt>Changed</dt><dd>Pickup is now 9:30 AM</dd></div>
          </dl>
        </div>
      </div>
    ),
  },
  {
    title: 'Decide what should happen next.',
    copy: 'Check delivery commitments, vehicle capacity and your operating rules before choosing the next assignment.',
    screen: (
      <div className="orch-card">
        <h4>Can truck 214 take PO 77314?</h4>
        <ul className="orch-checks">
          <li><Ok /><b>Delivery</b><span>Arrives 2:30 PM, due 5:00 PM</span></li>
          <li><Ok /><b>Capacity</b><span>22 of 26 pallets</span></li>
          <li><Ok /><b>Driving hours</b><span>7 left, needs 4</span></li>
          <li><Ok /><b>Your rule</b><span>Same driver every week</span></li>
        </ul>
        <div className="orch-pick"><Portrait index={1} /><div><b>Zayn suggests truck 214</b><span>Waiting for your approval</span></div></div>
      </div>
    ),
  },
  {
    title: 'Carry out the routine work.',
    copy: 'Send assignments, update schedules and keep job status current. Bring exceptions to the team with the details needed to act.',
    screen: (
      <div className="orch-done">
        <p><Portrait index={1} />Assignment sent to Marcus<Ok /></p>
        <p><Portrait index={2} />Arrival time updated to 2:30 PM<Ok /></p>
        <p><Portrait index={3} />Delivery receipt received<Ok /></p>
        <div>
          <b><TriangleAlert size={17} />Needs you</b>
          <span>The receipt shows 21 pallets. The order was for 22.</span>
          <div><span>Ask the customer</span><span>Bill for 21</span></div>
        </div>
      </div>
    ),
  },
];

/** On larger screens the steps move sideways as you scroll down. Phones, short windows and reduced motion get a row to swipe. */
export function Orchestration() {
  const run = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = run.current;
    if (!element) return;
    const view = element.querySelector<HTMLElement>('.orch-window')!;
    const track = element.querySelector<HTMLElement>('.orch-track')!;
    let frame = 0;
    const update = () => {
      frame = 0;
      const travel = element.offsetHeight - window.innerHeight;
      const pinned = getComputedStyle(view).overflowX !== 'auto';
      const distance = track.scrollWidth - view.clientWidth;
      const moved = pinned
        ? Math.max(0, Math.min(1, (-element.getBoundingClientRect().top / travel - 0.04) / 0.9))
        : view.scrollLeft / Math.max(1, view.scrollWidth - view.clientWidth);
      element.style.setProperty('--moved', moved.toFixed(4));
      element.style.setProperty('--distance', `${distance}px`);
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    view.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      window.removeEventListener('scroll', request);
      view.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="vision" className="section vision">
      <div className="section-label"><span>01 / The orchestration layer</span><span>Connect systems. Put decisions to work.</span></div>
      <div className="belief-intro">
        <h2><span className="belief-primary">Your systems hold the details.</span><span>Hyperfleets puts them to work.</span></h2>
        <p className="belief-lead">We’re building Hyperfleets to connect the systems you already use, understand what’s happening across the operation, decide what comes next and carry out routine work automatically.</p>
      </div>
      <div ref={run} className="orch-run">
        <div className="orch-pin">
          <div className="orch-window">
            <ol className="orch-track">
              {steps.map(({ title, copy, screen }, index) => (
                <li key={title}>
                  <div className="orch-text"><span aria-hidden="true">0{index + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></div>
                  <div className="ps-stage orch-stage">{screen}</div>
                </li>
              ))}
            </ol>
          </div>
          <div className="orch-road" aria-hidden="true"><span><Truck size={20} /></span></div>
        </div>
      </div>
      <p className="belief-boundary">From an incoming request to an assigned job, without re-entering the same details.</p>
    </section>
  );
}
