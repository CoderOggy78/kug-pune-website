import React, { useState } from 'react';
import { CORE_TEAM } from '../data/team';
import { Badge } from '../components/common/Badge';
import { Search, Star } from 'lucide-react';

export const TeamPage: React.FC = () => {
  const [activeDept, setActiveDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const departments = ['All', 'Organizers', 'Leadership', 'Technical Team', 'Community Management', 'Social Media', 'Assistive Core Team'];

  const filteredMembers = CORE_TEAM.filter((member) => {
    const matchesDept = activeDept === 'All' || member.department === activeDept;
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.interests.some((i) => i.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesDept && matchesSearch;
  });

  const organizers = CORE_TEAM.filter((m) => m.isOrganizer);
  const assistiveTeam = CORE_TEAM.filter((m) => m.department === 'Assistive Core Team');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-16 text-left">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <Badge variant="accent">ORGANIZING TEAM</Badge>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#252122] tracking-tight">
          The People Behind KUG Pune.
        </h1>
        <p className="text-base sm:text-lg text-[#5A5553] leading-relaxed">
          Led by community organizers and department heads responsible for technical curriculums, event logistics, and developer advocacy.
        </p>
      </div>

      {/* Top Organizers Showcase Spotlight */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-wider text-[#76716E]">
          <Star size={14} className="text-[#7F52FF]" />
          <span>Community Organizers & Leads</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {organizers.map((org) => (
            <div
              key={org.id}
              className="p-8 rounded-[28px] border border-black/[0.1] bg-white shadow-sm space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#252122]">{org.name}</h3>
                    <span className="text-[10px] font-semibold uppercase text-[#7F52FF] bg-[#7F52FF]/10 px-2.5 py-0.5 rounded-full">
                      Organizer
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[#7F52FF]">{org.role}</div>
                  <div className="text-[11px] font-mono text-[#76716E]">KUG Pune Lead</div>
                </div>
                <p className="text-xs sm:text-sm text-[#5A5553] leading-relaxed pt-1">
                  {org.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-black/[0.06]">
                <div className="flex flex-wrap gap-1.5">
                  {org.interests.map((interest) => (
                    <span
                      key={interest}
                      className="text-[11px] font-mono text-[#5A5553] bg-[#ECE7E1] px-2.5 py-0.5 rounded-full"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center border-b border-black/[0.08] pb-6">
        {/* Department Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setActiveDept(dept)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                activeDept === dept
                  ? 'bg-[#252122] text-[#F4F0EC] shadow-sm'
                  : 'text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.04]'
              }`}
            >
              {dept} {dept === 'All' ? `(${CORE_TEAM.length})` : ''}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#76716E]" size={15} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or tech..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-black/[0.08] text-xs text-[#252122] placeholder-[#76716E] focus:outline-none focus:border-[#252122]"
          />
        </div>
      </div>

      {/* Full Team Cards Grid (Text-only: Name, Designation & Tags) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className={`p-7 rounded-[28px] border transition-all flex flex-col justify-between space-y-4 shadow-sm ${
              member.isOrganizer
                ? 'border-[#7F52FF]/30 bg-white'
                : 'border-black/[0.08] bg-white hover:border-black/[0.16]'
            }`}
          >
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#252122]">{member.name}</h3>
                  {member.isOrganizer ? (
                    <span className="text-[10px] font-semibold uppercase text-[#7F52FF] bg-[#7F52FF]/10 px-2.5 py-0.5 rounded-full">
                      Organizer
                    </span>
                  ) : member.isLead ? (
                    <span className="text-[10px] font-semibold uppercase text-[#252122] bg-[#ECE7E1] px-2.5 py-0.5 rounded-full">
                      Lead
                    </span>
                  ) : null}
                </div>
                <div className="text-xs font-semibold text-[#7F52FF]">{member.role}</div>
                <div className="text-[11px] font-mono text-[#76716E]">{member.department}</div>
              </div>

              <p className="text-xs sm:text-sm text-[#5A5553] leading-relaxed pt-1">
                {member.bio}
              </p>
            </div>

            <div className="pt-3 border-t border-black/[0.06]">
              {/* Technical interests tags */}
              <div className="flex flex-wrap gap-1">
                {member.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-[10px] font-mono text-[#5A5553] bg-[#ECE7E1] px-2 py-0.5 rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Assistive Core Team Section */}
      <div className="space-y-6 pt-4">
        <div className="space-y-1">
          <div className="text-xs uppercase font-mono tracking-wider text-[#7F52FF] font-semibold">
            ASSISTIVE CORE TEAM
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#252122] tracking-tight">
            Assistive Core Team
          </h2>
          <p className="text-sm text-[#5A5553]">
            Core team members supporting operations, initiatives, and community execution across KUG Pune.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {assistiveTeam.map((member) => (
            <div
              key={member.id}
              className="p-7 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-[#252122]">{member.name}</h3>
                <div className="text-xs font-semibold text-[#7F52FF]">{member.role}</div>
                <div className="text-[11px] font-mono text-[#76716E]">{member.department}</div>
              </div>
              <div className="pt-3 border-t border-black/[0.06] flex flex-wrap gap-1">
                {member.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-[10px] font-mono text-[#5A5553] bg-[#ECE7E1] px-2 py-0.5 rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
