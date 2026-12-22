import type { Metadata } from 'next';
import { agents, type Step } from '@/components/marketing/agents';
import { SiteFooter } from '@/components/marketing/site-footer';
import { SiteNav } from '@/components/marketing/site-nav';
import { SmoothScroll } from '@/components/marketing/smooth-scroll';
import { Workflow } from '@/components/marketing/workflow';
import '@/components/marketing/products.css';

const title = 'Products | Hyperfleets';
const description = 'Four AI agents that work on top of your TMS. Ava takes the call, Zayn finds the driver, Cara follows the truck and Michael prepares the bill.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/products' },
  openGraph: { type: 'website', siteName: 'Hyperfleets', url: '/products', title, description, images: [{ url: '/products/ava.jpg', width: 1600, height: 1000, alt: 'Ava working in a TMS' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/products/ava.jpg'] },
};

const copy = [
  'Dana calls for a truck. Ava enters the load and asks for the one detail that’s missing.',
  'Zayn compares twelve drivers and recommends Marcus. You approve.',
  'Traffic adds 20 minutes. Cara clears the new time and tells everyone.',
  'Michael matches the receipt, flags a $75 charge and prepares the invoice.',
];

const steps: Step[] = agents.map(({ slug, name, role }, i) => ({
  slug, at: 0, end: 17, title: `${name}, ${role.toLowerCase()}`, copy: copy[i], href: `/products/${slug}`, link: `Meet ${name}`,
}));

export default function Products() {
  return (
    <main id="top" className="product">
      <SmoothScroll />
      <a className="skip-link" href="#work">Skip to content</a>
      <SiteNav />
      <div className="product-head">
        <h1>Four agents, working on top of your TMS.</h1>
        <div>
          <p>Follow one load from the first call to the invoice. Each agent does a part of the job and hands it to the next.</p>
          <a className="product-cta" href="mailto:founders@hyperfleets.ai">Talk to us</a>
          <span>Coming soon</span>
        </div>
      </div>
      <section id="work" className="product-work" aria-label="The four agents at work">
        <Workflow steps={steps} label="Ava, Zayn, Cara and Michael each working through the same sample load in a TMS." />
      </section>
      <section className="product-close">
        <h2>Handle more freight with the same team.</h2>
        <p>Your team keeps its TMS, its rules and the final say. The agents take the calls, checks, updates and paperwork in between.</p>
      </section>
      <div className="product-foot"><SiteFooter /></div>
    </main>
  );
}
