import { useEffect, useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { KCD_PUNE as event } from '../data/community';
import { CommunityLogo } from './common/CommunityLogo';
import { EventStamp } from './PageIntro';

function DiscountCode({ code, hint }: { code: string; hint?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'manual'>('idle');

  useEffect(() => {
    if (state !== 'copied') return;
    const timer = window.setTimeout(() => setState('idle'), 2200);
    return () => window.clearTimeout(timer);
  }, [state]);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setState('copied');
    } catch {
      setState('manual');
    }
  }

  return (
    <div className="discount-code">
      <button type="button" onClick={copyCode} aria-label={`Copy discount code ${code}`}>
        {code} {state === 'copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </button>
      <small aria-live="polite">
        {state === 'copied' ? 'Copied. Apply at checkout.' : state === 'manual' ? 'Select the code and copy it manually.' : hint}
      </small>
    </div>
  );
}

export function Conference() {
  return <section className="conference" aria-label={event.title} id="kcd-pune-spotlight">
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
      <p className="kcd-sale-expired">The 1 January sale has ended. KOTLINHNY20 and KOTLINHNY27 have expired.</p>
      <DiscountCode code={event.discount} hint="Copy the 10% community discount code" />
    </div>
  </section>;
}
