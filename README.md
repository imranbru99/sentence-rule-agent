# Sentence Rule

Sentence Rule is the slip desk for the Pearl Street proof room. It files one sentence against two rules and nothing else.

A sentence must end with a period, question mark, or exclamation mark. It must not contain two spaces in a row. The job `SENTENCE_RULE` writes the names of the rules that failed, or the exact line `Both rules passed.` This is not a grammar checker. It does not score spelling, agreement, commas, or tone.

The flag `ruleEnabled` gates the job. When it is off, `SENTENCE_RULE` does not file a verdict. When it is on, an admin runs the queue from the jobs page or with `npm run jobs`. Jobs are rows in SQLite. There is no Redis queue, no email delivery, no checkout, no file upload, and no live language model.

Website: https://imrandev.bd

## Features

- **What it does.** Every feature below is on this site. Nothing here calls a model or takes a payment.
- **Write one sentence.** Put a single sentence on a slip and name where it came from: a caption, a cutline, a letter. The box keeps internal spaces. It does not rewrite the line.
- **Queue SENTENCE_RULE.** Saving a slip queues a SENTENCE_RULE job. An admin runs the queue with the button on the jobs page, or from the command npm run jobs. The rows live in SQLite.
- **Read the filing.** The job files the names of the rules that failed. If both rules hold, the filing is Both rules passed. Nothing else is scored.
- **Two named rules.** Ending mark and Double space are the only checks. The filing uses those names, or the sentence Both rules passed.
- **ruleEnabled.** When the flag is off, SENTENCE_RULE refuses to write a verdict. A slip that was already filed keeps the verdict it had.
- **Roles on the desk.** Admin, staff, and member. Staff can edit slips and run the queue. Staff cannot edit roles or delete users.
- **CSV of the slips.** A member downloads their own sentences. A desk role with export permission downloads every slip, including the filing.
- **Light and dark.** The page is white with one red underline, or the same underline on a dark page. The choice is stored in this browser.
- **A journal, not a model.** The public journal explains the two rules in plain language. No language model is called, and no file is uploaded.

## Roles

- **ADMIN** can edit roles, delete users, change `ruleEnabled`, and run the queue.
- **STAFF** can edit slips and run `SENTENCE_RULE`. Staff cannot edit roles or delete users. Those refusals are in the server actions, not only in the permission list.
- **USER** writes and reads their own sentences.

Sessions are HS256 JWTs in an httpOnly cookie. Passwords are bcrypt hashes. The database file is `prisma/dev.db`.

## Setup

```bash
npm install
npx prisma migrate deploy
npx prisma db seed
npm run build
npm run dev
```

`npm run jobs` processes due `SENTENCE_RULE` rows. The same action is the button labeled **Run SENTENCE_RULE jobs** on the admin jobs page.

## Seeded desks

- admin@sentencerule.test / Admin12345!
- staff@sentencerule.test / Staff12345!
- user@sentencerule.test / User12345!

The wall cards on Mira Chen's desk are already filed:

- `The lamp is on` files Ending mark.
- `The lamp  is on.` files Double space.
- `The lamp is on.` files Both rules passed.

`The lamp  is on` files both names: `Ending mark, Double space`. `Bring the red pencil` is queued and still unfiled, so the jobs button has a row to run.

## Pages

The public site explains the two rules, the filing, pricing without checkout, a journal, and contact. The desk holds slips, filings, a calendar, CSV export, notices, and preferences. Admin covers people, roles, the queue, the journal, messages, audit, `ruleEnabled`, charts, and a media register that does not accept uploads.

Light is a white page with one red underline. Dark keeps that underline. The choice is stored in the browser.

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
