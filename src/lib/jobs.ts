import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fileRules } from "@/lib/rules";

export function parseSentencePayload(payload: string) {
  let data: { sentenceId?: string };
  try {
    data = JSON.parse(payload) as { sentenceId?: string };
  } catch {
    throw new Error("SENTENCE_RULE payload is not valid JSON.");
  }
  if (!data.sentenceId) throw new Error("SENTENCE_RULE payload needs a sentence.");
  return { sentenceId: data.sentenceId };
}

export async function fileSentence(sentenceId: string) {
  const flag = await prisma.setting.findUnique({ where: { key: "ruleEnabled" } });
  if (flag?.value !== "true") {
    throw new Error("ruleEnabled is off, so SENTENCE_RULE did not file a verdict.");
  }

  const sentence = await prisma.sentence.findUnique({
    where: { id: sentenceId },
    include: { user: true },
  });
  if (!sentence) throw new Error("Sentence not found.");

  const verdict = fileRules(sentence.body);
  await prisma.sentence.update({
    where: { id: sentenceId },
    data: { verdict, filedAt: new Date() },
  });

  if (sentence.user.notifyOnRule) {
    const preview = sentence.body.length > 80 ? `${sentence.body.slice(0, 77)}...` : sentence.body;
    await prisma.notification.create({
      data: {
        userId: sentence.userId,
        title: "Sentence filed",
        body: `${preview} — ${verdict}`,
      },
    });
  }

  return verdict;
}

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== "SENTENCE_RULE") {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseSentencePayload(payload);
  const verdict = await fileSentence(parsed.sentenceId);
  await writeAudit(actorId, "sentence.file", "Sentence", parsed.sentenceId, `SENTENCE_RULE filed ${verdict}.`);
  return verdict;
}

export async function enqueueSentenceRule(sentenceId: string, createdById: string | null) {
  const pending = await prisma.job.findMany({
    where: { type: "SENTENCE_RULE", status: "pending" },
    select: { id: true, payload: true },
  });
  const duplicate = pending.some((job) => {
    try {
      const parsed = JSON.parse(job.payload) as { sentenceId?: string };
      return parsed.sentenceId === sentenceId;
    } catch {
      return false;
    }
  });
  if (duplicate) return null;

  return prisma.job.create({
    data: {
      type: "SENTENCE_RULE",
      payload: JSON.stringify({ sentenceId }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
