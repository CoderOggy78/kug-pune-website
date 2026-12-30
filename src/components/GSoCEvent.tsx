import { ArrowDown, ArrowUpRight, CalendarDays, Clock3, Video } from 'lucide-react';
import { GSOC_2027 as event } from '../data/events';

export function GSoCEvent() {
  const ended = Date.now() >= Date.parse(event.endAt);
  return (
    <section id={event.id} className="gsoc-event" aria-labelledby="gsoc-heading">
      <div className="gsoc-feature">
        <div className="gsoc-copy">
          <div className="gsoc-kicker"><span>{ended ? 'Past session' : 'Featured session'}</span><span>{ended ? 'Concluded' : 'Registration open'}</span></div>
          <p className="gsoc-host">Kotlin User Group Pune presents</p>
          <h2 id="gsoc-heading">Decoding<br />GSoC <span>2027</span></h2>
          <p className="gsoc-subtitle">{event.subtitle}</p>
          <p className="gsoc-description">{event.description}</p>
          <dl className="gsoc-meta">
            <div><CalendarDays size={18} strokeWidth={1.5} aria-hidden="true" /><dt>Date</dt><dd><time dateTime={event.startAt}>{event.date}</time></dd></div>
            <div><Clock3 size={18} strokeWidth={1.5} aria-hidden="true" /><dt>Time</dt><dd>{event.time}</dd></div>
            <div><Video size={18} strokeWidth={1.5} aria-hidden="true" /><dt>Format</dt><dd>{event.format}<span className="gsoc-free">Free to attend</span></dd></div>
          </dl>
          <div className="gsoc-actions">
            <a className="gsoc-register" href={event.registrationUrl} target="_blank" rel="noopener noreferrer">{ended ? 'View event on Luma' : 'Reserve your free spot'}<ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="gsoc-outline" href="#gsoc-join">How to join<ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="gsoc-visual">
          <img className="gsoc-artwork" src={event.posterUrl} alt="GSoC open-source journey: a coding sun, contribution roadmap, GitHub mascot and a laptop" width="1536" height="1024" fetchPriority="high" />
          <div className="gsoc-speaker">
            <span className="gsoc-speaker-label">Your guides to the journey</span>
            <div className="gsoc-speaker-list">
              {event.speakers.map((speaker) => (
                <div key={speaker.name} className="gsoc-speaker-item">
                  <a href={speaker.linkedin} target="_blank" rel="noopener noreferrer"><h3>{speaker.name}</h3><ArrowUpRight size={20} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only"> on LinkedIn</span></a>
                  <p>{speaker.credential}</p>
                  <small>{speaker.background}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div id="gsoc-join" className="gsoc-attend">
        <div><h3>New to open source? You belong here.</h3><p>{event.audience}</p></div>
        <div><h3>How to join</h3><p>{event.access}</p><a href={event.communityUrl} target="_blank" rel="noopener noreferrer">Join the community<ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </div>
    </section>
  );
}
