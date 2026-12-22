import { ArrowUpRight } from 'lucide-react';
import { agents } from './agents';

export function SiteFooter() {
  return (
    <footer className="footer-wrap">
      <div className="footer-card">
        <div className="footer-lead"><a href="/#top" className="footer-brand" aria-label="Hyperfleets home"><img loading="lazy" src="/hyperfleets-logo.webp" alt="hyperfleets.ai" /></a><p>Connecting logistics systems to the work that follows.</p></div>
        <div className="footer-links">
          <div><strong>Products</strong><a href="/products">Overview</a>{agents.map(({ slug, name, role }) => <a key={slug} href={`/products/${slug}`}>{name}, {role.toLowerCase()}</a>)}</div>
          <div><strong>Explore</strong><a href="/#network">In development</a><a href="/#vision">The orchestration layer</a><a href="/#network">System architecture</a><a href="/#owner-controls">Capabilities</a></div>
          <div><strong>System</strong><a href="/#network">Orchestration intelligence</a><a href="/#owner-controls">Operational decisions</a><a href="/#approach">Initial focus</a></div>
          <div><strong>Principles</strong><span>Autonomy-stack independent</span><span>Your operating rules</span><span>Routine work automated</span></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Hyperfleets. All rights reserved.</span><a className="footer-contact" href="mailto:founders@hyperfleets.ai">founders@hyperfleets.ai</a><a className="back-top" href="#top">Back to top <ArrowUpRight size={18} /></a></div>
      </div>
    </footer>
  );
}
