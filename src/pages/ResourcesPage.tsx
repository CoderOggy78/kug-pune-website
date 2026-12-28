import { PageIntro } from '../components/PageIntro';
import { RecommendedKotlinProjects } from '../components/RecommendedKotlinProjects';
import React, { useState } from 'react';
import { RESOURCES_DATA } from '../data/resources';
import { Search, ExternalLink, FileText, BookOpen, Code2, Play, Terminal } from 'lucide-react';

const previewIcons = {
  Documentation: FileText,
  Course: BookOpen,
  Playlist: Play,
  Book: BookOpen,
  'Interactive Tool': Terminal,
  Article: FileText,
  Repository: Code2,
};

const PAGE_SIZE = 18;

export const ResourcesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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

  const query = searchTerm.trim().toLowerCase();
  const filteredResources = RESOURCES_DATA.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.authorOrPublisher.toLowerCase().includes(query) ||
      item.tags.some((t) => t.toLowerCase().includes(query));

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

      <PageIntro page="resources" title="Kotlin resources and tools">Find Kotlin guides, books, contest practice and projects you can build.</PageIntro>

      <a className="project-jump" href="#recommended-projects">
        Explore 15 Kotlin project ideas <span aria-hidden="true">↓</span>
      </a>

      {/* Search and Filters Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#76716E]" size={16} />
            <input
              type="text"
              value={searchTerm}
              aria-label="Search resources"
              onChange={(e) => { setSearchTerm(e.target.value); setVisibleCount(PAGE_SIZE); }}
              placeholder="Search by topic, keyword, or book title..."
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-black/[0.09] text-sm text-[#222324] placeholder-[#76716E] focus:outline-none focus:border-[#222324] shadow-sm"
            />
          </div>

          {/* Difficulty Dropdown */}
          <div className="sm:w-52">
            <select
              value={selectedDifficulty}
              aria-label="Filter by difficulty"
              onChange={(e) => { setSelectedDifficulty(e.target.value); setVisibleCount(PAGE_SIZE); }}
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
              aria-pressed={selectedCategory === cat}
              onClick={() => { setSelectedCategory(cat); setVisibleCount(PAGE_SIZE); }}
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

      <p role="status" className="text-sm text-[#626367]">
        {filteredResources.length} {filteredResources.length === 1 ? 'resource' : 'resources'} found
      </p>

      {filteredResources.length === 0 && (
        <p className="resource-empty">No matches. Try a different keyword or clear a filter.</p>
      )}

      <div className="resource-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.slice(0, visibleCount).map((resource) => {
          const Icon = previewIcons[resource.resourceType];
          const source = new URL(resource.externalUrl).hostname.replace(/^www\./, '');
          return (
            <article key={resource.id} className="resource-entry">
              <a className="resource-link" href={resource.externalUrl} target="_blank" rel="noopener noreferrer"
                aria-label={`${resource.name} on ${source} (opens in a new tab)`}>
                <div className="resource-preview" data-type={resource.resourceType}>
                  <div className="resource-preview-source">
                    <span><Icon aria-hidden="true" size={15} />{resource.resourceType}</span>
                    <ExternalLink aria-hidden="true" size={15} />
                  </div>
                  <div className="resource-preview-sheet">
                    <span className="resource-publisher">{resource.authorOrPublisher}</span>
                    <h3>{resource.name}</h3>
                  </div>
                </div>
                <div className="resource-details">
                  <div className="resource-meta">
                    <span>{resource.category}</span>
                    <span>{resource.difficulty}</span>
                  </div>
                  <p>{resource.description}</p>
                  <ul className="resource-topics" aria-label="Topics covered">
                    {resource.tags.slice(0, 3).map(tag => <li key={tag}>{tag}</li>)}
                  </ul>
                  <span className="resource-source">{source}</span>
                </div>
              </a>
            </article>
          );
        })}
      </div>

      {visibleCount < filteredResources.length && (
        <button className="resource-more" onClick={() => setVisibleCount(count => count + PAGE_SIZE)}>
          Show more resources
        </button>
      )}
      <RecommendedKotlinProjects />
    </div>
  );
};
