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
        <p>Meet the community</p>
        <h1>Events & collaborations</h1>
        <span>Learn together. Build something. Find your next step.</span>
      </header>

      <GSoCEvent />

      <div className="events-section-heading"><h2>More to look forward to</h2><p>Hackathons and partner conferences</p></div>

      <Conference />

      {/* Community Partnerships Section */}
      <section className="space-y-8">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#222324] tracking-tight">
            Community partners
          </h2>
          <p className="text-sm sm:text-base text-[#626367] leading-relaxed">
            Programs and developer conferences where KUG Pune participates as an official community partner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMUNITY_INFO.partnerships.filter(p => p.id !== KCD_PUNE.id).map((partner) => (
            <div
              key={partner.id}
              className="p-8 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ecebe5] text-[#222324]">
                    {partner.role}
                  </span>
                  <span
                    className={`text-xs font-mono px-3 py-1 rounded-full ${
                      partner.status === 'active'
                        ? 'bg-[#10B981]/10 text-[#047857] font-semibold'
                        : 'bg-black/[0.05] text-[#626367]'
                    }`}
                  >
                    {partner.status === 'active' ? 'Active Partner' : 'Concluded'}
                  </span>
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
                    <h3 className="text-xl font-semibold text-[#222324] leading-snug">{partner.title}</h3>
                    <div className="text-xs font-mono text-[#4f5d90] font-semibold">
                      by {partner.organizer}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#626367] leading-relaxed">
                  {partner.description}
                </p>
              </div>

              {(partner.registerUrl || partner.url) && (
                <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center gap-3">
                  {partner.registerUrl && (
                    <a
                      href={partner.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full bg-[#222324] text-[#f9f9f5] hover:bg-black transition-colors"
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
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4f5d90] hover:underline"
                    >
                      <span>Visit Website</span>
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
        <div className="events-section-heading"><h2 id="past-events-heading">Past events</h2><p>Previous community collaborations</p></div>
        <SecretSantaHackathon />
        {pastEvents.map(event => <article className="past-event" key={event.id}>
          <div><span className="past-event-status">Concluded · {event.category}</span><h3>{event.title}</h3><p>{event.shortDescription}</p><small>With {event.partner}</small></div>
          <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer">View past event <ArrowUpRight size={16} aria-hidden="true" /></a>
        </article>)}
      </section>

    </div>
  );
};
