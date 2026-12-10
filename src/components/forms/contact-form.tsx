"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { CtaButton } from "@/components/ui/cta";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { contactSchema, contactTopics, type Contact, type ContactInput } from "@/lib/validation/contact";

const fieldClass =
  "h-12 rounded-xl border-midnight/12 bg-white px-4 text-[0.95rem] text-midnight placeholder:text-haze/70 focus-visible:border-royal focus-visible:ring-royal/15 md:text-[0.95rem]";

function ErrorText({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-1.5 text-[0.8125rem] text-destructive"
        >
          <AlertCircle className="size-3.5 shrink-0" /> {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function ContactForm() {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [state, setState] = useState<"idle" | "success" | { error: string }>("idle");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput, unknown, Contact>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { name: "", email: "", phone: "", topic: "General enquiry", message: "", website: "" },
  });

  const onSubmit = async (data: Contact) => {
    setState("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setState({ error: json?.error ?? "We couldn't send your message. Please try again." });
        return;
      }
      setState("success");
      reset();
    } catch {
      setState({ error: "You appear to be offline. Please check your connection and try again." });
    }
  };

  if (state === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-5 py-6">
        <span className="grid size-14 place-items-center rounded-full bg-cyan/12 text-royal">
          <CheckCircle2 className="size-7" />
        </span>
        <h3 className="text-title font-semibold text-midnight">Message sent — thank you.</h3>
        <p className="max-w-[46ch] text-haze">We&apos;ll get back to you as soon as possible during office hours.</p>
        <CtaButton type="button" variant="outline" onClick={() => setState("idle")}>
          Send another message
        </CtaButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor={id("name")} className="font-display text-[0.8125rem] font-medium text-midnight">
          Your name<span aria-hidden className="text-gold-deep">*</span>
        </Label>
        <Input id={id("name")} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? id("name-e") : undefined} className={fieldClass} {...register("name")} />
        <ErrorText id={id("name-e")} message={errors.name?.message} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={id("email")} className="font-display text-[0.8125rem] font-medium text-midnight">
          Email<span aria-hidden className="text-gold-deep">*</span>
        </Label>
        <Input id={id("email")} type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-e") : undefined} className={fieldClass} {...register("email")} />
        <ErrorText id={id("email-e")} message={errors.email?.message} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor={id("phone")} className="font-display text-[0.8125rem] font-medium text-midnight">
          Phone <span className="font-normal text-haze">(optional)</span>
        </Label>
        <Input id={id("phone")} type="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? id("phone-e") : undefined} className={fieldClass} {...register("phone")} />
        <ErrorText id={id("phone-e")} message={errors.phone?.message} />
      </div>
      <div className="flex flex-col gap-2">
        <span id={id("topic-label")} className="font-display text-[0.8125rem] font-medium text-midnight">
          Topic<span aria-hidden className="text-gold-deep">*</span>
        </span>
        <Controller
          control={control}
          name="topic"
          render={({ field }) => (
            <div role="radiogroup" aria-labelledby={id("topic-label")} className="flex flex-wrap gap-1.5">
              {contactTopics.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={field.value === t}
                  onClick={() => field.onChange(t)}
                  className={cn(
                    "h-9 rounded-full border px-3.5 text-[0.8125rem] transition-all",
                    field.value === t ? "border-midnight bg-midnight text-ivory" : "border-midnight/12 bg-white text-midnight hover:border-midnight/40",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        />
      </div>
      <div className="flex flex-col gap-2 sm:col-span-2">
        <Label htmlFor={id("message")} className="font-display text-[0.8125rem] font-medium text-midnight">
          Message<span aria-hidden className="text-gold-deep">*</span>
        </Label>
        <Textarea id={id("message")} rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? id("message-e") : undefined} className={cn(fieldClass, "h-auto min-h-36 py-3")} {...register("message")} />
        <ErrorText id={id("message-e")} message={errors.message?.message} />
      </div>
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      {typeof state === "object" && (
        <p role="alert" className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive sm:col-span-2">
          <AlertCircle className="mt-0.5 size-4 shrink-0" /> {state.error}
        </p>
      )}
      <div className="sm:col-span-2">
        <CtaButton type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" /> Sending…
            </span>
          ) : (
            "Send message"
          )}
        </CtaButton>
      </div>
    </form>
  );
}
