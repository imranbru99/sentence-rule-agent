import { Flash } from "@/components/flash";
import { readQuery } from "@/lib/format";
import { updatePreferences } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata = { title: "Preferences" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await readQuery(searchParams);
  return (
    <div className="stack">
      <div>
        <p className="kicker">Preferences</p>
        <h1>Notices</h1>
        <hr className="red-rule" />
        <p>This choice only affects in-app notices. It does not send mail, and it does not change the two rules.</p>
      </div>
      <Flash saved={query.saved} savedText="Preferences saved." />
      <form action={updatePreferences} className="paper">
        <label className="check">
          <input name="notifyOnRule" type="checkbox" defaultChecked={user.notifyOnRule} />
          <span>Leave a notice when SENTENCE_RULE files one of my sentences.</span>
        </label>
        <button className="btn btn-ink" type="submit">
          Save preferences
        </button>
      </form>
    </div>
  );
}
