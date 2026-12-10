"use client";

import { Plus } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type Faq = { q: string; a: string };

export function FaqList({ items, className, defaultOpen }: { items: Faq[]; className?: string; defaultOpen?: number }) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={defaultOpen !== undefined ? `faq-${defaultOpen}` : undefined}
      className={cn("border-t border-midnight/10", className)}
    >
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`} className="border-b border-midnight/10 not-last:border-b">
          <AccordionTrigger className="group/faq items-center gap-6 rounded-none py-6 font-display text-[1.0625rem] font-medium text-midnight hover:no-underline focus-visible:ring-offset-2 sm:text-lg **:data-[slot=accordion-trigger-icon]:hidden">
            {f.q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-midnight/12 text-midnight transition-all duration-300 group-aria-expanded/accordion-trigger:rotate-45 group-aria-expanded/accordion-trigger:border-midnight group-aria-expanded/accordion-trigger:bg-midnight group-aria-expanded/accordion-trigger:text-gold">
              <Plus className="size-4" />
            </span>
          </AccordionTrigger>
          <AccordionContent className="max-w-[62ch] pb-6 text-[0.98rem] leading-relaxed text-haze">
            <p>{f.a}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
