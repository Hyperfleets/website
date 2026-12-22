import { FileText, Mail, MessageSquareText, Phone, Sheet } from 'lucide-react';
import './integrations.css';

// Marks are drawn as masks so every logo takes the same grey. A ratio of 1 is a symbol shown next to its name.
const tools: { name: string; file?: string; ratio?: number; height?: number }[] = [
  { name: 'McLeod Software' },
  { name: 'Trimble', file: 'trimble', ratio: 1, height: 28 },
  { name: 'Alvys', file: 'alvys', ratio: 3, height: 34 },
  { name: 'Samsara', file: 'samsara', ratio: 4.19, height: 32 },
  { name: 'Motive', file: 'motive', ratio: 4.3, height: 25 },
  { name: 'QuickBooks', file: 'quickbooks', ratio: 5.19, height: 31 },
  { name: 'Gmail', file: 'gmail', ratio: 1, height: 24 },
  { name: 'Outlook', file: 'outlook', ratio: 1, height: 25 },
  { name: 'Slack', file: 'slack', ratio: 1, height: 23 },
  { name: 'Twilio', file: 'twilio', ratio: 1, height: 26 },
];

const channels = [
  { name: 'Email', Icon: Mail },
  { name: 'Phone calls', Icon: Phone },
  { name: 'Text messages', Icon: MessageSquareText },
  { name: 'Spreadsheets', Icon: Sheet },
  { name: 'Documents', Icon: FileText },
];

export function Integrations() {
  return (
    <section id="integrations" className="section integrations" aria-labelledby="integrations-title">
      <h2 id="integrations-title">Built to work with the software you already have.</h2>
      <ul>
        {tools.map(({ name, file, ratio, height }) => (
          <li key={name}>
            {file && (
              <i
                aria-hidden="true"
                style={{
                  height,
                  aspectRatio: ratio,
                  maskImage: `url(/logos/${file}.svg)`,
                  WebkitMaskImage: `url(/logos/${file}.svg)`,
                }}
              />
            )}
            <span className={ratio && ratio > 1 ? 'sr-only' : undefined}>{name}</span>
          </li>
        ))}
        {channels.map(({ name, Icon }) => (
          <li key={name}>
            <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
      <p>Names and logos belong to their owners and don’t imply a partnership.</p>
    </section>
  );
}
