export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  notifyOnRule: boolean;
  role: AppRole;
  permissions: string[];
};

export type FormState = { error: string };

export type PersonOption = { id: string; name: string; email: string };

export type SlipListRow = {
  id: string;
  body: string;
  sourceName: string;
  writtenOn: Date;
  verdict: string;
  filedAt: Date | null;
  user?: { name: string; email: string };
};
