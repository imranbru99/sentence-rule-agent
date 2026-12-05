# Sentence Rule

Sentence Rule is the slip desk for the Pearl Street proof room. It files one sentence against two rules and nothing else.

A sentence must end with a period, question mark, or exclamation mark. It must not contain two spaces in a row. The job `SENTENCE_RULE` writes the names of the rules that failed, or the exact line `Both rules passed.` This is not a grammar checker. It does not score spelling, agreement, commas, or tone.

The flag `ruleEnabled` gates the job. When it is off, `SENTENCE_RULE` does not file a verdict. When it is on, an admin runs the queue from the jobs page or with `npm run jobs`. Jobs are rows in SQLite. There is no Redis queue, no email delivery, no checkout, no file upload, and no live language model.

Website: https://imrandev.bd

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
