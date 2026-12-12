import { AdBanner } from "@/components/ad-banner";
import { AdNativeBanner } from "@/components/ad-native";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <AdNativeBanner />
      <AdBanner />
      <SiteFooter />
    </>
  );
}
