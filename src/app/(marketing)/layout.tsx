import { AdBanner } from "@/components/ad-banner";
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
        className="mx-auto flex w-full max-w-6xl flex-wrap justify-center gap-x-6 gap-y-4 px-6 pb-10 pt-2"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <AdBanner key={i} />
        ))}
      </section>
      <SiteFooter />
    </>
  );
}
