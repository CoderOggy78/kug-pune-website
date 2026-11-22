import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ code, language = 'kotlin', filename }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#0E1017] overflow-hidden text-left font-mono">
      {filename && (
        <div className="flex items-center justify-between px-4 py-2 border-b border-white/[0.06] bg-[#141722] text-xs text-[#9CA3AF]">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#7F52FF]"></span>
            {filename}
          </span>
          <span className="text-[11px] text-[#6B7280] uppercase tracking-wider">{language}</span>
        </div>
      )}
      <div className="relative group">
        <pre className="p-4 text-xs sm:text-sm text-[#E5E7EB] leading-relaxed overflow-x-auto">
          <code>{code}</code>
        </pre>
        <button
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="absolute top-3 right-3 p-1.5 rounded-md bg-[#1B1F2D] border border-white/[0.08] text-[#9CA3AF] hover:text-white transition-colors opacity-70 group-hover:opacity-100"
        >
          {copied ? <Check size={14} className="text-[#4cc38a]" /> : <Copy size={14} />}
        </button>
      </div>
    </div>
  );
};
