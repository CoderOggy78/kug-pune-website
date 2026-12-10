import React from 'react';
import { COMMUNITY_INFO } from '../data/community';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { MessageSquare, Linkedin, Instagram, ArrowRight } from 'lucide-react';

export const JoinPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 space-y-16 text-left">
      
      {/* Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <Badge variant="accent">COMMUNITY ACCESS</Badge>
        <h1 className="text-4xl sm:text-6xl font-bold text-[#252122] tracking-tight">
          Join Kotlin User Group Pune.
        </h1>
        <p className="text-base text-[#5A5553] leading-relaxed">
          Free, open, and driven entirely by developers. Connect with local engineers, attend technical workshops, and collaborate on real code.
        </p>
      </div>

      {/* Primary WhatsApp Card (Jamie Windell Style) */}
      <div className="p-8 sm:p-12 rounded-[32px] bg-[#1F1C1B] text-[#F4F0EC] space-y-6 relative overflow-hidden shadow-xl">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="text-xs font-mono text-[#10B981] uppercase tracking-wider">Primary Channel</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#F4F0EC]">
            Official WhatsApp Community
          </h2>
          <p className="text-sm sm:text-base text-[#D4CFC9] leading-relaxed max-w-xl">
            Our active daily forum for event announcements, Kotlin help, architecture discussions, and meeting notifications across Pune.
          </p>
        </div>

        <div className="pt-2">
          <Button href={COMMUNITY_INFO.links.whatsapp} variant="primary" size="lg" className="!bg-[#F4F0EC] !text-[#252122] hover:!bg-white">
            <MessageSquare size={16} />
            <span>Join WhatsApp Community</span>
            <ArrowRight size={14} />
          </Button>
        </div>

        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-6 text-xs font-mono text-[#A8A29E]">
          <div>• Spam-free & moderated</div>
          <div>• Direct access to organizers</div>
          <div>• Open to all skill levels</div>
        </div>
      </div>

      {/* Secondary Channels */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono uppercase tracking-wider text-[#76716E]">
          Other Official Channels
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <a
            href={COMMUNITY_INFO.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.18] transition-all space-y-3 group shadow-sm hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <Linkedin className="text-[#7F52FF]" size={22} />
              <ArrowRight size={16} className="text-[#76716E] group-hover:text-[#252122] transition-colors" />
            </div>
            <div className="font-bold text-lg text-[#252122]">LinkedIn Company Page</div>
            <p className="text-xs sm:text-sm text-[#5A5553] leading-relaxed">
              Official event summaries, speaker announcements, recap photos, and professional networking.
            </p>
          </a>

          <a
            href={COMMUNITY_INFO.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-8 rounded-[28px] border border-black/[0.08] bg-white hover:border-black/[0.18] transition-all space-y-3 group shadow-sm hover:-translate-y-1"
          >
            <div className="flex items-center justify-between">
              <Instagram className="text-[#C711E1]" size={22} />
              <ArrowRight size={16} className="text-[#76716E] group-hover:text-[#252122] transition-colors" />
            </div>
            <div className="font-bold text-lg text-[#252122]">Instagram @kotlinpune</div>
            <p className="text-xs sm:text-sm text-[#5A5553] leading-relaxed">
              Stories, behind-the-scenes event photos, countdowns, and quick community updates.
            </p>
          </a>
        </div>
      </div>

      {/* 3 Steps for Newcomers */}
      <div className="p-8 sm:p-10 rounded-[28px] border border-black/[0.08] bg-white shadow-sm space-y-6">
        <h3 className="text-2xl font-semibold text-[#252122]">
          What to Do Once You Join
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#7F52FF] font-semibold">STEP 01</div>
            <h4 className="text-base font-bold text-[#252122]">Introduce Yourself</h4>
            <p className="text-xs text-[#5A5553] leading-relaxed">
              Drop a quick note in the WhatsApp community with your current projects and what you are learning.
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#7F52FF] font-semibold">STEP 02</div>
            <h4 className="text-base font-bold text-[#252122]">Explore the Curated Hub</h4>
            <p className="text-xs text-[#5A5553] leading-relaxed">
              Check out our Learn Kotlin syllabus and curated resources to align your learning path.
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#7F52FF] font-semibold">STEP 03</div>
            <h4 className="text-base font-bold text-[#252122]">Join Meetups & Partner Initiatives</h4>
            <p className="text-xs text-[#5A5553] leading-relaxed">
              Stay updated in the WhatsApp community for upcoming sprints, meetups, and community partner initiatives like Winter of Code 6.0.
            </p>
          </div>
        </div>
      </div>

      {/* Community Standards */}
      <div className="space-y-3 text-xs text-[#76716E] leading-relaxed border-t border-black/[0.08] pt-8">
        <div className="font-mono text-[#252122] text-xs uppercase tracking-wider font-semibold">
          Community Standards & Etiquette
        </div>
        <p>
          KUG Pune is committed to providing a welcoming, respectful environment for all engineers. We do not tolerate spam, self-promotion of unrelated commercial services, or hostile conduct.
        </p>
      </div>

    </div>
  );
};
