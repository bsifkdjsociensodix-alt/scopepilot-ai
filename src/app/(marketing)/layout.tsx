import { AdBanner } from "@/components/ad-banner";
import { ReferralPopup } from "@/components/referral-popup";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      {/* Bottom banner strip: five banner ads together, below all content. */}
      <section
        aria-label="Advertisements"
        className="flex w-full flex-col items-center gap-5 border-t border-line bg-surface-sunken px-2 py-10 sm:px-6"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <AdBanner key={i} />
        ))}
      </section>
      <SiteFooter />
      <ReferralPopup />
    </>
  );
}
