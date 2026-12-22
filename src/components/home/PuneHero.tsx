import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { LEARN_TOPICS } from '../../data/learn';
import dots from '../../data/pune-dots.json';

const columns = [
  ['fold','wave+','code','wave'],
  ['wave','grid','wave+','jet'],
  ['fold+','wave','wave','wave'],
  ['wave+','jet','grid','code'],
  ['kotlin','wave','wave+','wave'],
  ['wave','wave','fold+','wave']
];

export function Tile({ kind, seed }: {kind: string, seed: number}) {
  const tall = kind.endsWith('+');
  const type = kind.replace('+','');
  const height = tall ? 176 : 84;
  return <div className={`mosaic-cell ${type} ${tall ? 'tall' : ''}`}>
    {type === 'wave' && <svg viewBox={`0 0 84 ${height}`}>
      {Array.from({length: 10 * (tall ? 22 : 10)}, (_,i) => {
        const x = i%10, y = Math.floor(i/10);
        return <circle key={i} cx={6+x*8} cy={6+y*8} r={1.45+1.05*Math.sin(seed+y*.33+Math.cos(x*.39+seed))}/>;
      })}
    </svg>}
    {type === 'jet' && <span><img src="/assets/jetbrains-logo.png" alt=""/></span>}
    {type === 'grid' && <span>{seed%2 ? '{ }' : '</>'}</span>}
    {type === 'kotlin' && <i className="k-mark"/>}
    {type === 'code' && <code><b>fun</b> main() {'{'}<br/>  println(<br/>   <em>"Pune!"</em><br/>  )<br/>{'}'}</code>}
    {type === 'fold' && <svg viewBox="0 0 84 176" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={'ink'+seed} x2="1" y2="1">
        <stop stopColor="#ff7549"/><stop offset=".32" stopColor="#ec4299"/><stop offset=".68" stopColor="#813df0"/><stop offset="1" stopColor="#414be9"/>
      </linearGradient></defs>
      <path fill={'url(#ink'+seed+')'} d="M0 0H84V176H0Z"/>
      {Array.from({length:12},(_,i)=><path key={i} fill="none" stroke="#fff" strokeWidth=".85" opacity=".53" d={`M${85+i*7} 0L${-3+i*7} 88l88 88`}/>)}
    </svg>}
  </div>;
}

function TopicFinder() {
  const [query,setQuery] = useState('');
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState(-1);
  const navigate = useNavigate();
  const term = query.trim().toLowerCase();
  const matches = LEARN_TOPICS.filter(topic =>
    [topic.title, topic.category, ...topic.keyConcepts, topic.description].join(' ').toLowerCase().includes(term)
  ).sort((a,b) =>
    Number(b.title.toLowerCase().includes(term)) - Number(a.title.toLowerCase().includes(term))
  );
  const first = matches[0];
  const results = matches.slice(0,5);
  function visit(id: string) {
    setOpen(false);
    setActive(-1);
    navigate('/learn?topic='+encodeURIComponent(id));
  }
  return <form className="finder" role="search" onSubmit={e=>{
    e.preventDefault();
    const selected = results[active] || first;
    if (selected) visit(selected.id);
    else setOpen(true);
  }} onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)}}
    onKeyDown={e=>{
      if(e.key==='Escape'){setOpen(false);setActive(-1)}
    }}>
    <input role="combobox" aria-expanded={open} aria-controls="lesson-results"
      aria-autocomplete="list" aria-activedescendant={open && active>=0 ? 'result-'+results[active]?.id : undefined}
      aria-label="Search Kotlin lessons" placeholder="Search Kotlin lessons" value={query}
      onFocus={()=>setOpen(true)} onChange={e=>{setQuery(e.target.value);setOpen(true);setActive(-1)}}
      onKeyDown={e=>{
        if ((e.key==='ArrowDown' || e.key==='ArrowUp') && results.length) {
          e.preventDefault();
          setOpen(true);
          setActive(i=>e.key==='ArrowDown' ? (i+1)%results.length : (i<=0 ? results.length-1 : i-1));
        }
        if(e.key==='Enter' && open && active>=0 && results[active]) {
          e.preventDefault();
          visit(results[active].id);
        }
      }}/>
    <button type="submit" aria-label="Open matching lesson"><ArrowRight size={17}/></button>
    {open && <div className="suggestions" id="lesson-results" role="listbox">
      {results.map((t,i)=><Link key={t.id} id={'result-'+t.id} role="option" aria-selected={active===i}
        onClick={e=>{e.preventDefault();visit(t.id)}} to={'/learn?topic='+t.id}>{t.title}<ArrowRight size={14}/></Link>)}
      {!first && <Link to="/learn">No matches. Browse all Kotlin lessons →</Link>}
    </div>}
  </form>;
}

// Dot positions sampled at 6px intervals from DataMeet's Pune admin ward polygons.
const areas = [
  ['Aundh',139,193],['Kothrud',174,351],['Shaniwar Wada',308,314],
  ['Viman Nagar',474,171],['Hadapsar',549,369],['Koregaon Park',404,266]
] as const;

function PuneMap(){
  const [active,setActive] = useState<number|null>(null);
  return <figure className="pune-map">
    <svg viewBox="0 0 620 595" role="img" aria-label="Dotted map of Pune">
      <path d={dots} fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3.25"/>
      {[0,1,3,4,5].map(i=>{
        const [,x,y]=areas[i];
        const path = `M308 314 Q${(x+308)/2} ${Math.min(y,314)-125} ${x} ${y}`;
        return <g key={i} fill="none" stroke="currentColor">
          <path d={path} opacity=".25"/>
          <path className="route-light" d={path} pathLength="100" strokeDasharray="5 95" strokeWidth="2" style={{animationDelay:-i*.8+'s'}}/>
        </g>;
      })}
    </svg>
    {areas.map(([name,x,y],i)=><button key={name} aria-label={name} className="place"
      style={{left:x/620*100+'%',top:y/595*100+'%'}}
      onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)}
      onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} onClick={()=>setActive(i)}>
      {active===i && <span>{name}</span>}
    </button>)}
    <Link className="map-note west" to="/events"><small>Across Pune</small>Meetups & workshops<small>Explore events ↗</small></Link>
    <Link className="map-note east" to="/team"><small>KUG Pune</small>Community team<small>Meet the organizers ↗</small></Link>
    <figcaption>Explore Pune’s neighborhoods · Map adapted from <a href="https://github.com/datameet/Pune_wards">DataMeet Pune</a> · <a href="https://creativecommons.org/licenses/by-sa/2.5/in/">CC BY-SA 2.5 IN</a></figcaption>
  </figure>;
}

export function PuneHero(){
  return <section className="pune-intro">
    <Mosaic/>
    <div className="mini-mosaic" aria-hidden="true">{['fold','wave','kotlin','wave','jet'].map((kind,i)=><Tile key={i} kind={kind} seed={50+i}/>)}</div>
    <div className="intro-copy">
      <h1>Kotlin User Group Pune</h1>
      <p>Meet Pune developers and students at Kotlin meetups and workshops. Try a lesson or build your first Android app.</p>
      <TopicFinder/>
    </div>
    <PuneMap/>
  </section>;
}

export function Mosaic(){
  return <div className="mosaic" aria-hidden="true">
      {columns.map((column,i)=><div key={i}>{column.map((kind,j)=><Tile key={j} kind={kind} seed={i*7+j}/>)}</div>)}
    </div>;
}
