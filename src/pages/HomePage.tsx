import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { COMMUNITY_INFO } from '../data/community';
import { COMMUNITY_EVENTS } from '../data/events';
import { CORE_TEAM } from '../data/team';
import { LEARNING_PATHS } from '../data/learn';
import { HeroWorkbench } from '../components/home/HeroWorkbench';
import { MarqueeTicker } from '../components/home/MarqueeTicker';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';

export const HomePage: React.FC = () => {
  const featuredEvent = COMMUNITY_EVENTS.find(e => e.status === 'upcoming') || COMMUNITY_EVENTS[0];
  const isEventConcluded = featuredEvent.status === 'completed';
  const organizers = CORE_TEAM.filter(m => m.department === 'Organizers');
  const departmentLeads = CORE_TEAM.filter(m => m.department === 'Leadership');

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 pt-20 sm:pt-28">
      
      {/* SECTION: HERO (JAMIE WINDELL EDITORIAL STYLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center text-left">
          
          {/* Left Column: Asymmetrical Editorial Copy */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBE6E0] border border-black/[0.08] text-xs font-medium text-[#252122]">
              <span className="w-2 h-2 rounded-full bg-[#7F52FF]"></span>
              <span>Official Kotlin User Group Pune</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#252122] leading-[1.04]">
                Developers,<br />
                your best ideas deserve<br />
                <span className="text-[#7F52FF]">modern engineering</span>.
              </h1>

              <p className="text-base sm:text-lg text-[#5A5553] leading-relaxed max-w-xl font-normal">
                Where Pune Builds with Kotlin. Led by local organizers and engineers, we bring together developers, Android architects, and student builders to explore idiomatic code, reactive flows, and multiplatform systems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button href={COMMUNITY_INFO.links.whatsapp} size="lg" variant="primary">
                <span>Join the Community</span>
                <ArrowRight size={16} />
              </Button>
              <Button to="/learn" size="lg" variant="secondary">
                <span>Explore Curriculums</span>
              </Button>
            </div>
          </div>

          {/* Right Column: Interactive Technical Workbench Card */}
          <div className="lg:col-span-5 w-full flex items-center">
            <HeroWorkbench />
          </div>

        </div>
      </section>

      {/* MARQUEE RUNNING TICKER */}
      <MarqueeTicker />

      {/* SECTION: COMMUNITY INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="rounded-[32px] border border-black/[0.08] bg-white p-8 sm:p-14 shadow-sm relative overflow-hidden">
          <div className="max-w-3xl space-y-6">
            <Badge variant="accent">COMMUNITY PURPOSE</Badge>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#252122] tracking-tight leading-snug">
              An authentic engineering space for developers who care about code craft.
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#5A5553] leading-relaxed">
              <p>
                Kotlin Pune User Group (KUG Pune) was established to provide Pune's expansive technology ecosystem with a dedicated, high-signal developer forum. Pune is home to top engineering colleges and major software campuses, yet developers often lacked a focused venue centered on Kotlin language internals and modern mobile architecture.
              </p>
              <p>
                We run regular meetups, hands-on workshops, algorithmic ICPC pre-regional drills, and hackathon sprints. Free from corporate marketing, focused purely on practical technical exchange.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-black/[0.06]">
              <div className="space-y-1">
                <div className="text-xs uppercase font-mono text-[#76716E]">Organizers</div>
                <div className="text-sm font-semibold text-[#252122]">Community-Led</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs uppercase font-mono text-[#76716E]">Audience</div>
                <div className="text-sm font-semibold text-[#252122]">Students & Engineers</div>
              </div>
              <div className="space-y-1">
                <div className="text-xs uppercase font-mono text-[#76716E]">Cost</div>
                <div className="text-sm font-semibold text-[#252122]">100% Free & Open</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: BACKED BY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
        <div className="space-y-2 max-w-2xl">
          <Badge variant="accent">ECOSYSTEM SUPPORT</Badge>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#252122] tracking-tight">
            Backed by Ecosystem Leaders & Communities
          </h2>
          <p className="text-sm text-[#5A5553]">
            Supported by JetBrains, Google for Education Community, API Community Pune, OSCode, and Swift Developer Group - IIT Jodhpur.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMUNITY_INFO.backedBy.map((backer) => (
            <a
              key={backer.id}
              href={backer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 sm:p-10 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.18] transition-all shadow-sm flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ECE7E1] text-[#252122]">
                    {backer.badge}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-black/[0.08] flex items-center justify-center text-[#252122] group-hover:bg-[#252122] group-hover:text-white transition-colors shrink-0">
                    <ArrowUpRight size={14} />
                  </div>
                </div>

                <div className="h-16 flex items-center gap-3.5">
                  <img
                    src={backer.logo}
                    alt={backer.name}
                    className={`w-auto object-contain ${
                      backer.id === 'oscode'
                        ? 'h-14 w-14 rounded-2xl object-cover shadow-sm'
                        : backer.id === 'swift-iitj'
                        ? 'h-12 w-12 object-contain'
                        : backer.id === 'api-community-pune'
                        ? 'max-h-14'
                        : backer.id === 'google-for-education'
                        ? 'max-h-9 sm:max-h-10'
                        : 'max-h-10 sm:max-h-11'
                    }`}
                  />
                  {backer.id === 'oscode' && (
                    <span className="text-2xl font-bold tracking-tight text-[#252122]">
                      OSCode
                    </span>
                  )}
                  {backer.id === 'swift-iitj' && (
                    <div className="leading-tight">
                      <div className="text-lg font-bold tracking-tight text-[#252122]">
                        Swift Developer Group
                      </div>
                      <div className="text-xs font-mono text-[#5A5553]">
                        IIT Jodhpur
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-sm text-[#5A5553] leading-relaxed">
                  {backer.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SECTION: WHAT WE DO (JAMIE WINDELL CASE-STUDY CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="neutral">TRACKS & DISCIPLINES</Badge>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#252122] tracking-tight">
              What Happens in KUG Pune
            </h2>
            <p className="text-sm text-[#5A5553] max-w-xl">
              From low-level compiler internals to production Android applications, our community organizes structured tracks.
            </p>
          </div>
          <Link
            to="/about"
            className="text-xs sm:text-sm font-semibold text-[#252122] hover:text-[#7F52FF] flex items-center gap-1.5"
          >
            <span>Read full community philosophy</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMUNITY_INFO.focusAreas.map((area) => (
            <div
              key={area.id}
              className="p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.18] transition-all flex flex-col justify-between space-y-6 shadow-sm group hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ECE7E1] text-[#252122]">
                    {area.badge}
                  </span>
                  <div className="w-8 h-8 rounded-full border border-black/[0.08] flex items-center justify-center text-[#252122] group-hover:bg-[#252122] group-hover:text-white transition-colors">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-[#252122] leading-snug">{area.title}</h3>
                <p className="text-sm text-[#5A5553] leading-relaxed">
                  {area.description}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.06] text-xs font-mono text-[#76716E]">
                Open for community contributions
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: FEATURED EVENT (PROMPTWARS SPOTLIGHT) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="rounded-[32px] bg-[#1F1C1B] text-[#F4F0EC] p-8 sm:p-14 shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                {isEventConcluded ? (
                  <span className="px-3.5 py-1 rounded-full bg-white/[0.1] text-[#D4CFC9] text-xs font-semibold border border-white/[0.14] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A8A29E]"></span>
                    Concluded Event
                  </span>
                ) : (
                  <span className="px-3.5 py-1 rounded-full bg-[#10B981]/15 text-[#10B981] text-xs font-semibold border border-[#10B981]/30 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                    Registrations Open
                  </span>
                )}
                <span className="text-xs font-mono text-[#A8A29E] bg-white/[0.08] px-3.5 py-1 rounded-full">
                  Partner: {featuredEvent.partner}
                </span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-semibold text-[#F4F0EC] tracking-tight">
                {featuredEvent.title}
              </h2>

              <p className="text-sm sm:text-base text-[#D4CFC9] leading-relaxed max-w-2xl">
                {featuredEvent.shortDescription}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs font-mono text-[#A8A29E]">
                <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/[0.08]">
                  <div className="text-[#78716C] pb-1">FORMAT</div>
                  <div className="text-white font-medium">{featuredEvent.format} • Pune</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/[0.08]">
                  <div className="text-[#78716C] pb-1">SCHEDULE</div>
                  <div className="text-white font-medium">{featuredEvent.time}</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/[0.08]">
                  <div className="text-[#78716C] pb-1">STATUS</div>
                  <div className="text-white font-medium">{isEventConcluded ? 'Concluded' : 'Vibe Coding & Kotlin'}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <Button href={featuredEvent.registrationUrl} size="lg" variant="primary" className="!bg-[#F4F0EC] !text-[#252122] hover:!bg-white">
                  <span>{isEventConcluded ? 'View Event on Hack2Skill' : 'Register on Hack2Skill'}</span>
                  <ExternalLink size={14} />
                </Button>
                <Button to="/events" size="lg" variant="secondary" className="!bg-white/[0.08] !text-white !border-white/[0.14] hover:!bg-white/[0.14]">
                  <span>View Event Details</span>
                </Button>
              </div>
            </div>

            {/* Right side tracks */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-white/[0.05] border border-white/[0.08] space-y-4">
              <div className="text-xs uppercase font-mono tracking-wider text-[#91CEEF]">
                Hacking Tracks
              </div>
              <ul className="space-y-3 text-xs text-[#D4CFC9]">
                {featuredEvent.tracks?.map((track, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 size={14} className="text-[#10B981] mt-0.5 shrink-0" />
                    <span>{track}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-white/[0.08] text-[11px] text-[#A8A29E]">
                On-ground mentors from KUG Pune and Hack2Skill guided participating teams throughout the sprint.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION: COMMUNITY PARTNERSHIPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="neutral">ECOSYSTEM COLLABORATIONS</Badge>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#252122] tracking-tight">
              Community Partnerships
            </h2>
            <p className="text-sm text-[#5A5553] max-w-xl">
              Initiatives and developer conferences where Kotlin User Group Pune collaborates as an official community partner.
            </p>
          </div>
          <Button to="/events" variant="secondary" size="sm">
            <span>View Events & Partnerships</span>
            <ArrowRight size={14} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMUNITY_INFO.partnerships.map((partner) => (
            <div
              key={partner.id}
              className="p-8 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-5 flex flex-col justify-between hover:border-black/[0.16] transition-all"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ECE7E1] text-[#252122]">
                    {partner.role}
                  </span>
                  <span
                    className={`text-[11px] font-mono px-3 py-1 rounded-full ${
                      partner.status === 'active'
                        ? 'bg-[#10B981]/10 text-[#047857] font-semibold'
                        : 'bg-black/[0.05] text-[#5A5553]'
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
                    <h3 className="text-xl font-semibold text-[#252122] leading-snug">{partner.title}</h3>
                    <div className="text-xs font-mono text-[#7F52FF] font-semibold">
                      by {partner.organizer}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#5A5553] leading-relaxed">
                  {partner.description}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center gap-3">
                {partner.registerUrl && (
                  <a
                    href={partner.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-full bg-[#252122] text-[#F4F0EC] hover:bg-black transition-colors"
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
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#7F52FF] hover:underline"
                  >
                    <span>Visit Website</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: COMMUNITY ORGANIZERS & LEADS (JAMIE WINDELL EDITORIAL SHOWCASE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="accent">LEADERSHIP</Badge>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#252122] tracking-tight">
              Community Organizers & Department Leads
            </h2>
            <p className="text-sm text-[#5A5553] max-w-xl">
              Meet the community leaders driving Pune's Kotlin developer ecosystem.
            </p>
          </div>
          <Button to="/team" variant="secondary" size="sm">
            <span>View All {CORE_TEAM.length} Members</span>
            <ArrowRight size={14} />
          </Button>
        </div>

        {/* Top 3 Organizers Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {organizers.map((organizer) => (
            <div
              key={organizer.id}
              className="p-8 rounded-[28px] border border-black/[0.09] bg-white shadow-sm space-y-4 flex flex-col justify-between hover:border-black/[0.18] transition-all"
            >
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#252122]">{organizer.name}</h3>
                    <span className="text-[10px] font-semibold uppercase text-[#7F52FF] bg-[#7F52FF]/10 px-2.5 py-0.5 rounded-full">
                      Organizer
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[#7F52FF]">{organizer.role}</div>
                </div>
                <p className="text-xs sm:text-sm text-[#5A5553] leading-relaxed pt-1">
                  {organizer.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.06] flex flex-wrap gap-1.5">
                {organizer.interests.map((tag) => (
                  <span key={tag} className="text-[11px] font-mono text-[#5A5553] bg-[#ECE7E1] px-2.5 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Department Leads Sub-Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {departmentLeads.map((lead) => (
            <div
              key={lead.id}
              className="p-6 rounded-[24px] border border-black/[0.07] bg-white shadow-sm space-y-2.5"
            >
              <div className="space-y-0.5">
                <h4 className="text-base font-bold text-[#252122]">{lead.name}</h4>
                <div className="text-xs font-semibold text-[#7F52FF]">{lead.role}</div>
              </div>
              <p className="text-xs text-[#5A5553] leading-relaxed line-clamp-2">
                {lead.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: LEARNING HUB PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="neutral">STRUCTURED CURRICULUM</Badge>
            <h2 className="text-3xl sm:text-4xl font-semibold text-[#252122] tracking-tight">
              Curated Learning Pathways
            </h2>
            <p className="text-sm text-[#5A5553] max-w-xl">
              13 structured topics from syntax fundamentals to modern Android and KMP architecture.
            </p>
          </div>
          <Button to="/learn" variant="secondary" size="sm">
            <span>Explore All Topics</span>
            <ArrowRight size={14} />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEARNING_PATHS.slice(0, 3).map((path) => (
            <div
              key={path.id}
              className="p-8 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#76716E]">{path.duration}</span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#10B981]/10 text-[#047857]">
                    {path.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-[#252122]">{path.title}</h3>
                <p className="text-sm text-[#5A5553] leading-relaxed">
                  {path.description}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.06]">
                <Link
                  to="/learn"
                  className="text-xs font-semibold text-[#7F52FF] hover:underline flex items-center gap-1"
                >
                  <span>View Syllabus ({path.topicIds.length} modules)</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
