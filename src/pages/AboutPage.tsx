import React from 'react';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { COMMUNITY_INFO } from '../data/community';
import { ArrowRight, Star } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-16 text-left">
      
      {/* Header */}
      <div className="space-y-4">
        <Badge variant="accent">ABOUT THE COMMUNITY</Badge>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#252122] tracking-tight">
          An engineering home for Kotlin builders in Pune.
        </h1>
        <p className="text-base sm:text-lg text-[#5A5553] max-w-2xl leading-relaxed">
          Understanding our origins, community leadership, technical scope, and how every developer in Pune can take part.
        </p>
      </div>

      {/* Leadership Callout */}
      <div className="p-8 rounded-[28px] border border-black/[0.1] bg-white shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs uppercase font-mono tracking-wider text-[#7F52FF]">
          <Star size={14} />
          <span>Community Leadership</span>
        </div>
        <p className="text-sm sm:text-base text-[#252122] font-medium leading-relaxed">
          Kotlin Pune User Group is led by Community Organizer & Lead <strong>Vishwanath Barve</strong>, Co-Organizers <strong>Sahil Jadhav</strong> and <strong>Shravan Shidruk</strong>, and Acting Lead <strong>Madhura Katre</strong>, supported by our department leads, core team, and assistive core team.
        </p>
      </div>

      {/* What is a KUG? */}
      <div className="p-8 sm:p-10 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-4">
        <h2 className="text-2xl font-semibold text-[#252122]">What is a Kotlin User Group?</h2>
        <p className="text-sm sm:text-base text-[#5A5553] leading-relaxed">
          A Kotlin User Group (KUG) is an independent, developer-organized grassroots community united around the Kotlin programming language and its ecosystem. Around the globe, KUGs act as technical epicenters where practitioners gather to dissect new language releases (like Kotlin 2.0 and the K2 compiler), share real-world architecture case studies, and mentor the next generation of engineers.
        </p>
        <p className="text-sm sm:text-base text-[#5A5553] leading-relaxed">
          KUGs operate autonomously and transparently. We are run by community practitioners who write Kotlin daily—not corporate marketers.
        </p>
      </div>

      {/* Backed By */}
      <div className="space-y-6">
        <div className="space-y-2">
          <Badge variant="neutral">BACKED BY</Badge>
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#252122]">
            Backed by Ecosystem Leaders & Communities
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMUNITY_INFO.backedBy.map((backer) => (
            <a
              key={backer.id}
              href={backer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.16] transition-all shadow-sm space-y-5 block"
            >
              <div className="text-xs font-semibold px-3 py-1 rounded-full bg-[#ECE7E1] text-[#252122] inline-block">
                {backer.badge}
              </div>
              <div className="h-16 flex items-center gap-3.5">
                <div
                  className={`flex items-center justify-center ${
                    backer.id !== 'oscode' && backer.id !== 'hackerrank-svyasa'
                      ? 'dark:bg-[#F4F0EC] dark:px-3.5 dark:py-2 dark:rounded-xl'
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
                {backer.id === 'hackerrank-svyasa' && (
                  <div className="leading-tight">
                    <div className="text-lg font-bold tracking-tight text-[#252122]">
                      HackerRank Crew
                    </div>
                    <div className="text-xs font-mono text-[#5A5553]">
                      S-Vyasa School of Technology
                    </div>
                  </div>
                )}
              </div>
              <p className="text-sm text-[#5A5553] leading-relaxed">{backer.description}</p>
            </a>
          ))}
        </div>
      </div>

      {/* What is Kotlin Pune? */}
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#252122]">What is Kotlin Pune (KUG Pune)?</h2>
        <div className="space-y-4 text-sm sm:text-base text-[#5A5553] leading-relaxed">
          <p>
            Pune has long been recognized as one of India's premier software engineering and university capitals. With thousands of software engineers in IT parks like Hinjawadi, Magarpatta, and Kharadi, alongside energetic student bodies across premier institutions like COEP, PICT, MIT, and Cummins, the region has an immense appetite for high-craft technologies.
          </p>
          <p>
            Kotlin User Group Pune was organized to provide this ecosystem with a focused, high-density platform. We bridge the gap between academic theory, competitive problem solving, and modern industrial systems engineering across mobile, backend, and multiplatform domains.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#252122]">Community Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMMUNITY_INFO.values.map((val, idx) => (
            <div key={idx} className="p-7 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-2">
              <h3 className="text-base font-bold text-[#252122]">{val.title}</h3>
              <p className="text-sm text-[#5A5553] leading-relaxed">{val.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Who Can Participate? */}
      <div className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#252122]">Who Can Participate?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-6 rounded-[24px] border border-black/[0.08] bg-white shadow-sm space-y-2">
            <div className="text-xs font-mono text-[#7F52FF]">01. STUDENTS</div>
            <h4 className="text-sm font-bold text-[#252122]">College Learners</h4>
            <p className="text-xs text-[#5A5553]">Students eager to learn modern development beyond standard classroom syllabi.</p>
          </div>
          <div className="p-6 rounded-[24px] border border-black/[0.08] bg-white shadow-sm space-y-2">
            <div className="text-xs font-mono text-[#7F52FF]">02. MOBILE</div>
            <h4 className="text-sm font-bold text-[#252122]">Android Engineers</h4>
            <p className="text-xs text-[#5A5553]">Practitioners building modern apps with Jetpack Compose, reactive Coroutines, and clean architecture.</p>
          </div>
          <div className="p-6 rounded-[24px] border border-black/[0.08] bg-white shadow-sm space-y-2">
            <div className="text-xs font-mono text-[#7F52FF]">03. BACKEND</div>
            <h4 className="text-sm font-bold text-[#252122]">Server & Cloud</h4>
            <p className="text-xs text-[#5A5553]">Engineers leveraging Ktor, Spring Boot, and GraalVM native image runtimes for high-concurrency APIs.</p>
          </div>
          <div className="p-6 rounded-[24px] border border-black/[0.08] bg-white shadow-sm space-y-2">
            <div className="text-xs font-mono text-[#7F52FF]">04. ALGORITHMS</div>
            <h4 className="text-sm font-bold text-[#252122]">Competitive Coders</h4>
            <p className="text-xs text-[#5A5553]">Problem-solvers preparing for ICPC, Codeforces, and algorithmic coding sprints with Kotlin.</p>
          </div>
        </div>
      </div>

      {/* How to Contribute & Join */}
      <div className="p-8 sm:p-10 rounded-[32px] bg-[#1F1C1B] text-[#F4F0EC] space-y-5 shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#F4F0EC]">How to Contribute</h2>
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
          <Button href={COMMUNITY_INFO.links.whatsapp} variant="primary" className="!bg-[#F4F0EC] !text-[#252122] hover:!bg-white">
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
