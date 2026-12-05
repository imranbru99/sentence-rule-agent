import { notFound } from "next/navigation";
import { Flash } from "@/components/flash";
import { PostForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { readQuery } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Edit post" };

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const { id } = await params;
  const query = await readQuery(searchParams);
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div className="stack">
      <div>
        <p className="kicker">Journal</p>
        <h1>Edit post</h1>
        <hr className="red-rule" />
      </div>
      <Flash saved={query.saved} savedText="Post saved." />
      <PostForm post={post} />
    </div>
  );
}
