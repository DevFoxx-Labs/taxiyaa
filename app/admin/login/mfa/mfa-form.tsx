"use client";

import { useActionState, useState } from "react";
import {
  Alert02Icon,
  Copy01Icon,
  Loading03Icon,
  SecurityCheckIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import { Icon } from "@/components/admin/icon";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { mfaAction, type MfaState } from "../../actions";

type Props = {
  purpose: "verify" | "enroll";
  setup?: { key: string; uri: string };
  nextPath: string;
};

/**
 * Second sign-in step. The server decides everything (challenge, attempts,
 * replay, lockout); this form only collects the code.
 */
export function MfaForm({ purpose, setup, nextPath }: Props) {
  const [state, formAction, pending] = useActionState<MfaState | undefined, FormData>(mfaAction, undefined);
  const [mode, setMode] = useState<"totp" | "recovery">("totp");
  const [copied, setCopied] = useState<"key" | "codes" | null>(null);

  async function copy(text: string, what: "key" | "codes") {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // Clipboard blocked: the text is on screen to copy by hand.
    }
  }

  if (state?.recoveryCodes) {
    const codes = state.recoveryCodes;
    return (
      <Card>
        <CardContent className="space-y-4 pt-6">
          <Alert>
            <Icon icon={SecurityCheckIcon} size={16} />
            <AlertDescription>
              Two-step sign-in is on. Save these recovery codes now — each one works once if you
              lose your phone. They will not be shown again.
            </AlertDescription>
          </Alert>
          <ul className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-muted/40 p-3 font-mono text-sm">
            {codes.map((c) => (
              <li key={c} className="text-center tracking-wider">
                {c}
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button type="button" variant="outline" className="flex-1" onClick={() => copy(codes.join("\n"), "codes")}>
              <Icon icon={copied === "codes" ? Tick02Icon : Copy01Icon} size={16} />
              {copied === "codes" ? "Copied" : "Copy codes"}
            </Button>
            <Button asChild className="flex-1">
              <a href={state.next ?? "/admin"}>I have saved them</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="pt-6">
        <form action={formAction} className="space-y-4" noValidate>
          <input type="hidden" name="next" value={nextPath} />
          <input type="hidden" name="mode" value={mode} />

          {state?.error && (
            <Alert variant="destructive">
              <Icon icon={Alert02Icon} size={16} />
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          {setup && (
            <ol className="list-decimal space-y-3 pl-5 text-sm text-foreground">
              <li>
                Install an authenticator app on your phone (Google Authenticator, Microsoft
                Authenticator or 1Password).
              </li>
              <li>
                In the app, add an account and choose <strong>enter a setup key</strong>. Type this
                key (time-based):
                <div className="mt-2 flex items-center gap-2">
                  <code className="min-w-0 flex-1 rounded-md border border-border bg-muted/40 px-2 py-1.5 font-mono text-xs break-all">
                    {setup.key}
                  </code>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-label={copied === "key" ? "Setup key copied" : "Copy setup key"}
                    onClick={() => copy(setup.key.replace(/\s/g, ""), "key")}
                  >
                    <Icon icon={copied === "key" ? Tick02Icon : Copy01Icon} size={16} />
                  </Button>
                </div>
                <a href={setup.uri} className="mt-2 inline-block text-xs text-primary underline underline-offset-4">
                  On this phone? Open it in your authenticator app
                </a>
              </li>
              <li>Enter the 6-digit code the app now shows.</li>
            </ol>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="code">{mode === "recovery" ? "Recovery code" : "6-digit code"}</Label>
            {mode === "recovery" ? (
              <Input
                key="recovery"
                id="code"
                name="code"
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                required
                autoFocus
                maxLength={16}
                placeholder="XXXXX-XXXXX"
                className="font-mono tracking-wider"
              />
            ) : (
              <Input
                key="totp"
                id="code"
                name="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9 ]*"
                required
                autoFocus
                maxLength={7}
                placeholder="123 456"
                className="font-mono text-lg tracking-[0.3em]"
              />
            )}
          </div>

          <Button type="submit" className="w-full" disabled={pending}>
            {pending ? (
              <>
                <Icon icon={Loading03Icon} size={16} className="animate-spin" />
                Checking…
              </>
            ) : (
              <>
                <Icon icon={SecurityCheckIcon} size={16} />
                {setup ? "Turn on and sign in" : "Verify and sign in"}
              </>
            )}
          </Button>

          {purpose === "verify" && (
            <button
              type="button"
              onClick={() => setMode((m) => (m === "totp" ? "recovery" : "totp"))}
              className="w-full text-center text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              {mode === "totp" ? "Lost your phone? Use a recovery code" : "Use the authenticator app instead"}
            </button>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
