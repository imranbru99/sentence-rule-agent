import { parseDay } from "@/lib/dates";
import type { Prisma } from "@prisma/client";
import { can } from "@/lib/permissions";
import { BOTH_PASSED } from "@/lib/rules";
import type { SessionUser } from "@/lib/types";

export function ownerWhere(user: SessionUser): Prisma.SentenceWhereInput {
  if (can(user, "sentences.read.all")) return {};
  return { userId: user.id };
}

export function listWhere(user: SessionUser, query: Record<string, string>): Prisma.SentenceWhereInput {
  const where: Prisma.SentenceWhereInput = { ...ownerWhere(user) };
  if (query.status === "passed") where.verdict = BOTH_PASSED;
  if (query.status === "held") {
    where.AND = [{ verdict: { not: "" } }, { verdict: { not: BOTH_PASSED } }];
  }
  if (query.status === "waiting") where.verdict = "";
  const day = query.day ? parseDay(query.day) : null;
  if (day) where.writtenOn = day;
  return where;
}

export const slipInclude = { user: { select: { name: true, email: true } } } as const;
