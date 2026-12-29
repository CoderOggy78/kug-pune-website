import { ArrowUpRight, Calendar, Users } from 'lucide-react';
import { SECRET_SANTA_HACKATHON as event } from '../data/events';
import { Button } from './common/Button';

export function SecretSantaHackathon() {
  return (
    <section id="secret-santa-hackathon" aria-labelledby="secret-santa-heading"
      className="scroll-mt-24 rounded-[24px] bg-[#302345] text-white p-6 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="min-w-0 space-y-5">
          <p className="text-sm font-semibold text-[#e9d4ff]">{event.organizers}</p>
          <h2 id="secret-santa-heading" className="text-3xl sm:text-5xl leading-tight">{event.title}</h2>
          <ul className="space-y-2 text-sm sm:text-base text-[#f3e9fc]">
            <li className="flex items-start gap-2">
              <Calendar size={18} aria-hidden="true" className="shrink-0 mt-0.5" /> {event.date}
            </li>
            <li className="flex items-start gap-2">
              <Users size={18} aria-hidden="true" className="shrink-0 mt-0.5" /> {event.teamSize}
            </li>
          </ul>
          <p className="text-sm sm:text-base leading-relaxed text-[#f3e9fc]">{event.judging}</p>
          <div className="flex flex-wrap gap-3">
            <Button href={event.registrationUrl} size="lg"
              className="!bg-white !text-[#302345] hover:!bg-[#f1e4ff]">
              Register your team <ArrowUpRight size={16} aria-hidden="true" className="ml-2" />
            </Button>
            <Button href={event.whatsappUrl} size="lg" variant="secondary"
              className="!bg-transparent !text-white !border-white/40 hover:!bg-white/10">
              Join event WhatsApp <ArrowUpRight size={16} aria-hidden="true" className="ml-2" />
            </Button>
          </div>
        </div>
        <div className="rounded-[20px] bg-[#fbf7ff] text-[#302345] divide-y divide-[#302345]/15 px-5 sm:px-7">
          {event.rewards.map(group => (
            <div key={group.audience} className="py-5">
              <h3 className="text-lg font-semibold">Rewards for {group.audience.toLowerCase()}</h3>
              <ul className="mt-2 list-disc pl-5 space-y-1.5 text-sm sm:text-base">
                {group.items.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
