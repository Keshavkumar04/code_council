"use server";

import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { google } from "@ai-sdk/google";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { inngest } from "@/inngest/client";

export async function submitQuestion(prevState: any, formData: FormData) {
  const question = formData.get("question") as string;

  const { object } = await generateObject({
    model: openai("gpt-5-nano"),

    // model: google("gemini-2.5-flash"),
    schema: z.object({
      isCodingQuestion: z.boolean(),
      roastMessage: z.string(),
    }),
    prompt: `Is this a coding question? "${question}". If no, write a funny roast. keep it short 1 or 2 lines`,
  });

  console.log("obj", object);

  if (!object.isCodingQuestion) {
    return { success: false, message: object.roastMessage };
  }

  const request = await prisma.request.create({
    data: {
      question,
      status: "PENDING",
    },
  });

  // if you got a coding question
  await inngest.send({
    name: "app/question.submitted",
    data: { question, requestId: request.id },
  });

  redirect(`/result/${request.id}`);
}
