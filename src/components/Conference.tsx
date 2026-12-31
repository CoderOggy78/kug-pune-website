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
  const sale = event.newYearSale;
  const [showSale, setShowSale] = useState(() => Date.now() < Date.parse(sale.closesAt));

  useEffect(() => {
    if (!showSale) return;
    const timer = window.setTimeout(() => setShowSale(false), Math.max(0, Date.parse(sale.closesAt) - Date.now()));
    return () => window.clearTimeout(timer);
  }, [showSale, sale.closesAt]);

  return <section className="conference" aria-label={event.title} id="kcd-pune-spotlight">
    {showSale && (
      <article className="kcd-sale">
        <div className="kcd-sale-details">
          <p className="kcd-sale-date">{sale.date} · IST</p>
          <h3>KCD Pune New Year sale</h3>
          <p>Save on regular tickets with one of these codes at checkout.</p>
          <div className="kcd-sale-offers">
            {sale.offers.map(offer => (
              <div key={offer.code} className="kcd-sale-offer">
                <strong>{offer.savings}</strong>
                <span>{offer.ticket}</span>
                <DiscountCode code={offer.code} />
              </div>
            ))}
          </div>
          <a className="kcd-sale-tickets" href={event.registerUrl}>Get tickets <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <a className="kcd-sale-poster" href={sale.poster} aria-label="Open full KCD Pune New Year sale poster">
          <img src={sale.poster} alt="KCD Pune 2027 New Year sale poster from KUG Pune" width={1080} height={1350} loading="lazy" />
        </a>
      </article>
    )}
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
      <DiscountCode code={event.discount} hint="Copy the 10% community discount code" />
    </div>
  </section>;
}
