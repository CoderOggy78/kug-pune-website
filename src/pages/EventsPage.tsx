import React from 'react';
import { COMMUNITY_EVENTS } from '../data/events';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Calendar, MapPin, Clock, ExternalLink, CheckCircle2 } from 'lucide-react';

export const EventsPage: React.FC = () => {
  const event = COMMUNITY_EVENTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-12 text-left">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <Badge variant="accent">COMMUNITY HACKATHON</Badge>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#252122] tracking-tight">
          Upcoming Community Event
        </h1>
        <p className="text-base sm:text-lg text-[#5A5553] leading-relaxed">
          Join Kotlin User Group Pune for our flagship rapid prototyping and AI vibe coding hackathon sprint.
        </p>
      </div>

      {/* Featured PromptWars Event Card (Jamie Windell Deep Card Style) */}
      <div className="p-8 sm:p-14 rounded-[32px] bg-[#1F1C1B] text-[#F4F0EC] shadow-xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold px-3.5 py-1 rounded-full bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
                Registrations Open
              </span>
              <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-white/[0.08] text-[#91CEEF]">
                {event.category}
              </span>
              <span className="text-xs font-mono px-3.5 py-1 rounded-full bg-white/[0.05] text-[#A8A29E]">
                Partner: {event.partner}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F0EC]">
              {event.title}
            </h2>

            <p className="text-sm sm:text-base text-[#D4CFC9] leading-relaxed max-w-2xl">
              {event.fullDescription}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono">
              <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/[0.08] text-[#D4CFC9] flex items-center gap-2">
                <Calendar size={15} className="text-[#91CEEF]" />
                <span>{event.date}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/[0.08] text-[#D4CFC9] flex items-center gap-2">
                <Clock size={15} className="text-[#91CEEF]" />
                <span>{event.time}</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/[0.08] text-[#D4CFC9] flex items-center gap-2">
                <MapPin size={15} className="text-[#91CEEF]" />
                <span>{event.location}</span>
              </div>
            </div>

            {/* Registration Action Buttons */}
            <div className="pt-4 flex flex-wrap gap-3">
              <Button href={event.registrationUrl} variant="primary" size="lg" className="!bg-[#F4F0EC] !text-[#252122] hover:!bg-white shadow-sm">
                <span>Register on Hack2Skill</span>
                <ExternalLink size={14} />
              </Button>
              <Button href="https://chat.whatsapp.com/EjBcdnXgS0c5P7q71Sxvfb" variant="secondary" size="lg" className="!bg-white/[0.08] !text-white !border-white/[0.14] hover:!bg-white/[0.14]">
                <span>Join Sprint WhatsApp Channel</span>
              </Button>
            </div>
          </div>

          {/* Right Column: Challenge Tracks & Agenda */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-[28px] bg-white/[0.04] border border-white/[0.08] space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-[#91CEEF] font-semibold">
                Challenge Tracks
              </div>
              <ul className="space-y-3 text-xs text-[#D4CFC9]">
                {event.tracks?.map((track, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 size={14} className="text-[#10B981] mt-0.5 shrink-0" />
                    <span>{track}</span>
                  </li>
                ))}
              </ul>
            </div>

            {event.agenda && (
              <div className="p-6 rounded-[28px] bg-white/[0.04] border border-white/[0.08] space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-[#91CEEF] font-semibold">
                  Sprint Schedule
                </div>
                <div className="space-y-3">
                  {event.agenda.map((slot, i) => (
                    <div key={i} className="text-xs border-l-2 border-[#91CEEF]/40 pl-3 space-y-0.5">
                      <div className="font-mono text-[11px] text-[#A8A29E]">{slot.time}</div>
                      <div className="font-semibold text-white">{slot.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

    </div>
  );
};
