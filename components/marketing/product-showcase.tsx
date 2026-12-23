'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Check, Mail as MailIcon, Truck, TriangleAlert, X } from 'lucide-react';
import { Portrait } from './workforce';
import './product-showcase.css';

const names = ['Ava', 'Zayn', 'Cara', 'Michael'];

type Item = { title: string; copy: string; page: string; screen: ReactNode };

const Ok = () => (
  <span className="ps-ok" aria-hidden="true">
    <Check size={12} strokeWidth={3} />
  </span>
);

const pickups = [
  { day: 'Mon', covered: 5, suggested: 1, open: 0 },
  { day: 'Tue', covered: 4, suggested: 2, open: 1 },
  { day: 'Wed', covered: 3, suggested: 3, open: 0 },
  { day: 'Thu', covered: 2, suggested: 3, open: 0 },
  { day: 'Fri', covered: 1, suggested: 3, open: 0 },
];

const dashboard: Item[] = [
  {
    title: 'See which pickups need a truck',
    copy: 'Every order for the week, with the gaps marked while there’s still time to fill them.',
    page: 'Home',
    screen: (
      <>
        <div className="ps-alert">
          <TriangleAlert size={17} />
          <b>Tuesday 8:00 AM pickup has no truck</b>
          <span>Memphis → Nashville</span>
        </div>
        <div className="ps-card">
          <h4>Will every pickup have a truck?</h4>
          <div
            className="ps-bars"
            role="img"
            aria-label="Pickups Monday to Friday. 15 have a truck, 12 have a truck suggested and 1, on Tuesday, has no truck."
          >
            {pickups.map(({ day, covered, suggested, open }) => (
              <div key={day}>
                <div>
                  {open > 0 && <i className="is-open" style={{ flexGrow: open }}>{open}</i>}
                  <i className="is-suggested" style={{ flexGrow: suggested }}>{suggested}</i>
                  <i className="is-covered" style={{ flexGrow: covered }}>{covered}</i>
                  <i className="is-empty" style={{ flexGrow: 7 - covered - suggested - open }} />
                </div>
                <span>{day}</span>
              </div>
            ))}
          </div>
          <div className="ps-key">
            <span><i className="is-covered" />Has a truck</span>
            <span><i className="is-suggested" />Truck suggested</span>
            <span><i className="is-open" />No truck</span>
          </div>
        </div>
      </>
    ),
  },
  {
    title: 'Your rules in every pick',
    copy: 'Trailer type, driving hours, customer notes and your own rules are checked before a truck is suggested.',
    page: 'Needs you',
    screen: (
      <div className="ps-card" data-agent={1}>
        <div className="ps-who">
          <Portrait index={1} />
          <b>Zayn recommends a truck</b>
          <span>2 trucks compared</span>
        </div>
        <table>
          <thead>
            <tr><th scope="col">Truck</th><th scope="col">Distance</th><th scope="col">Arrives in</th></tr>
          </thead>
          <tbody>
            <tr className="is-pick">
              <td><small><Ok />Recommended</small>Marcus, truck 214</td>
              <td>11 mi</td>
              <td>16 min</td>
            </tr>
            <tr><td>Ray</td><td>6 mi</td><td>52 min</td></tr>
          </tbody>
        </table>
        <ul className="ps-rules">
          <li>Refrigerated trailer <span><Ok />Match</span></li>
          <li>Enough driving hours <span><Ok />Passed</span></li>
          <li>Your rule: no new drivers on frozen loads <span><Ok />Applied</span></li>
        </ul>
        <div className="ps-approve">
          <div><b>Send Marcus to Lebanon</b><span>8:00 AM pickup, PO 77314</span></div>
          <span className="ps-button">Approve</span>
        </div>
      </div>
    ),
  },
  {
    title: 'Ask about any load',
    copy: 'Ask in plain English and see what gets checked. The answer comes from your own orders, trucks and emails.',
    page: 'Ask',
    screen: (
      <div className="ps-chat" data-agent={2}>
        <p className="ps-question">Will the Atlanta load make it on time?</p>
        <ol className="ps-work">
          <li>
            <Ok />
            <p>Checking the truck <span className="ps-tile"><Truck size={14} /></span> and emails <span className="ps-tile"><MailIcon size={14} /></span></p>
            <ul>
              <li><ArrowRight size={14} />Opening PO 77314 in your TMS</li>
              <li><ArrowRight size={14} />Finding truck 214 on GPS</li>
              <li><ArrowRight size={14} />Reading the receiver’s email</li>
            </ul>
          </li>
          <li><Ok /><p>Comparing the arrival with the delivery window</p></li>
        </ol>
        <div className="ps-answer">
          <div className="ps-who"><Portrait index={2} /><b>Cara</b></div>
          <p>Yes. Marcus is on schedule for 2:30 PM, the trailer is at −2°F and the receiver has confirmed.</p>
        </div>
        <div className="ps-approve">
          <div><b>Email Dana the arrival time</b><span>Sends after you confirm</span></div>
          <span className="ps-button">Confirm</span>
        </div>
      </div>
    ),
  },
];

