import { PageIntro, Cover } from '../components/PageIntro';
import { PuneStory } from '../components/CommunityScenes';
import React from 'react';
import { Button } from '../components/common/Button';
import { COMMUNITY_INFO } from '../data/community';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="view-about max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-16 text-left">

      <PageIntro page="about" title="Pune’s Kotlin community">Meet the developers who run Kotlin User Group Pune and find your place in the community.</PageIntro>

      <PuneStory/>

      {/* Backed By */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#222324]">
            Our supporters
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMUNITY_INFO.backedBy.map((backer) => (
            <a
              key={backer.id}
              href={backer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.16] transition-[color,background-color,border-color,box-shadow,transform] shadow-sm space-y-5 block"
            >
              <div className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ecebe5] text-[#222324] inline-block">
                {backer.badge}
              </div>
              <div className="h-16 flex items-center gap-3.5">
                <div
                  className={`flex items-center justify-center ${
                    backer.id !== 'oscode' && backer.id !== 'hackerrank-svyasa'
                      ? 'backer-logo-light-pill'
                      : ''
                  }`}
                >
                  <img
                    src={backer.logo}
                    alt={backer.name}
                    className={`w-auto object-contain ${
                      backer.id === 'oscode' || backer.id === 'hackerrank-svyasa'
                        ? 'h-14 w-14 rounded-2xl object-cover shadow-sm bg-[#121216]'
                        : backer.id === 'swift-iitj'
                        ? 'h-10 w-10 object-contain'
                        : backer.id === 'api-community-pune'
                        ? 'max-h-12'
                        : backer.id === 'google-for-education'
                        ? 'max-h-8'
                        : 'max-h-9'
                    }`}
                  />
                </div>
                {backer.id === 'oscode' && (
                  <span className="text-2xl font-semibold tracking-tight text-[#222324]">
                    OSCode
                  </span>
                )}
                {backer.id === 'swift-iitj' && (
                  <div className="leading-tight">
                    <div className="text-lg font-semibold tracking-tight text-[#222324]">
                      Swift Developer Group
                    </div>
                    <div className="text-xs font-mono text-[#626367]">
                      IIT Jodhpur
                    </div>
                  </div>
                )}
                {backer.id === 'hackerrank-svyasa' && (
                  <div className="leading-tight">
                    <div className="text-lg font-semibold tracking-tight text-[#222324]">
                      HackerRank Crew
                    </div>
                    <div className="text-xs font-mono text-[#626367]">
                      S-Vyasa School of Technology
                    </div>
                  </div>
                )}
              </div>
              <p className="text-sm text-[#626367] leading-relaxed">{backer.description}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#222324]">Community values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMUNITY_INFO.values.map((val, idx) => (
            <div key={idx} className="p-7 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-2">
              <Cover variant={idx} />
              <h3 className="text-base font-semibold text-[#222324]">{val.title}</h3>
              <p className="text-sm text-[#626367] leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Who can join? */}
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#222324]">Who can join?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 rounded-[24px] border border-black/[0.08] bg-white shadow-sm space-y-2">
            <div className="text-xs font-mono text-[#4f5d90]">01. Students</div>
            <h4 className="text-sm font-semibold text-[#222324]">College Learners</h4>
            <p className="text-xs text-[#626367]">Students eager to learn modern development beyond standard classroom syllabi.</p>
          </div>
          <div className="p-6 rounded-[24px] border border-black/[0.08] bg-white shadow-sm space-y-2">
            <div className="text-xs font-mono text-[#4f5d90]">02. Mobile</div>
            <h4 className="text-sm font-semibold text-[#222324]">Android Engineers</h4>
            <p className="text-xs text-[#626367]">Practitioners building modern apps with Jetpack Compose, reactive Coroutines, and clean architecture.</p>
          </div>
          <div className="p-6 rounded-[24px] border border-black/[0.08] bg-white shadow-sm space-y-2">
            <div className="text-xs font-mono text-[#4f5d90]">03. Backend</div>
            <h4 className="text-sm font-semibold text-[#222324]">Server & Cloud</h4>
            <p className="text-xs text-[#626367]">Engineers leveraging Ktor, Spring Boot, and GraalVM native image runtimes for high-concurrency APIs.</p>
          </div>
          <div className="p-6 rounded-[24px] border border-black/[0.08] bg-white shadow-sm space-y-2">
            <div className="text-xs font-mono text-[#4f5d90]">04. Algorithms</div>
            <h4 className="text-sm font-semibold text-[#222324]">Competitive Coders</h4>
            <p className="text-xs text-[#626367]">Problem-solvers preparing for ICPC, Codeforces, and algorithmic coding sprints with Kotlin.</p>
          </div>
        </div>
      </div>

      <section id="kotlin-ambassadors" aria-labelledby="kotlin-ambassadors-heading"
        className="scroll-mt-24 rounded-[28px] border border-[#dcd0ef] bg-[#f5eefc] p-6 sm:p-9 text-[#302345]">
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div className="min-w-0 space-y-4">
            <h2 id="kotlin-ambassadors-heading" className="text-2xl sm:text-3xl font-semibold">
              Kotlin Ambassadors Program
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              The Kotlin team recognises experienced contributors who help the ecosystem grow through teaching,
              speaking, open source, mentorship, and organising developer communities.
            </p>
            <Button href="https://kotlinlang.org/community/ambassadors/" variant="accent">
              Explore the official program <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </div>
          <div className="rounded-[20px] bg-white p-5 sm:p-6 space-y-4 text-sm leading-relaxed">
            <div className="space-y-1">
              <h3 className="text-base font-semibold">How selection works</h3>
              <p>
                The program is invitation-only. The Kotlin team identifies candidates, and current ambassadors
                can nominate contributors they know.
              </p>
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-semibold">What ambassadors receive</h3>
              <p>
                Ambassadors can connect with the Kotlin team and peers worldwide, get support for community
                activities, and receive a personal JetBrains subscription and a KotlinConf ticket.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to contribute & Join */}
      <div className="p-8 sm:p-10 rounded-[32px] bg-[#1F1C1B] text-[#f9f9f5] space-y-5 shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#f9f9f5]">How to contribute</h2>
        <div className="space-y-3 text-sm text-[#D4CFC9] leading-relaxed">
          <p>
            KUG Pune thrives on community involvement. You can contribute in multiple ways:
          </p>
          <ul className="list-disc list-inside space-y-2 pl-2">
            <li><strong className="text-white">Give a Technical Talk:</strong> Share a production lesson, a bug you conquered, or a compiler feature you love.</li>
            <li><strong className="text-white">Host a Hands-on Session:</strong> Conduct live coding workshops for Android Compose, KMP, or Coroutines.</li>
            <li><strong className="text-white">Provide Venue Support:</strong> If your company or college has an auditorium or lab, host our next meetup.</li>
            <li><strong className="text-white">Mentor Beginners:</strong> Help newcomers write their first functions and set up their development tools.</li>
          </ul>
        </div>
        <div className="pt-4 flex flex-wrap gap-3">
          <Button href={COMMUNITY_INFO.links.whatsapp} variant="primary" className="!bg-[#f9f9f5] !text-[#222324] hover:!bg-white">
            <span>Join Our WhatsApp Community</span>
            <ArrowRight size={14} />
          </Button>
          <Button to="/team" variant="secondary" className="!bg-white/[0.08] !text-white !border-white/[0.14] hover:!bg-white/[0.14]">
            <span>Contact Organizers</span>
          </Button>
        </div>
      </div>

    </div>
  );
};
