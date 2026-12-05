export const PERMISSIONS = [
  {
    key: "sentences.read.own",
    name: "Read own sentences",
    description: "View the signed-in person's slips and the verdicts filed on them.",
  },
  {
    key: "sentences.write.own",
    name: "Write own sentences",
    description: "Add and edit the signed-in person's sentences.",
  },
  {
    key: "sentences.read.all",
    name: "Read every sentence",
    description: "View slips for every person on this install.",
  },
  {
    key: "sentences.write.all",
    name: "Edit every sentence",
    description: "Add, update, and remove slips for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and contact details. Staff cannot edit roles.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account. Admins only. Staff cannot delete users.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff cannot edit roles.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the SENTENCE_RULE queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due SENTENCE_RULE jobs and enqueue a sentence.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the ruleEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, desk notes, and the media register.",
  },
  {
    key: "notifications.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.sentences",
    name: "Export every slip",
    description: "Download a CSV of every person's sentences and filings.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["sentences.read.own", "sentences.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
