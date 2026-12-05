import { SiteFooter, SiteHeader } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [user, brand] = await Promise.all([getSessionUser(), publicBrand()]);
  return (
    <>
      <SiteHeader user={user} />
      <main id="main" className="site-main">
        {children}
      </main>
      <SiteFooter supportEmail={brand.supportEmail} roomName={brand.roomName} />
    </>
  );
}
