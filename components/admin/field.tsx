"use client";

import { Icon } from "@/components/admin/icon";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { FloppyDiskIcon, Loading03Icon } from "@hugeicons/core-free-icons";
import { cn } from "cn";

/**
 * Small, shared form furniture for the admin settings screens — one label +
 * control + hint/error block, one section heading, one save bar. Lifted out so
 * every settings page looks and behaves identically instead of each one
 * re-inventing spacing and error placement.
 */

export function Field({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-4">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>}
    </div>
  );
}

export function SaveBar({
  pending,
  dirty,
  label = "Save changes",
}: {
  pending: boolean;
  dirty: boolean;
  label?: string;
}) {
  return (
    <div className="sticky bottom-20 z-10 -mx-3 mt-6 flex items-center justify-end gap-3 border-t border-border bg-card/95 px-3 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:bottom-0">
      {dirty && !pending && (
        <span className="text-xs text-muted-foreground">You have unsaved changes</span>
      )}
      <Button type="submit" disabled={pending || !dirty}>
        <Icon icon={pending ? Loading03Icon : FloppyDiskIcon} size={16} className={cn(pending && "animate-spin")} />
        {pending ? "Saving…" : label}
      </Button>
    </div>
  );
}
