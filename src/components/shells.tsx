import Link from "next/link";
import { Logo } from "@/components/bits";
import { ThemeToggle } from "@/components/theme-toggle";
import { BOUNDARY } from "@/lib/copy";
import { isDeskRole } from "@/lib/permissions";
import { roleLabel } from "@/lib/format";
import type { SessionUser } from "@/lib/types";
import { logout } from "@/server/auth-actions";

const PUBLIC = [
  ["/about", "About"],
  ["/how-it-works", "How it works"],
  ["/the-rules", "The rules"],
  ["/the-filing", "Filing"],
  ["/features", "Features"],
  ["/pricing", "Pricing"],
  ["/blog", "Journal"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader({ user }: { user: SessionUser | null }) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Logo />
        <nav className="site-nav" aria-label="Public">
          {PUBLIC.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="bar-actions">
          <ThemeToggle />
          {user ? (
            <Link className="btn btn-ink" href="/desk">
              Open the desk
            </Link>
          ) : (
            <Link className="btn btn-ink" href="/login">
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter({ supportEmail, roomName }: { supportEmail: string; roomName: string }) {
  return (
    <footer className="site-footer">
      <div className="footer-row">
        <p style={{ maxWidth: "42rem", margin: 0 }}>
          {BOUNDARY} {roomName}. Software contact: Imran Ahmed, <a href="mailto:me@imrandev.bd">me@imrandev.bd</a>. Room
          mail: {supportEmail}.
        </p>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/the-desk">The desk</Link>
          <Link href="/boundaries">Boundaries</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Access</Link>
          <a href="https://github.com/imranbru99">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}

const DESK = [
  ["/desk", "Desk"],
  ["/sentences", "Sentences"],
  ["/sentences/new", "New slip"],
  ["/filings", "Filings"],
  ["/passed", "Passed"],
  ["/held", "Held"],
  ["/calendar", "Calendar"],
  ["/export", "CSV"],
  ["/guide", "Guide"],
  ["/notices", "Notices"],
  ["/profile", "Profile"],
  ["/settings", "Preferences"],
] as const;

const ADMIN = [
  ["/admin", "Overview"],
  ["/admin/sentences", "Sentences"],
  ["/admin/users", "People"],
  ["/admin/roles", "Roles"],
  ["/admin/permissions", "Permissions"],
  ["/admin/jobs", "Jobs"],
  ["/admin/blog", "Journal"],
  ["/admin/contacts", "Messages"],
  ["/admin/notices", "Notices"],
  ["/admin/audit", "Audit"],
  ["/admin/settings", "Settings"],
  ["/admin/pricing", "Pricing"],
  ["/admin/testimonials", "Notes"],
  ["/admin/charts", "Charts"],
  ["/admin/media", "Media"],
  ["/admin/export", "CSV"],
] as const;

function activeHref(path: string, links: readonly (readonly [string, string])[]) {
  return links
    .filter(([href]) => path === href || (href !== "/admin" && href !== "/desk" && path.startsWith(`${href}/`)))
    .sort((a, b) => b[0].length - a[0].length)[0]?.[0];
}

export function DeskShell({
  user,
  path,
  mode,
  children,
}: {
  user: SessionUser;
  path: string;
  mode: "desk" | "admin";
  children: React.ReactNode;
}) {
  const links = mode === "admin" ? ADMIN : DESK;
  const current = activeHref(path, links) || (mode === "admin" ? "/admin" : "/desk");
  return (
    <div className="desk">
      <aside className="spine">
        <Logo href={mode === "admin" ? "/admin" : "/desk"} />
        <p className="small" style={{ margin: "0.8rem 0 0" }}>
          {user.name}
        </p>
        <p className="small muted" style={{ margin: 0 }}>
          {roleLabel(user.role)}
        </p>
        <nav aria-label={mode === "admin" ? "Admin" : "Desk"}>
          {links.map(([href, label]) => (
            <Link key={href} className="nav-link" href={href} aria-current={href === current ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="cluster" style={{ marginTop: "auto" }}>
          {mode === "desk" && isDeskRole(user.role) ? (
            <Link className="btn btn-ghost" href="/admin">
              Admin
            </Link>
          ) : null}
          {mode === "admin" ? (
            <Link className="btn btn-ghost" href="/desk">
              Desk
            </Link>
          ) : null}
          <ThemeToggle />
          <form action={logout}>
            <button className="btn btn-line" type="submit">
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <div>
        <main id="main" className="desk-main">
          {children}
        </main>
      </div>
    </div>
  );
}
