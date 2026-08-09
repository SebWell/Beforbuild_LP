"use client";

import { useEffect, useRef, useState, type JSX } from "react";
import { Icon } from "@/components/icons";
import { localizedPath, LANG_NAME, LANG_COOKIE, withLang, type Lang } from "@/lib/i18n";
import { LINKS } from "@/lib/site";

export function NavBar({
  navLinks,
  ctaLabel,
  loginLabel,
  path,
  lang,
  logoAlt,
}: {
  navLinks: [string, string][];
  ctaLabel: string;
  loginLabel: string;
  path: string;
  lang: Lang;
  logoAlt: string;
}): JSX.Element {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const signupHref = withLang(LINKS.register, lang);
  const loginHref = withLang(LINKS.app, lang);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (navRef.current) {
      navRef.current.style.boxShadow = scrolled ? "0 1px 8px rgba(0,0,0,0.06)" : "none";
      navRef.current.style.borderBottomColor = scrolled ? "var(--brand)" : "";
    }
  }, [scrolled]);

  const prefix = lang === "fr" ? "" : `/${lang}`;
  const hrefFor = (p: string) => (p.startsWith("/") ? `${prefix}${p}` : p);
  const onLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value as Lang;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
    window.location.href = localizedPath(path, next);
  };

  return (
    <>
      <nav className="navbar" ref={navRef} aria-label="Navigation principale">
        <div className="navbar-inner">
          <a href={prefix || "/"} className="navbar-logo">
            <img src="/photos/logo/beforbuild.webp" alt={logoAlt} width="404" height="127" />
          </a>
          <ul className="navbar-links">
            {navLinks.map(([href, label]) => (
              <li key={href}>
                <a href={hrefFor(href)}>{label}</a>
              </li>
            ))}
            <li>
              <div className="lang-switcher">
                <select aria-label="Langue" value={lang} onChange={onLangChange}>
                  {(["fr", "en", "es", "it", "de", "nl"] as Lang[]).map((l) => (
                    <option key={l} value={l}>
                      {LANG_NAME[l]}
                    </option>
                  ))}
                </select>
                <Icon name="chevron" size={14} />
              </div>
            </li>
            <li>
              <a href={loginHref}>{loginLabel}</a>
            </li>
            <li>
              <a href={signupHref} className="navbar-cta">
                {ctaLabel}
              </a>
            </li>
          </ul>
          <button
            className="hamburger"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "x" : "menu"} size={24} />
          </button>
        </div>
        <div className={`mobile-menu${open ? " open" : ""}`} id="mobile-menu">
          {navLinks.map(([href, label]) => (
            <a key={href} href={hrefFor(href)} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <div className="lang-switcher" style={{ display: "block", margin: "12px 0" }}>
            <select aria-label="Langue" value={lang} onChange={onLangChange}>
              {(["fr", "en", "es", "it", "de", "nl"] as Lang[]).map((l) => (
                <option key={l} value={l}>
                  {LANG_NAME[l]}
                </option>
              ))}
            </select>
            <Icon name="chevron" size={14} />
          </div>
          <a href={loginHref} onClick={() => setOpen(false)}>
            {loginLabel}
          </a>
          <a href={signupHref} className="navbar-cta" onClick={() => setOpen(false)}>
            {ctaLabel}
          </a>
        </div>
      </nav>
    </>
  );
}
