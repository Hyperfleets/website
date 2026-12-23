'use client';
import {useRef,useState} from 'react';
import {ArrowLeft,ArrowRight} from 'lucide-react';
import './workforce.css';

const agents = [
 {name:'Ava', role:'Intake', step:'Load received', description:'Ava answers calls and reads broker emails. She asks for missing details before creating the load in your TMS.', example:'The broker confirmed an 8 a.m. pickup in Dallas. I added the dock number and the 4 p.m. San Antonio delivery window to load 426.'},
 {name:'Zayn', role:'Dispatch', step:'Dispatch planned', description:'Zayn checks equipment, location and available driving hours. He recommends a truck and route, then updates dispatch once you approve.', example:'Truck 214 has the right trailer and enough driving time. I’ll send the Dallas pickup details once you approve the assignment.'},
 {name:'Cara',role:'Operations', step:'Shipment tracked',description:'Cara follows each shipment from pickup to delivery. She updates arrival times, coordinates appointment changes and alerts dispatch when a delay needs a decision.',example:'Loading took 25 minutes longer than planned. I updated the arrival time to 3:40 p.m. and confirmed the receiver can still take the load.'},
 {name:'Michael',role:'Back office',step:'Invoice prepared',description:'Michael collects proof of delivery, checks the paperwork and prepares the invoice. He flags missing signatures or charges that don’t match the agreed rate.',example:'The receiver signed for load 426 at 3:52 p.m. I matched the delivery receipt to the rate confirmation and prepared the invoice for review.'}
];

export function Portrait({index}:{index:number}){
 return <span aria-hidden="true" className="crew-face" data-agent={index}/>;
}

export function Workforce() {
 const start = useRef<{x:number,y:number} | null>(null);
 const [turn,setTurn] = useState(0);
 const selected=((turn%4)+4)%4;
 const agent=agents[selected];
 const move=(step:number)=>setTurn(t=>t+step);
 return <section id="workforce" aria-labelledby="crew-title" onKeyDown={event=>{
   if(event.key==='ArrowLeft') move(-1);
   if(event.key==='ArrowRight') move(1);
 }}>
   <h2 id="crew-title">Meet your AI workforce.</h2>
   <p>Your team keeps its TMS. The agents handle calls, dispatch, tracking and billing inside it.</p>
   <div className="crew-stage" onTouchStart={event=>{
     const touch=event.touches[0];
     start.current=event.touches.length===1 ? {x:touch.clientX,y:touch.clientY} : null;
   }} onTouchEnd={event=>{
     if(!start.current) return;
     const touch=event.changedTouches[0];
     const dx=touch.clientX-start.current.x;
     if(Math.abs(dx)>42 && Math.abs(dx)>Math.abs(touch.clientY-start.current.y)*1.4) move(dx<0?1:-1);
     start.current=null;
   }}>
    <div className="crew-lineup" role="group" aria-label="Choose an agent">
     {agents.map(({name,role},i)=>{
       const slot=(i-selected+4)%4;
       const angle=(i-turn)*90;
       return <button type="button" key={name} aria-label={name+', '+role} aria-pressed={selected===i}
         aria-hidden={slot===2} tabIndex={slot===2?-1:0} aria-controls="crew-profile"
         style={{transform:'rotateY('+angle+'deg) translateZ(31cqw) rotateY('+(-angle)+'deg)'}}
         onClick={()=>move(slot===3?-1:slot)}>
         <span className="crew-cutout" style={{backgroundPositionX:(i/3*100)+'%'}}/>
       </button>
     })}
    </div>
   </div>
   <div className="crew-controls">
     <button type="button" aria-label="Previous agent" onClick={()=>move(-1)}><ArrowLeft size={19}/></button>
     {agents.map(({name},i)=><button type="button" key={name} aria-pressed={selected===i} aria-controls="crew-profile"
       onClick={()=>move((i-selected+4)%4===3?-1:(i-selected+4)%4)}>{name}</button>)}
     <button type="button" aria-label="Next agent" onClick={()=>move(1)}><ArrowRight size={19}/></button>
   </div>
   <div id="crew-profile" aria-live="polite" aria-atomic="true">
     <article key={agent.name}>
       <div><h3>{agent.name} · {agent.role} agent</h3><p>{agent.description}</p><a className="crew-more" href={'/products/'+agent.name.toLowerCase()}>See {agent.name} at work <ArrowRight size={16}/></a></div>
       <blockquote><small>Example load 426 · {agent.step}</small>“{agent.example}”</blockquote>
     </article>
   </div>
 </section>;
}

