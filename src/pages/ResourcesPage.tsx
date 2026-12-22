import { PageIntro, Cover } from '../components/PageIntro';
import React, { useState } from 'react';
import { RESOURCES_DATA } from '../data/resources';
import { Search, ExternalLink } from 'lucide-react';

export const ResourcesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const categories = [
    'All',
    'Official Documentation',
    'Courses & Playlists',
    'Books',
    'Technical Blogs',
    'Android Development',
    'Kotlin Multiplatform',
    'Coroutines',
    'Competitive Programming',
    'Developer Tools',
    'Open Source Projects',
  ];

  const filteredResources = RESOURCES_DATA.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    // 'All Levels' resources suit every audience, so they match any difficulty filter.
    const matchesDifficulty =
      selectedDifficulty === 'All' ||
      item.difficulty === 'All Levels' ||
      item.difficulty === selectedDifficulty;

    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  return (
    <div className="view-resources max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-12 text-left">

      <PageIntro page="resources" title="Kotlin resources and tools">Explore documentation, playgrounds, books and open source projects selected by the KUG Pune team.</PageIntro>

      {/* Search and Filters Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#76716E]" size={16} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by topic, keyword, or book title..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-black/[0.09] text-sm text-[#222324] placeholder-[#76716E] focus:outline-none focus:border-[#222324] shadow-sm"
            />
          </div>

          {/* Difficulty Dropdown */}
          <div className="sm:w-52">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-4 py-3 rounded-full bg-white border border-black/[0.09] text-sm text-[#626367] focus:outline-none focus:border-[#222324] shadow-sm"
            >
              <option value="All">All Difficulties</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Category Pills Carousel */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#222324] text-[#f9f9f5] shadow-sm'
                  : 'text-[#626367] hover:text-[#222324] hover:bg-black/[0.04]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Count Indicator */}
      <div className="text-xs font-mono text-[#76716E]">
        Showing {filteredResources.length} curated {filteredResources.length === 1 ? 'resource' : 'resources'}
      </div>

      {/* Resources Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((res) => (
          <div
            key={res.id}
            className="resource-card p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.18] transition-[color,background-color,border-color,box-shadow,transform] flex flex-col justify-between space-y-5 shadow-sm group hover:-translate-y-1"
          >
            <div className="space-y-3">
              <Cover variant={categories.indexOf(res.category)} label={res.resourceType}/>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#4f5d90]">
                  {res.category}
                </span>
                <span className="text-xs font-mono text-[#76716E]">
                  {res.difficulty}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-[#222324] leading-snug">
                {res.name}
              </h3>

              <div className="text-xs font-mono text-[#76716E]">
                by {res.authorOrPublisher}
              </div>

              <p className="text-xs sm:text-sm text-[#626367] leading-relaxed line-clamp-3">
                {res.description}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-black/[0.06]">
              <div className="flex flex-wrap gap-1">
                {res.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-[#76716E] bg-[#ecebe5] px-2 py-0.5 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <a
                href={res.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[#222324] text-[#f9f9f5] hover:bg-black text-xs font-semibold flex items-center justify-between transition-colors shadow-sm"
              >
                <span>Visit Resource</span>
                <ExternalLink size={13} className="opacity-80" />
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
