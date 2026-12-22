import { PageIntro } from '../components/PageIntro';
import React, { useState } from 'react';
import { CORE_TEAM, TeamMember } from '../data/team';
import { Search, Star, Linkedin, Github, Globe, ArrowUpRight, Award } from 'lucide-react';

const MemberCard: React.FC<{ member: TeamMember; featured?: boolean }> = ({
  member,
  featured = false,
}) => {
  const hasSocials =
    Boolean(member.linkedin) ||
    Boolean(member.github) ||
    Boolean(member.website) ||
    Boolean(member.socialLinks && member.socialLinks.length > 0);

  return (
    <article
      className={`person group rounded-[28px] border transition-[color,background-color,border-color,box-shadow,transform] duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:-translate-y-0.5 ${
        featured || member.isOrganizer
          ? 'border-[#4f5d90]/25 bg-white hover:border-[#4f5d90]/45'
          : 'border-black/[0.08] bg-white hover:border-black/[0.18]'
      }`}
    >
      <div>
        {/* Member Photograph (rendered only when real photo is supplied) */}
        {member.photo && (
          <div className="p-3 pb-0">
            <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[#ecebe5]">
              <img
                src={member.photo}
                alt={`${member.name} — ${member.role}`}
                loading="lazy"
                className={`w-full h-full object-cover ${
                  member.photoPosition || 'object-top'
                } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
              />
              <span className="person-tag" aria-hidden="true"><i className="k-mark"/>{member.department}</span>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60"
                aria-hidden="true"
              />
            </div>
          </div>
        )}

        {/* Identity & Bio */}
        <div className="p-7 space-y-3.5">
          <div className="space-y-1">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-semibold text-[#222324] tracking-tight">
                {member.name}
              </h3>
              {member.isOrganizer ? (
                <span className="shrink-0 text-xs font-semibold  text-[#4f5d90] bg-[#4f5d90]/10 px-2.5 py-0.5 rounded-full">
                  Organizer
                </span>
              ) : member.isLead ? (
                <span className="shrink-0 text-xs font-semibold  text-[#222324] bg-[#ecebe5] px-2.5 py-0.5 rounded-full">
                  Lead
                </span>
              ) : null}
            </div>
            <div className="text-xs font-semibold text-[#4f5d90]">{member.role}</div>
            <div className="text-xs font-mono text-[#76716E]">{member.department}</div>
          </div>

          <p className="text-xs sm:text-sm text-[#626367] leading-relaxed">
            {member.bio}
          </p>

          {/* Selective Achievements */}
          {member.achievements && member.achievements.length > 0 && (
            <div className="pt-1 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-mono  text-[#76716E]">
                <Award size={12} className="text-[#FF6E00]" />
                <span>Highlights</span>
              </div>
              <ul className="space-y-1">
                {member.achievements.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-[#222324] flex items-start gap-2 leading-snug"
                  >
                    <span className="text-[#4f5d90] mt-1 text-[8px]" aria-hidden="true">
                      ◆
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Footer: Interests & Verified Social Links */}
      {((member.interests && member.interests.length > 0) || hasSocials) && (
        <div className="px-7 pb-6 pt-4 border-t border-black/[0.06] space-y-3">
          {member.interests && member.interests.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {member.interests.map((interest) => (
                <span
                  key={interest}
                  className="text-xs font-mono text-[#626367] bg-[#ecebe5] px-2.5 py-0.5 rounded-full"
                >
                  {interest}
                </span>
              ))}
            </div>
          )}

          {hasSocials && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#ecebe5] text-[#222324] hover:bg-[#222324] hover:text-[#f9f9f5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5d90]"
                >
                  <Linkedin size={12} />
                  <span>LinkedIn</span>
                </a>
              )}
              {member.github && (
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on GitHub`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#ecebe5] text-[#222324] hover:bg-[#222324] hover:text-[#f9f9f5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5d90]"
                >
                  <Github size={12} />
                  <span>GitHub</span>
                </a>
              )}
              {member.website && (
                <a
                  href={member.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} personal website`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#ecebe5] text-[#222324] hover:bg-[#222324] hover:text-[#f9f9f5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5d90]"
                >
                  <Globe size={12} />
                  <span>Website</span>
                </a>
              )}
              {member.socialLinks?.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} — ${link.label}`}
                  className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full bg-[#ecebe5] text-[#222324] hover:bg-[#222324] hover:text-[#f9f9f5] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5d90]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={11} />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </article>
  );
};

export const TeamPage: React.FC = () => {
  const [activeDept, setActiveDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const departments = [
    'All',
    'Organizers',
    'Leadership',
    'Technical Team',
    'Community Management',
    'Social Media',
    'Assistive Core Team',
  ];

  const filteredMembers = CORE_TEAM.filter((member) => {
    const matchesDept = activeDept === 'All' || member.department === activeDept;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      member.name.toLowerCase().includes(query) ||
      member.role.toLowerCase().includes(query) ||
      member.bio.toLowerCase().includes(query) ||
      (member.interests || []).some((i) => i.toLowerCase().includes(query)) ||
      (member.achievements || []).some((a) => a.toLowerCase().includes(query));

    return matchesDept && matchesSearch;
  });

  const organizers = CORE_TEAM.filter((m) => m.isOrganizer);

  return (
    <div className="view-team max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-16 text-left">

      <PageIntro page="team" title="The people behind KUG Pune">Meet the volunteers who organize events, teach Kotlin and keep our community connected.</PageIntro>

      {/* Leadership & Organizers Spotlight */}
      <section className="space-y-6" aria-labelledby="organizers-heading">
        <div className="flex items-center gap-2 text-xs font-mono text-[#76716E]">
          <Star size={14} className="text-[#4f5d90]" />
          <h2 id="organizers-heading">Community organizers</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {organizers.map((org) => (
            <MemberCard key={org.id} member={org} featured />
          ))}
        </div>
      </section>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center border-b border-black/[0.08] pb-6">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Filter team by department">
          {departments.map((dept) => (
            <button
              key={dept}
              role="tab"
              aria-selected={activeDept === dept}
              onClick={() => setActiveDept(dept)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4f5d90] ${
                activeDept === dept
                  ? 'bg-[#222324] text-[#f9f9f5] shadow-sm'
                  : 'text-[#626367] hover:text-[#222324] hover:bg-black/[0.04]'
              }`}
            >
              {dept} {dept === 'All' ? `(${CORE_TEAM.length})` : ''}
            </button>
          ))}
        </div>

        <div className="relative sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#76716E]" size={15} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search team members"
            aria-label="Search team members"
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-black/[0.08] text-xs text-[#222324] placeholder-[#76716E] focus:outline-none focus:border-[#222324]"
          />
        </div>
      </div>

      {/* Full Directory Grid */}
      {filteredMembers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-[28px] border border-black/[0.08] bg-white text-center space-y-2">
          <div className="text-base font-semibold text-[#222324]">No team members matched your filter.</div>
          <p className="text-xs text-[#626367]">Try clearing your search query or selecting All.</p>
        </div>
      )}

    </div>
  );
};
