import { Flash } from "@/components/flash";
import { readQuery } from "@/lib/format";
import { getSettings } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata = { title: "Settings" };

export default async function SettingsAdminPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("settings.write");
  const query = await readQuery(searchParams);
  const brand = await getSettings();
  return (
    <div className="stack">
      <div>
        <p className="kicker">Settings</p>
        <h1>Room and ruleEnabled</h1>
        <hr className="red-rule" />
        <p>When ruleEnabled is off, SENTENCE_RULE does not file a verdict.</p>
      </div>
      <Flash saved={query.saved} error={query.error} savedText="Settings saved." />
      <form action={saveSettings} className="paper">
        <label className="field">
          <span>Company name</span>
          <input name="companyName" defaultValue={brand.companyName} />
        </label>
        <label className="field">
          <span>Room name</span>
          <input name="roomName" defaultValue={brand.roomName} />
        </label>
        <label className="field">
          <span>Support email</span>
          <input name="supportEmail" type="email" defaultValue={brand.supportEmail} />
        </label>
        <label className="check">
          <input name="ruleEnabled" type="checkbox" defaultChecked={brand.ruleEnabled} />
          <span>ruleEnabled — allow SENTENCE_RULE to file</span>
        </label>
        <button className="btn btn-ink" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}
