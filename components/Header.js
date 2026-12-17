"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Search, Sun, UserRound, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useShop } from "@/components/ShopProvider";
import { site } from "@/lib/site";

const links = [
  { href: "/collections/men", key: "men" },
  { href: "/collections/women", key: "women" },
  { href: "/contact", key: "contact" },
];

function DesktopNav({ t }) {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-7 lg:flex">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`text-[12px] font-medium uppercase tracking-[0.22em] ${pathname === link.href ? "text-accent" : "text-ink/80 hover:text-accent"}`}
        >
          {t(link.key)}
        </Link>
      ))}
    </nav>
  );
}

function DesktopNavFallback({ t }) {
  return (
    <nav className="hidden items-center gap-7 lg:flex">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="text-[12px] font-medium uppercase tracking-[0.22em] text-ink/80">
          {t(link.key)}
        </Link>
      ))}
    </nav>
  );
}

export function Header() {
  const { t, lang, setLang, toggleTheme, count, setCartOpen, setSearchOpen, menuOpen, setMenuOpen, user } = useShop();
  const accountHref = user ? "/account" : "/login?next=/account";
  const [langOpen, setLangOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-md">
      <p className="border-b border-line px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.28em] text-muted">{t("announcement")}</p>
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 py-4 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Suspense fallback={<DesktopNavFallback t={t} />}>
          <DesktopNav t={t} />
        </Suspense>
        <Link href="/" aria-label={`${site.name} home`} className="justify-self-start lg:justify-self-center">
          <Logo />
        </Link>
        <div className="flex items-center justify-end gap-1">
          <div className="relative">
            <button
              type="button"
              className="hidden items-center gap-1 px-2 text-[12px] font-medium uppercase tracking-[0.16em] text-muted hover:text-ink xl:flex"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((open) => !open)}
            >
              {lang === "hi" ? t("hindi") : t("english")}
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full z-20 mt-3 min-w-36 border border-line bg-card py-1">
                {[
                  ["en", "english"],
                  ["hi", "hindi"],
                ].map(([code, key]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => {
                      setLang(code);
                      setLangOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-left text-sm hover:bg-bg-alt ${lang === code ? "text-accent" : ""}`}
                  >
                    {t(key)}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button type="button" onClick={toggleTheme} aria-label={t("toggleTheme")} className="p-2 text-muted hover:text-ink">
            <Sun className="hidden h-5 w-5 dark:block" />
            <Moon className="h-5 w-5 dark:hidden" />
          </button>
          <Link href="/#shop" className="hidden px-2 text-[12px] font-medium uppercase tracking-[0.18em] xl:inline">
            {t("shopNow")}
          </Link>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
            aria-label={t("search")}
            className="hidden p-2 hover:text-accent sm:block"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link href={accountHref} aria-label={user ? user.name : t("loginAction")} className="p-2 hover:text-accent">
            <UserRound className="h-5 w-5" />
          </Link>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setCartOpen(true);
            }}
            aria-label={`${t("openCart")}, ${count} items`}
            className="relative p-2 hover:text-accent"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
              <path d="M5 7h14l-1.5 12h-11z" strokeLinejoin="round" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {count > 0 && <span className="absolute right-0 top-0 text-[10px] font-semibold text-accent">{count}</span>}
          </button>
          <button
            type="button"
            className="p-2 lg:hidden"
            aria-expanded={menuOpen}
            aria-label={t("toggleMenu")}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="border-t border-line lg:hidden">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
            className="flex w-full items-center gap-2 border-b border-line px-4 py-3 text-left text-sm uppercase tracking-[0.16em] sm:hidden"
          >
            <Search className="h-4 w-4" />
            {t("search")}
          </button>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={closeMenu} className="block border-b border-line px-4 py-3.5 text-sm uppercase tracking-[0.16em]">
              {t(link.key)}
            </Link>
          ))}
          <Link href={accountHref} onClick={closeMenu} className="block border-b border-line px-4 py-3.5 text-sm uppercase tracking-[0.16em]">
            {user ? t("profile") : t("loginAction")}
          </Link>
          <div className="flex gap-4 px-4 py-3 text-sm uppercase tracking-[0.16em]">
            <button type="button" onClick={() => setLang("en")} className={lang === "en" ? "text-accent" : "text-muted"}>
              English
            </button>
            <button type="button" onClick={() => setLang("hi")} className={lang === "hi" ? "text-accent" : "text-muted"}>
              हिन्दी
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
