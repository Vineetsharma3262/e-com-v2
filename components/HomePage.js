"use client";

import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { ShopGrid } from "@/components/ShopGrid";
import { useShop } from "@/components/ShopProvider";
import { collectionStats, collections, spotlight } from "@/lib/catalog";
import { formatINR, site } from "@/lib/site";

const ticker = ["CUT IN INDIA", "भारत का कपड़ा", "UPI OR CASH", "FREE OVER ₹299", "SEVEN-DAY RETURNS", "TEES · SHIRTS · SUITS"];

export function HomePage() {
  const { t, addItem, setCartOpen } = useShop();

  return (
    <>
      <section>
        <div className="mx-auto grid min-h-[calc(100vh-7.5rem)] max-w-7xl lg:grid-cols-2">
          <div className="flex flex-col justify-end px-4 py-16 lg:px-8 lg:py-20">
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-muted">{t("heroBadge")}</p>
            <h1 className="mt-6 max-w-xl font-serif text-6xl leading-[0.92] sm:text-7xl xl:text-8xl">
              {t("heroBefore")}
              <span className="italic text-accent">{t("heroEm")}</span>
              {t("heroAfter")}
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">{t("heroBody")}</p>
            <div className="mt-10 flex flex-wrap gap-8 text-[12px] font-medium uppercase tracking-[0.2em]">
              <Link href="/collections/women" className="border-b border-ink pb-1">
                {t("shopWomen")}
              </Link>
              <Link href="/collections/men" className="border-b border-line pb-1 text-muted hover:border-ink hover:text-ink">
                {t("shopMen")}
              </Link>
            </div>
            <dl className="mt-16 flex max-w-lg gap-10 border-t border-line pt-6">
              {[
                [t("stat30"), t("stat30l")],
                [t("statPrice"), t("statPricel")],
                [t("statIndia"), t("statIndial")],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-serif text-3xl">{value}</dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative min-h-[28rem] border-l border-line">
            <img src="/images/angles/women-suit2-08-1.jpg" alt="Woman in a beige suit" className="absolute inset-0 h-full w-full object-cover object-top" />
          </div>
        </div>
      </section>

      <ul className="grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Free shipping", "On orders over ₹299"],
          ["Seven days", "To return, easily"],
          ["UPI or cash", "Pay the way India does"],
          ["Checked", "Before it leaves us"],
        ].map(([strong, rest]) => (
          <li key={strong} className="border-line px-6 py-8 sm:border-l first:border-l-0">
            <p className="text-[12px] font-medium uppercase tracking-[0.2em]">{strong}</p>
            <p className="mt-2 text-sm text-muted">{rest}</p>
          </li>
        ))}
      </ul>

      <section className="mx-auto max-w-7xl px-4 py-24 lg:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted">{t("shopBy")}</p>
        <h2 className="mt-3 font-serif text-5xl sm:text-6xl">{t("findFit")}</h2>
        <div className="mt-12">
          {collections.map((collection, index) => {
            const stats = collectionStats(collection.slug);
            const title = t(collection.slug === "men" ? "mensClothing" : collection.slug === "women" ? "womensClothing" : collection.slug);
            const flip = index % 2 === 1;
            return (
              <Link key={collection.slug} href={`/collections/${collection.slug}`} className="group grid border-t border-line last:border-b md:grid-cols-2">
                <div className={`relative min-h-80 ${flip ? "md:order-2" : ""}`}>
                  <img src={collection.image} alt="" className="absolute inset-0 h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.02]" />
                </div>
                <div className="flex flex-col justify-end px-2 py-10 md:px-12">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-muted">
                    {stats.count} {t("stylesFrom")} {formatINR(stats.from)}
                  </p>
                  <h3 className="mt-3 font-serif text-5xl">{title}</h3>
                  <p className="mt-4 max-w-sm text-muted">{collection.blurb}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-7xl items-center md:grid-cols-[0.9fr_1.1fr]">
          <div className="px-4 py-16 lg:px-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-saffron">{t("spotlightKicker")}</p>
            <h2 className="mt-4 font-serif text-5xl leading-none sm:text-6xl">{spotlight.name}</h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">{spotlight.description}</p>
            <p className="mt-6 font-serif text-3xl">
              {formatINR(spotlight.price)} <span className="ml-2 font-sans text-sm text-muted">{t("inclTax")}</span>
            </p>
            <div className="mt-8 flex gap-6 text-[12px] font-medium uppercase tracking-[0.18em]">
              <button
                type="button"
                onClick={() => {
                  addItem(spotlight.slug, spotlight.sizes[0], 1);
                  setCartOpen(true);
                }}
                className="border-b border-ink pb-1"
              >
                {t("addToCart")}
              </button>
              <Link href={`/products/${spotlight.slug}`} className="border-b border-line pb-1 text-muted hover:border-ink hover:text-ink">
                {t("viewDetails")}
              </Link>
            </div>
          </div>
          <img src={spotlight.image} alt={spotlight.name} className="h-full max-h-[40rem] w-full object-cover object-top" />
        </div>
      </section>

      <div className="overflow-hidden border-b border-line py-4 text-muted">
        <div className="animate-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {[...ticker, ...ticker].map((item, index) => (
                <li key={`${copy}-${item}-${index}`} className="px-6 text-[11px] uppercase tracking-[0.28em]">
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section id="shop" className="relative py-24">
        <span id="men" className="absolute top-0" aria-hidden />
        <span id="women" className="absolute top-0" aria-hidden />
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ShopGrid />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-7xl md:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col justify-center px-4 py-20 lg:px-16">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">{t("occasionKicker")}</p>
            <h2 className="mt-4 font-serif text-6xl italic leading-[0.95]">{t("occasionTitle")}</h2>
            <p className="mt-6 max-w-sm text-muted">{t("occasionBody")}</p>
            <Link href="/collections/women" className="mt-8 w-fit border-b border-ink pb-1 text-[12px] uppercase tracking-[0.18em]">
              {t("shopEdit")}
            </Link>
          </div>
          <img src="/images/editorial.jpg" alt="Model in a flowing floral gown" className="h-full min-h-[28rem] w-full object-cover" />
        </div>
      </section>

      <section className="border-t border-line py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted">{t("whyKicker")}</p>
          <h2 className="mt-3 max-w-xl font-serif text-5xl">{t("whyTitle")}</h2>
          <p className="mt-4 max-w-xl text-muted">{t("whyBody")}</p>
          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {[
              ["/images/rack.jpg", "A rail of neutral-toned clothes", "why1k", "why1t", "why1b"],
              ["/images/atelier.jpg", "Blouses and shirts on wooden hangers", "why2k", "why2t", "why2b"],
              ["/images/store.jpg", "Inside a menswear store", "why3k", "why3t", "why3b"],
            ].map(([src, alt, k, title, body]) => (
              <article key={k}>
                <img src={src} alt={alt} className="aspect-[5/4] w-full object-cover" />
                <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-saffron">{t(k)}</p>
                <h3 className="mt-2 font-serif text-3xl">{t(title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(body)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-line py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted">{t("faqKicker")}</p>
            <h2 className="mt-3 font-serif text-5xl">{t("faqTitle")}</h2>
            <p className="mt-6 text-sm text-muted">
              {t("faqStill")}{" "}
              <a className="text-accent underline underline-offset-4" href={`tel:${site.phoneTel}`}>
                {site.phoneDisplay}
              </a>{" "}
              {t("faqOr")}{" "}
              <a className="text-accent underline underline-offset-4" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              .
            </p>
          </div>
          <FaqList />
        </div>
      </section>
    </>
  );
}
