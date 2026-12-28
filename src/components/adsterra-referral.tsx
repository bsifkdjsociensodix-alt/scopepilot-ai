/**
 * Adsterra publisher referral banner (300x250). Clicks that lead to a new
 * publisher signup earn referral commission on that publisher's earnings.
 * Plain <img> (not next/image): the creative is hotlinked from Adsterra's
 * CDN exactly as their referral snippet specifies.
 */
const HREF = "https://beta.publishers.adsterra.com/referral/UiUbgirRej";
const SRC = "https://landings-cdn.adsterratech.com/referralBanners/gif/300x250_adsterra_reff.gif";

export function AdsterraReferral() {
  return (
    <div className="flex shrink-0 justify-center overflow-hidden rounded-md border border-line bg-white">
      <a href={HREF} rel="sponsored nofollow noopener" aria-label="Adsterra referral banner">
        {/* eslint-disable-next-line @next/next/no-img-element -- hotlinked ad creative, per Adsterra snippet */}
        <img
          src={SRC}
          alt="Adsterra publisher referral banner"
          width={300}
          height={250}
          loading="lazy"
          decoding="async"
          style={{ display: "block", maxWidth: "100%", height: "auto" }}
        />
      </a>
    </div>
  );
}
