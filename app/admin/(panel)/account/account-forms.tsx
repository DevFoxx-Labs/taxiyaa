"use client";

import { useActionState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckmarkCircle02Icon, Key01Icon, Loading03Icon, Logout03Icon } from "@hugeicons/core-free-icons";
import { toast } from "sonner";

import { Field } from "@/components/admin/field";
import { Icon } from "@/components/admin/icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "cn";

import {
  changePasswordAction,
  regenerateRecoveryCodesAction,
  signOutOtherSessionsAction,
  type PasswordState,
  type RecoveryCodesState,
} from "./actions";

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState<PasswordState | undefined, FormData>(
    changePasswordAction,
    undefined,
  );
  const router = useRouter();

  useEffect(() => {
    if (state?.ok) {
      toast.success("Password changed", {
        description: "Every other device has been signed out.",
      });
      // Pull a fresh session list — the other rows are gone now.
      router.refresh();
    }
  }, [state?.ok, router]);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <Field
        label="Current password"
        htmlFor="currentPassword"
        error={state?.fieldErrors?.currentPassword}
      >
        <Input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          maxLength={256}
        />
      </Field>

      <Field
        label="New password"
        htmlFor="newPassword"
        hint="12+ characters, mixed case, a digit and a symbol"
        error={state?.fieldErrors?.newPassword}
      >
        <Input
          id="newPassword"
          name="newPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={12}
          maxLength={256}
        />
      </Field>

      <Field
        label="Confirm new password"
        htmlFor="confirmPassword"
        error={state?.fieldErrors?.confirmPassword}
      >
        <Input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={12}
          maxLength={256}
        />
      </Field>

      {state?.error && (
        <p className="text-xs text-destructive" role="alert">
          {state.error}
        </p>
      )}

      <Button type="submit" disabled={pending}>
        <Icon
          icon={pending ? Loading03Icon : CheckmarkCircle02Icon}
          size={16}
          className={cn(pending && "animate-spin")}
        />
        {pending ? "Updating…" : "Update password"}
      </Button>
    </form>
  );
}

export function RegenerateRecoveryCodesForm() {
  const [state, formAction, pending] = useActionState<RecoveryCodesState | undefined, FormData>(
    regenerateRecoveryCodesAction,
    undefined,
  );
  const router = useRouter();

  useEffect(() => {
    if (state?.codes) {
      toast.success("New recovery codes created", { description: "The old codes no longer work." });
      router.refresh();
    }
  }, [state?.codes, router]);

  if (state?.codes) {
    return (
      <div className="space-y-3">
        <p className="text-xs text-foreground">
          Save these now — they will not be shown again. Each one works once.
        </p>
        <ul className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-muted/40 p-3 font-mono text-sm">
          {state.codes.map((c) => (
            <li key={c} className="text-center tracking-wider">
              {c}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-3" noValidate>
      <Field
        label="Current 6-digit code"
        htmlFor="mfaCode"
        hint="From your authenticator app, to confirm it is you"
        error={state?.error}
      >
        <Input
          id="mfaCode"
          name="code"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9 ]*"
          required
          maxLength={7}
          className="max-w-40 font-mono tracking-[0.3em]"
        />
      </Field>
      <Button type="submit" variant="outline" size="sm" disabled={pending}>
        <Icon icon={pending ? Loading03Icon : Key01Icon} size={15} className={cn(pending && "animate-spin")} />
        {pending ? "Creating…" : "Create new recovery codes"}
      </Button>
    </form>
  );
}

export function SignOutOtherSessions() {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          await signOutOtherSessionsAction();
          toast.success("Other sessions signed out");
          router.refresh();
        })
      }
    >
      <Icon
        icon={pending ? Loading03Icon : Logout03Icon}
        size={15}
        className={cn(pending && "animate-spin")}
      />
      Sign out all other devices
    </Button>
  );
}
