"use client";

import { useState } from "react";
import { Copy01Icon, SecurityCheckIcon, Tick02Icon } from "@hugeicons/core-free-icons";

import { Icon } from "@/components/admin/icon";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { acknowledgeRecoveryCodesAction } from "../../actions";

export function RecoveryCodesView({ codes, nextPath }: { codes: string[]; nextPath: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(codes.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the codes are on screen to copy by hand.
    }
  }

  return (
    <Card>
      <CardContent className="space-y-4 pt-6">
        <Alert>
          <Icon icon={SecurityCheckIcon} size={16} />
          <AlertDescription>
            Each code works once if you lose your phone. They will not be shown again; you can create
            a new set on My account.
          </AlertDescription>
        </Alert>
        <ul className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-muted/40 p-3 font-mono text-sm">
          {codes.map((c) => (
            <li key={c} className="text-center tracking-wider">
              {c}
            </li>
          ))}
        </ul>
        <form action={acknowledgeRecoveryCodesAction} className="flex flex-col gap-2 sm:flex-row">
          <input type="hidden" name="next" value={nextPath} />
          <Button type="button" variant="outline" className="flex-1" onClick={copy}>
            <Icon icon={copied ? Tick02Icon : Copy01Icon} size={16} />
            {copied ? "Copied" : "Copy codes"}
          </Button>
          <Button type="submit" className="flex-1">
            I have saved them
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
