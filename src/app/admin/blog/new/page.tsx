import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New post" };

export default async function NewPostPage() {
  const actor = await requirePermission("blog.write");
  return (
    <div className="stack">
      <div>
        <p className="kicker">Journal</p>
        <h1>New post</h1>
        <hr className="red-rule" />
      </div>
      <PostForm post={{ id: "", title: "", slug: "", excerpt: "", content: "", authorName: actor.name, published: false }} />
    </div>
  );
}
