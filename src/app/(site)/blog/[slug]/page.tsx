import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BoundaryNote } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  return (
    <article className="wrap narrow prose">
      <p className="kicker">{formatDay(post.publishedAt)} · {post.authorName}</p>
      <h1>{post.title}</h1>
      <hr className="red-rule" />
      {post.content.split("\n\n").map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        <Link href="/blog">All notes</Link>
      </p>
      <BoundaryNote />
    </article>
  );
}
