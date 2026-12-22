import { Check, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import type { Agent } from './agents';

const Mark = ({ children }: { children: ReactNode }) => <mark>{children}</mark>;

const fields: [string, string, 'open'?][] = [
  ['Freight', '18 pallets, yogurt'],
  ['Pick up', 'Murfreesboro, Thursday 6:00 AM'],
  ['Deliver', 'Birmingham, Thursday by noon'],
  ['Trailer', 'Reefer, 36°F'],
  ['Rate', 'From Nina’s contract'],
  ['Dock number', 'Ava is asking Nina', 'open'],
];

const arrivals: [string, number, number, string][] = [
  ['Marcus', 16, 11, 'Clear road the whole way'],
  ['Ben', 41, 24, 'On time, but further out'],
  ['Ray', 52, 6, 'Closest, but stuck in rush hour'],
  ['Ana', 55, 41, 'Too far for an 8 AM pickup'],
];

const day: [string, string, string, 'late'?][] = [
  ['8:25', 'Loaded at Dock 4', 'Dana gets a note that her freight is on board.'],
  ['8:40', 'Left Lebanon', 'Arrival is set for 12:45 PM.'],
  ['11:20', 'Traffic past Chattanooga', 'Marcus will be 20 minutes late. Cara asks the receiver about 1:05.', 'late'],
  ['11:24', 'New time confirmed', 'Peachtree Grocers keeps Dock 6 open. Dana and dispatch are told.'],
  ['1:22', 'Delivered and signed', 'The receipt goes to Michael.'],
];

const papers: [string, string, string, string, 'off'?][] = [
  ['Pallets', '22', '22', '22'],
  ['Temperature', '−10°F', '−10°F', ''],
  ['Lebanon to Atlanta', '$2,150', '', '$2,150'],
  ['Extra stop', '', '', '$75', 'off'],
];

export const details: Record<Agent['slug'], { title: string; copy: string; body: ReactNode }> = {
  ava: {
    title: 'She reads it the way your team would.',
    copy: 'Customers don’t write in form fields. Ava picks out what matters, puts it in the right place and asks for the rest.',
    body: (
      <div className="read-email">
        <blockquote>
          <cite>Nina, Stones River Dairy</cite>
          Hey, can you grab <Mark>18 pallets of yogurt</Mark> from our <Mark>Murfreesboro</Mark> plant <Mark>Thursday</Mark>? Ready around <Mark>6am</Mark>. It’s going to <Mark>Birmingham</Mark> and has to be there <Mark>by noon</Mark>. Keep it at <Mark>36</Mark>. <Mark>Usual rate</Mark>. Thanks!
        </blockquote>
        <dl>
          {fields.map(([name, value, open]) => (
            <div key={name} data-open={open}><dt>{name}</dt><dd>{value}</dd>{open ? <TriangleAlert size={18} aria-hidden="true" /> : <Check size={18} aria-hidden="true" />}</div>
          ))}
        </dl>
      </div>
    ),
  },
  zayn: {
    title: 'The closest driver isn’t always the fastest.',
    copy: 'Zayn looks at how long each trip really takes at that hour. You see every driver he compared, not only the winner.',
    body: (
      <div className="arrivals">
        <p>Minutes to the Lebanon pickup</p>
        <ol>
          {arrivals.map(([name, minutes, miles, why], i) => (
            <li key={name} data-pick={i === 0 || undefined}>
              <b>{name}<small>{miles} miles away</small></b>
              <div><i style={{ width: `${(minutes / 55) * 100}%` }} /><strong>{minutes} min</strong></div>
              <span>{why}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  cara: {
    title: 'One load, from the dock to the signature.',
    copy: 'Every update lands on the load in your TMS, so anyone on your team can see where it stands without calling the driver.',
    body: (
      <ol className="load-day">
        {day.map(([time, title, copy, late]) => (
          <li key={time} data-late={late}><time>{time}</time><h3>{title}</h3><p>{copy}</p></li>
        ))}
      </ol>
    ),
  },
  michael: {
    title: 'Three documents, checked line by line.',
    copy: 'The order says what was agreed. The receipt says what arrived. The bill has to match both.',
    body: (
      <table className="papers">
        <thead><tr><td /><th scope="col">Order</th><th scope="col">Receipt</th><th scope="col">Bill</th></tr></thead>
        <tbody>
          {papers.map(([name, order, receipt, bill, off]) => (
            <tr key={name} data-off={off}>
              <th scope="row">{name}{off && <small>Not in the agreed rate. Michael asks you first.</small>}</th>
              {[order, receipt, bill].map((value, i) => <td key={i}>{value || <span aria-label="Not listed">·</span>}</td>)}
            </tr>
          ))}
        </tbody>
        <tfoot><tr><th scope="row">Ready to bill</th><td colSpan={3}>$2,150</td></tr></tfoot>
      </table>
    ),
  },
};
