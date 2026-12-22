import { PageIntro, Cover } from '../components/PageIntro';
import { useSearchParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { LEARN_TOPICS, LEARNING_PATHS, LearnTopic, LearningPath } from '../data/learn';
import { Badge } from '../components/common/Badge';
import { CodeBlock } from '../components/common/CodeBlock';
import { ExternalLink, Clock, Terminal } from 'lucide-react';

export const LearnPage: React.FC = () => {
  const [params] = useSearchParams();
  const [selectedTopic, setSelectedTopic] = useState<LearnTopic>(LEARN_TOPICS[0]);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [activePath, setActivePath] = useState<LearningPath | null>(null);

  useEffect(() => {
    const topic = LEARN_TOPICS.find(item => item.id === params.get('topic'));
    if (topic) {
      setSelectedTopic(topic);
      document.getElementById('lesson')?.scrollIntoView();
    }
  }, [params]);

  const filteredTopics = LEARN_TOPICS.filter(topic => {
    if (activePath) {
      return activePath.topicIds.includes(topic.id);
    }
    if (selectedDifficulty === 'All') return true;
    return topic.difficulty === selectedDifficulty;
  });

  return (
    <div className="view-learn max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-12 text-left">

      <PageIntro page="learn" title="Learn Kotlin by building">Choose a track or jump into a lesson. Each topic includes a Kotlin example and a hands-on exercise.</PageIntro>

      {/* Learning Tracks Pills */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono  text-[#76716E]">
            Learning tracks
          </h2>
          {activePath && (
            <button
              onClick={() => setActivePath(null)}
              className="text-xs font-mono text-[#4f5d90] hover:underline"
            >
              Show all topics
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {LEARNING_PATHS.map((path, index) => {
            const isSelected = activePath?.id === path.id;
            return (
              <button
                key={path.id}
                aria-pressed={isSelected}
                onClick={() => {
                  if (isSelected) {
                    setActivePath(null);
                  } else {
                    setActivePath(path);
                    const firstTopic = LEARN_TOPICS.find(t => t.id === path.topicIds[0]);
                    if (firstTopic) setSelectedTopic(firstTopic);
                  }
                }}
                className={`track p-5 rounded-[24px] border text-left transition-[color,background-color,border-color,box-shadow,transform] shadow-sm ${
                  isSelected
                    ? 'border-[#4f5d90] bg-[#4f5d90]/10'
                    : 'border-black/[0.08] bg-white hover:border-black/[0.18]'
                }`}
              >
                <Cover variant={index} label={['fun','map {}','@UI','KMP','suspend'][index]}/>
                <div className="text-xs font-mono text-[#76716E] pb-1">{path.duration}</div>
                <div className="text-sm font-semibold text-[#222324] leading-snug">{path.title}</div>
                <div className="text-xs text-[#626367] mt-2 line-clamp-2">{path.targetAudience}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty Filter Tabs */}
      {!activePath && (
        <div className="flex flex-wrap items-center gap-2 border-b border-black/[0.08] pb-4">
          <span className="text-xs font-mono text-[#76716E] mr-2">Difficulty:</span>
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedDifficulty === diff
                  ? 'bg-[#222324] text-[#f9f9f5] shadow-sm'
                  : 'text-[#626367] hover:text-[#222324] hover:bg-black/[0.04]'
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
              <button
                aria-pressed={isSelected}
                key={topic.id}
                onClick={() => {
                  setSelectedTopic(topic);
                  if (window.innerWidth < 1024) document.getElementById('lesson')?.scrollIntoView();
                }}
                className={`w-full text-left p-5 rounded-[24px] border cursor-pointer transition-[color,background-color,border-color,box-shadow,transform] shadow-sm ${
                  isSelected
                    ? 'border-[#4f5d90] bg-white ring-2 ring-[#4f5d90]/20'
                    : 'border-black/[0.08] bg-white hover:border-black/[0.16]'
                }`}
              >
                <div className="flex items-center justify-between pb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#4f5d90] font-semibold">#{topic.order}</span>
                    <span className="text-xs font-mono text-[#76716E]">{topic.category}</span>
                  </div>
                  <span className="text-xs font-mono text-[#047857] bg-[#10B981]/10 px-2 py-0.5 rounded-full">
                    {topic.difficulty}
                  </span>
                </div>
                <div className="font-semibold text-sm text-[#222324]">{topic.title}</div>
                <p className="text-xs text-[#626367] mt-1 line-clamp-1">{topic.description}</p>
              </button>
            );
          })}
        </div>

        {/* Right Topic Detail Workspace */}
        <div id="lesson" key={selectedTopic.id} className="min-w-0 scroll-mt-28 lg:col-span-7 rounded-[32px] border border-black/[0.09] bg-white p-7 sm:p-9 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="accent">Topic #{selectedTopic.order}</Badge>
                <span className="text-xs font-mono text-[#76716E] flex items-center gap-1">
                  <Clock size={12} />
                  Est. {selectedTopic.estimatedHours}
                </span>
              </div>
              <h2 className="text-2xl font-semibold text-[#222324]">
                {selectedTopic.title}
              </h2>
            </div>
            <a
              href={selectedTopic.officialDocUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-full bg-[#ecebe5] text-[#222324] hover:bg-[#222324] hover:text-[#f9f9f5] transition-colors"
            >
              <span>Official Kotlin Docs</span>
              <ExternalLink size={12} />
            </a>
          </div>

          <p className="text-sm text-[#626367] leading-relaxed">
            {selectedTopic.description}
          </p>

          {/* Key Concepts */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono  text-[#76716E]">
              Key concepts
            </h3>
            <div className="flex flex-wrap gap-2">
              {selectedTopic.keyConcepts.map((concept, i) => (
                <span
                  key={i}
                  className="text-xs font-mono px-3 py-1 rounded-full bg-[#ecebe5] text-[#222324]"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>

          {/* Code Block */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono  text-[#76716E]">
              Code example
            </h3>
            <CodeBlock
              code={selectedTopic.sampleCode}
              filename={`${selectedTopic.id}.kt`}
              language="kotlin"
            />
            <p className="text-xs text-[#626367] pt-1 leading-normal italic">
              {selectedTopic.codeExplanation}
            </p>
          </div>

          {/* Hands-on Exercise */}
          <div className="p-5 rounded-[24px] bg-[#f9f9f5]/70 border border-black/[0.06] space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#C2410C] font-semibold">
              <Terminal size={14} />
              <span>Hands-on Challenge</span>
            </div>
            <p className="text-xs sm:text-sm text-[#222324]">
              {selectedTopic.exercise.prompt}
            </p>
            <div className="pt-2">
              <a
                href="https://play.kotlinlang.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#4f5d90] hover:underline"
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
