import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowRight, Plus } from 'lucide-react';
import { agents } from '@/components/marketing/agents';
import { details } from '@/components/marketing/agent-detail';
import { SiteFooter } from '@/components/marketing/site-footer';
import { SiteNav } from '@/components/marketing/site-nav';
import { SmoothScroll } from '@/components/marketing/smooth-scroll';
import { Portrait } from '@/components/marketing/workforce';
import { Workflow } from '@/components/marketing/workflow';
import '@/components/marketing/products.css';

type Props = { params: Promise<{ agent: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => agents.map(({ slug }) => ({ agent: slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { agent: slug } = await params;
  const agent = agents.find((item) => item.slug === slug);
  if (!agent) return {};
  const title = `${agent.name}, the ${agent.role.toLowerCase()} agent | Hyperfleets`;
  const images = [{ url: `/products/${slug}-share.jpg`, width: 1600, height: 1000, alt: `${agent.name} working in a TMS` }];
  return {
    title,
    description: agent.intro,
    alternates: { canonical: `/products/${slug}` },
    openGraph: { type: 'website', siteName: 'Hyperfleets', url: `/products/${slug}`, title, description: agent.intro, images },
    twitter: { card: 'summary_large_image', title, description: agent.intro, images: [images[0].url] },
  };
}

export default async function AgentPage({ params }: Props) {
  const { agent: slug } = await params;
  const index = agents.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const agent = agents[index];
  const nextIndex = (index + 1) % agents.length;
  const next = agents[nextIndex];
  const detail = details[agent.slug];

  return (
    <main id="top" className="product" data-agent={index}>
      <SmoothScroll />
      <a className="skip-link" href="#work">Skip to content</a>
      <SiteNav />

      <div className="product-head">
        <h1>{agent.headline}</h1>
        <div>
          <p>{agent.intro}</p>
          <a className="product-cta" href="mailto:founders@hyperfleets.ai">Talk to us</a>
          <span>Coming soon</span>
        </div>
      </div>

      <section id="work" className="product-work" aria-label={`${agent.name} at work`}>
        <Workflow steps={agent.steps} label={`${agent.name} working through a sample load in a TMS. ${agent.steps.map((item) => item.copy).join(' ')}`} />
      </section>

      <section className="product-detail" data-detail={agent.slug}>
        <div><h2>{detail.title}</h2><p>{detail.copy}</p></div>
        <div className="detail-shot" tabIndex={0} role="group" aria-label="Screenshot from the app">
          <img src={`/products/${agent.slug}-detail.webp`} width={detail.width} height={detail.height} alt={detail.alt} loading="lazy" />
        </div>
      </section>

      <section className="product-rules">
        <div>
          <h2>{agent.name} does the routine part. You make the call.</h2>
          <div className="rule-lists">
            <div><h3>{agent.name} handles</h3><ul>{agent.alone.map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div><h3>You decide</h3><ul>{agent.yours.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
        </div>
        <div className="ps-stage rules-stage"><img className="rules-card" src={`/products/${agent.slug}-card.webp`} width={369} height={agent.card.height} alt={agent.card.alt} loading="lazy" /></div>
      </section>

      <section className="product-team" aria-labelledby="team-title">
        <h2 id="team-title">One load, passed along.</h2>
        <ol>
          {agents.map((item, i) => (
            <li key={item.slug} data-agent={i} data-here={i === index || undefined}>
              <a href={`/products/${item.slug}`} aria-current={i === index ? 'page' : undefined}>
                <Portrait index={i} />
                <b>{item.name}</b>
                <span>{item.handoff}</span>
              </a>
              <small>{item.passes}</small>
            </li>
          ))}
        </ol>
      </section>

      <section className="product-questions" aria-labelledby="questions-title">
        <h2 id="questions-title">Questions about {agent.name}</h2>
        <div>
          {agent.questions.map(([question, answer]) => (
            <details key={question}><summary>{question}<Plus size={20} aria-hidden="true" /></summary><p>{answer}</p></details>
          ))}
        </div>
      </section>

      <a className="product-next" href={`/products/${next.slug}`} data-agent={nextIndex}>
        <span className="next-cutout" aria-hidden="true" />
        <span className="next-copy"><small>Next: {next.name}</small><b>{next.headline}</b></span>
        <ArrowRight size={34} strokeWidth={1.6} aria-hidden="true" />
      </a>

      <div className="product-foot"><SiteFooter /></div>
    </main>
  );
}
