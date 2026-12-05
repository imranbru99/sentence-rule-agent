import bcrypt from "bcryptjs";
import { addDays, todayStamp } from "../src/lib/dates";
import { prisma } from "../src/lib/db";
import { fileSentence, processDueJobs } from "../src/lib/jobs";
import { JOURNAL } from "../src/lib/journal";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";
import { BOTH_PASSED, ENDING_RULE, SPACE_RULE, fileRules } from "../src/lib/rules";
import { cleanSentence } from "../src/lib/validators";

const LAMP_ENDING = "The lamp is on";
const LAMP_SPACE = "The lamp  is on.";
const LAMP_PASS = "The lamp is on.";
const LAMP_BOTH = "The lamp  is on";

async function main() {
  if (cleanSentence("The lamp  is on.") !== LAMP_SPACE) {
    throw new Error("cleanSentence must keep the double space.");
  }
  if (cleanSentence("  The lamp is on.  ") !== LAMP_PASS) {
    throw new Error("cleanSentence must trim only the ends.");
  }
  if (fileRules(LAMP_ENDING) !== ENDING_RULE) throw new Error("Ending card must file Ending mark.");
  if (fileRules(LAMP_SPACE) !== SPACE_RULE) throw new Error("Space card must file Double space.");
  if (fileRules(LAMP_PASS) !== BOTH_PASSED) throw new Error("Pass card must file Both rules passed.");
  if (fileRules(LAMP_BOTH) !== `${ENDING_RULE}, ${SPACE_RULE}`) {
    throw new Error("Both-fail card must name Ending mark, then Double space.");
  }

  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.job.deleteMany();
  await prisma.sentence.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Room key. Roles, account deletion, ruleEnabled, and the SENTENCE_RULE queue.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Proof desk. Staff may edit slips and run SENTENCE_RULE. Staff cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Member desk. Write your own sentences and read the filings SENTENCE_RULE writes for you.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  const staffKeys = new Set(staffPerms.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff must not receive users.delete or roles.write.");
  }
  if (!staffKeys.has("sentences.write.all") || !staffKeys.has("jobs.process")) {
    throw new Error("Staff must be able to edit sentences and run SENTENCE_RULE.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@sentencerule.test",
      passwordHash: adminHash,
      name: "Lena Voss",
      phone: "503-555-0140",
      address: "14 Pearl Street, Portland",
      roleId: adminRole.id,
    },
  });
  const staff = await prisma.user.create({
    data: {
      email: "staff@sentencerule.test",
      passwordHash: staffHash,
      name: "Owen Park",
      phone: "503-555-0144",
      address: "14 Pearl Street, Portland",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@sentencerule.test",
      passwordHash: userHash,
      name: "Mira Chen",
      phone: "503-555-0148",
      address: "9 Harbor Lane, Portland",
      roleId: userRole.id,
      notifyOnRule: true,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Sentence Rule" },
      { key: "supportEmail", value: "hello@sentencerule.test" },
      { key: "roomName", value: "Pearl Street proof room" },
      { key: "ruleEnabled", value: "true" },
    ],
  });

  const today = todayStamp();
  const seeded = [
    { userId: member.id, body: LAMP_ENDING, sourceName: "Wall card", deskNote: "Missing the closing mark.", offset: 0, expect: ENDING_RULE },
    { userId: member.id, body: LAMP_SPACE, sourceName: "Wall card", deskNote: "Two spaces between lamp and is.", offset: 0, expect: SPACE_RULE },
    { userId: member.id, body: LAMP_PASS, sourceName: "Wall card", deskNote: "The sentence the room keeps on the board.", offset: 0, expect: BOTH_PASSED },
    { userId: member.id, body: LAMP_BOTH, sourceName: "Training slip", deskNote: "Both rules fail on one line.", offset: -1, expect: `${ENDING_RULE}, ${SPACE_RULE}` },
    { userId: member.id, body: "Is the deck still wet?", sourceName: "Harbor caption", deskNote: "A question mark is a closing mark.", offset: -1, expect: BOTH_PASSED },
    { userId: member.id, body: "Hold the press!", sourceName: "Night desk", deskNote: "An exclamation mark is a closing mark.", offset: -2, expect: BOTH_PASSED },
    { userId: member.id, body: "Please send the cutline", sourceName: "City desk note", deskNote: "No closing mark.", offset: -3, expect: ENDING_RULE },
    { userId: member.id, body: "The caption sits under the photograph.", sourceName: "Photo desk", deskNote: "Single spaces and a period.", offset: -4, expect: BOTH_PASSED },
    { userId: staff.id, body: "The bridge closed at dusk.", sourceName: "City brief", deskNote: "Owen's own slip.", offset: -2, expect: BOTH_PASSED },
    { userId: admin.id, body: "File the lamp cards before the shift.", sourceName: "Room order", deskNote: "Lena's reminder.", offset: -4, expect: BOTH_PASSED },
  ];

  const created = [];
  for (const slip of seeded) {
    const sentence = await prisma.sentence.create({
      data: {
        userId: slip.userId,
        body: slip.body,
        sourceName: slip.sourceName,
        deskNote: slip.deskNote,
        writtenOn: addDays(today, slip.offset),
      },
    });
    await prisma.job.create({
      data: {
        type: "SENTENCE_RULE",
        payload: JSON.stringify({ sentenceId: sentence.id }),
        status: "pending",
        createdById: admin.id,
      },
    });
    created.push({ ...slip, id: sentence.id });
  }

  const summary = await processDueJobs();
  if (summary.failed || summary.completed < created.length) {
    throw new Error(`Seed SENTENCE_RULE jobs did not all complete (${summary.completed} completed, ${summary.failed} failed).`);
  }

  for (const slip of created) {
    const row = await prisma.sentence.findUnique({ where: { id: slip.id } });
    if (row?.verdict !== slip.expect) {
      throw new Error(`Expected ${JSON.stringify(slip.body)} to file ${slip.expect}, found ${row?.verdict ?? "none"}.`);
    }
    const job = await prisma.job.findFirst({
      where: { type: "SENTENCE_RULE", status: "completed", payload: JSON.stringify({ sentenceId: slip.id }) },
    });
    if (job?.result !== slip.expect) {
      throw new Error(`Job result for ${JSON.stringify(slip.body)} was ${job?.result ?? "missing"}.`);
    }
  }

  const passCard = created.find((slip) => slip.body === LAMP_PASS);
  if (!passCard) throw new Error("Pass card missing.");
  await prisma.setting.update({ where: { key: "ruleEnabled" }, data: { value: "false" } });
  let blocked = false;
  try {
    await fileSentence(passCard.id);
  } catch (error) {
    blocked = error instanceof Error && error.message.includes("ruleEnabled");
  }
  if (!blocked) throw new Error("ruleEnabled must stop SENTENCE_RULE from filing.");
  const stillPassed = await prisma.sentence.findUnique({ where: { id: passCard.id } });
  if (stillPassed?.verdict !== BOTH_PASSED) {
    throw new Error("A blocked run must leave Both rules passed. in place.");
  }
  await prisma.setting.update({ where: { key: "ruleEnabled" }, data: { value: "true" } });

  const waiting = await prisma.sentence.create({
    data: {
      userId: staff.id,
      body: "Bring the red pencil",
      sourceName: "Shift note",
      deskNote: "Queued, not filed yet.",
      writtenOn: today,
    },
  });
  await prisma.job.create({
    data: {
      type: "SENTENCE_RULE",
      payload: JSON.stringify({ sentenceId: waiting.id }),
      status: "pending",
      createdById: staff.id,
    },
  });
  if (waiting.verdict !== "") throw new Error("The pending slip must stay unfiled.");
  const pendingJobs = await prisma.job.count({ where: { type: "SENTENCE_RULE", status: "pending" } });
  if (pendingJobs !== 1) throw new Error(`Expected one pending SENTENCE_RULE job, found ${pendingJobs}.`);

  await prisma.blogPost.createMany({
    data: JOURNAL.map((post, index) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      authorName: post.authorName,
      published: true,
      publishedAt: addDays(today, -10 + index),
    })),
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Owen Park",
        role: "Copy editor, Pearl Street",
        quote: "I run the queue after the captions land. The only names that come back are Ending mark and Double space.",
        sortOrder: 1,
      },
      {
        name: "Mira Chen",
        role: "Caption writer",
        quote: "The lamp is on. is the card I check when I forget the period. A pass is still not a grammar grade.",
        sortOrder: 2,
      },
      {
        name: "Lena Voss",
        role: "Proof chief",
        quote: "ruleEnabled stays on during the shift. When it is off, the job refuses to file, and that is the point.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Reader slip",
        price: "$0",
        period: "per member desk",
        description: "One person, their own sentences, and a CSV of those slips.",
        features: "Own sentences\nCSV of your slips\nIn-app notices\nNo checkout on this site",
        highlighted: true,
        sortOrder: 1,
      },
      {
        name: "Proof seat",
        price: "Arranged",
        period: "per staff desk",
        description: "A staff seat for the shared queue. Staff cannot edit roles or delete users.",
        features: "Read every slip\nRun SENTENCE_RULE\nCannot edit roles\nCannot delete users",
        sortOrder: 2,
      },
      {
        name: "Room key",
        price: "Arranged",
        period: "per install",
        description: "The admin seat: roles, deletion, ruleEnabled, and the audit log.",
        features: "Edit roles\nDelete accounts\nruleEnabled flag\nJournal and audit",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Red underline",
        path: "/underline.svg",
        mime: "image/svg+xml",
        note: "The single red underline used under the wordmark. Registered here. Files are not uploaded through the desk.",
      },
      {
        name: "Room mark",
        path: "/mark.svg",
        mime: "image/svg+xml",
        note: "White square, the letters Aa., and one red underline. Used as the public mark.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Adele Ruiz",
      email: "adele@harborgazette.test",
      subject: "A proof seat for the night desk",
      message: "We want a staff seat for the night captions. We do not need a grammar checker. We need Ending mark and Double space filed before the page closes.",
    },
  });
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
