"use client";

import { useActionState, useState } from "react";
import {
  Alert02Icon,
  Loading03Icon,
  Mail01Icon,
  SquareLock02Icon,
  ViewIcon,
  ViewOffSlashIcon,
} from "@hugeicons/core-free-icons";

import { Icon } from "@/components/admin/icon";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { loginAction, type LoginState } from "../actions";

/**
 * Sign-in form.
 *
 * Posts straight to a Server Action with `useActionState`, which means it works
 * without JavaScript and carries Next's built-in Origin check; the action adds
 * its own same-origin assertion, re-validates every field, and is the only
 * place that decides whether the credentials are good.
 *
 * The form never reveals *why* a sign-in failed — see `GENERIC_FAILURE` in the
 * action.
 */
export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction, pending] = useActionState<LoginState | undefined, FormData>(
    loginAction,
    undefined,
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Card>
      <CardContent className="pt-6">
        <form action={formAction} className="space-y-4" noValidate>
          <input type="hidden" name="next" value={nextPath} />

          {state?.error && (
            <Alert variant="destructive">
              <Icon icon={Alert02Icon} size={16} />
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                required
                autoFocus
                maxLength={190}
                placeholder="you@taxiyaa.com"
                className="pr-9"
                aria-invalid={Boolean(state?.fieldErrors?.email) || undefined}
                aria-describedby={state?.fieldErrors?.email ? "email-error" : undefined}
              />
              <Icon
                icon={Mail01Icon}
                size={16}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
              />
            </div>
            {state?.fieldErrors?.email && (
              <p id="email-error" className="text-xs text-destructive">
                {state.fieldErrors.email}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                maxLength={256}
                placeholder="••••••••••••"
                className="pr-9"
                aria-invalid={Boolean(state?.fieldErrors?.password) || undefined}
                aria-describedby={state?.fieldErrors?.password ? "password-error" : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon icon={showPassword ? ViewOffSlashIcon : ViewIcon} size={16} />
              </button>
            </div>
            {state?.fieldErrors?.password && (
              <p id="password-error" className="text-xs text-destructive">
                {state.fieldErrors.password}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? (
              <>
                <Icon icon={Loading03Icon} size={16} className="animate-spin" />
                Signing in…
              </>
            ) : (
              <>
                <Icon icon={SquareLock02Icon} size={16} />
                Sign in
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