const snapshots = [
  {
    action: 'creates the load',
    copy: 'Ava reads the broker’s email, confirms the missing dock number and enters the pickup and delivery details in your TMS.',
    title: 'Load intake', status: 'Load created',
    rows: [['Broker email', 'Dallas → San Antonio'], ['Equipment', '53′ dry van'], ['Pickup', '8:00 AM · Dock 6'], ['Deliver by', '4:00 PM']],
    result: 'Ava sent the confirmed load to dispatch.'
  },
  {
    action: 'finds the right truck',
    copy: 'Zayn checks nearby trucks, trailer types and driver hours. Once dispatch approves the match, he sends the pickup instructions.',
    title: 'Truck assignment', status: 'Dispatched',
    rows: [['Truck 214', 'Dallas · 6 mi away'], ['Trailer', '53′ dry van · Match'], ['Driving time left', '8 hr 20 min'], ['Dispatcher approval', '7:15 AM']],
    result: 'Zayn sent Dock 6 instructions to Truck 214.'
  },
  {
    action: 'tracks the delivery',
    copy: 'When loading runs late, Cara checks the new arrival time with the receiver and updates the shipment record.',
    title: 'Shipment timeline', status: 'On schedule',
    rows: [['8:00 AM', 'Checked in at Dock 6'], ['8:25 AM', 'Loading delayed 25 min'], ['8:50 AM', 'Departed Dallas'], ['Revised arrival', '3:40 PM · Confirmed']],
    result: 'Cara confirmed the 4 PM delivery window still works.'
  },
  {
    action: 'prepares the invoice',
    copy: 'Michael checks the signed delivery receipt against the rate confirmation and prepares the invoice for your billing team.',
    title: 'Invoice review', status: 'Draft ready',
    rows: [['Delivery receipt', 'Signed · 3:52 PM'], ['Line haul', '$740.00'], ['Fuel surcharge', '$110.00'], ['Invoice total', '$850.00']],
    result: 'Michael matched the total to the agreed rate.'
  }
];

export function SlackUpdate({channel='dispatch', message='Cara · Truck 214 left Dallas 25 minutes late. The receiver confirmed 3:40 PM still works.'}: {channel?:string; message?:string}) {
 return <div className="slack-post">
   <svg role="img" aria-label="Slack" width="22" height="22" viewBox="0 0 24 24">
     {['#36c5f0','#2eb67d','#ecb22e','#e01e5a'].map((fill,i) =>
       <g key={fill} fill={fill} transform={'rotate('+90*i+' 12 12)'}>
         <rect x="0" y="6" width="11" height="5" rx="2.5"/>
         <path d="M11 5H8.5A2.5 2.5 0 1 1 11 2.5Z"/>
       </g>)}
   </svg>
   <div><b>Slack · #{channel}</b><p>{message}</p></div>
 </div>;
}

export function AgentPreview() {
 const [selected, setSelected] = useState(0);
 const shot = snapshots[selected];
 return <section className="load-demo section" id="agent-preview" aria-labelledby="load-heading">
   <div className="agent-stack">
     <div>
       <h2 id="load-heading">How four agents move a load from request to invoice.</h2>
       <div className="agent-options">
       {agents.map(({name},i) => <div className="load-choice" key={name} data-agent={i}>
         <button type="button" aria-expanded={selected===i} aria-controls="load-screen" onClick={()=>setSelected(i)}>
           <Portrait index={i}/><span>{name}<span className="choice-action"> {snapshots[i].action}</span></span><ArrowRight size={18}/>
         </button>
         {selected===i && <p>{shot.copy}</p>}
       </div>)}
       </div>
       <div className="mobile-task" aria-live="polite"><strong>{agents[selected].name} {shot.action}</strong><p>{shot.copy}</p></div>
     </div>
     <div className="dashboard-landscape" data-agent={selected} id="load-screen" aria-live="polite" aria-atomic="true">
       <div className="load-window" key={selected}>
         <div className="load-toolbar"><span>Example load #426</span><span>0{selected+1} / 04</span></div>
         <div className="load-sheet">
           <div className="load-owner"><Portrait index={selected}/><div><b>{agents[selected].name}</b><br/>{agents[selected].role} agent</div><span>{shot.status}</span></div>
           <h3>{shot.title}</h3>
           <dl>{shot.rows.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
           {selected===2 ? <SlackUpdate/> : <div className="load-result"><span aria-hidden="true">✓</span>{shot.result}</div>}
         </div>
       </div>
     </div>
   </div>

   <div className="job-row log-summary">
     <div><h3>What happened on load #426?</h3>
     <p>Dispatch approved the truck at 7:15 AM. By the time the receiver signed, billing had the rate and the delivery receipt in one place.</p></div>
     <div className="run-log">
       <header>Dallas → San Antonio <span>Delivered</span></header>
       <ol>{snapshots.map((shot,i) => <li key={shot.title}>
         <Portrait index={i}/><div><strong>{agents[i].name}</strong><span>{shot.status}</span><p>{shot.result}</p></div>
       </li>)}</ol>
       <footer>Ready to invoice <b>$850.00</b></footer>
     </div>
   </div>
 </section>;
}
