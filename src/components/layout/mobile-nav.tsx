"use client";

import { ArrowUpRight, Mail, Phone, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog } from "radix-ui";
import { useLayoutEffect, useState } from "react";

import { Logo } from "@/components/brand/logo";
import { OrbitRings } from "@/components/brand/orbit-rings";
import { CtaLink } from "@/components/ui/cta";
import { admissionsNav, mainNav } from "@/config/navigation";
import { orTBA, site } from "@/config/site";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  // Close on route change (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useLayoutEffect(() => () => setOpen(false), []);

  const close = () => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="group relative grid size-11 place-items-center rounded-full border border-midnight/12 bg-white/70 backdrop-blur transition-colors hover:border-midnight/30 xl:hidden"
        >
          <span className="flex w-[18px] flex-col items-end gap-[5px]">
            <span className="h-[1.5px] w-full rounded bg-midnight" />
            <span className="h-[1.5px] w-3/4 rounded bg-midnight transition-all duration-300 group-hover:w-full" />
            <span className="h-[1.5px] w-1/2 rounded bg-gold transition-all duration-300 group-hover:w-full" />
          </span>
        </button>
      </Dialog.Trigger>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[60] bg-midnight/40 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                initial={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2.5rem)" }}
                animate={{ clipPath: "circle(150% at calc(100% - 2.75rem) 2.5rem)" }}
                exit={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2.5rem)", transition: { duration: 0.45, ease: EASE } }}
                transition={{ duration: 0.7, ease: EASE }}
                className="starfield fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-midnight text-ivory"
              >
                <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                <OrbitRings tone="light" className="pointer-events-none absolute -top-40 -right-40 size-[34rem] opacity-60" />
                <div className="container-x relative flex h-20 shrink-0 items-center justify-between">
                  <Logo tone="light" onNavigate={close} />
                  <Dialog.Close
                    aria-label="Close menu"
                    className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-gold"
                  >
                    <Plus className="size-5 rotate-45" />
                  </Dialog.Close>
                </div>

                <nav aria-label="Mobile" className="container-x relative flex-1 pt-6 pb-10">
                  <ul className="divide-y divide-white/8 border-y border-white/8">
                    {mainNav.map((item, i) => {
                      const isOpen = expanded === item.label;
                      return (
                        <motion.li
                          key={item.label}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.15 + i * 0.04, duration: 0.6, ease: EASE }}
                        >
                          <div className="flex items-center justify-between">
                            <Link
                              href={item.href}
                              onNavigate={close}
                              aria-current={pathname === item.href ? "page" : undefined}
                              className={cn(
                                "flex-1 py-4 font-display text-[1.65rem] font-medium tracking-tight sm:text-3xl",
                                pathname === item.href ? "text-gold-soft" : "text-ivory",
                              )}
                            >
                              {item.label}
                            </Link>
                            {item.children && (
                              <button
                                type="button"
                                aria-expanded={isOpen}
                                aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.label}`}
                                onClick={() => setExpanded(isOpen ? null : item.label)}
                                className="grid size-10 place-items-center rounded-full border border-white/15"
                              >
                                <Plus className={cn("size-4 transition-transform duration-300", isOpen && "rotate-45")} />
                              </button>
                            )}
                          </div>
                          <AnimatePresence initial={false}>
                            {item.children && isOpen && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.4, ease: EASE }}
                                className="overflow-hidden"
                              >
                                {item.children.map((c) => (
                                  <li key={c.href}>
                                    <Link
                                      href={c.href}
                                      onNavigate={close}
                                      className="flex items-center justify-between py-2.5 pl-4 text-[0.98rem] text-ivory/75 hover:text-gold-soft"
                                    >
                                      {c.label}
                                      <ArrowUpRight className="size-4 opacity-50" />
                                    </Link>
                                  </li>
                                ))}
                                <li className="h-3" aria-hidden />
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </motion.li>
                      );
                    })}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-2">
                    {admissionsNav.slice(1).map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        onNavigate={close}
                        className="rounded-full border border-white/15 px-4 py-2 text-sm text-ivory/80 hover:border-gold hover:text-gold-soft"
                      >
                        {l.label}
                      </Link>
                    ))}
                  </div>
                </nav>

                <div className="container-x relative border-t border-white/10 py-6">
                  <CtaLink href="/admissions" variant="gold" size="lg" onNavigate={close} className="w-full justify-between">
                    Begin your admission enquiry
                  </CtaLink>
                  <div className="mt-5 flex flex-col gap-2 text-sm text-ivory/60">
                    <span className="flex items-center gap-2">
                      <Phone className="size-4 text-gold" /> {orTBA(site.contact.admissionsPhone)}
                    </span>
                    <span className="flex items-center gap-2">
                      <Mail className="size-4 text-gold" /> {orTBA(site.contact.admissionsEmail)}
                    </span>
                    <span lang="sa" className="mt-2 font-sanskrit text-base text-gold-soft">
                      {site.motto.devanagari}
                    </span>
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
