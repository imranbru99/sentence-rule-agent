"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanEmail, cleanText, validEmail } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const email = cleanEmail(formData.get("email"));
  const phone = cleanText(formData.get("phone"), 40);
  const address = cleanText(formData.get("address"), 180);
  const currentPassword = String(formData.get("currentPassword") || "");
  const password = String(formData.get("password") || "");

  if (name.length < 2) return { error: "Enter your name." };
  if (!validEmail(email)) return { error: "Enter a valid email." };
  const clash = await prisma.user.findFirst({ where: { email, NOT: { id: actor.id } } });
  if (clash) return { error: "That email is already in use." };

  let passwordHash: string | undefined;
  if (password) {
    const row = await prisma.user.findUnique({ where: { id: actor.id } });
    if (!row || !(await bcrypt.compare(currentPassword, row.passwordHash))) {
      return { error: "Current password does not match." };
    }
    if (password.length < 8 || password.length > 72) return { error: "Use a password of 8 to 72 characters." };
    passwordHash = await bcrypt.hash(password, 10);
  }

  await prisma.user.update({
    where: { id: actor.id },
    data: { name, email, phone, address, ...(passwordHash ? { passwordHash } : {}) },
  });
  await writeAudit(actor.id, "profile.update", "User", actor.id, `Updated profile for ${email}.`);
  revalidatePath("/profile");
  revalidatePath("/desk");
  redirect("/profile?saved=1");
}

export async function updatePreferences(formData: FormData) {
  const actor = await requireUser();
  const notifyOnRule = formData.get("notifyOnRule") === "on";
  await prisma.user.update({ where: { id: actor.id }, data: { notifyOnRule } });
  await writeAudit(actor.id, "preferences.update", "User", actor.id, `notifyOnRule=${notifyOnRule}.`);
  revalidatePath("/settings");
  redirect("/settings?saved=1");
}

export async function markRead(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  await prisma.notification.updateMany({ where: { id, userId: actor.id }, data: { read: true } });
  revalidatePath("/notices");
  redirect("/notices");
}

export async function markAllRead() {
  const actor = await requireUser();
  await prisma.notification.updateMany({ where: { userId: actor.id, read: false }, data: { read: true } });
  revalidatePath("/notices");
  redirect("/notices?saved=1");
}
