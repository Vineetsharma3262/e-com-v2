"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { useShop } from "@/components/ShopProvider";
import { site } from "@/lib/site";

const shopLinks = [
  ["/collections/men", "mensClothing"],
  ["/collections/women", "womensClothing"],
  ["/collections/all", "allProducts"],
  ["/account", "profile"],
];

const helpLinks = [
  ["/about", "about"],
  ["/contact", "contactUs"],
  ["/terms#shipping", "shippingPolicy"],
  ["/terms#returns", "returnsPolicy"],
  ["/terms#cancellation", "cancellations"],
  ["/order-tracking", "trackOrder"],
  ["/privacy", "privacy"],
  ["/terms", "terms"],
];

export function Footer() {
  const { t } = useShop();
  const [done, setDone] = useState(false);

  return (
    <footer className="mt-8 border-t border-line bg-bg text-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">{t("footerBlurb")}</p>
          <div className="mt-6 flex gap-5 text-[11px] uppercase tracking-[0.18em] text-muted">
            <a href={site.instagram} className="hover:text-accent">Instagram</a>
            <a href={site.facebook} className="hover:text-accent">Facebook</a>
          </div>
        </div>
        <div>
          <h4 className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-saffron">{t("shop")}</h4>
          <ul className="space-y-2.5 text-sm">
            {shopLinks.map(([href, key]) => (
              <li key={href}>
                <Link className="hover:text-accent" href={href}>{t(key)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-saffron">{t("help")}</h4>
          <ul className="space-y-2.5 text-sm">
            {helpLinks.map(([href, key]) => (
              <li key={href}>
                <Link className="hover:text-accent" href={href}>{t(key)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-[11px] font-medium uppercase tracking-[0.22em] text-saffron">{t("contact")}</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <a href={`tel:${site.phoneTel}`} className="hover:text-ink">{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} className="hover:text-ink">{t("chatWa")}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all hover:text-ink">{site.email}</a>
            </li>
            <li>
              {site.addressLines[0]}
              <br />
              {site.addressLines[1]}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <h4 className="max-w-md font-serif text-4xl leading-tight">{t("newsletter")}</h4>
          {done ? (
            <p className="text-sm text-accent">{t("subscribed")}</p>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setDone(true);
              }}
              className="flex w-full max-w-sm items-end gap-3 border-b border-ink pb-2"
            >
              <label htmlFor="footer-email" className="sr-only">{t("email")}</label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder={t("email")}
                className="min-w-0 flex-1 bg-transparent py-1 text-sm placeholder:text-muted focus:outline-none"
              />
              <button type="submit" className="text-[11px] uppercase tracking-[0.18em]">
                {t("subscribe")}
              </button>
            </form>
          )}
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-5 text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row lg:px-8">
          <p>{t("rights")}</p>
          <p>{t("payments")}</p>
        </div>
      </div>
    </footer>
  );
}
