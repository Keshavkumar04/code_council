import { inngest } from "./client";
import { generateText, generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import prisma from "@/lib/prisma";

export const generateSolutions = inngest.createFunction(
  { id: "generate-solutions" },
  { event: "app/question.submitted" },
  async ({ event, step }) => {
    const { question, requestId } = event.data;

    // The Parallel
    const solutions = await step.run("generate-candidates", async () => {
      const prompt = `
        You are an elite Competitive Programmer.
        Task: Solve the following problem efficiently.
        
        User Request: "${question}"

        STRICT INSTRUCTIONS:
        1. **Analyze Constraints:** Look for input sizes (e.g., N <= 10^5).
           - If N <= 10^5, your solution MUST be O(n) or O(n log n). Do NOT provide O(n^2).
           - If N <= 20, O(2^n) is acceptable.
        2. **Language:** Detect the language. Default to Python if unspecified.
        3. **Format:** Provide ONLY the code inside a markdown block. 
        4. **Metadata:** Add a single comment at the very top of the code stating the Time & Space Complexity (e.g., # Time: O(n), Space: O(1)).
      `;
      // Run all 3 in parallel
      const results = await Promise.all([
        generateText({
          model: openai("gpt-5-nano"),
          // model: google("gemini-2.5-flash"),
          system:
            "You are a competitive programmer. Output optimized and correct code.",
          prompt: prompt,
        }),
        generateText({
          // model: anthropic("claude-sonnet-4-5-20250929"),
          model: openai("gpt-5-nano"),

          system:
            "You are a competitive programmer. Output optimized and correct code.",
          prompt: prompt,
        }),
        generateText({
          //   model: google("gemini-1.5-pro"),
          model: openai("gpt-5-nano"),

          system:
            "You are a competitive programmer. Output optimized and correct code.",
          prompt: prompt,
        }),
      ]);

      return {
        gpt: results[0].text,
        claude: results[1].text,
        gemini: results[2].text,
      };
    });

    // The Judge (Code Reviewer)
    const verdict = await step.run("judge-solutions", async () => {
      const { object } = await generateObject({
        // model: google("gemini-2.5-pro"),
        model: openai("gpt-5-nano"),

        // model: anthropic("Claude Sonnet 4.5"),
        schema: z.object({
          winner: z.enum(["gpt", "claude", "gemini"]),
          explanation: z.string(),
        }),
        prompt: `
          You are a Senior Principal Engineer and Algorithms Expert. Review these 3 solutions.
          
          Original Request: "${question}"

          1. GPT Solution:
          ${solutions.gpt}

          2. Claude Solution:
          ${solutions.claude}

          3. Gemini Solution:
          ${solutions.gemini}

          EVALUATION RUBRIC:
          1. **Constraint Satisfaction (CRITICAL):** - Did the user specify constraints (e.g., 10^5)? 
             - If yes, does the code satisfy the time limit? (e.g., Reject O(n^2) for N=10^5).
          2. **Correctness:** Does it solve the problem and handle edge cases?
          3. **Cleanliness:** Is the code idiomatic?

          DECISION LOGIC:
          - If a solution has better time complexity (e.g., O(n) vs O(n log n)) and is correct, it AUTOMATICALLY wins.
          - If all are equal in complexity, choose the cleanest code.
          - If a solution is O(n^2) but the constraints required O(n), DISQUALIFY it immediately.

          Output the winner and explain why (specifically mentioning Big O).
        `,
      });
      return object;
    });

    //saving to the database
    await step.run("save-to-db", async () => {
      await prisma.request.update({
        where: { id: requestId },
        data: {
          status: "COMPLETED",
          answers: solutions,
          verdict: verdict,
        },
      });
    });

    return { success: true };
  }
);
