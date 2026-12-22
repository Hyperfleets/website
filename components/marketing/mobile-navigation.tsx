'use client';

import { useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { agents } from './agents';
import { Portrait } from './workforce';

const links = [
  ['Products', '/products'],
  ['Meet the team', '/#workforce'],
  ['Agent dashboards', '/#agent-preview'],
  ['How it works', '/#owner-controls'],
  ['Our vision', '/#vision'],
  ['Our intelligence', '/#network'],
  ['Our approach', '/#approach'],
];

export function MobileNavigation() {
  const menu = useRef<HTMLDialogElement>(null);
  return (
    <div className="mobile-nav">
      <button className="mobile-menu-trigger" type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
        <img src="/hyperfleets-nav-logo.webp" alt="Hyperfleets" />
      </button>
      <dialog className="phone-menu" ref={menu} aria-label="Mobile navigation"
        onClick={event => { if (event.target === menu.current) menu.current.close(); }}>
        <div>
          <div className="mobile-menu-topline">
            <span>Navigate</span>
            <button type="button" aria-label="Close navigation" onClick={() => menu.current?.close()}><X size={20}/></button>
          </div>
          <nav>
            <div className="phone-agents">
              {agents.map(({ slug, name }, i) => <a key={slug} href={`/products/${slug}`}><Portrait index={i}/>{name}</a>)}
            </div>
            {links.map(([label, href]) => <a key={href} href={href} onClick={() => menu.current?.close()}>
              {label}<ArrowUpRight size={19}/>
            </a>)}
          </nav>
        </div>
      </dialog>
    </div>
  );
}
