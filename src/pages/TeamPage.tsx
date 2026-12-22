import { PageIntro } from '../components/PageIntro';
import React, { useState } from 'react';
import { CORE_TEAM, TeamMember } from '../data/team';
import { Search, Star, Linkedin } from 'lucide-react';

const MemberCard: React.FC<{ member: TeamMember; featured?: boolean }> = ({ member, featured = false }) => {
  const profile = member.linkedin || member.socials?.linkedin ||
    member.socialLinks?.find(link => link.url.includes('linkedin.com'))?.url;
  const searchUrl = 'https://www.linkedin.com/search/results/people/?keywords=' +
    encodeURIComponent(member.name + ' Kotlin Pune');

  return (
    <article className={`person overflow-hidden rounded-2xl border bg-white shadow-sm ${featured ? 'border-[#4f5d90]/25' : 'border-black/[0.08]'}`}>
      <div className="team-photo">
        {member.photo ? (
          <img src={member.photo} alt={member.name} loading="lazy"
            className={member.photoPosition || 'object-top'} />
        ) : (
          <span aria-label="No photo available">{member.name.split(' ').map(part => part[0]).slice(0,2).join('')}</span>
        )}
      </div>
      <div className="team-identity">
        <div>
          <h3>{member.name}</h3>
          <p>{member.role}</p>
        </div>
        <a href={profile || searchUrl} target="_blank" rel="noopener noreferrer"
          aria-label={profile ? `${member.name} on LinkedIn` : `Search LinkedIn for ${member.name}`}
          title={profile ? 'LinkedIn profile' : 'Search LinkedIn'}>
          <Linkedin size={17}/>
        </a>
      </div>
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
