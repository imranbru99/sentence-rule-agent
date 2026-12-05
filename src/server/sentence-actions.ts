"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { parseDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { enqueueSentenceRule } from "@/lib/jobs";
import { can } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { cleanSentence, cleanText, sentenceReturn } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh(path: string): never {
  revalidatePath("/desk");
  revalidatePath("/sentences");
  revalidatePath("/filings");
  revalidatePath("/passed");
  revalidatePath("/held");
  revalidatePath("/calendar");
  revalidatePath("/admin");
  revalidatePath("/admin/sentences");
  revalidatePath(path);
  redirect(path);
}

export async function saveSentence(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const body = cleanSentence(formData.get("body"));
  const sourceName = cleanText(formData.get("sourceName"), 80);
  const deskNote = cleanText(formData.get("deskNote"), 240);
  const writtenOn = parseDay(String(formData.get("writtenOn") || ""));
  const returnTo = sentenceReturn(formData.get("returnTo"));

  if (!body) return { error: "Enter the sentence. Spaces in the middle are kept." };
  if (!writtenOn) return { error: "Choose the day this sentence was written." };
  if (sourceName.length < 2) return { error: "Name the source, such as a caption or a letter." };

  let ownerId = actor.id;
  if (can(actor, "sentences.write.all")) {
    const requested = String(formData.get("userId") || actor.id);
    const person = await prisma.user.findUnique({ where: { id: requested } });
    if (!person) return { error: "Choose the person who owns this slip." };
    ownerId = person.id;
  }

  if (id) {
    const existing = await prisma.sentence.findUnique({ where: { id } });
    if (!existing) return { error: "Sentence not found." };
    if (existing.userId !== actor.id && !can(actor, "sentences.write.all")) {
      return { error: "You can edit only your own sentences." };
    }
    const bodyChanged = existing.body !== body;
    await prisma.sentence.update({
      where: { id },
      data: {
        body,
        sourceName,
        deskNote,
        writtenOn,
        userId: can(actor, "sentences.write.all") ? ownerId : existing.userId,
        ...(bodyChanged ? { verdict: "", filedAt: null } : {}),
      },
    });
    if (bodyChanged) await enqueueSentenceRule(id, actor.id);
    await writeAudit(actor.id, "sentence.update", "Sentence", id, bodyChanged ? "Sentence changed and queued." : "Slip notes updated.");
    const base = returnTo.startsWith("/admin") ? "/admin/sentences" : "/sentences";
    refresh(`${base}/${id}?saved=1`);
  }

  if (!can(actor, "sentences.write.own") && !can(actor, "sentences.write.all")) {
    return { error: "You cannot add a sentence." };
  }
  const created = await prisma.sentence.create({
    data: { userId: ownerId, body, sourceName, deskNote, writtenOn },
  });
  await enqueueSentenceRule(created.id, actor.id);
  await writeAudit(actor.id, "sentence.create", "Sentence", created.id, "Sentence queued for SENTENCE_RULE.");
  const base = returnTo.startsWith("/admin") ? "/admin/sentences" : "/sentences";
  refresh(`${base}/${created.id}?saved=1`);
}

export async function deleteSentence(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const returnTo = sentenceReturn(formData.get("returnTo"));
  const existing = await prisma.sentence.findUnique({ where: { id } });
  if (!existing) redirect(returnTo);
  if (existing.userId !== actor.id && !can(actor, "sentences.write.all")) redirect("/forbidden");
  if (formData.get("confirm") !== "on") redirect(`${returnTo}/${id}?error=confirm`);
  await prisma.sentence.delete({ where: { id } });
  await writeAudit(actor.id, "sentence.delete", "Sentence", id, "Deleted a slip.");
  revalidatePath("/sentences");
  revalidatePath("/admin/sentences");
  revalidatePath("/desk");
  redirect(`${returnTo}?saved=1`);
}
