import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Journal admin" };

export default async function AdminBlogPage() {
  await requirePermission("blog.write");
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="stack">
      <div className="split">
        <div>
          <p className="kicker">Journal</p>
          <h1>Posts</h1>
          <hr className="red-rule" />
        </div>
        <Link className="btn btn-ink" href="/admin/blog/new">
          New post
        </Link>
      </div>
      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Title</th>
              <th>Published</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>
                  <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
                </td>
                <td>{post.published ? "Yes" : "Draft"}</td>
                <td>{formatDay(post.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
