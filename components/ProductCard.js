"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useShop } from "@/components/ShopProvider";
import { saveCheckout } from "@/lib/checkout";
import { formatINR } from "@/lib/site";

export function ProductCard({ product }) {
  const { t, addItem } = useShop();
  const router = useRouter();
  const [size, setSize] = useState(product.sizes[0]);
  const [added, setAdded] = useState(false);
  const single = product.sizes.length === 1;

  function add() {
    addItem(product.slug, size, 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 900);
  }

  function buy() {
    saveCheckout({ source: "buy", lines: [{ slug: product.slug, size, qty: 1 }] });
    router.push("/checkout");
  }

  return (
    <article className="group flex flex-col">
      <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden className="relative block aspect-[3/4] overflow-hidden bg-bg-alt">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col border-b border-line py-4">
        {product.pieces > 0 && (
          <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-saffron">{product.pieces === 3 ? t("piece3") : t("piece2")}</p>
        )}
        <h3 className="font-serif text-xl leading-tight">
          <Link href={`/products/${product.slug}`} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm tracking-wide text-muted">{formatINR(product.price)}</p>
        {single ? (
          <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-muted">{size === "One size" ? t("oneSize") : size}</p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-label={`${t("size")} for ${product.name}`}>
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={size === option}
                onClick={() => setSize(option)}
                className={`border-b pb-0.5 text-[11px] uppercase tracking-[0.14em] ${
                  size === option ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}
        <div className="mt-4 flex items-center gap-4 text-[12px] font-medium uppercase tracking-[0.16em]">
          <button type="button" onClick={add} className="border-b border-line pb-0.5 hover:border-ink">
            {t("addToCart")}
          </button>
          <button type="button" onClick={buy} className="border-b border-accent pb-0.5 text-accent hover:border-accent-hover hover:text-accent-hover">
            {t("buyNow")}
          </button>
        </div>
        <span className="sr-only" aria-live="polite">
          {added ? t("added") : ""}
        </span>
      </div>
    </article>
  );
}
