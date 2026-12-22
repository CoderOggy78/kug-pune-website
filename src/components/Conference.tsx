import { CommunityLogo } from './common/CommunityLogo';
import { EventStamp } from "./PageIntro";
import { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { KCD_PUNE as event } from '../data/community';

export function Conference() {
  const [state, setState] = useState<'idle'|'copied'|'manual'>('idle');
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(event.discount);
      setState('copied');
      window.setTimeout(() => setState('idle'), 2200);
    } catch {
      setState('manual');
    }
  }

  return <section className="conference" aria-label={event.title}>
    <div className="pass-wrap">
      <article className="event-pass">
        <div className="pass-label"><CommunityLogo/> KUG Pune · {event.role}</div>
        <a href={event.url}><img alt={event.title} src={event.logo} /></a>
        <EventStamp/>
        <div className="pass-details"><strong>{event.date}</strong>{event.venue}</div>
        <a className="join-link" href={event.registerUrl}>Get tickets <ArrowUpRight size={16}/></a>
      </article>
    </div>
    <div className="offer">
      <a href={event.url}>KCD Pune 2027 <ArrowUpRight size={18}/></a>
      <p>{event.description}</p>
      <button onClick={copyCode} aria-label={'Copy discount code '+event.discount}>{event.discount}
        {state==='copied'?<Check/>:<Copy/>}
      </button>
      <small aria-live="polite">{state==='copied'?'Copied. Apply at checkout.':state==='manual'?'Select the code above and copy it manually.':'Copy the community discount code'}</small>
    </div>
  </section>;
}
