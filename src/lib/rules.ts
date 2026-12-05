export const ENDING_RULE = "Ending mark";
export const SPACE_RULE = "Double space";
export const BOTH_PASSED = "Both rules passed.";

const ENDINGS = new Set([".", "?", "!"]);

export function endsWithMark(sentence: string) {
  if (!sentence) return false;
  return ENDINGS.has(sentence[sentence.length - 1] ?? "");
}

export function hasDoubleSpace(sentence: string) {
  return sentence.includes("  ");
}

export function fileRules(sentence: string) {
  const failed: string[] = [];
  if (!endsWithMark(sentence)) failed.push(ENDING_RULE);
  if (hasDoubleSpace(sentence)) failed.push(SPACE_RULE);
  if (failed.length === 0) return BOTH_PASSED;
  return failed.join(", ");
}

export function passedBoth(verdict: string) {
  return verdict === BOTH_PASSED;
}

export function isHeld(verdict: string) {
  return verdict.length > 0 && verdict !== BOTH_PASSED;
}

export function isWaiting(verdict: string) {
  return verdict.length === 0;
}
