'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X, Check, RotateCcw, FileText, Pause, Play, PhoneCall, Truck, Snowflake, FileCheck2 } from 'lucide-react';
import { Portrait, SlackUpdate } from './workforce';
import './feature-story.css';

const stages = [
  { name: 'Ava', title: 'takes the call', status: 'Incoming call', icon: PhoneCall,
    detail: 'Dana calls with a frozen shipment. Ava confirms the pickup time and sends the load details to Zayn.' },
  { name: 'Zayn', title: 'finds the fastest truck', status: 'Dispatch', icon: Truck,
    detail: 'The closest truck is stuck in traffic. Zayn finds two refrigerated trucks with enough driving hours. Marcus is farther away, but he can reach the dock 36 minutes sooner.' },
  { name: 'Cara', title: 'tracks the delivery', status: 'In transit', icon: Snowflake,
    detail: 'Cara checks the trailer temperature and shares Marcus’s arrival time with the receiving dock in Atlanta.' },
  { name: 'Michael', title: 'prepares the invoice', status: 'Delivered', icon: FileCheck2,
    detail: 'Michael matches the signed delivery receipt to the rate confirmation and sends the invoice to billing for review.' },
];

const dialogue = [[0.0, "Ava", "Dispatch, this is Ava."], [1.692, "Dana", "Hey Ava, it’s Dana. Can you cover a pickup in Lebanon tomorrow at eight?"], [6.691, "Ava", "Sure. Is that the Atlanta run again?"], [8.895, "Dana", "Exactly. Twenty-two pallets this time. We need the trailer at minus two degrees."], [14.512, "Ava", "Got it. A refrigerated truck, eight tomorrow morning. I’ll have dispatch send you the truck number."], [20.087, "Dana", "Perfect. Thanks, Ava."]] as const;

function Call() {
  const player = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    const audio = player.current;
    return () => audio?.pause();
  }, []);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [failed, setFailed] = useState(false);
  const turn = dialogue.filter(([start]) => start <= time).length - 1;
  return <>
    <audio ref={player} src="/dana-call.mp3" preload="metadata"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
      onEnded={() => setTime(0)}/>
    <button type="button" className="call-play" onClick={() => {
      const audio = player.current!;
      if (audio.paused) audio.play().catch(() => setFailed(true));
      else audio.pause();
    }}>
      {playing ? <Pause size={16}/> : <Play size={16}/>}
      {playing ? 'Pause' : time ? 'Resume' : 'Play call'}
      <span>0:{String(Math.floor(time)).padStart(2,'0')} / 0:22</span>
    </button>
    <progress value={time} max={21.907} aria-label="Call progress"/>
    {failed && <a href="/dana-call.mp3">Open call audio</a>}
    {dialogue.map(([,speaker,line],i) => i === turn &&
      <div className="call-line" key={i}><b>{speaker}</b>{line}</div>)}
  </>;
}

function Scene({ index }: { index: number }) {
  const { status, icon: Icon } = stages[index];
  return <div className="dispatch-scene" data-agent={index} key={index}>
    <header><Icon size={17}/>{status}<span>PO 77314</span></header>
    <div className="load-art" style={{backgroundPositionX: index * 100 / 3 + '%'}}/>
    <div className={index === 0 ? "load-evidence" : "work-sample"}>
      {index === 0 && <Call/>}
      {index > 0 && <WorkSample index={index}/>}
    </div>
  </div>;
}

export function Film() {
  const modal = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  return <>
    <button className="watch-film" aria-haspopup="dialog" onClick={event => {
      const dialog = modal.current!;
      const start = event.currentTarget.getBoundingClientRect();
      dialog.showModal();
      const end = dialog.getBoundingClientRect();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const x = start.left + start.width / 2 - end.left - end.width / 2;
        const y = start.top + start.height / 2 - end.top - end.height / 2;
        dialog.animate([{transform:'translate('+x+'px,'+y+'px) scale(.1)',opacity:0}, {transform:'none',opacity:1}],
          {duration:440,easing:'cubic-bezier(.2,.8,.24,1)'});
      }
      void player.current!.play().catch(() => { /* Native controls remain available. */ });
    }}>Watch film <ArrowUpRight size={17}/></button>
    <dialog className="film-dialog" ref={modal} aria-label="One phone call"
      onClose={() => player.current?.pause()}
      onClick={event => { if(event.target === modal.current) modal.current.close(); }}>
      <video ref={player} controls playsInline preload="none" poster="/one-phone-call.jpg" src="/one-phone-call.mp4"/>
      <button aria-label="Close film" onClick={() => modal.current?.close()}><X size={18}/></button>
    </dialog>
  </>;
}

