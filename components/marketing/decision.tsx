'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { Agent } from './agents';
import { Portrait } from './workforce';

export function Decision({ agent, index }: { agent: Agent; index: number }) {
  const [choice, setChoice] = useState<number | null>(null);
  const { title, facts, options } = agent.decision;
  return (
    <div className="decision-card">
      <div className="decision-who"><Portrait index={index} /><b>{agent.name}</b><span>needs you</span></div>
      <h3>{title}</h3>
      <dl>{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      <div className="decision-foot" aria-live="polite">
        {choice === null ? (
          options.map(({ label }, i) => <button key={label} type="button" onClick={() => setChoice(i)}>{label}</button>)
        ) : (
          <>
            <p>{options[choice].result}</p>
            <button type="button" className="decision-again" aria-label="Choose again" onClick={() => setChoice(null)}><RotateCcw size={16} /></button>
          </>
        )}
      </div>
    </div>
  );
}
