import React, { useState } from 'react';
import { LEARN_TOPICS, LEARNING_PATHS, LearnTopic, LearningPath } from '../data/learn';
import { Badge } from '../components/common/Badge';
import { CodeBlock } from '../components/common/CodeBlock';
import { ExternalLink, Clock, Terminal } from 'lucide-react';

export const LearnPage: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<LearnTopic>(LEARN_TOPICS[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [activePath, setActivePath] = useState<LearningPath | null>(null);

  const filteredTopics = LEARN_TOPICS.filter(topic => {
    if (activePath) {
      return activePath.topicIds.includes(topic.id);
    }
    if (selectedDifficulty === 'All') return true;
    return topic.difficulty === selectedDifficulty;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-12 text-left">
      
      {/* Header */}
      <div className="space-y-4 max-w-3xl">
        <Badge variant="accent">LEARNING ECOSYSTEM</Badge>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#252122] tracking-tight">
          Learn Kotlin from First Principles.
        </h1>
        <p className="text-base sm:text-lg text-[#5A5553] leading-relaxed">
          A structured 13-part curriculum covering language fundamentals, reactive coroutines, Android Compose, and Kotlin Multiplatform.
        </p>
      </div>

      {/* Learning Tracks Pills */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#76716E]">
            Curated Learning Tracks
          </h2>
          {activePath && (
            <button
              onClick={() => setActivePath(null)}
              className="text-xs font-mono text-[#7F52FF] hover:underline"
            >
              Reset Track Filter (Show All Topics)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {LEARNING_PATHS.map((path) => {
            const isSelected = activePath?.id === path.id;
            return (
              <button
                key={path.id}
                onClick={() => {
                  if (isSelected) {
                    setActivePath(null);
                  } else {
                    setActivePath(path);
                    const firstTopic = LEARN_TOPICS.find(t => t.id === path.topicIds[0]);
                    if (firstTopic) setSelectedTopic(firstTopic);
                  }
                }}
                className={`p-5 rounded-[24px] border text-left transition-all shadow-sm ${
                  isSelected
                    ? 'border-[#7F52FF] bg-[#7F52FF]/10'
                    : 'border-black/[0.08] bg-white hover:border-black/[0.18]'
                }`}
              >
                <div className="text-[11px] font-mono text-[#76716E] pb-1">{path.duration}</div>
                <div className="text-sm font-bold text-[#252122] leading-snug">{path.title}</div>
                <div className="text-xs text-[#5A5553] mt-2 line-clamp-2">{path.targetAudience}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty Filter Tabs */}
      {!activePath && (
        <div className="flex items-center gap-2 border-b border-black/[0.08] pb-4">
          <span className="text-xs font-mono text-[#76716E] mr-2">Difficulty:</span>
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedDifficulty === diff
                  ? 'bg-[#252122] text-[#F4F0EC] shadow-sm'
                  : 'text-[#5A5553] hover:text-[#252122] hover:bg-black/[0.04]'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      )}

      {/* Topics Grid & Interactive Inspector Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Topics List */}
        <div className="lg:col-span-5 space-y-3 max-h-[750px] overflow-y-auto pr-2">
          {filteredTopics.map((topic) => {
            const isSelected = selectedTopic.id === topic.id;
            return (
              <div
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className={`p-5 rounded-[24px] border cursor-pointer transition-all shadow-sm ${
                  isSelected
                    ? 'border-[#7F52FF] bg-white ring-2 ring-[#7F52FF]/20'
                    : 'border-black/[0.08] bg-white hover:border-black/[0.16]'
                }`}
              >
                <div className="flex items-center justify-between pb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#7F52FF] font-semibold">#{topic.order}</span>
                    <span className="text-xs font-mono text-[#76716E]">{topic.category}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#047857] bg-[#10B981]/10 px-2 py-0.5 rounded-full">
                    {topic.difficulty}
                  </span>
                </div>
                <div className="font-bold text-sm text-[#252122]">{topic.title}</div>
                <p className="text-xs text-[#5A5553] mt-1 line-clamp-1">{topic.description}</p>
              </div>
            );
          })}
        </div>

        {/* Right Topic Detail Workspace */}
        <div className="lg:col-span-7 rounded-[32px] border border-black/[0.09] bg-white p-7 sm:p-9 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="accent">Topic #{selectedTopic.order}</Badge>
                <span className="text-xs font-mono text-[#76716E] flex items-center gap-1">
                  <Clock size={12} />
                  Est. {selectedTopic.estimatedHours}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-[#252122]">
                {selectedTopic.title}
              </h2>
            </div>
            <a
              href={selectedTopic.officialDocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-full bg-[#ECE7E1] text-[#252122] hover:bg-[#252122] hover:text-[#F4F0EC] transition-colors"
            >
              <span>Official Kotlin Docs</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <p className="text-sm text-[#5A5553] leading-relaxed">
            {selectedTopic.description}
          </p>

          {/* Key Concepts */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#76716E]">
              Core Concepts Covered
            </h3>
            <div className="flex flex-wrap gap-2">
              {selectedTopic.keyConcepts.map((concept, i) => (
                <span
                  key={i}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-[#ECE7E1] text-[#252122]"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>

          {/* Code Block */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#76716E]">
              Verified Code Example
            </h3>
            <CodeBlock
              code={selectedTopic.sampleCode}
              filename={`${selectedTopic.id}.kt`}
              language="kotlin"
            />
            <p className="text-xs text-[#5A5553] pt-1 leading-normal italic">
              {selectedTopic.codeExplanation}
            </p>
          </div>

          {/* Hands-on Exercise */}
          <div className="p-5 rounded-[24px] bg-[#EBE6E0]/70 border border-black/[0.06] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#C2410C] font-semibold">
              <Terminal size={14} />
              <span>Hands-on Challenge</span>
            </div>
            <p className="text-xs sm:text-sm text-[#252122]">
              {selectedTopic.exercise.prompt}
            </p>
            <div className="pt-2">
              <a
                href="https://play.kotlinlang.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7F52FF] hover:underline"
              >
                <span>Solve in Kotlin Playground</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
