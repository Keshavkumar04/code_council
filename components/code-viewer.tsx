"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface CodeViewerProps {
  code: string;
  modelName: string;
}

export default function CodeViewer({ code, modelName }: CodeViewerProps) {
  const [isCopied, setIsCopied] = useState(false);

  const cleanCode = code
    .replace(/^```(\w+)?\n/, "")
    .replace(/```$/, "")
    .trim();

  const handleCopy = async () => {
    await navigator.clipboard.writeText(cleanCode);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <Card className="relative overflow-hidden border-gray-800 bg-[#0d1117] shadow-2xl ring-1 ring-white/10 max-w-4xl mx-auto">
      <div className="flex items-center justify-between bg-gray-900/50 border-b border-white/5 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
          </div>
          <span className="text-xs font-mono text-zinc-400 flex items-center gap-2 border-l border-white/10 pl-4">
            <Terminal className="w-3 h-3" />
            {modelName} Solution
          </span>
        </div>

        <Button
          onClick={handleCopy}
          variant="ghost"
          size="sm"
          className="h-8 text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          {isCopied ? (
            <>
              <Check className="w-4 h-4 mr-2 text-green-400" />
              <span className="text-green-400 text-xs">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              <span className="text-xs">Copy Code</span>
            </>
          )}
        </Button>
      </div>

      <div className="overflow-hidden">
        <SyntaxHighlighter
          language="python"
          style={atomDark}
          customStyle={{
            background: "transparent",
            padding: "1.5rem",
            fontSize: "0.9rem",
            lineHeight: "1.6",
            margin: 0,
          }}
          wrapLongLines={true}
        >
          {cleanCode}
        </SyntaxHighlighter>
      </div>
    </Card>
  );
}
