import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

export const ctaVariants = cva(
  "group/cta relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full font-display text-[0.9375rem] font-medium tracking-[-0.005em] whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-500 ease-[var(--ease-orbit)] focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-midnight text-ivory shadow-[0_10px_30px_-12px_rgb(7_27_58/0.55)] hover:bg-royal hover:shadow-[0_16px_40px_-14px_rgb(23_105_210/0.6)]",
        gold: "bg-gold text-midnight shadow-[0_10px_30px_-14px_rgb(214_174_98/0.8)] hover:bg-gold-soft",
        outline: "border border-midnight/15 bg-white/60 text-midnight backdrop-blur hover:border-midnight/40 hover:bg-white",
        "outline-light": "border border-white/25 bg-white/5 text-ivory backdrop-blur hover:border-white/60 hover:bg-white/10",
        ghost: "text-midnight hover:text-royal",
        "ghost-light": "text-ivory hover:text-gold-soft",
      },
      size: {
        md: "h-12 pl-6 pr-2",
        lg: "h-14 pl-7 pr-2.5 text-base",
        sm: "h-10 pl-5 pr-1.5 text-sm",
        bare: "h-auto p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

const iconWrap: Record<string, string> = {
  primary: "bg-ivory/10 text-gold group-hover/cta:bg-ivory group-hover/cta:text-royal",
  gold: "bg-midnight text-gold group-hover/cta:bg-midnight",
  outline: "bg-midnight text-ivory group-hover/cta:bg-royal",
  "outline-light": "bg-ivory text-midnight group-hover/cta:bg-gold",
  ghost: "border border-current/20",
  "ghost-light": "border border-current/30",
};

function CtaIcon({ variant, size }: { variant: string; size: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full transition-colors duration-500",
        size === "sm" ? "size-7" : size === "lg" ? "size-9" : "size-8",
        iconWrap[variant],
      )}
    >
      <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-orbit)] group-hover/cta:translate-x-5 group-hover/cta:-translate-y-5" />
      <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-orbit)] group-hover/cta:translate-x-0 group-hover/cta:translate-y-0" />
    </span>
  );
}

type CtaLinkProps = Omit<ComponentProps<typeof Link>, "children"> &
  VariantProps<typeof ctaVariants> & { children: ReactNode; icon?: boolean };

/** Primary call-to-action link with an animated orbit arrow. */
export function CtaLink({ className, variant = "primary", size = "md", icon = true, children, ...props }: CtaLinkProps) {
  return (
    <Link className={cn(ctaVariants({ variant, size }), !icon && "px-6", className)} {...props}>
      <span>{children}</span>
      {icon && <CtaIcon variant={variant ?? "primary"} size={size ?? "md"} />}
    </Link>
  );
}

type CtaButtonProps = ComponentProps<"button"> & VariantProps<typeof ctaVariants> & { icon?: boolean };

export function CtaButton({ className, variant = "primary", size = "md", icon = true, children, ...props }: CtaButtonProps) {
  return (
    <button className={cn(ctaVariants({ variant, size }), !icon && "px-6", className)} {...props}>
      <span>{children}</span>
      {icon && <CtaIcon variant={variant ?? "primary"} size={size ?? "md"} />}
    </button>
  );
}
