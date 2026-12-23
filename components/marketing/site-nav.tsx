'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { agents } from './agents';
import { MobileNavigation } from './mobile-navigation';
import { Portrait } from './workforce';
import './site-nav.css';

function ProductsMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div
      className="products-menu"
      ref={root}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget && setOpen(false)}
    >
      <button
        type="button"
        ref={button}
        aria-expanded={open}
        aria-controls="products-panel"
        onClick={(event) => setOpen(event.detail && matchMedia('(hover: hover)').matches ? true : !open)}
      >
        Products <ChevronDown size={15} />
      </button>
      <div id="products-panel" hidden={!open}>
        <div>
          {agents.map(({ slug, name, menu }, i) => (
            <a key={slug} href={`/products/${slug}`} data-agent={i}>
              <Portrait index={i} />
              <span><b>{name}</b>{menu}</span>
            </a>
          ))}
          <a className="products-all" href="/products">See all four work one load <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </div>
  );
}

export function SiteNav() {
  return (
    <header className="navigation">
      <a href="/#top" className="brand" aria-label="Hyperfleets home"><img src="/hyperfleets-nav-logo.webp" alt="Hyperfleets" /></a>
      <nav aria-label="Main navigation">
        <ProductsMenu />
        <a href="/#vision">Our vision</a>
        <a href="/#network">Our intelligence</a>
        <a href="/#approach">Our approach <ArrowUpRight size={15} /></a>
      </nav>
      <MobileNavigation />
    </header>
  );
}
