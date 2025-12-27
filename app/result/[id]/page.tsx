import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import AnalysisResult from "./analysis-result";
import AnalysisLoading from "./analysis-loading";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ResultPage({ params }: PageProps) {
  const { id } = await params;

  const request = await prisma.request.findUnique({
    where: { id },
  });

  if (!request) return notFound();

  if (request.status === "PENDING") {
    return <AnalysisLoading />;
  }

  const answers = request.answers ? (request.answers as any) : {};
  const verdict = request.verdict ? (request.verdict as any) : {};

  return (
    <main className="min-h-screen bg-black p-4 text-white">
      <AnalysisResult
        question={request.question}
        answers={answers}
        verdict={verdict}
      />
    </main>
  );
}
