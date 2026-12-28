"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { HeaderClientProps } from "@/lib/header-nav-data";
import { kontaktNav } from "@/lib/navigation";
import { LocaleLink, useLocalizedPathname } from "@/lib/i18n/locale-link";
import { BrandLogo } from "@/components/BrandLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { MobileNavSummaryRow } from "@/components/MobileNavSummaryRow";
import { HeaderInquiryCta } from "@/components/HeaderInquiryCta";
import { installMenuDisclosureMotion } from "@/lib/menu-disclosure-motion";

const ServiceMegaMenu = dynamic(
  () => import("@/components/ServiceMegaMenu").then((mod) => mod.ServiceMegaMenu),
  { loading: () => null }
);
const MobileServiceMegaGroups = dynamic(
  () => import("@/components/ServiceMegaMenu").then((mod) => mod.MobileServiceMegaGroups),
  { loading: () => null }
);
const ExperienceMegaMenu = dynamic(
  () => import("@/components/ExperienceMegaMenu").then((mod) => mod.ExperienceMegaMenu),
  { loading: () => null }
);
const MobileExperienceMegaGroups = dynamic(
  () => import("@/components/ExperienceMegaMenu").then((mod) => mod.MobileExperienceMegaGroups),
  { loading: () => null }
);
const ONasMegaMenu = dynamic(
  () => import("@/components/ONasMegaMenu").then((mod) => mod.ONasMegaMenu),
  { loading: () => null }
);
const MobileONasMegaGroups = dynamic(
  () => import("@/components/ONasMegaMenu").then((mod) => mod.MobileONasMegaGroups),
  { loading: () => null }
);

function useDelayedHover(delayMs = 240) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    },
    []
  );

  const openMenu = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setOpen(true);
  };

  const scheduleClose = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setOpen(false);
      timerRef.current = null;
    }, delayMs);
  };

  const closeNow = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    setOpen(false);
  };

  return { open, openMenu, scheduleClose, closeNow };
}

