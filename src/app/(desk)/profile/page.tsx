import { Flash } from "@/components/flash";
import { ProfileForm } from "@/components/forms";
import { readQuery } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "Profile" };

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  return (
    <div className="stack">
      <div>
        <p className="kicker">Profile</p>
        <h1>{user.name}</h1>
        <hr className="red-rule" />
      </div>
      <Flash saved={query.saved} savedText="Profile saved." />
      <ProfileForm user={user} />
    </div>
  );
}
