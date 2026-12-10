"use client";

import { LoaderCircle } from "lucide-react";
import { useActionState, useId } from "react";

import { login, type LoginState } from "@/app/admin/actions";
import { CtaButton } from "@/components/ui/cta";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm({ disabled }: { disabled: boolean }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const id = useId();

  return (
    <form action={action} className="space-y-5" noValidate={false}>
      <div className="space-y-2">
        <Label htmlFor={`${id}-email`}>Email</Label>
        <Input id={`${id}-email`} name="email" type="email" autoComplete="username" defaultValue={state.email} required disabled={disabled} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${id}-password`}>Password</Label>
        <Input
          id={`${id}-password`}
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={disabled}
        />
      </div>
      {state.error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}
      <CtaButton type="submit" className="w-full justify-between" disabled={disabled || pending} icon={!pending}>
        {pending ? (
          <span className="flex items-center gap-2">
            <LoaderCircle className="size-4 animate-spin" /> Signing in…
          </span>
        ) : (
          "Sign in"
        )}
      </CtaButton>
    </form>
  );
}
