import QuestionForm from "@/components/question-form";

import { Space_Grotesk } from "next/font/google";

const font = Space_Grotesk({
  weight: "400",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#050505] selection:bg-purple-500/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_-30%,#1e1e24,transparent)] pointer-events-none" />
      <div className="w-full max-w-6xl text-center space-y-12 relative z-10">
        <div className="space-y-8 animate-in fade-in zoom-in-95 duration-1000">
          <h1
            className={`${font.className} text-4xl md:text-5xl leading-tight`}
          >
            <span className="bg-clip-text text-transparent bg-linear-to-b from-zinc-100 via-zinc-400 to-zinc-600 drop-shadow-2xl">
              THE CODE COUNCIL
            </span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-500 max-w-4xl mx-auto leading-relaxed font-light tracking-wide">
            Stop guessing. We orchestrate{" "}
            <span className="text-zinc-300 font-medium border-b border-zinc-700/50 pb-0.5">
              GPT-5.2
            </span>
            ,{" "}
            <span className="text-zinc-300 font-medium border-b border-zinc-700/50 pb-0.5">
              Claude Opus-4.5
            </span>
            , and{" "}
            <span className="text-zinc-300 font-medium border-b border-zinc-700/50 pb-0.5">
              Gemini-3 Pro
            </span>{" "}
            in a parallel consensus protocol.
          </p>
        </div>
        <QuestionForm />
      </div>
    </main>
  );
}
