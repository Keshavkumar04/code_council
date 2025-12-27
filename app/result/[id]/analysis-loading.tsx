"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Cpu,
  Bot,
  Sparkles,
  Gavel,
  Loader2,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";

const POLL_INTERVAL = 5000;

export default function AnalysisLoading() {
  const router = useRouter();
  const [loadingText, setLoadingText] = useState("Initializing agents...");
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      router.refresh();
    }, POLL_INTERVAL);

    const textTimer = setInterval(() => {
      setLoadingText((prev) => {
        if (prev.includes("Initializing"))
          return "Awaiting individual outputs...";
        if (prev.includes("Awaiting")) return "Synthesizing consensus...";
        return "Finalizing verdict...";
      });
    }, 3500);

    const pulseTimer = setInterval(() => {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 800);
    }, 2000);

    return () => {
      clearInterval(interval);
      clearInterval(textTimer);
      clearInterval(pulseTimer);
    };
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#050505] p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl space-y-12 animate-in fade-in duration-700">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-linear-to-b from-white to-zinc-500">
            Council in Session
          </h2>
          <p className="text-zinc-500 font-mono text-sm flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-purple-500" />
            {loadingText}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <div className="grid grid-cols-3 gap-6 w-full px-4">
            <AgentNode name="GPT-5.2" icon={Cpu} color="blue" />
            <AgentNode name="Claude Opus-4.5" icon={Bot} color="purple" />
            <AgentNode name="Gemini-3 Pro" icon={Sparkles} color="orange" />
          </div>

          <div className="w-full h-20 relative flex justify-center my-2">
            <div
              className={`absolute top-0 left-[16.66%] w-0.5 h-[50%] transition-all duration-700 ease-in-out
                    ${
                      isPulsing
                        ? "bg-blue-400 shadow-[0_0_20px_#60a5fa]"
                        : "bg-blue-900/30"
                    }`}
            />
            <div
              className={`absolute top-0 right-[16.66%] w-0.5 h-[50%] transition-all duration-700 ease-in-out
                    ${
                      isPulsing
                        ? "bg-orange-400 shadow-[0_0_20px_#fb923c]"
                        : "bg-orange-900/30"
                    }`}
            />
            <div
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-full transition-all duration-700 ease-in-out z-10
                    ${
                      isPulsing
                        ? "bg-purple-400 shadow-[0_0_25px_#a855f7]"
                        : "bg-purple-900/30"
                    }`}
            />

            <div
              className={`absolute top-[50%] left-[16.66%] right-[16.66%] h-0.5 transition-all duration-700 ease-in-out
                    ${
                      isPulsing
                        ? "bg-purple-300 shadow-[0_0_20px_#d8b4fe]"
                        : "bg-purple-900/20"
                    }`}
            />
          </div>

          <div className="relative z-20">
            <JudgeNode />
          </div>
        </div>
      </div>
    </div>
  );
}

function AgentNode({
  name,
  icon: Icon,
  color,
}: {
  name: string;
  icon: LucideIcon;
  color: string;
}) {
  const styleMap: Record<
    string,
    { border: string; shadow: string; icon: string; glow: string }
  > = {
    blue: {
      border: "border-blue-500/30",
      shadow: "shadow-[0_0_30px_rgba(59,130,246,0.15)]",
      icon: "text-blue-400",
      glow: "after:bg-blue-500/20",
    },
    purple: {
      border: "border-purple-500/30",
      shadow: "shadow-[0_0_30px_rgba(168,85,247,0.15)]",
      icon: "text-purple-400",
      glow: "after:bg-purple-500/20",
    },
    orange: {
      border: "border-orange-500/30",
      shadow: "shadow-[0_0_30px_rgba(249,115,22,0.15)]",
      icon: "text-orange-400",
      glow: "after:bg-orange-500/20",
    },
  };
  const theme = styleMap[color];

  return (
    <Card
      className={`relative flex flex-col items-center gap-4 p-4 
        bg-black/60 backdrop-blur-xl ring-1 ring-white/5 overflow-hidden
        ${theme.border} ${theme.shadow}
        // Ambient inner glow effect
        after:absolute after:inset-0 after:blur-2xl after:-z-10 ${theme.glow}
        `}
    >
      <div className="relative">
        <Icon className={`w-8 h-8 ${theme.icon} relative z-10 animate-pulse`} />
      </div>
      <span className="text-xs md:text-sm font-bold text-zinc-200 uppercase tracking-wider">
        {name}
      </span>
    </Card>
  );
}

function JudgeNode() {
  return (
    <Card
      className="relative flex flex-col items-center gap-4 p-6 
        border-purple-500/30 bg-black/80 backdrop-blur-xl ring-1 ring-white/5 w-60
        shadow-[0_0_50px_rgba(147,51,234,0.2)]
        after:absolute after:inset-0 after:bg-linear-to-r after:from-purple-500/20 after:to-blue-500/20 after:blur-3xl after:-z-10
        "
    >
      <div className="relative bg-black/50 p-4 rounded-full border border-purple-500/30 ring-1 ring-white/10 shadow-[0_0_15px_rgba(147,51,234,0.3)]">
        <Gavel className="w-10 h-10 text-zinc-100 relative z-10" />
      </div>

      <div className="text-center space-y-1">
        <span className="text-base font-bold text-white uppercase tracking-wider block">
          The Judge
        </span>
        <span className="text-xs font-mono text-purple-400/60">
          Synthesizing Inputs
        </span>
      </div>
    </Card>
  );
}
