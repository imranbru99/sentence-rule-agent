import { BOTH_PASSED, ENDING_RULE, SPACE_RULE } from "@/lib/rules";

export const BOUNDARY =
  "Sentence Rule checks two things only. A sentence must end with a period, question mark, or exclamation mark, and it must not contain two spaces in a row. This is not a grammar checker.";

export const WALL_CARDS = [
  {
    body: "The lamp is on",
    verdict: ENDING_RULE,
    why: "The last character is n, so Ending mark is the rule that failed.",
  },
  {
    body: "The lamp  is on.",
    verdict: SPACE_RULE,
    why: "Two spaces sit between lamp and is, so Double space is the rule that failed.",
  },
  {
    body: "The lamp is on.",
    verdict: BOTH_PASSED,
    why: "The last character is a period, and every gap is a single space.",
  },
] as const;

export const STEPS = [
  {
    title: "Write one sentence",
    body: "Put a single sentence on a slip and name where it came from: a caption, a cutline, a letter. The box keeps internal spaces. It does not rewrite the line.",
  },
  {
    title: "Queue SENTENCE_RULE",
    body: "Saving a slip queues a SENTENCE_RULE job. An admin runs the queue with the button on the jobs page, or from the command npm run jobs. The rows live in SQLite.",
  },
  {
    title: "Read the filing",
    body: "The job files the names of the rules that failed. If both rules hold, the filing is Both rules passed. Nothing else is scored.",
  },
] as const;

export const FEATURES = [
  {
    title: "Two named rules",
    body: "Ending mark and Double space are the only checks. The filing uses those names, or the sentence Both rules passed.",
  },
  {
    title: "ruleEnabled",
    body: "When the flag is off, SENTENCE_RULE refuses to write a verdict. A slip that was already filed keeps the verdict it had.",
  },
  {
    title: "Roles on the desk",
    body: "Admin, staff, and member. Staff can edit slips and run the queue. Staff cannot edit roles or delete users.",
  },
  {
    title: "CSV of the slips",
    body: "A member downloads their own sentences. A desk role with export permission downloads every slip, including the filing.",
  },
  {
    title: "Light and dark",
    body: "The page is white with one red underline, or the same underline on a dark page. The choice is stored in this browser.",
  },
  {
    title: "A journal, not a model",
    body: "The public journal explains the two rules in plain language. No language model is called, and no file is uploaded.",
  },
] as const;

export const FAQ = [
  {
    q: "Is this a grammar checker?",
    a: "No. Sentence Rule does not check spelling, agreement, commas, tense, or tone. A nonsense line can still pass both rules.",
  },
  {
    q: "What does Ending mark require?",
    a: "After the ends of the sentence are trimmed, the last character must be a period, a question mark, or an exclamation mark. The lamp is on fails. The lamp is on. passes this rule.",
  },
  {
    q: "What does Double space require?",
    a: "The sentence must not contain two ordinary space characters in a row. The lamp  is on. fails. The lamp is on. passes this rule.",
  },
  {
    q: "What is filed when both rules fail?",
    a: "The filing is Ending mark, Double space. Ending mark is named first. The names are separated by a comma and a space.",
  },
  {
    q: "What if a quotation mark follows the period?",
    a: "Ending mark fails, because the last character is the quotation mark, not the period. The rule does not look inside the sentence for a mark.",
  },
  {
    q: "Does an ellipsis count?",
    a: "Three periods end with a period, so Ending mark passes. The single ellipsis character does not, because it is not a period, question mark, or exclamation mark.",
  },
  {
    q: "What happens when ruleEnabled is off?",
    a: "SENTENCE_RULE stops and does not write a verdict. Turn the flag on from admin settings, then run the job again.",
  },
  {
    q: "Can staff change who is an admin?",
    a: "No. Staff cannot edit roles and cannot delete users. Those actions are refused in the server actions, even if a form is altered.",
  },
  {
    q: "Do you email the filing?",
    a: "No. A notice stays on the desk when the person asked for one. The contact form stores a message on this install. It does not send mail.",
  },
  {
    q: "Is there a checkout?",
    a: "No. Pricing describes seats. Payment is not taken on this site, and nothing is uploaded.",
  },
] as const;
