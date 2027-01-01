import { ArrowUpRight, CalendarDays, Clock3, Video } from 'lucide-react';
import { COMMUNITY_INFO } from '../data/community';
import { CODE_TO_CONTEST as event } from '../data/events';
import { Button } from './common/Button';

export function CodeToContest() {
  const ended = Date.now() >= Date.parse(event.endAt);

  return (
    <section id={event.id} aria-labelledby="code-to-contest-heading"
      className="contest-event">
      <div className="contest-copy">
        {ended && <p className="text-sm font-semibold">Session concluded</p>}
        <div className="space-y-2">
          <h2 id="code-to-contest-heading" className="contest-title">{event.title}</h2>
          <p className="contest-subtitle">{event.subtitle}</p>
        </div>
        <p className="text-sm sm:text-base leading-relaxed">
          Learn how to approach your first contest and build a practice routine, with examples from the host’s own experience.
        </p>
        <ul className="contest-meta">
          <li><CalendarDays size={18} aria-hidden="true" /><time dateTime={event.startAt}>{event.date}</time></li>
          <li><Clock3 size={18} aria-hidden="true" />{event.time}</li>
          <li><Video size={18} aria-hidden="true" />{event.format}</li>
        </ul>
        <ul className="contest-topics">
          {event.topics.map(topic => <li key={topic}>{topic}</li>)}
        </ul>
        {!ended && (
          <p className="text-sm leading-relaxed">The meeting link will be shared on WhatsApp one hour before the session.</p>
        )}
        <div className="contest-actions">
          <Button href={event.registrationUrl} variant="accent">
            {ended ? 'View event on Luma' : 'Register on Luma'} <ArrowUpRight size={15} aria-hidden="true" />
          </Button>
          <Button href={COMMUNITY_INFO.links.whatsapp} variant="secondary">Join WhatsApp</Button>
        </div>
      </div>
      <figure className="contest-poster">
        <img src={event.posterUrl} alt="From Code to Contest event poster" width={1122} height={1402} loading="lazy" />
      </figure>
    </section>
  );
}
