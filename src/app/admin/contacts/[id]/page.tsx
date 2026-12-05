import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Message" };

export default async function ContactPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <article className="stack">
      <div>
        <p className="kicker">{formatStamp(message.createdAt)}</p>
        <h1>{message.subject}</h1>
        <hr className="red-rule" />
        <p>
          {message.name} · {message.email}
        </p>
      </div>
      <div className="paper">
        <p>{message.message}</p>
      </div>
    </article>
  );
}
