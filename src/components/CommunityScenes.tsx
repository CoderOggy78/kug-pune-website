import { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import dots from '../data/pune-dots.json';

export function PuneStory(){
  return <section className="origin">
    <div className="map-print print-2">
      <svg viewBox="0 0 620 595" aria-label="Dotted map of Pune" role="img">
        <path d={dots} stroke="white" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
        {[ [139,193],[174,351],[474,171],[549,369] ].map(([x,y],i)=>
          <g key={x} stroke="white" fill="none">
            <path d={`M308 314 Q${(x+308)/2} ${Math.min(y,314)-100} ${x} ${y}`} pathLength="1" className="map-line" style={{animationDelay:i*.32+'s'}} strokeWidth="3"/>
            <circle cx={x} cy={y} r="10" fill="#323056" strokeWidth="4"/>
          </g>)}
      </svg>
      <i className="k-mark"/>
      <a href="https://github.com/datameet/Pune_wards">DataMeet Pune · CC BY-SA 2.5 IN</a>
    </div>
    <div className="story-copy">
      <div><small>01 / Pune</small><h2>A local Kotlin group</h2>
        <p>From college labs to software teams in Hinjawadi and Kharadi, we bring Pune’s Kotlin developers together to share projects, trade ideas and learn from each other.</p>
        <Link to="/events">Explore events ↗</Link></div>
      <div><small>02 / Meetups</small><h2>What happens at a KUG?</h2>
        <p>A Kotlin User Group is an independent community run by developers. At our meetups, you can walk through an Android app, try multiplatform code or get help with your first function.</p>
        <Link to="/learn">Try a lesson ↗</Link></div>
      <div><small>03 / Organizers</small><h2>Led by volunteers</h2>
        <p>Vishwanath Barve leads KUG Pune with co-organizers Sahil Jadhav and Shravan Shidruk, acting lead Madhura Katre, and volunteers from across the city.</p>
        <Link to="/team">Meet the team ↗</Link></div>
    </div>
  </section>;
}

export function ChatPreview(){
  const [run,setRun] = useState(0);
  return <div className="demo demo-3 join-demo">
    <div className="glass-editor">
      <div className="editor-head"><span>Example chat</span>
        <button onClick={()=>setRun(n=>n+1)}>replay <RotateCcw size={12}/></button>
      </div>
      <div key={run} className="messages">
        <div>Hi Pune! I’m learning Kotlin.</div>
        <div>How do I handle a missing name?</div>
        <div>Try the Elvis operator.</div>
        <div><code>val user = name ?: "Guest"</code></div>
        <Link to="/learn?topic=null-safety">Explore null safety ↗</Link>
      </div>
    </div>
  </div>;
}
