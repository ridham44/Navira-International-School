"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { CtaButton } from "@/components/ui/cta";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  academicYearOptions,
  enquirySchema,
  stageOptions,
  type Enquiry,
  type EnquiryInput,
} from "@/lib/validation/enquiry";

type Status =
  | { state: "idle" }
  | { state: "success"; reference: string }
  | { state: "error"; message: string };

const fieldClass =
  "h-12 rounded-xl border-midnight/12 bg-white px-4 text-[0.95rem] text-midnight shadow-[0_1px_0_rgb(7_27_58/0.03)] placeholder:text-haze/70 focus-visible:border-royal focus-visible:ring-royal/15 md:text-[0.95rem]";

function Field({
  id,
  label,
  error,
  children,
  optional,
  className,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  optional?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={id} id={`${id}-label`} className="font-display text-[0.8125rem] font-medium text-midnight">
        {label}
        {optional ? <span className="font-normal text-haze"> (optional)</span> : <span aria-hidden className="text-gold-deep">*</span>}
      </Label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-1.5 text-[0.8125rem] text-destructive"
          >
            <AlertCircle className="size-3.5 shrink-0" /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export function EnquiryForm({ defaultStage, className }: { defaultStage?: string; className?: string }) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      parentName: "",
      email: "",
      phone: "",
      childName: "",
      childDob: "",
      stage: defaultStage ?? "",
      academicYear: "2027–28",
      message: "",
      consent: false,
      website: "",
    },
  });

  const onSubmit = async (data: Enquiry) => {
    setStatus({ state: "idle" });
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; reference?: string; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setStatus({
          state: "error",
          message: json?.error ?? "We couldn't send your enquiry just now. Please try again in a moment.",
        });
        return;
      }
      setStatus({ state: "success", reference: json.reference ?? "" });
      reset();
    } catch {
      setStatus({ state: "error", message: "You appear to be offline. Please check your connection and try again." });
    }
  };

  const describedBy = (name: keyof EnquiryInput) => (errors[name] ? `${id(name)}-error` : undefined);

  if (status.state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn("flex flex-col items-start gap-6 py-6", className)}
        role="status"
      >
        <span className="grid size-14 place-items-center rounded-full bg-cyan/12 text-royal">
          <CheckCircle2 className="size-7" />
        </span>
        <div>
          <h3 className="text-title font-semibold text-midnight">Thank you — your enquiry is with us.</h3>
          <p className="mt-3 max-w-[48ch] leading-relaxed text-haze">
            Our admissions team will be in touch to share the next steps, including campus visit opportunities.
          </p>
          {status.reference && (
            <p className="mt-4 text-sm text-midnight">
              Your reference: <span className="font-mono font-semibold tracking-wider">{status.reference}</span>
            </p>
          )}
        </div>
        <CtaButton type="button" variant="outline" onClick={() => setStatus({ state: "idle" })}>
          Submit another enquiry
        </CtaButton>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn("grid gap-5 sm:grid-cols-2", className)}>
      <Field id={id("parentName")} label="Parent / guardian name" error={errors.parentName?.message}>
        <Input
          id={id("parentName")}
          autoComplete="name"
          placeholder="Your full name"
          aria-invalid={!!errors.parentName}
          aria-describedby={describedBy("parentName")}
          className={fieldClass}
          {...register("parentName")}
        />
      </Field>
      <Field id={id("email")} label="Email address" error={errors.email?.message}>
        <Input
          id={id("email")}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={describedBy("email")}
          className={fieldClass}
          {...register("email")}
        />
      </Field>
      <Field id={id("phone")} label="Phone number" error={errors.phone?.message}>
        <Input
          id={id("phone")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          aria-invalid={!!errors.phone}
          aria-describedby={describedBy("phone")}
          className={fieldClass}
          {...register("phone")}
        />
      </Field>
      <Field id={id("childName")} label="Child's name" error={errors.childName?.message}>
        <Input
          id={id("childName")}
          placeholder="Child's full name"
          aria-invalid={!!errors.childName}
          aria-describedby={describedBy("childName")}
          className={fieldClass}
          {...register("childName")}
        />
      </Field>
      <Field id={id("childDob")} label="Child's date of birth" error={errors.childDob?.message}>
        <Input
          id={id("childDob")}
          type="date"
          aria-invalid={!!errors.childDob}
          aria-describedby={describedBy("childDob")}
          className={cn(fieldClass, "block")}
          {...register("childDob")}
        />
      </Field>
      <Field id={id("stage")} label="Stage of interest" error={errors.stage?.message}>
        <Controller
          control={control}
          name="stage"
          render={({ field }) => (
            <Select value={field.value || undefined} onValueChange={field.onChange} name={field.name}>
              <SelectTrigger
                id={id("stage")}
                ref={field.ref}
                onBlur={field.onBlur}
                aria-invalid={!!errors.stage}
                aria-describedby={describedBy("stage")}
                className={cn(fieldClass, "w-full data-[size=default]:h-12")}
              >
                <SelectValue placeholder="Choose a stage" />
              </SelectTrigger>
              <SelectContent position="popper" className="rounded-xl">
                {stageOptions.map((o) => (
                  <SelectItem key={o.value} value={o.value} className="py-2.5">
                    {o.label} <span className="text-haze">· {o.band}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
      </Field>
      <Field id={id("academicYear")} label="Academic year" error={errors.academicYear?.message} className="sm:col-span-2">
        <Controller
          control={control}
          name="academicYear"
          render={({ field }) => (
            <div role="radiogroup" aria-labelledby={`${id("academicYear")}-label`} className="flex flex-wrap gap-2">
              {academicYearOptions.map((y) => {
                const checked = field.value === y;
                return (
                  <button
                    key={y}
                    type="button"
                    role="radio"
                    aria-checked={checked}
                    onClick={() => field.onChange(y)}
                    className={cn(
                      "h-11 rounded-full border px-5 font-display text-sm transition-all",
                      checked
                        ? "border-midnight bg-midnight text-ivory"
                        : "border-midnight/12 bg-white text-midnight hover:border-midnight/40",
                    )}
                  >
                    {y}
                  </button>
                );
              })}
            </div>
          )}
        />
      </Field>
      <Field id={id("message")} label="Anything you'd like us to know?" optional error={errors.message?.message} className="sm:col-span-2">
        <Textarea
          id={id("message")}
          rows={4}
          placeholder="Questions, your child's interests, or any support needs"
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          className={cn(fieldClass, "h-auto min-h-28 py-3")}
          {...register("message")}
        />
      </Field>

      {/* Honeypot */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="sm:col-span-2">
        <Controller
          control={control}
          name="consent"
          render={({ field }) => (
            <div className="flex items-start gap-3">
              <Checkbox
                id={id("consent")}
                checked={field.value}
                onCheckedChange={(v) => field.onChange(v === true)}
                onBlur={field.onBlur}
                aria-invalid={!!errors.consent}
                aria-describedby={describedBy("consent")}
                className="mt-0.5 size-5 rounded-md border-midnight/25 data-[state=checked]:border-midnight data-[state=checked]:bg-midnight"
              />
              <Label htmlFor={id("consent")} className="block text-[0.875rem] leading-relaxed font-normal text-haze">
                I agree that Navira International School may contact me about this enquiry. Read our{" "}
                <Link href="/privacy" className="text-royal underline underline-offset-2">
                  privacy notice
                </Link>
                .
              </Label>
            </div>
          )}
        />
        {errors.consent?.message && (
          <p id={`${id("consent")}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-[0.8125rem] text-destructive">
            <AlertCircle className="size-3.5" /> {errors.consent.message}
          </p>
        )}
      </div>

      <AnimatePresence>
        {status.state === "error" && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-3 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive sm:col-span-2"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" />
            {status.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.8125rem] text-haze">Submitting an enquiry does not reserve a seat.</p>
        <CtaButton type="submit" size="lg" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="size-4 animate-spin" /> Sending…
            </span>
          ) : (
            "Send enquiry"
          )}
        </CtaButton>
      </div>
    </form>
  );
}
