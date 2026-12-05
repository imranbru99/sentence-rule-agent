const FLASH: Record<string, string> = {
  confirm: "Tick the confirm box before deleting.",
  self: "You cannot delete the account you are signed in with.",
  "last-admin": "Keep at least one active admin.",
  email: "Enter a valid support email.",
  description: "Describe the role in at least a short sentence.",
  "admin-empty": "The admin role needs at least one permission.",
  sentence: "Choose a sentence before queueing SENTENCE_RULE.",
  fields: "Fill the required fields before saving.",
};

export function Flash({
  saved,
  error,
  savedText = "Saved.",
  extra,
}: {
  saved?: string;
  error?: string;
  savedText?: string;
  extra?: string;
}) {
  if (saved === "1") {
    return (
      <p className="banner" role="status">
        {extra || savedText}
      </p>
    );
  }
  if (error) {
    return (
      <p className="banner banner-bad" role="alert">
        {FLASH[error] || "That action did not complete."}
      </p>
    );
  }
  return null;
}
