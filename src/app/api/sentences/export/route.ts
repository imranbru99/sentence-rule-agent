import { NextResponse } from "next/server";
import { toCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  const scope = new URL(request.url).searchParams.get("scope");
  const all = scope === "all";
  if (all && !can(user, "export.sentences")) return new NextResponse("Export is closed.", { status: 403 });
  const rows = await prisma.sentence.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: true },
    orderBy: [{ writtenOn: "asc" }, { createdAt: "asc" }],
  });
  const headers = all
    ? ["person", "email", "written_on", "source", "sentence", "verdict", "filed_at"]
    : ["written_on", "source", "sentence", "verdict", "filed_at"];
  const body = rows.map((row) => {
    const base = [isoDate(row.writtenOn), row.sourceName, row.body, row.verdict || "Not filed", row.filedAt ? row.filedAt.toISOString() : ""];
    return all ? [row.user.name, row.user.email, ...base] : base;
  });
  return new NextResponse(toCsv(headers, body), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="sentence-rule-slips.csv"',
    },
  });
}
