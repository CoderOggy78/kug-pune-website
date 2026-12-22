import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';

export function CommunityBuddy() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return <aside className="buddy">
    {open && <section id="buddy-panel" className="buddy-panel" aria-label="Pune buddy navigation">
      <div className="buddy-heading">
        <strong>Pune buddy</strong>
        <button aria-label="Close buddy" onClick={() => { setOpen(false); trigger.current?.focus(); }}><X size={18}/></button>
      </div>
      <p>Where are we going today?</p>
      {[['Flappy Kotlin','/flappy-kotlin'],['Kotlin Bird','/kotlin-bird'],['Learn Kotlin','/learn'],['Explore events','/events'],['Join the community','/join']].map(([label,path]) =>
        <Link key={path} to={path} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16}/></Link>)}
    </section>}
    <button ref={trigger} className="buddy-trigger" aria-label={open ? 'Close Pune buddy' : 'Open Pune buddy'}
      aria-expanded={open} aria-controls={open ? 'buddy-panel' : undefined} onClick={() => setOpen(!open)}/>
  </aside>;
}
