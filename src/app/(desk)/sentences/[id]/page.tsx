import { notFound, redirect } from "next/navigation";
import { Flash } from "@/components/flash";
import { SlipView } from "@/components/slip-view";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Slip" };

export default async function SentencePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await readQuery(searchParams);
  const sentence = await prisma.sentence.findUnique({ where: { id }, include: { user: true } });
  if (!sentence) notFound();
  if (sentence.userId !== user.id && !can(user, "sentences.read.all")) redirect("/forbidden");
  const canWrite = sentence.userId === user.id || can(user, "sentences.write.all");
  return (
    <div className="stack">
      <Flash saved={query.saved} error={query.error} savedText="Slip saved. A changed sentence waits for SENTENCE_RULE." />
      <SlipView sentence={sentence} returnTo="/sentences" canWrite={canWrite} />
    </div>
  );
}
