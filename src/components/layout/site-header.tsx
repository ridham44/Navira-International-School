"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { Logo } from "@/components/brand/logo";
import { AcademicsMegaMenu, SimpleDropdown } from "@/components/layout/nav-panels";
import { MobileNav } from "@/components/layout/mobile-nav";
import { CtaLink } from "@/components/ui/cta";
import { mainNav, type NavItem } from "@/config/navigation";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string, item: NavItem) {
  if (item.href === "/") return pathname === "/";
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    // Hide on fast downward scroll past the hero; reveal on any upward scroll.
    if (y > 520 && y - prev > 4 && !open) setHidden(true);
    else if (prev - y > 4 || y < 520) setHidden(false);
  });

  const close = useCallback(() => setOpen(null), []);

  // Close menus whenever the route changes (and when Activity hides the page).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
  }
  useLayoutEffect(() => () => setOpen(null), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  const openNow = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  const solid = scrolled || open !== null;

  return (
    <motion.header
      ref={headerRef}
      initial={false}
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
      onPointerLeave={closeSoon}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-midnight focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <div
        className={cn(
          "relative transition-[background-color,box-shadow,backdrop-filter] duration-500",
          solid
            ? "bg-white/85 shadow-[0_1px_0_rgb(7_27_58/0.06),0_12px_40px_-24px_rgb(7_27_58/0.25)] backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <div
          className={cn(
            "hidden overflow-hidden border-b transition-[height,opacity,border-color] duration-500 xl:block",
            scrolled ? "h-0 border-transparent opacity-0" : "h-9 border-midnight/6 opacity-100",
          )}
        >
          <div className="container-x flex h-9 items-center justify-between text-[0.75rem]">
            <p className="flex items-center gap-3 text-haze">
              <span lang="sa" className="font-sanskrit text-[0.85rem] text-gold-deep">
                {site.motto.devanagari}
              </span>
              <span aria-hidden className="h-3 w-px bg-midnight/15" />
              <span className="tracking-wide">{site.tagline}</span>
            </p>
            <ul className="flex items-center gap-6">
              {mainNav
                .filter((i) => i.utility)
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onNavigate={close}
                      aria-current={isActive(pathname, item) ? "page" : undefined}
                      className={cn(
                        "link-underline transition-colors",
                        isActive(pathname, item) ? "text-midnight" : "text-haze hover:text-midnight",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/faqs" onNavigate={close} className="link-underline text-haze transition-colors hover:text-midnight">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div
          className={cn(
            "container-x flex items-center justify-between gap-6 transition-[height] duration-500",
            scrolled ? "h-[4.25rem]" : "h-[var(--header-h)]",
          )}
        >
          <Logo priority onNavigate={close} />

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.filter((i) => !i.utility).map((item) => {
                const active = isActive(pathname, item);
                const expanded = open === item.label;
                return (
                  <li
                    key={item.label}
                    className="relative"
                    onPointerEnter={() => (item.children ? openNow(item.label) : closeSoon())}
                  >
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onNavigate={close}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative rounded-full px-3 py-2 font-display text-[0.875rem] font-medium tracking-[-0.005em] whitespace-nowrap transition-colors duration-300 2xl:px-4 2xl:text-[0.9375rem]",
                          active ? "text-midnight" : "text-ink/70 hover:text-midnight",
                          item.children && "pr-1",
                        )}
                      >
                        {item.label}
                        {active && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute inset-x-3 -bottom-0.5 h-px bg-gold"
                            transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          />
                        )}
                      </Link>
                      {item.children && (
                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls={`nav-panel-${item.label.replace(/\W+/g, "-")}`}
                          aria-label={`${expanded ? "Hide" : "Show"} ${item.label} menu`}
                          onClick={() => setOpen(expanded ? null : item.label)}
                          className="grid size-6 place-items-center rounded-full text-ink/50 transition-colors hover:text-midnight"
                        >
                          <ChevronDown
                            className={cn("size-3.5 transition-transform duration-300", expanded && "rotate-180")}
                          />
                        </button>
                      )}
                    </div>
                    {!item.mega && item.children && (
                      <AnimatePresence>
                        {expanded && (
                          <SimpleDropdown
                            id={`nav-panel-${item.label.replace(/\W+/g, "-")}`}
                            items={item.children}
                            onNavigate={close}
                            onPointerEnter={() => openNow(item.label)}
                          />
                        )}
                      </AnimatePresence>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <CtaLink
              href="/admissions"
              onNavigate={close}
              size="sm"
              variant="primary"
              className="hidden sm:inline-flex"
            >
              Admissions
            </CtaLink>
            <MobileNav />
          </div>
        </div>

        <AnimatePresence>
          {open === "Academics" && (
            <AcademicsMegaMenu
              id="nav-panel-Academics"
              onNavigate={close}
              onPointerEnter={() => openNow("Academics")}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