const Mail = ({ from, time, children }: { from: ReactNode; time: string; children: ReactNode }) => (
  <div className="ps-mail">
    <div className="ps-who">{from}<span>{time}</span></div>
    <p>{children}</p>
  </div>
);

const Actions = ({ rows }: { rows: [string, string][] }) => (
  <div className="ps-actions">
    <header><span>Action</span><span>Where</span></header>
    <ul>
      {rows.map(([action, where]) => (
        <li key={action}><Ok />{action}<span>{where}</span></li>
      ))}
    </ul>
  </div>
);

const agents: Item[] = [
  {
    title: 'Starts from the email',
    copy: 'Ava reads the request, enters the order and replies. Nobody retypes it.',
    page: 'Ava, intake',
    screen: (
      <>
        <Mail from={<><span className="ps-initial">D</span><b>Dana</b></>} time="7:02 AM">
          Can you cover a pickup in Lebanon tomorrow at eight? 22 pallets to Atlanta, trailer at −2°F.
        </Mail>
        <Actions
          rows={[
            ['Read the request', 'Email'],
            ['Match the customer', 'TMS'],
            ['Check for missing details', 'Email'],
            ['Enter the order', 'TMS'],
          ]}
        />
        <div data-agent={0}>
          <Mail from={<><Portrait index={0} /><b>Ava</b></>} time="7:03 AM">
            Hi Dana, you’re booked. PO 77314 picks up in Lebanon tomorrow at 8:00 AM.
          </Mail>
        </div>
      </>
    ),
  },
  {
    title: 'Hands off to the next agent',
    copy: 'Each agent does one job, then passes the load on. Every step is on the record.',
    page: 'PO 77314',
    screen: (
      <>
        <h4 className="ps-title">Lebanon → Atlanta</h4>
        <ol className="ps-steps">
          {[
            ['Ava', 'Entered the order from Dana’s email', 'TMS'],
            ['Zayn', 'Sent Marcus the pickup once you approved', 'Text'],
            ['Cara', 'Confirmed the 2:30 PM arrival', 'Email'],
            ['Michael', 'Matched 22 pallets to the signed receipt', 'Billing'],
          ].map(([name, text, where], i) => (
            <li key={name} data-agent={i}>
              <Portrait index={i} />
              <div><b>{name}</b><p>{text}</p></div>
              <span>{where}</span>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    title: 'Stops when something’s off',
    copy: 'Late trucks, missing details and invoices that don’t match go to a person before anything is sent.',
    page: 'Michael, billing',
    screen: (
      <div className="ps-card" data-agent={3}>
        <div className="ps-who">
          <Portrait index={3} />
          <b>Michael held an invoice</b>
        </div>
        <div className="ps-alert">
          <TriangleAlert size={17} />
          <b>The receipt shows 21 pallets, not 22</b>
        </div>
        <ul className="ps-rules">
          <li>Signature <span><Ok />On file</span></li>
          <li>Agreed rate <span><Ok />Match</span></li>
          <li>Pallet count <span className="is-off">21 of 22</span></li>
        </ul>
        <p>The driver noted that one pallet was refused at the dock. I can bill for 21, or ask Dana first.</p>
        <div className="ps-approve">
          <div><b>Bill for 21 pallets?</b><span>Nothing goes out until you decide</span></div>
          <span className="ps-button">Review</span>
        </div>
      </div>
    ),
  },
];

const memory: Item[] = [
  {
    title: 'Each customer’s way of working',
    copy: 'Notes your best dispatcher keeps in their head, written down once and followed every time.',
    page: 'Memory',
    screen: (
      <div className="ps-card ps-memory">
        <h4>Customer rules</h4>
        <table>
          <thead><tr><th scope="col">Rule</th><th scope="col">Customer</th><th scope="col">Used by</th></tr></thead>
          <tbody>
            {([
              ['Call 30 minutes before arrival', 'Harpeth Valley', 2],
              ['No pickups after 3 PM on Fridays', 'Music Row Supply', 0],
              ['Tarp every lumber load', 'Tri-State Building', 1],
              ['Attach the signed receipt', 'Delta Produce', 3],
              ['Always ask for a PO number', 'Everyone', 0],
            ] as [string, string, number][]).map(([rule, customer, agent]) => (
              <tr key={rule}>
                <td><span>{rule}</span></td>
                <td>{customer}</td>
                <td data-agent={agent}><Portrait index={agent} /><span className="sr-only">{names[agent]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    title: 'Corrections become rules',
    copy: 'Turn down a suggestion and say why. You choose whether the agents follow it next time.',
    page: 'Memory',
    screen: (
      <div className="ps-chat" data-agent={1}>
        <div className="ps-card">
          <div className="ps-who"><Portrait index={1} /><b>Zayn suggested Ray, truck 198</b><span className="is-off">Turned down</span></div>
        </div>
        <p className="ps-question">Dana wants the same driver every week. Send Marcus.</p>
        <ol className="ps-work">
          <li><Ok /><p>Marcus is assigned to PO 77314</p></li>
          <li><Ok /><p>Your reason is saved as a suggested rule</p></li>
        </ol>
        <div className="ps-card">
          <small>Suggested rule</small>
          <h4>Give Dana’s weekly loads to Marcus when he’s free.</h4>
          <div className="ps-approve">
            <div><b>Follow this from now on?</b><span>You can turn it off anytime</span></div>
            <span className="ps-button">Turn on</span>
          </div>
        </div>
      </div>
    ),
  },
];

const checks = [
  {
    title: 'Limits the AI can’t override',
    copy: 'Trailer type, driving hours and weight are checked by software, not left to the AI’s judgment.',
    screen: (
      <div className="ps-mini">
        <h4>Trucks for PO 77314</h4>
        <ul>
          <li><span className="ps-ok is-no" aria-hidden="true"><X size={12} strokeWidth={3} /></span>Truck 220<span>Wrong trailer</span></li>
          <li><span className="ps-ok is-no" aria-hidden="true"><X size={12} strokeWidth={3} /></span>Truck 205<span>Not enough hours</span></li>
          <li className="is-pick"><Ok />Truck 214<span>Fits</span></li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Every step on record',
    copy: 'Open any load to see what came in, what each agent did and who approved it.',
    screen: (
      <div className="ps-mini">
        <h4>Recording, PO 77314</h4>
        <ol>
          <li><time>7:02</time>Email from Dana</li>
          <li><time>7:03</time>Ava entered the order</li>
          <li><time>7:04</time>Zayn suggested truck 214</li>
          <li><time>7:15</time>You approved it</li>
        </ol>
      </div>
    ),
  },
  {
    title: 'Step in whenever you want',
    copy: 'Approve every action, or let routine ones run and only see what needs a decision.',
    screen: (
      <div className="ps-stack">
        <p><Ok />Receipt received</p>
        <p><TriangleAlert size={17} />Pallet count doesn’t match</p>
        <div><b>Needs you</b><span>The receipt shows 21 pallets, not 22</span><div><span>Ask Dana</span><span>Bill for 21</span></div></div>
      </div>
    ),
  },
];

const SECONDS = 7;

function Showcase({ id, title, items, flip }: { id: string; title: string; items: Item[]; flip?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [auto, setAuto] = useState(false);

  // Advance on its own only while on screen, and never for people who asked for less motion.
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => setAuto(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  const [stopped, setStopped] = useState(false);
  const running = auto && !stopped;

  return (
    <div className={`ps-row${flip ? ' is-flipped' : ''}`} ref={root} data-running={running || undefined}>
      <div className="ps-copy">
        <h2 id={id}>{title}</h2>
        <div className="ps-items">
          {items.map((item, i) => (
            <div key={item.title} data-active={i === selected || undefined}>
              <i
                className="ps-line"
                style={{ animationDuration: `${SECONDS}s` }}
                onAnimationEnd={() => setSelected((selected + 1) % items.length)}
              />
              <button
                type="button"
                aria-expanded={i === selected}
                aria-controls={`${id}-screen`}
                onClick={() => {
                  setStopped(true);
                  setSelected(i);
                }}
              >
                {item.title}
              </button>
              <div className="ps-detail" aria-hidden={i !== selected}><p>{item.copy}</p></div>
            </div>
          ))}
        </div>
      </div>
      <div className="ps-stage" id={`${id}-screen`}>
        <div className="ps-window">
          <header>
            <img src="/icon.png" alt="" width={20} height={20} loading="lazy" />
            Hyperfleets<span>/</span><span>{items[selected].page}</span>
          </header>
          <div className="ps-page" key={selected}>{items[selected].screen}</div>
        </div>
      </div>
    </div>
  );
}

export function ProductShowcase() {
  return (
    <section id="product" className="section product-showcase" aria-label="The product">
      <Showcase id="product-dashboard" title="Know what needs you before it’s late." items={dashboard} />
      <Showcase id="product-agents" title="The routine work, done and on the record." items={agents} flip />
      <Showcase id="product-memory" title="It works the way your team works." items={memory} />
      <div className="ps-checks">
        <h2>Careful where it counts.</h2>
        <ul>
          {checks.map(({ title, copy, screen }) => (
            <li key={title}><div className="ps-stage">{screen}</div><h3>{title}</h3><p>{copy}</p></li>
          ))}
        </ul>
      </div>
      <p className="ps-note">Screens show an example load.</p>
    </section>
  );
}
