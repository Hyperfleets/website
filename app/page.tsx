import { AgentPreview, Portrait, Workforce } from '@/components/marketing/workforce';
import { MountainHeadline } from '@/components/marketing/mountain-headline';
import { FeatureStory, Film } from '@/components/marketing/feature-story';
import { ProductShowcase } from '@/components/marketing/product-showcase';
import { Integrations } from '@/components/marketing/integrations';
import { RevealEffects } from '@/components/marketing/reveal';
import { SmoothScroll } from '@/components/marketing/smooth-scroll';
import { HeadlightReveal } from '@/components/marketing/headlight-reveal';
import { IntelligenceNetwork } from '@/components/marketing/intelligence-network';
import { MobileNavigation } from '@/components/marketing/mobile-navigation';
import { AdaptiveFleet } from '@/components/marketing/adaptive-fleet';
import { ArrowUpRight, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <main id="top">
      <RevealEffects />
      <SmoothScroll />
      <a className="skip-link" href="#vision">Skip to content</a>
      <div className="hero-scroll-stage">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-orbit" aria-hidden="true">
          <img className="hero-photo hero-view-front" src="/hero-desert-sky.webp" alt="" fetchPriority="high" />
        </div>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-shade" />
        <header className="navigation">
          <a href="#top" className="brand" aria-label="Hyperfleets home"><img src="/hyperfleets-nav-logo.webp" alt="Hyperfleets" /></a>
          <nav aria-label="Main navigation"><a href="#vision">Our vision</a><a href="#network">Our intelligence</a><a href="#approach">Our approach <ArrowUpRight size={15}/></a></nav>
          <MobileNavigation />
        </header>
        <div className="hero-topline"><span className="eyebrow">For brokers and trucking teams.</span><span className="hero-index">Coming soon</span></div>
        <div className="hero-distant-title"><MountainHeadline /></div>
        <div className="hero-copy"><Film /><p>Four AI agents handle load requests, dispatch, tracking and billing inside your existing transportation management system.</p><a className="pill" href="#workforce" aria-label="Meet the team">
          <span className="team-switch" aria-hidden="true">
            <span>Meet the team</span>
            <span>{[0,1,2,3].map(i => <Portrait index={i} key={i}/>)}</span>
          </span>
          <span><ArrowUpRight size={23}/></span></a></div>
        <div className="hero-bottom">
          <div className="hero-wordmark" aria-hidden="true">hyperfleets<span>.ai</span></div>
        </div>
      </section>
      </div>
      <Workforce />
      <AgentPreview />
      <section id="vision" className="section vision">
        <div className="section-label"><span>01 / The orchestration layer</span><span>Connect systems. Put decisions to work.</span></div>
        <div className="belief-intro">
          <h2><span className="belief-primary">Your systems hold the details.</span><span>Hyperfleets puts them to work.</span></h2>
          <p className="belief-lead">We’re building Hyperfleets to connect the systems you already use, understand what’s happening across the operation, decide what comes next and carry out routine work automatically.</p>
        </div>
        <div className="belief-grid">
          <article><span>01</span><h3>Bring the operation into view.</h3><p>Connect order, warehouse and fleet information so dispatch can see what is ready, what is available and what has changed.</p></article>
          <article><span>02</span><h3>Decide what should happen next.</h3><p>Check delivery commitments, vehicle capacity and your operating rules before choosing the next assignment.</p></article>
          <article><span>03</span><h3>Carry out the routine work.</h3><p>Send assignments, update schedules and keep job status current. Bring exceptions to the team with the details needed to act.</p></article>
        </div>
        <p className="belief-boundary">From an incoming request to an assigned job, without re-entering the same details.</p>
      </section>
      <FeatureStory />
      <ProductShowcase />
      <Integrations />
      <HeadlightReveal />
      <div className="light-zone">
      <section className="section capability-bento" aria-labelledby="system-at-work-title">
        <div className="bento-heading">
          <span className="small-label">A DAY IN THE OPERATION</span>
          <h2 id="system-at-work-title">Turn the next decision into action.</h2>
          <p>Assign the vehicle, schedule the stop and update the plan around the work already underway.</p>
        </div>
        <div className="bento-grid">
          <article className="bento-card bento-photo-card">
            <img src="/hero-road-cars-v3.webp" alt="Autonomous vehicles moving through a coordinated road network" loading="lazy"/>
            <div><span className="bento-card-title"><Portrait index={1}/>Zayn · Vehicle allocation</span><h3>Match each load to a vehicle.</h3></div>
          </article>
          <article className="bento-card bento-rule-card">
            <span className="bento-card-title"><Portrait index={0}/>Ava · Delivery window</span>
            <h3>Confirm the delivery window with the shipper.</h3>
            <div className="schedule-track"><span>Now</span><i/><strong>Delivery window</strong><span>Next</span></div>
            <small>Allow time for loading at each stop.</small>
          </article>
          <article className="bento-card bento-map-card">
            <span className="bento-card-title"><Portrait index={1}/>Zayn · Depot positioning</span>
            <h3>Position vehicles near the next pickup.</h3>
            <div className="mini-map" aria-hidden="true"><i/><i/><i/><i/><span><MapPin size={20}/></span></div>
          </article>
          <article className="bento-card bento-energy-card">
            <span className="bento-card-title"><Portrait index={2}/>Cara · Charging plan</span>
            <div className="battery-ring"><strong>Plan</strong><span>ACTIVE</span></div>
            <h3><span className="text-highlight">Charge</span> between deliveries.</h3>
          </article>
          <article className="bento-card bento-home-card">
            <span className="bento-card-title"><Portrait index={1}/>Zayn · Capacity plan</span>
            <div className="arrival-card"><small>NEXT DISPATCH WINDOW</small><strong>8 of 10</strong><span>Loads assigned</span></div>
            <h3>Reserve capacity for the next dispatch.</h3>
          </article>
        </div>
      </section>
      <section className="section machine-study" aria-labelledby="machine-study-title">
        <div className="section-label"><span>03 / In motion</span><span>Loading delays, cancellations and new orders</span></div>
        <div className="section-heading"><h2 id="machine-study-title">Adjust the plan as conditions change.</h2><p>When a warehouse reports a delay, the next step is more than an alert. Check other ready loads, reassign the vehicle and update the schedule. The example below shows that sequence.</p></div>
        <AdaptiveFleet />
      </section>
      <IntelligenceNetwork />
      <div className="network-stack-runway" aria-hidden="true" />
      </div>
      <div className="dark-return">
      <section id="approach" className="section approach">
        <div className="section-label"><span>05 / Where we start</span><span>Your systems, procedures and operating limits</span></div>
        <div className="section-heading"><h2>Built around how<br/>your operation runs.</h2><p>We’re starting with logistics teams managing collections, depot transfers and deliveries across separate systems. The aim is to automate the work between those systems, using the procedures your team already follows.</p></div>
        <div className="approach-rows">
          <article><span>01</span><h3>Work with the systems already in place.</h3><p>Connect transport, warehouse and fleet systems around each job. Keep existing systems as the source of record while reducing manual handoffs.</p></article>
          <article><span>02</span><h3>Make your operating knowledge usable.</h3><p>Customer instructions, loading cutoffs and approval rules belong in the workflow, so routine decisions follow the same procedures as your team.</p></article>
          <article><span>03</span><h3>Keep people in charge of exceptions.</h3><p>When information is missing or no assignment meets the rules, bring the issue to the team. Show what changed, what was checked and what needs a decision.</p></article>
        </div>
      </section>
      <footer className="footer-wrap">
        <div className="footer-card">
          <div className="footer-lead"><a href="#top" className="footer-brand" aria-label="Hyperfleets home"><img loading="lazy" src="/hyperfleets-logo.webp" alt="hyperfleets.ai"/></a><p>Connecting logistics systems to the work that follows.</p></div>
          <div className="footer-links">
            <div><strong>Explore</strong><a href="#network">In development</a><a href="#vision">The orchestration layer</a><a href="#network">System architecture</a><a href="#owner-controls">Capabilities</a></div>
            <div><strong>System</strong><a href="#network">Orchestration intelligence</a><a href="#owner-controls">Operational decisions</a><a href="#approach">Initial focus</a></div>
            <div><strong>Principles</strong><span>Autonomy-stack independent</span><span>Your operating rules</span><span>Routine work automated</span></div>
          </div>
          <div className="footer-bottom"><span>© 2026 Hyperfleets. All rights reserved.</span><a className="footer-contact" href="mailto:founders@hyperfleets.ai">founders@hyperfleets.ai</a><a className="back-top" href="#top">Back to top <ArrowUpRight size={18}/></a></div>
        </div>
      </footer>
      </div>
    </main>
  );
}
