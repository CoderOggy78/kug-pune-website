import { PageIntro } from '../components/PageIntro';
import { ChatPreview } from '../components/CommunityScenes';
import React from 'react';
import { COMMUNITY_INFO } from '../data/community';
import { Button } from '../components/common/Button';
import { MessageSquare, Linkedin, Instagram, ArrowRight } from 'lucide-react';

export const JoinPage: React.FC = () => {
  return (
    <div className="view-join max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-16 text-left">

      <PageIntro page="join" title="Join KUG Pune">Meet local developers, get help with Kotlin and hear about upcoming events. Membership is free.</PageIntro>

      <section className="join-feature">
      <ChatPreview/>
      <div className="p-8 sm:p-12 rounded-[32px] bg-[#1F1C1B] text-[#f9f9f5] space-y-6 relative overflow-hidden shadow-xl">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
            <span className="text-xs font-mono text-[#10B981]">Community chat</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#f9f9f5]">
            KUG Pune on WhatsApp
          </h2>
          <p className="text-sm sm:text-base text-[#D4CFC9] leading-relaxed max-w-xl">
            Ask a Kotlin question, share a project or find out when the next Pune meetup is happening.
          </p>
        </div>

        <div className="pt-2">
          <Button href={COMMUNITY_INFO.links.whatsapp} variant="primary" size="lg" className="!bg-[#f9f9f5] !text-[#222324] hover:!bg-white">
            <MessageSquare size={16} />
            <span>Join WhatsApp</span>
            <ArrowRight size={14} />
          </Button>
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-6 text-xs font-mono text-[#A8A29E]">
          <div>• Spam-free & moderated</div>
          <div>• Direct access to organizers</div>
          <div>• Open to all skill levels</div>
        </div>
      </div>

      </section>

      {/* Secondary Channels */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono  text-[#76716E]">
          Other channels
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={COMMUNITY_INFO.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.18] transition-[color,background-color,border-color,box-shadow,transform] space-y-3 group shadow-sm hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <Linkedin className="text-[#4f5d90]" size={22} />
              <ArrowRight size={16} className="text-[#76716E] group-hover:text-[#222324] transition-colors" />
            </div>
            <div className="font-semibold text-lg text-[#222324]">LinkedIn Company Page</div>
            <p className="text-xs sm:text-sm text-[#626367] leading-relaxed">
              Official event summaries, speaker announcements, recap photos, and professional networking.
            </p>
          </a>

          <a
            href={COMMUNITY_INFO.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.18] transition-[color,background-color,border-color,box-shadow,transform] space-y-3 group shadow-sm hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <Instagram className="text-[#C711E1]" size={22} />
              <ArrowRight size={16} className="text-[#76716E] group-hover:text-[#222324] transition-colors" />
            </div>
            <div className="font-semibold text-lg text-[#222324]">Instagram @kugpune</div>
            <p className="text-xs sm:text-sm text-[#626367] leading-relaxed">
              Stories, behind-the-scenes event photos, countdowns, and quick community updates.
            </p>
          </a>
        </div>
      </div>

      {/* 3 Steps for Newcomers */}
      <div className="join-steps p-8 sm:p-10 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-6">
        <h3 className="text-2xl font-semibold text-[#222324]">
          Your first steps
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#4f5d90] font-semibold">Step 01</div>
            <h4 className="text-base font-semibold text-[#222324]">Introduce Yourself</h4>
            <p className="text-xs text-[#626367] leading-relaxed">
              Drop a quick note in the WhatsApp community with your current projects and what you are learning.
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#4f5d90] font-semibold">Step 02</div>
            <h4 className="text-base font-semibold text-[#222324]">Explore the Curated Hub</h4>
            <p className="text-xs text-[#626367] leading-relaxed">
              Check out our Learn Kotlin syllabus and curated resources to align your learning path.
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#4f5d90] font-semibold">Step 03</div>
            <h4 className="text-base font-semibold text-[#222324]">Join Meetups & Partner Initiatives</h4>
            <p className="text-xs text-[#626367] leading-relaxed">
              Stay updated in the WhatsApp community for upcoming sprints, meetups, and community partner initiatives like Winter of Code 6.0.
            </p>
          </div>
        </div>
      </div>

      {/* Community Standards */}
      <div className="space-y-3 text-xs text-[#76716E] leading-relaxed border-t border-black/[0.08] pt-8">
        <div className="font-mono text-[#222324] text-xs  font-semibold">
          Community Standards & Etiquette
        </div>
        <p>
          KUG Pune is committed to providing a welcoming, respectful environment for all engineers. We do not tolerate spam, self-promotion of unrelated commercial services, or hostile conduct.
        </p>
      </div>

    </div>
  );
};
