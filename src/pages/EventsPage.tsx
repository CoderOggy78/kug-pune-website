import { CodeToContest } from '../components/CodeToContest';
import { GSoCEvent } from '../components/GSoCEvent';
import './events.css';
import { Conference } from '../components/Conference';
import { SecretSantaHackathon } from '../components/SecretSantaHackathon';
import React from 'react';
import { COMMUNITY_EVENTS } from '../data/events';
import { COMMUNITY_INFO, KCD_PUNE } from '../data/community';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

export const EventsPage: React.FC = () => {
  const pastEvents = COMMUNITY_EVENTS.filter(event => event.status === 'completed');

  return (
    <div className="view-events events-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">

      <header className="events-heading">
        <h1>Events & collaborations</h1>
        <span>Kotlin meetups and partner events from KUG Pune.</span>
      </header>

      <GSoCEvent />

      <div className="events-section-heading"><h2>More events</h2></div>

      <CodeToContest />

      <Conference />

      {/* Community Partnerships Section */}
      <section className="events-partners" aria-labelledby="events-partners-heading">
        <div className="events-section-heading"><h2 id="events-partners-heading">Community partners</h2></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMUNITY_INFO.partnerships.filter(p => p.id !== KCD_PUNE.id).map((partner) => (
            <div
              key={partner.id}
              className="events-partner-card"
            >
              <div className="space-y-4">
                <div className="partner-role">
                  {partner.role}{partner.status === 'concluded' ? ' · Concluded' : ''}
                </div>
                <div className="flex items-center gap-4">
                  {partner.logo && (
                    <img
                      src={partner.logo}
                      alt={partner.title}
                      className="w-14 h-14 rounded-2xl object-cover border border-black/[0.08] shadow-sm shrink-0 bg-[#18181B]"
                    />
                  )}
                  <div className="space-y-1">
                    <h3 className="text-xl font-semibold leading-snug">{partner.title}</h3>
                    <div className="text-xs font-mono text-[var(--muted)] font-semibold">
                      by {partner.organizer}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {partner.description}
                </p>
              </div>

              {(partner.registerUrl || partner.url) && (
                <div className="pt-4 border-t border-[var(--line)] flex flex-wrap items-center gap-3">
                  {partner.registerUrl && (
                    <a
                      href={partner.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-[#222324] text-[#f9f9f5] hover:bg-black transition-colors"
                    >
                      <span>Register via KUG Pune</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  {partner.url && (
                    <a
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink)] underline underline-offset-4"
                    >
                      <span>Visit website</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="past-events" aria-labelledby="past-events-heading">
        <div className="events-section-heading"><h2 id="past-events-heading">Past events</h2></div>
        <SecretSantaHackathon />
        {pastEvents.map(event => <article className="past-event" key={event.id}>
          <div><span className="past-event-status">Concluded · {event.category}</span><h3>{event.title}</h3><p>{event.shortDescription}</p><small>With {event.partner}</small></div>
          <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">View past event <ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>)}
      </section>

    </div>
  );
};
