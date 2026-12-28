import React, { useState } from 'react';
import { Terminal, Check, Layers, Cpu, ShieldCheck, Smartphone } from 'lucide-react';

interface CodeSnippet {
  id: string;
  label: string;
  icon: React.ElementType;
  filename: string;
  code: string;
  output: string;
  tagline: string;
}

const SNIPPETS: CodeSnippet[] = [
  {
    id: 'coroutines',
    label: 'Coroutines',
    icon: Cpu,
    filename: 'AsyncPipeline.kt',
    tagline: 'Structured concurrency',
    code: `// Requires kotlinx-coroutines-core
import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun streamEvents(): Flow<String> = flow {
    emit("KUG Pune Sprint")
    delay(150)
    emit("PromptWars Hackathon")
}

fun main() = runBlocking {
    streamEvents().collect { println("→ $it") }
}`,
    output: `→ KUG Pune Sprint
→ PromptWars Hackathon`,
  },
  {
    id: 'kmp',
    label: 'KMP Shared',
    icon: Layers,
    filename: 'SharedRepository.kt',
    tagline: 'Multiplatform native logic',
    code: `// commonMain/kotlin/SharedRepository.kt
interface PlatformEngine {
    val platformName: String
}

class CommunityFeed(private val engine: PlatformEngine) {
    fun renderStatus(): String =
        "Running on \${engine.platformName}"
}`,
    output: `Shared Kotlin code
Implement PlatformEngine in each platform source set.`,
  },
  {
    id: 'compose',
    label: 'Jetpack Compose',
    icon: Smartphone,
    filename: 'MeetupBanner.kt',
    tagline: 'Declarative Android UI',
    code: `// Requires Jetpack Compose Material 3
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

@Composable
fun CommunityBadge(name: String, role: String) {
    Surface(
        color = MaterialTheme.colorScheme.surface,
        shape = RoundedCornerShape(16.dp)
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Text(name, style = MaterialTheme.typography.titleMedium)
            Text(role, color = Color(0xFF7F52FF))
        }
    }
}`,
    output: `Compose UI component
Render CommunityBadge inside a Compose screen.`,
  },
  {
    id: 'null-safety',
    label: 'Null Safety',
    icon: ShieldCheck,
    filename: 'MemberValidation.kt',
    tagline: 'Compile-time type safety',
    code: `data class Member(val handle: String, val college: String?)

fun formatProfile(member: Member?): String {
    val handle = member?.handle ?: return "Anonymous Builder"
    val campus = member.college ?: "Independent Developer"
    return "@$handle ($campus)"
}`,
    output: `formatProfile(null) → Anonymous Builder`,
  },
];

export const HeroWorkbench: React.FC = () => {
  const [activeTab, setActiveTab] = useState(SNIPPETS[0]);

  return (
    <div className="w-full rounded-[28px] border border-black/[0.1] bg-[#1F1C1B] text-[#F4F0EC] shadow-[0_12px_40px_rgba(0,0,0,0.12)] overflow-hidden text-left flex flex-col">
      
      {/* Window Titlebar */}
      <div className="flex-shrink-0 flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08] bg-[#282422]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]/90"></div>
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]/90"></div>
          <div className="w-3 h-3 rounded-full bg-[#27C93F]/90"></div>
          <span className="ml-2 text-xs font-mono text-[#D4CFC9] flex items-center gap-1.5 select-none">
            <Terminal size={12} className="text-[#91CEEF]" />
            kug-pune-workbench
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#91CEEF] bg-white/[0.08] px-2.5 py-1 rounded-full select-none">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
          <span>Kotlin 2.0 (K2)</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2.5 border-b border-white/[0.06] bg-[#221F1E] overflow-x-auto no-scrollbar">
        {SNIPPETS.map((snippet) => {
          const Icon = snippet.icon;
          const isActive = activeTab.id === snippet.id;
          return (
            <button
              key={snippet.id}
              onClick={() => setActiveTab(snippet)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap select-none ${
                isActive
                  ? 'bg-white/[0.15] text-white shadow-sm'
                  : 'text-[#A8A29E] hover:text-white hover:bg-white/[0.05]'
              }`}
            >
              <Icon size={12} className={isActive ? 'text-[#91CEEF]' : 'text-[#78716C]'} />
              <span>{snippet.label}</span>
            </button>
          );
        })}
      </div>

      {/* Code Editor Body */}
      <div className="p-5 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs text-[#A8A29E] pb-2 font-mono select-none">
            <span>{activeTab.filename}</span>
            <span className="text-[11px] text-[#78716C]">{activeTab.tagline}</span>
          </div>
          <pre className="text-xs sm:text-[13px] text-[#F5F5F4] font-mono leading-relaxed p-4 rounded-2xl bg-[#141211] border border-white/[0.06] no-scrollbar overflow-x-auto">
            <code>{activeTab.code}</code>
          </pre>
        </div>

        {/* Output Console Box */}
        <div className="pt-2 border-t border-white/[0.06]">
          <div className="flex items-center justify-between pb-1.5 text-[11px] font-mono text-[#A8A29E] select-none">
            <span className="flex items-center gap-1">
              <Check size={11} className="text-[#10B981]" />
              Terminal Output
            </span>
            <span className="text-[10px] text-[#78716C]">Interactive Snapshot</span>
          </div>
          <pre className="text-xs font-mono text-[#10B981]/90 leading-tight bg-[#0F0E0D] p-3 rounded-xl border border-white/[0.04] no-scrollbar overflow-x-auto whitespace-pre-wrap">
            {activeTab.output}
          </pre>
        </div>
      </div>
    </div>
  );
};
