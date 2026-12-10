import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare, Linkedin, Instagram, Github, ArrowRight } from 'lucide-react';
import { COMMUNITY_INFO } from '../../data/community';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-black/[0.08] bg-[#EBE6E0] text-[#252122] pt-20 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Giant Editorial Call to Action Banner (Jamie Windell Style) */}
        <div className="rounded-[32px] bg-[#252122] text-[#F4F0EC] p-8 sm:p-14 mb-16 shadow-lg relative overflow-hidden">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs uppercase font-mono tracking-widest text-[#91CEEF] bg-white/[0.08] px-3.5 py-1.5 rounded-full inline-block">
              GET INVOLVED
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
              Let's build something exceptional together.
            </h2>
            <p className="text-sm sm:text-base text-[#D4CFC9] leading-relaxed max-w-xl">
              Connect directly with Pune's Kotlin developers, Android architects, and student builders. Attend the next meetup, contribute to open source, or partner on a hackathon.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={COMMUNITY_INFO.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F4F0EC] text-[#252122] hover:bg-white font-medium text-sm transition-all hover:scale-[1.02] shadow-sm"
              >
                <MessageSquare size={16} />
                <span>Join Official WhatsApp Group</span>
                <ArrowRight size={14} />
              </a>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] text-[#F4F0EC] hover:bg-white/[0.14] border border-white/[0.12] font-medium text-sm transition-all"
              >
                <span>Meet the Organizing Team</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand & Organizers */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <Link to="/" className="flex items-center gap-2.5">
              <img
                src="/assets/logo-original.jpg"
                alt="Kotlin Pune User Group"
                className="w-8 h-8 rounded-full object-contain"
              />
              <span className="font-semibold text-lg text-[#252122]">
                Kotlin User Group Pune
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-[#5A5553] leading-relaxed max-w-sm">
              An independent, developer-first community in Pune dedicated to Kotlin, Android architecture, coroutines, KMP, and software craftsmanship.
            </p>
            <div className="pt-1 text-xs text-[#5A5553] space-y-1">
              <div><strong>Community Organizer & Lead:</strong> Vishwanath Barve</div>
              <div><strong>Co-Organizers:</strong> Sahil Jadhav & Shravan Shidruk</div>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <a
                href={COMMUNITY_INFO.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white border border-black/[0.08] text-[#252122] hover:bg-[#252122] hover:text-[#F4F0EC] transition-all shadow-sm"
                aria-label="Join WhatsApp"
              >
                <MessageSquare size={15} />
              </a>
              <a
                href={COMMUNITY_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white border border-black/[0.08] text-[#252122] hover:bg-[#252122] hover:text-[#F4F0EC] transition-all shadow-sm"
                aria-label="LinkedIn Page"
              >
                <Linkedin size={15} />
              </a>
              <a
                href={COMMUNITY_INFO.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white border border-black/[0.08] text-[#252122] hover:bg-[#252122] hover:text-[#F4F0EC] transition-all shadow-sm"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
              <a
                href={COMMUNITY_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white border border-black/[0.08] text-[#252122] hover:bg-[#252122] hover:text-[#F4F0EC] transition-all shadow-sm"
                aria-label="GitHub"
              >
                <Github size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs uppercase font-mono tracking-wider text-[#76716E]">Navigation</h4>
            <ul className="space-y-2 text-sm text-[#5A5553]">
              <li><Link to="/" className="hover:text-[#252122] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#252122] transition-colors">About KUG Pune</Link></li>
              <li><Link to="/events" className="hover:text-[#252122] transition-colors">Events & Hackathons</Link></li>
              <li><Link to="/team" className="hover:text-[#252122] transition-colors">Organizers & Team</Link></li>
              <li><Link to="/join" className="hover:text-[#252122] transition-colors">Join Community</Link></li>
            </ul>
          </div>

          {/* Learn & Resources */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs uppercase font-mono tracking-wider text-[#76716E]">Learning Hub</h4>
            <ul className="space-y-2 text-sm text-[#5A5553]">
              <li><Link to="/learn" className="hover:text-[#252122] transition-colors">Kotlin Fundamentals</Link></li>
              <li><Link to="/learn" className="hover:text-[#252122] transition-colors">Coroutines & Flow</Link></li>
              <li><Link to="/learn" className="hover:text-[#252122] transition-colors">Jetpack Compose</Link></li>
              <li><Link to="/learn" className="hover:text-[#252122] transition-colors">Kotlin Multiplatform</Link></li>
              <li><Link to="/resources" className="hover:text-[#252122] transition-colors">Resources Library</Link></li>
            </ul>
          </div>

          {/* Recent Event Card */}
          <div className="space-y-3 text-left">
            <h4 className="text-xs uppercase font-mono tracking-wider text-[#76716E]">Recent Event</h4>
            <div className="p-4 rounded-2xl bg-white border border-black/[0.08] shadow-sm space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#252122]">PromptWars Sprint</span>
                <span className="text-[10px] font-mono text-[#76716E] bg-[#ECE7E1] px-2 py-0.5 rounded-full">Concluded</span>
              </div>
              <p className="text-[#5A5553] leading-normal">
                AI vibe coding & Kotlin prototyping hackathon with Hack2Skill.
              </p>
              <a
                href={COMMUNITY_INFO.links.hack2skillEvent}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#7F52FF] font-medium hover:underline pt-1"
              >
                <span>View on Hack2Skill</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Credits & Unslop Attribution */}
        <div className="border-t border-black/[0.08] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#76716E]">
          <div>
            © {new Date().getFullYear()} Kotlin Pune User Group (KUG Pune). Independent developer community.
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px]">
              Crafted with <a href="https://github.com/heydamir/unslop" target="_blank" rel="noopener noreferrer" className="hover:text-[#252122] underline decoration-black/20">unslop</a> & Jamie Windell editorial UI
            </span>
            <span>•</span>
            <span className="font-mono text-[11px]">Pune, Maharashtra</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