export function HeaderClient({
  labels: t,
  vibrationInquiry,
  enquiries,
  experienceMegaGroups,
  salesLink,
  careersLink,
  serviceMegaGroups,
  oNasMegaGroups
}: HeaderClientProps) {
  const pathname = useLocalizedPathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const servicesMenu = useDelayedHover();
  const experienceMenu = useDelayedHover();
  const aboutMenu = useDelayedHover();
  const [mounted, setMounted] = useState(false);
  const mobileSheetRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen || !mobileSheetRef.current) return;
    return installMenuDisclosureMotion(mobileSheetRef.current);
  }, [menuOpen]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeMobileOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeMobileOnDesktop);
    return () => desktop.removeEventListener("change", closeMobileOnDesktop);
  }, []);

  useEffect(() => {
    const header = document.querySelector<HTMLElement>("header.site-header");
    if (!header) return;

    let frame = 0;
    let lastHeight = 0;
    const observer = new ResizeObserver(([entry]) => {
      // The observer supplies the measured size after layout. Avoid a forced
      // layout read and duplicate writes when logo/font loading changes height.
      const height = Math.ceil(entry.borderBoxSize[0]?.blockSize ?? entry.contentRect.height);
      if (height <= 0 || height === lastHeight) return;
      lastHeight = height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.documentElement.style.setProperty("--site-header-offset", `${height}px`);
      });
    });
    observer.observe(header);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    servicesMenu.closeNow();
    experienceMenu.closeNow();
    aboutMenu.closeNow();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        mobileToggleRef.current?.focus();
        return;
      }

      if (e.key !== "Tab") return;
      const focusable = mobileSheetRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), summary, input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeButton = mobileSheetRef.current?.querySelector<HTMLButtonElement>(".nav-mobile-close");
    closeButton?.focus();
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    mobileToggleRef.current?.focus();
  };

  const currentPath = pathname.replace(/\/$/, "");
  const directLinks = (mobile = false) => (
    <div className="nav-direct-links">
      <LocaleLink
        href={salesLink.href}
        aria-current={currentPath === salesLink.href ? "page" : undefined}
        onClick={mobile ? closeMenu : undefined}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="2" y="4" width="20" height="14" rx="2" />
          <path d="M5 11h3l2-4 3 8 2-4h4M8 21h8" />
        </svg>
        {salesLink.label}
      </LocaleLink>
      <LocaleLink
        href={careersLink.href}
        aria-current={currentPath === careersLink.href ? "page" : undefined}
        onClick={mobile ? closeMenu : undefined}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12l10 2 10-2M12 13v3" />
        </svg>
        {careersLink.label}
      </LocaleLink>
    </div>
  );

  const mobileMenu =
    mounted && menuOpen
      ? createPortal(
          <div
            id="mobile-menu"
            className="nav-mobile-portal"
            role="dialog"
            aria-modal="true"
            aria-label={t.mobileMenu}
          >
            <div className="nav-mobile-backdrop" aria-hidden onClick={closeMenu} />
            <div className="nav-mobile-sheet" ref={mobileSheetRef}>
              <div className="nav-mobile-sheet-head">
                <div className="nav-mobile-brand">
                  <LocaleLink href="/" className="nav-mobile-logo" onClick={closeMenu} aria-label={t.homeAria}>
                    <BrandLogo className="nav-mobile-logo-img" />
                  </LocaleLink>
                  <p className="nav-mobile-tagline brand-tagline">{t.brandTagline}</p>
                </div>
                <button
                  type="button"
                  className="nav-mobile-close"
                  onClick={closeMenu}
                  aria-label={t.closeMenu}
                >
                  ×
                </button>
              </div>
              <nav className="nav-mobile-nav" aria-label={t.navAria}>
                <section className="nav-mobile-services" aria-label={t.services}>
                  <p className="nav-mobile-section-label">{t.services}</p>
                  <MobileServiceMegaGroups groups={serviceMegaGroups} onNavigate={closeMenu} topLevel />
                  <LocaleLink href="/sluzby" className="nav-mobile-overview" onClick={closeMenu}>
                    {t.servicesOverview}
                  </LocaleLink>
                </section>
                {directLinks(true)}
                <details className="nav-mobile-details">
                  <summary>
                    <MobileNavSummaryRow>{t.experience}</MobileNavSummaryRow>
                  </summary>
                  <LocaleLink href="/reference" className="nav-mobile-overview" onClick={closeMenu}>
                    {t.experience}
                  </LocaleLink>
                  <div className="nav-mobile-sub nav-mobile-sub--mega">
                    <MobileExperienceMegaGroups groups={experienceMegaGroups} onNavigate={closeMenu} />
                  </div>
                </details>
                <details className="nav-mobile-details">
                  <summary>
                    <MobileNavSummaryRow>{t.about}</MobileNavSummaryRow>
                  </summary>
                  <LocaleLink href="/o-spolecnosti-naturchem" className="nav-mobile-overview" onClick={closeMenu}>
                    {t.aboutOverview}
                  </LocaleLink>
                  <div className="nav-mobile-sub nav-mobile-sub--mega">
                    <MobileONasMegaGroups groups={oNasMegaGroups} onNavigate={closeMenu} />
                  </div>
                </details>
                <LocaleLink href={kontaktNav.href} className="nav-mobile-link" onClick={closeMenu}>
                  {t.contact}
                </LocaleLink>
              </nav>
              <div className="nav-mobile-sheet-foot">
                <div className="nav-mobile-lang-row">
                  <LanguageSwitcher />
                </div>
                <HeaderInquiryCta className="button nav-mobile-cta" labels={t} pathname={pathname} enquiries={enquiries} vibrationInquiry={vibrationInquiry} onClick={closeMenu} />
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div className="container nav">
        <LocaleLink href="/" aria-label={`${t.homeAria} — ${t.brandTagline}`} className="nav-brand">
          <span className="brand-mark">
            <BrandLogo className="brand-logo-img" />
            <span className="brand-tagline">{t.brandTagline}</span>
          </span>
        </LocaleLink>

          <nav className="nav-links nav-desktop" aria-label={t.navAria}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return;
              const trigger = (event.target as HTMLElement).closest(".nav-mega-wrap")?.querySelector<HTMLAnchorElement>(".nav-item-link");
              trigger?.focus();
              servicesMenu.closeNow();
              experienceMenu.closeNow();
              aboutMenu.closeNow();
            }}
          >
            <div
              className="nav-mega-wrap"
              onMouseEnter={servicesMenu.openMenu}
              onMouseLeave={servicesMenu.scheduleClose}
              onFocusCapture={servicesMenu.openMenu}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  servicesMenu.scheduleClose();
                }
              }}
            >
              <LocaleLink
                className="nav-item-link"
                href="/sluzby"
                aria-expanded={servicesMenu.open}
                aria-controls="nav-mega-sluzby"
              >
                {t.services}
              </LocaleLink>
              {servicesMenu.open ? (
                <div
                  className="nav-mega-flyout"
                  onMouseEnter={servicesMenu.openMenu}
                  onMouseLeave={servicesMenu.scheduleClose}
                >
                  <ServiceMegaMenu labels={t} serviceMegaGroups={serviceMegaGroups} />
                </div>
              ) : null}
            </div>
            <div
              className="nav-mega-wrap"
              onMouseEnter={experienceMenu.openMenu}
              onMouseLeave={experienceMenu.scheduleClose}
              onFocusCapture={experienceMenu.openMenu}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  experienceMenu.scheduleClose();
                }
              }}
            >
              <LocaleLink
                className="nav-item-link"
                href="/reference"
                aria-expanded={experienceMenu.open}
                aria-controls="nav-mega-zkusenosti"
              >
                {t.experience}
              </LocaleLink>
              {experienceMenu.open ? (
                <div
                  className="nav-mega-flyout"
                  onMouseEnter={experienceMenu.openMenu}
                  onMouseLeave={experienceMenu.scheduleClose}
                >
                  <ExperienceMegaMenu
                    labels={t}
                    experienceMegaGroups={experienceMegaGroups}
                  />
                </div>
              ) : null}
            </div>
            <div
              className="nav-mega-wrap"
              onMouseEnter={aboutMenu.openMenu}
              onMouseLeave={aboutMenu.scheduleClose}
              onFocusCapture={aboutMenu.openMenu}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  aboutMenu.scheduleClose();
                }
              }}
            >
              <LocaleLink
                className="nav-item-link"
                href="/o-spolecnosti-naturchem"
                aria-expanded={aboutMenu.open}
                aria-controls="nav-mega-o-nas"
              >
                {t.about}
              </LocaleLink>
              {aboutMenu.open ? (
                <div
                  className="nav-mega-flyout"
                  onMouseEnter={aboutMenu.openMenu}
                  onMouseLeave={aboutMenu.scheduleClose}
                >
                  <ONasMegaMenu labels={t} oNasMegaGroups={oNasMegaGroups} />
                </div>
              ) : null}
            </div>
            <LocaleLink href={kontaktNav.href}>{t.contact}</LocaleLink>
            {directLinks()}
          </nav>

          <HeaderInquiryCta className="button nav-cta-main" labels={t} pathname={pathname} enquiries={enquiries} vibrationInquiry={vibrationInquiry} />
            <button
              ref={mobileToggleRef}
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className="sr-only">{menuOpen ? t.closeMenu : t.openMenu}</span>
              <span className={`nav-toggle-bars${menuOpen ? " is-open" : ""}`} aria-hidden>
                <span />
                <span />
                <span />
              </span>
            </button>
      </div>

      {mobileMenu}
    </>
  );
}
