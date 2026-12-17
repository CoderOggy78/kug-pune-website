import React, { useState } from 'react';
import { RESOURCES_DATA } from '../data/resources';
import { Badge } from '../components/common/Badge';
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-12 text-left">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <Badge variant="accent">CURATED LIBRARY</Badge>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#252122] tracking-tight">
          Verified Kotlin Resources & Tooling.
        </h1>
        <p className="text-base sm:text-lg text-[#5A5553] leading-relaxed">
          High-signal materials curated by the KUG Pune engineering team. Hand-tested documentation, lecture series, architectural repositories, and books.
        </p>
      </div>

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
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-black/[0.09] text-sm text-[#252122] placeholder-[#76716E] focus:outline-none focus:border-[#252122] shadow-sm"
            />
          </div>

          {/* Difficulty Dropdown */}
          <div className="sm:w-52">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-4 py-3 rounded-full bg-white border border-black/[0.09] text-sm text-[#5A5553] focus:outline-none focus:border-[#252122] shadow-sm"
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
                  ? 'bg-[#252122] text-[#F4F0EC] shadow-sm'
                  : 'text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.04]'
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
            className="p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.18] transition-all flex flex-col justify-between space-y-5 shadow-sm group hover:-translate-y-1"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#7F52FF] bg-[#7F52FF]/10 px-3 py-1 rounded-full">
                  {res.resourceType}
                </span>
                <span className="text-[11px] font-mono text-[#76716E]">
                  {res.difficulty}
                </span>
              </div>

              <h3 className="text-lg font-bold text-[#252122] leading-snug">
                {res.name}
              </h3>

              <div className="text-xs font-mono text-[#76716E]">
                by {res.authorOrPublisher}
              </div>

              <p className="text-xs sm:text-sm text-[#5A5553] leading-relaxed line-clamp-3">
                {res.description}
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-black/[0.06]">
              <div className="flex flex-wrap gap-1">
                {res.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono text-[#76716E] bg-[#ECE7E1] px-2 py-0.5 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <a
                href={res.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[#252122] text-[#F4F0EC] hover:bg-black text-xs font-semibold flex items-center justify-between transition-colors shadow-sm"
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