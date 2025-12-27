"use client";

import { useActionState, useEffect } from "react";
import { submitQuestion } from "@/actions/submit-question";
import { toast } from "sonner";
import { Loader2, Cpu, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

const initialState = {
  success: false,
  message: "",
};

export default function QuestionForm() {
  const [state, action, isPending] = useActionState(
    submitQuestion,
    initialState
  );

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast.success("Council Assembled", {
          description: state.message,
          duration: 4000,
        });
      } else {
        toast.error("Request Denied", {
          description: state.message,
          className: "bg-destructive/10 border-destructive/20 text-destructive",
          duration: 8000,
        });
      }
    }
  }, [state]);

  return (
    <div className="w-full mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 relative z-10">
      <form action={action} className="relative group">
        <div className="absolute -inset-1 bg-linear-to-b from-blue-900/20 to-purple-900/20 rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition duration-1000 will-change-transform" />

        <Card className="relative border-white/5 bg-[#0a0a0a]/80 backdrop-blur-xl shadow-2xl ring-1 ring-white/5">
          <CardContent className="p-0">
            <Textarea
              name="question"
              placeholder="Describe your architectural problem, algorithm, or bug..."
              className="min-h-[140px] w-full text-gray-100 resize-none border-0 bg-transparent px-4 py-2 text-xl md:text-2xl font-light focus-visible:ring-0 placeholder:text-zinc-700 selection:bg-purple-500/30"
              required
              disabled={isPending}
            />
          </CardContent>

          <CardFooter className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 bg-black/40 p-4 gap-4">
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 shadow-inner">
              <Cpu className="h-4 w-4 text-purple-400 animate-pulse" />
              <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">
                Orchestrating 3 Autonomous Agents
              </span>
            </div>

            <Button
              type="submit"
              disabled={isPending}
              size="lg"
              className="
                w-full md:w-auto 
                bg-linear-to-b from-zinc-700 to-zinc-900 
                hover:from-zinc-600 hover:to-zinc-800 
                text-zinc-100 
                font-bold px-8 
                border border-white/5 
                shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)] 
                transition-all hover:scale-[1.02] active:scale-[0.98]
              "
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin text-zinc-400" />
                  <span className="text-zinc-400">Convening...</span>
                </>
              ) : (
                <>
                  <WandSparkles className="mr-2 h-5 w-5 text-yellow-500/80 fill-yellow-500/20" />
                  <span className="bg-linear-to-b from-white to-zinc-400 bg-clip-text text-transparent">
                    Begin Analysis
                  </span>
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}
