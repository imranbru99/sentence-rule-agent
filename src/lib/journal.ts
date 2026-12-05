export const JOURNAL = [
  {
    slug: "closing-mark",
    title: "The closing mark is the whole of the first rule",
    excerpt: "Ending mark fails when the last character is not a period, question mark, or exclamation mark.",
    authorName: "Lena Voss",
    content: `The first rule is named Ending mark. Sentence Rule looks at the last character of the sentence after spaces at the ends have been removed. That character must be a period, a question mark, or an exclamation mark.

The wall card "The lamp is on" fails Ending mark because the last character is n. "The lamp is on." passes this rule because the last character is a period. "Is the deck still wet?" passes because the last character is a question mark. "Hold the press!" passes because the last character is an exclamation mark.

A comma does not count. A closing quotation mark after the period does not count, because the last character is the quote, not the mark. The single ellipsis character does not count. Three separate periods do count, only because the last of them is a period. The rule does not decide whether the sentence deserved a question. It does not read the words. It checks the last character and then it stops.

That narrowness is the point of the proof room. A caption can be wrong about the photograph and still pass Ending mark. If you need a grammarian, this desk will not become one.`,
  },
  {
    slug: "two-spaces",
    title: "Two spaces in a row is a mechanical miss",
    excerpt: "Double space fails when the sentence contains two space characters side by side.",
    authorName: "Owen Park",
    content: `The second rule is named Double space. Sentence Rule looks for two ordinary space characters in a row, the character produced by the space bar twice. "The lamp  is on." fails Double space because two spaces sit between lamp and is. "The lamp is on." passes because every gap is a single space.

Spaces at the very start or the very end are removed before the check. Spaces in the middle are kept exactly, including a run of three, which still contains two in a row and therefore fails. A tab is turned into one space when the slip is saved, so a tab alone is not stored as a double space. The desk shows the sentence with those middle spaces visible, so a filing of Double space can be seen on the line.

This is not an essay about typewriters or about whether two spaces after a period look traditional. If two spaces appear anywhere in the stored sentence, the rule fails and the name Double space is what gets filed. Style debates stay outside the slip.`,
  },
  {
    slug: "not-a-grammar-checker",
    title: "Sentence Rule does not check grammar",
    excerpt: "Spelling, agreement, commas, and tone sit outside the two rules on purpose.",
    authorName: "Lena Voss",
    content: `People ask for a grammar checker and then meet a desk that refuses the job. Sentence Rule will not tell you that a verb disagrees with its subject. It will not flag a misspelling. It will not move a comma, judge a tense, or score a tone. "The lamp is on." passes both rules. The room does not claim that the lamp sentence is good prose. It claims only that the closing mark is present and that two spaces are not.

The filing names make the limit obvious. You will see Ending mark, Double space, both names together, or the sentence Both rules passed. You will not see a grade, a rewrite, or a suggestion from a model. No language model is called. The check is a few lines of code that look at the last character and search for two spaces.

If a line needs a real edit, a person still does that work. The slip only stops the two mechanical misses the room agreed to catch before a caption leaves the desk.`,
  },
  {
    slug: "how-a-filing-is-written",
    title: "How SENTENCE_RULE writes a filing",
    excerpt: "The job files the names of the rules that failed, or Both rules passed.",
    authorName: "Owen Park",
    content: `SENTENCE_RULE is a job on this install. It is not a person and it is not a model. The payload names one sentence. When ruleEnabled is on, the job reads that sentence and writes a verdict onto the slip.

If Ending mark failed and Double space did not, the filing is Ending mark. If only the spaces failed, the filing is Double space. If both failed, the filing is Ending mark, Double space, with Ending mark named first. If neither failed, the filing is Both rules passed.

The same queue runs from the admin button labeled Run SENTENCE_RULE jobs and from npm run jobs. There is no Redis queue. Pending rows sit in SQLite until the button or the command takes them. If ruleEnabled is off, the job stops, records the reason, and does not replace a verdict that was already filed.

A member who asked for notices sees an in-app line when a filing is written. That notice stays on the desk. It is not an email.`,
  },
  {
    slug: "the-lamp-cards",
    title: "The three lamp cards on the wall",
    excerpt: "New readers file the lamp sentences before they touch a caption.",
    authorName: "Mira Chen",
    content: `The proof room keeps three sentences on the wall so nobody has to invent an example. "The lamp is on" files Ending mark. "The lamp  is on." files Double space. "The lamp is on." files Both rules passed. The second card really does contain two spaces. If a screen collapses them, the rule still sees the characters that were stored.

I write captions. Before I send one, I put the sentence on a slip and wait for SENTENCE_RULE. A pass does not mean the caption is fair to the photograph. It means the two house rules held. A fail names the rule, and I fix that thing only: I add the mark, or I take out the extra space. I do not ask the desk to choose a better verb.

The fourth training line, "The lamp  is on", fails both rules at once. The filing names them together. That card stays in the drawer, not on the wall, because the wall is for the three outcomes a new reader should be able to say out loud.`,
  },
] as const;
