"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { premiumEase, transitions } from "@/lib/motion";
import { cn } from "@/lib/utils";

const navigationItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
] as const;

const panelVariants = {
  closed: { opacity: 0, y: "-4%" },
  open: {
    opacity: 1,
    y: 0,
    transition: { ...transitions.default, staggerChildren: 0.045, delayChildren: 0.08 },
  },
  exit: { opacity: 0, y: "-3%", transition: { duration: 0.35, ease: premiumEase } },
} satisfies Variants;

const linkVariants = {
  closed: { opacity: 0, y: -12 },
  open: { opacity: 1, y: 0, transition: { duration: 0.42, ease: premiumEase } },
} satisfies Variants;

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback((restoreFocus = false) => {
    setIsMenuOpen(false);
    if (restoreFocus) window.setTimeout(() => menuButtonRef.current?.focus(), 0);
  }, []);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 16);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const sections = navigationItems
      .map(({ href }) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-22% 0px -62%", threshold: [0, 0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusable?.[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab" || !focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const closeAtDesktop = (event: MediaQueryListEvent) => event.matches && closeMenu();
    desktopQuery.addEventListener("change", closeAtDesktop);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener("change", closeAtDesktop);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu, isMenuOpen]);

  const navigateToSection = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector<HTMLElement>(href);
    closeMenu();
    if (!target) return;

    event.preventDefault();
    const offset = 112;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", href);
    setActiveSection(href.slice(1));
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...transitions.slow, duration: 0.6 }}
        className="sticky top-5 z-50 px-3 sm:px-5"
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            "glass-surface mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between rounded-full px-3 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-normal sm:px-4 xl:px-5",
            isScrolled ? "border-white/70 bg-white/[0.94] shadow-card backdrop-blur-2xl" : "bg-white/[0.76]",
          )}
        >
          <a
            href="#home"
            onClick={(event) => navigateToSection(event, "#home")}
            className="shrink-0 rounded-button px-2 py-2 text-[0.94rem] font-semibold tracking-[-0.025em] text-ink transition-colors duration-fast hover:text-primary sm:text-base"
            aria-label="Ambeshwari Ma'am — Home"
          >
            Ambeshwari Ma&apos;am
          </a>

          <div className="hidden items-center xl:flex" aria-label="Main menu">
            {navigationItems.map(({ label, href }) => {
              const isActive = activeSection === href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(event) => navigateToSection(event, href)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative rounded-full px-3.5 py-2 text-[0.84rem] font-medium transition-colors duration-fast focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20",
                    isActive ? "text-primary" : "text-ink-muted hover:text-ink",
                  )}
                >
                  <motion.span whileHover={{ y: -2 }} transition={transitions.fast} className="relative z-10 block">
                    {label}
                  </motion.span>
                  {isActive && (
                    <motion.span
                      layoutId="desktop-active-navigation"
                      className="absolute inset-x-3 bottom-1 h-px bg-primary"
                      transition={{ ...transitions.fast, duration: 0.35 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <motion.div whileHover={{ y: -2 }} transition={transitions.fast}>
              <Button asChild className="min-h-11 px-3.5 text-xs sm:px-5 sm:text-sm">
                <a href="#contact" onClick={(event) => navigateToSection(event, "#contact")}>
                  <span className="sm:hidden">Free Demo</span>
                  <span className="hidden sm:inline">Schedule a Free Demo</span>
                </a>
              </Button>
            </motion.div>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="glass-surface relative flex size-11 items-center justify-center rounded-full text-ink transition-colors duration-fast hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 xl:hidden"
            >
              <span className="sr-only">{isMenuOpen ? "Close menu" : "Open menu"}</span>
              <span className="relative block size-5" aria-hidden="true">
                <motion.span
                  className="absolute left-0 top-[6px] h-[1.5px] w-5 rounded-full bg-current"
                  animate={isMenuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }}
                  transition={{ ...transitions.fast, duration: 0.35 }}
                />
                <motion.span
                  className="absolute left-0 top-[13px] h-[1.5px] w-5 rounded-full bg-current"
                  animate={isMenuOpen ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }}
                  transition={{ ...transitions.fast, duration: 0.35 }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            variants={panelVariants}
            initial="closed"
            animate="open"
            exit="exit"
            className="fixed inset-0 z-40 flex bg-white/[0.94] px-6 pb-8 pt-32 backdrop-blur-2xl xl:hidden"
          >
            <div className="mx-auto flex w-full max-w-lg flex-col">
              <motion.p variants={linkVariants} className="mb-6 text-caption font-semibold uppercase tracking-[0.16em] text-primary">
                Explore
              </motion.p>
              <div className="flex flex-col">
                {navigationItems.map(({ label, href }, index) => {
                  const isActive = activeSection === href.slice(1);
                  return (
                    <motion.a
                      key={href}
                      variants={linkVariants}
                      href={href}
                      onClick={(event) => navigateToSection(event, href)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group flex min-h-14 items-center justify-between border-b border-line py-3 text-2xl font-medium tracking-[-0.03em] transition-colors duration-fast sm:text-3xl",
                        isActive ? "text-primary" : "text-ink hover:text-primary",
                      )}
                    >
                      <span>{label}</span>
                      <span className="font-secondary text-caption font-medium tracking-normal text-ink-muted" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </motion.a>
                  );
                })}
              </div>
              <motion.div variants={linkVariants} className="mt-auto pt-8">
                <Button asChild size="large" className="w-full">
                  <a href="#contact" onClick={(event) => navigateToSection(event, "#contact")}>Schedule a Free Demo</a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
