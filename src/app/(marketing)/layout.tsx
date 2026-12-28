import { AdBanner } from "@/components/ad-banner";
import { AdsterraReferral } from "@/components/adsterra-referral";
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
        className="flex w-full flex-col items-center gap-5 border-t border-line bg-surface-sunken px-6 py-10"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <AdBanner key={i} />
        ))}
      </section>
      <SiteFooter />
      {/* Referral banner at the very bottom of the page, below the footer. */}
      <section
        aria-label="Adsterra referral"
        className="flex w-full justify-center border-t border-line bg-surface-sunken px-6 py-8"
      >
        <AdsterraReferral />
      </section>
    </>
  );
}
