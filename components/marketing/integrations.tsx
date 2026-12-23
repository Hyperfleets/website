import './integrations.css';

type Tool = { name: string; logo: string; color: string; full?: boolean };

// Logos come from each company's own site or app. "full" ones are app icons that fill the tile.
const above: Tool[] = [
  { name: 'McLeod', logo: 'mcleod.webp', color: '#d69a1c', full: true },
  { name: 'Trimble', logo: 'trimble.svg', color: '#0063a3' },
  { name: 'Alvys', logo: 'alvys.webp', color: '#4353f0', full: true },
  { name: 'QuickBooks', logo: 'quickbooks.webp', color: '#2ca01c', full: true },
  { name: 'Samsara', logo: 'samsara.svg', color: '#171413' },
  { name: 'Motive', logo: 'motive.webp', color: '#171413', full: true },
];
const below: Tool[] = [
  { name: 'Gmail', logo: 'gmail.svg', color: '#ea4335' },
  { name: 'Outlook', logo: 'outlook.svg', color: '#0f78d4' },
  { name: 'Slack', logo: 'slack.svg', color: '#e01e5a' },
  { name: 'Twilio', logo: 'twilio.svg', color: '#f22f46' },
  { name: 'Excel', logo: 'excel.svg', color: '#1d7a43' },
  { name: 'Google Sheets', logo: 'sheets.svg', color: '#0f9d58' },
];

const Tiles = ({ tools }: { tools: Tool[] }) => (
  <ul>
    {tools.map(({ name, logo, full }) => (
      <li key={name}>
        <span className="tool-tile" data-full={full}><img src={`/logos/color/${logo}`} alt="" loading="lazy" /></span>
        {name}
      </li>
    ))}
  </ul>
);

// One line per column, all meeting at Hyperfleets. Six columns on wide screens, three on phones.
function Lines({ tools, columns, up }: { tools: Tool[]; columns: 3 | 6; up?: boolean }) {
  const [width, height, spread] = columns === 6 ? [1200, 170, 20] : [360, 84, 22];
  return (
    <svg className={`tool-lines lines-${columns}`} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {tools.slice(-columns).map(({ name, color }, i) => {
        const outer = (width / columns) * (i + 0.5);
        const inner = width / 2 + (i - (columns - 1) / 2) * spread;
        const [from, to] = up ? [height, 0] : [0, height];
        const bend = (to - from) * 0.62;
        const d = `M${outer} ${from}C${outer} ${from + bend} ${inner} ${to - bend} ${inner} ${to}`;
        return (
          <g key={name}>
            <path d={d} />
            <path d={d} pathLength={100} className="tool-pulse" data-out={i % 3 === 1 || undefined} style={{ stroke: color, animationDelay: `${((i * 5 + (up ? 3 : 0)) % 12) * 0.4}s` }} />
          </g>
        );
      })}
    </svg>
  );
}

export function Integrations() {
  return (
    <section id="integrations" className="section integrations" aria-labelledby="integrations-title">
      <h2 id="integrations-title">Built to work with the software you already have.</h2>
      <p className="integrations-copy">Orders come from your inbox. Truck locations and driving hours come from your fleet system. The work goes into your TMS, and invoices go to QuickBooks.</p>
      <div className="tool-map">
        <Tiles tools={above} />
        <Lines tools={above} columns={6} />
        <Lines tools={above} columns={3} />
        <div className="tool-hub"><img src="/logos/color/hyperfleets.webp" alt="Hyperfleets" loading="lazy" /></div>
        <Lines tools={below} columns={6} up />
        <Lines tools={below.slice(0, 3)} columns={3} up />
        <Tiles tools={below} />
      </div>
      <p className="integrations-note">Connections are in development. Names and logos belong to their owners and don’t imply a partnership.</p>
    </section>
  );
}
