import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { SlipView } from "@/components/slip-view";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { can } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Sentence" };

export default async function AdminSentencePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("sentences.read.all");
  const { id } = await params;
  const query = await readQuery(searchParams);
  const sentence = await prisma.sentence.findUnique({ where: { id }, include: { user: true } });
  if (!sentence) notFound();
  return (
    <div className="stack">
      <Flash saved={query.saved} error={query.error} />
      <SlipView sentence={sentence} returnTo="/admin/sentences" canWrite={can(actor, "sentences.write.all")} />
    </div>
  );
}