export function FeatureStory() {
  return <section id="owner-controls" className="section feature-section">
    <div className="section-label"><span>02 / How it works</span><span>Built on the TMS you already use</span></div>
    <div id="load-story">
      <h2>One load, from call to invoice.</h2>
      {stages.map(({name, title, detail}, i) =>
        <article className="load-stage" key={name}>
          <div className="load-steps">
            <h3><Portrait index={i}/>{name} {title}</h3>
            <p>{detail}</p>
          </div>
          <div className="load-frame"><Scene index={i}/></div>
        </article>)}
    </div>
  </section>;
}

const samples = [
  {
    steps: ['Checking 12 nearby trucks', '2 refrigerated trucks qualify', 'Marcus reaches pickup first', 'Dispatch approved Truck 214'],
    channel: 'dispatch', message: 'Zayn · Marcus confirmed the 8 AM pickup in Lebanon. Truck 214 is 16 minutes away.',
  },
  {
    steps: ['Truck 214 left Lebanon', 'Checking trailer temperature', 'Atlanta confirmed the ETA', 'Receiver updated'],
    channel: 'dispatch', message: 'Cara · All 22 pallets are on the way. Atlanta is expecting Marcus at 2:30 PM.',
  },
  {
    steps: ['Reading the delivery receipt', 'Matching the pallet count', 'Checking the agreed rate', 'Invoice ready for review'],
    channel: 'billing', message: 'Michael · PO 77314 is ready for review. I attached the signed receipt and rate confirmation.',
  },
];

function WorkSample({index}: {index:number}) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(-1);
  const sample = samples[index - 1];
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(3);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStep(0);
        observer.disconnect();
      }
    }, {threshold:.55});
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (step < 0 || step >= 3) return;
    const timer = setTimeout(() => setStep(step + 1), step === 1 ? 2100 : 1550);
    return () => clearTimeout(timer);
  }, [step]);

  return <div ref={root} className="sample-inner" data-step={step}>
    <div className="sample-title">{sample.steps[Math.max(0,step)]}
      {step === 3 && <button type="button" aria-label={'Replay '+stages[index].name+'’s example'} onClick={() => setStep(0)}><RotateCcw size={15}/></button>}
    </div>
    {index === 1 && <>
      <div className="truck-pool" aria-label="12 trucks, narrowed to Ray and Marcus, then Marcus">
        {Array.from({length:12},(_,i) => <Truck key={i} className={i===2?'ray':i===9?'marcus':''}/>)}
      </div>
      <div className="driver-pair" hidden={step<1}>
        <div>Ray · 6 mi<b>52 min</b></div>
        <div>Marcus · 11 mi<b>16 min</b></div>
      </div>
    </>}
    {index === 2 && <>
      <div className="shipment-path"><Truck/><i/></div>
      <div className="shipment-stops"><span>Lebanon</span><span>Atlanta</span></div>
      <div className="temp-trace" hidden={step<1}><Snowflake size={16}/> −2°F
        <svg viewBox="0 0 120 28" aria-hidden="true"><path d="M1 16L12 15 18 12 24 14 38 13 45 17 60 15 75 15 81 10 93 13 107 14 119 12" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
        {step>=2?'2:30 PM':'On target'}
      </div>
    </>}
    {index === 3 && <div className="paper-match">
      <div><FileText/>Signed receipt{step>=1 && <b>22 pallets <Check/></b>}</div>
      <div><FileCheck2/>Rate sheet{step>=2 && <b>Rate matched <Check/></b>}</div>
    </div>}
    {step===3 && <SlackUpdate channel={sample.channel} message={sample.message}/>}
  </div>;
}
