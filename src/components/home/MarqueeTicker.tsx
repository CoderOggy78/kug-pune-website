import React from 'react';

export const MarqueeTicker: React.FC = () => {
  const items = [
    'KOTLIN 2.0 (K2) COMPILER',
    'JETPACK COMPOSE',
    'KOTLIN MULTIPLATFORM (KMP)',
    'PROMPTWARS HACKATHON',
    'COROUTINES & ASYNC FLOW',
    'COMPETITIVE PROGRAMMING',
    'PRE-REGIONALS DRILL',
    'ANDROID CLEAN ARCHITECTURE',
    'KTOR SERVER-SIDE',
    'COMMUNITY-FIRST PUNE',
  ];

  return (
    <div className="w-full overflow-hidden border-y border-black/[0.08] bg-[#EBE6E0] py-4 select-none my-12">
      <div className="animate-ticker flex items-center gap-8 whitespace-nowrap">
        {/* Render twice for continuous loop */}
        {[...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center gap-6 text-xs sm:text-sm font-semibold tracking-widest text-[#252122] uppercase">
            <span>{text}</span>
            <span className="text-[#7F52FF] text-base">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
