import { prisma } from "@/lib/db";

export type Brand = {
  companyName: string;
  supportEmail: string;
  roomName: string;
  ruleEnabled: boolean;
};

export const FALLBACK_BRAND: Brand = {
  companyName: "Sentence Rule",
  supportEmail: "hello@sentencerule.test",
  roomName: "Pearl Street proof room",
  ruleEnabled: false,
};

export async function getSettings(): Promise<Brand> {
  const rows = await prisma.setting.findMany();
  const map = Object.fromEntries(rows.map((row) => [row.key, row.value]));
  return {
    companyName: map.companyName || FALLBACK_BRAND.companyName,
    supportEmail: map.supportEmail || FALLBACK_BRAND.supportEmail,
    roomName: map.roomName || FALLBACK_BRAND.roomName,
    ruleEnabled: map.ruleEnabled === "true",
  };
}

export async function publicBrand() {
  try {
    return await getSettings();
  } catch {
    return FALLBACK_BRAND;
  }
}
