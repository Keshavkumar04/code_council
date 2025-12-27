"use client";

import CodeViewer from "@/components/code-viewer";

interface AnalysisResultProps {
  question: string;
  answers: any; // JSON object { gpt: "...", claude: "..." }
  verdict: any; // JSON object { winner: "gpt", explanation: "..." }
}

export default function AnalysisResult({
  answers,
  verdict,
}: AnalysisResultProps) {
  const modelNames: Record<string, string> = {
    gpt: "GPT-5.2",
    claude: "Claude Opus-4.5",
    gemini: "Gemini-3 Pro",
  };

  const winnerKey = verdict.winner as string;
  const winningCode = answers[winnerKey];
  const winnerName = modelNames[winnerKey];

  return (
    <div className="space-y-12 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="w-full max-w-4xl">
        <CodeViewer code={winningCode} modelName={winnerName} />
      </div>
    </div>
  );
}
