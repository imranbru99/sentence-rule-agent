"use client";

import { useActionState } from "react";
import type { FormState, PersonOption } from "@/lib/types";
import { login, register } from "@/server/auth-actions";
import { updateProfile } from "@/server/account-actions";
import { sendMessage } from "@/server/contact-actions";
import { saveSentence } from "@/server/sentence-actions";
import { savePost, saveUser } from "@/server/admin-actions";

const empty: FormState = { error: "" };

function ErrorLine({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="banner banner-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, action, pending] = useActionState(login, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <input type="hidden" name="next" value={nextPath} />
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <label className="field">
        <span>Name</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="field">
        <span>Password</span>
        <input name="password" type="password" autoComplete="new-password" required minLength={8} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Opening the desk…" : "Create a member desk"}
      </button>
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <label className="field">
        <span>Name</span>
        <input name="name" required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" required />
      </label>
      <label className="field">
        <span>Subject</span>
        <input name="subject" required />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" required minLength={12} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save the message"}
      </button>
      <p className="muted small">The message is stored on this install. It is not emailed.</p>
    </form>
  );
}

export function ProfileForm({
  user,
}: {
  user: { name: string; email: string; phone: string; address: string };
}) {
  const [state, action, pending] = useActionState(updateProfile, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      <label className="field">
        <span>Name</span>
        <input name="name" defaultValue={user.name} required />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" defaultValue={user.email} required />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" defaultValue={user.phone} />
      </label>
      <label className="field">
        <span>Address</span>
        <input name="address" defaultValue={user.address} />
      </label>
      <label className="field">
        <span>Current password</span>
        <input name="currentPassword" type="password" autoComplete="current-password" />
      </label>
      <label className="field">
        <span>New password</span>
        <input name="password" type="password" autoComplete="new-password" />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function SentenceForm({
  sentence,
  people,
  returnTo,
  defaultDay,
}: {
  sentence?: {
    id: string;
    body: string;
    sourceName: string;
    deskNote: string;
    writtenOn: string;
    userId: string;
  };
  people: PersonOption[] | null;
  returnTo: string;
  defaultDay: string;
}) {
  const [state, action, pending] = useActionState(saveSentence, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      {sentence ? <input type="hidden" name="id" value={sentence.id} /> : null}
      <input type="hidden" name="returnTo" value={returnTo} />
      <label className="field">
        <span>Sentence</span>
        <textarea
          name="body"
          className="keep-spaces"
          required
          maxLength={500}
          defaultValue={sentence?.body ?? ""}
          autoComplete="off"
          spellCheck
        />
      </label>
      <p className="muted small">Spaces in the middle are kept. This box does not check grammar.</p>
      <label className="field">
        <span>Source</span>
        <input name="sourceName" required maxLength={80} defaultValue={sentence?.sourceName ?? ""} />
      </label>
      <label className="field">
        <span>Desk note</span>
        <input name="deskNote" maxLength={240} defaultValue={sentence?.deskNote ?? ""} />
      </label>
      <label className="field">
        <span>Written on</span>
        <input name="writtenOn" type="date" required defaultValue={sentence?.writtenOn ?? defaultDay} />
      </label>
      {people ? (
        <label className="field">
          <span>Person</span>
          <select name="userId" defaultValue={sentence?.userId ?? people[0]?.id}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : sentence ? "Save slip" : "Queue this sentence"}
      </button>
    </form>
  );
}

export function UserForm({
  account,
  roles,
  allowRole,
  lockedRoleId,
}: {
  account?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnRule: boolean;
  };
  roles: Array<{ id: string; name: string }>;
  allowRole: boolean;
  lockedRoleId?: string;
}) {
  const [state, action, pending] = useActionState(saveUser, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      {account ? <input type="hidden" name="id" value={account.id} /> : null}
      <label className="field">
        <span>Name</span>
        <input name="name" required defaultValue={account?.name ?? ""} />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" required defaultValue={account?.email ?? ""} />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" defaultValue={account?.phone ?? ""} />
      </label>
      <label className="field">
        <span>Address</span>
        <input name="address" defaultValue={account?.address ?? ""} />
      </label>
      {allowRole ? (
        <label className="field">
          <span>Role</span>
          <select name="roleId" defaultValue={account?.roleId ?? roles[0]?.id}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <>
          <input type="hidden" name="roleId" value={lockedRoleId || account?.roleId || ""} />
          <p className="muted small">Staff cannot edit roles. This account keeps its current role.</p>
        </>
      )}
      <label className="check">
        <input name="active" type="checkbox" defaultChecked={account?.active ?? true} />
        <span>Active</span>
      </label>
      <label className="check">
        <input name="notifyOnRule" type="checkbox" defaultChecked={account?.notifyOnRule ?? true} />
        <span>Notice when a sentence is filed</span>
      </label>
      <label className="field">
        <span>{account ? "Replacement password" : "Password"}</span>
        <input name="password" type="password" autoComplete="new-password" required={!account} minLength={account ? undefined : 8} />
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : account ? "Save account" : "Create account"}
      </button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    authorName: string;
    published: boolean;
  };
}) {
  const [state, action, pending] = useActionState(savePost, empty);
  return (
    <form action={action} className="paper">
      <ErrorLine error={state.error} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label className="field">
        <span>Title</span>
        <input name="title" required defaultValue={post?.title ?? ""} />
      </label>
      <label className="field">
        <span>Slug</span>
        <input name="slug" defaultValue={post?.slug ?? ""} />
      </label>
      <label className="field">
        <span>Excerpt</span>
        <textarea name="excerpt" required defaultValue={post?.excerpt ?? ""} />
      </label>
      <label className="field">
        <span>Body</span>
        <textarea name="content" required defaultValue={post?.content ?? ""} style={{ minHeight: "16rem" }} />
      </label>
      <label className="field">
        <span>Author</span>
        <input name="authorName" required defaultValue={post?.authorName ?? ""} />
      </label>
      <label className="check">
        <input name="published" type="checkbox" defaultChecked={post?.published ?? false} />
        <span>Published</span>
      </label>
      <button className="btn btn-ink" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
