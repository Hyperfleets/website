'use client';

import { useEffect, useRef } from 'react';
import { Portrait } from './workforce';
import './orchestration.css';

/** One load, start to finish, on a single white canvas. On larger screens it moves sideways as you scroll down.
    Phones, short windows and reduced motion get the same three scenes stacked, already in their final state. */
export function Orchestration() {
  const run = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = run.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const travel = element.offsetHeight - window.innerHeight;
      const moved = travel > 0 ? -element.getBoundingClientRect().top / travel : 0;
      element.style.setProperty('--moved', Math.max(0, Math.min(1, moved)).toFixed(4));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="vision" className="orch">
      <div ref={run} className="orch-run">
        <div className="orch-pin">
          <div className="orch-track">
            <div className="orch-intro">
              <h2><span>Your systems hold the details.</span> <span>Hyperfleets puts them to work.</span></h2>
              <p>We’re building Hyperfleets to connect the systems you already use, understand what’s happening across the operation, decide what comes next and carry out routine work automatically.</p>
            </div>

            <div className="orch-gather">
              <div className="orch-words">
                <h3>Bring the operation into view.</h3>
                <p>Connect order, warehouse and fleet information so dispatch can see what is ready, what is available and what has changed.</p>
              </div>
              <div className="orch-scraps">
                <div className="scrap scrap-email"><b>Dana, Harpeth Valley</b><small>PO 77314</small><p>Hi, 22 pallets of frozen to Atlanta, due by 5. Can you pick up at 9:30 instead of 8?</p></div>
                <table className="scrap scrap-sheet"><tbody>
                  <tr><td>Dock 3</td><td>PO 77290</td><td>Loading</td></tr>
                  <tr><td>Dock 4</td><td>PO 77314</td><td>Loaded</td></tr>
                  <tr><td>Dock 5</td><td /><td>Empty</td></tr>
                </tbody></table>
                <div className="scrap scrap-map">
                  <svg viewBox="0 0 200 200" aria-hidden="true"><path d="M-10 70C50 60 70 120 210 96M60-10C76 60 50 130 92 210M-10 160C60 150 130 170 210 140M150-10C140 60 170 120 150 210" /><circle cx="112" cy="101" r="19" /><circle cx="112" cy="101" r="8" /></svg>
                  <span>Truck 214</span>
                </div>
                <div className="scrap scrap-text">Empty in Franklin. 7 hours left today.</div>
                <div className="scrap scrap-note">Harpeth likes the same driver every week</div>
              </div>
              <p className="orch-sum"><mark>Loaded at dock 4.</mark> <mark>Marcus is 20 miles away.</mark> <mark>Pickup moved to 9:30.</mark></p>
            </div>

            <div className="orch-choose">
              <div className="orch-words">
                <h3>Decide what should happen next.</h3>
                <p>Check delivery commitments, vehicle capacity and your operating rules before choosing the next assignment.</p>
              </div>
              <div className="orch-map">
                <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
                  <path className="no" d="M50 200C130 190 170 270 235 330" />
                  <path className="no" d="M50 830C130 850 180 780 225 710" />
                  <path className="yes" d="M50 520C160 440 260 600 400 520S640 480 760 540S900 640 960 620" />
                </svg>
                <p className="is-up" style={{ left: '5%', top: '20%' }}><b>Truck 220</b>Wrong trailer</p>
                <p style={{ left: '5%', top: '83%' }}><b>Truck 205</b>Not enough hours</p>
                <p className="is-yes" style={{ left: '5%', top: '52%' }}><b>Truck 214</b>Fits</p>
                <i style={{ left: '23.5%', top: '33%' }} /><i style={{ left: '22.5%', top: '71%' }} />
                <p className="is-stop" style={{ left: '40%', top: '52%' }}><b>Nashville</b>9:30 AM</p>
                <p className="is-stop is-end" style={{ left: '96%', top: '62%' }}><b>Atlanta</b>2:30 PM</p>
              </div>
              <div className="orch-verdict"><Portrait index={1} /><p>Send Marcus in truck 214. The load fits, he has the hours, and he’s the driver Harpeth asked for.</p></div>
            </div>

            <div className="orch-act">
              <div className="orch-words">
                <h3>Carry out the routine work.</h3>
                <p>Send assignments, update schedules and keep job status current. Bring exceptions to the team with the details needed to act.</p>
              </div>
              <div className="orch-team">
                <div data-agent={1}><p><small>Zayn to Marcus</small>You have Nashville to Atlanta. Pickup is 9:30 at dock 4.</p><i aria-hidden="true" /></div>
                <div data-agent={2}><p><small>Cara to Dana</small>Your load is on the road and should arrive at 2:30.</p><i aria-hidden="true" /></div>
                <div data-agent={3} className="is-ask"><p><small>Michael to you</small>The receipt says 21 pallets, but the order was for 22. Should I bill for 21?</p><i aria-hidden="true" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
