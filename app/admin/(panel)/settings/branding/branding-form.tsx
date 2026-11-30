"use client";

import { useRef, useState, useTransition } from "react";
import Image from "next/image";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImageUpload01Icon, Loading03Icon, RefreshIcon } from "@hugeicons/core-free-icons";
import { toast } from "sonner";

import { Field, SaveBar, SectionHeading } from "@/components/admin/field";
import { Icon } from "@/components/admin/icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { defaultBrandingSettings } from "@/lib/settings/defaults";
import { brandingSettingsSchema, type BrandingSettings } from "@/lib/settings/schema";
import { cn } from "cn";

import { saveBrandingSettings, uploadBrandingAsset } from "../actions";

type AssetKey = "logoLight" | "logoDark" | "favicon" | "appleTouchIcon";

const ASSETS: {
  key: AssetKey;
  label: string;
  hint: string;
  /** Preview backdrop: a light logo needs a dark plate to be visible. */
  plate: "dark" | "light";
  width: number;
  height: number;
}[] = [
  {
    key: "logoLight",
    label: "Logo (for dark backgrounds)",
    hint: "Used by the public site, which is dark. PNG or WebP, ideally ~400 × 120.",
    plate: "dark",
    width: 200,
    height: 60,
  },
  {
    key: "logoDark",
    label: "Logo (for light backgrounds)",
    hint: "Used in emails, invoices and any light surface.",
    plate: "light",
    width: 200,
    height: 60,
  },
  {
    key: "favicon",
    label: "Favicon",
    hint: "32 × 32 PNG or ICO. Browsers cache this aggressively.",
    plate: "light",
    width: 32,
    height: 32,
  },
  {
    key: "appleTouchIcon",
    label: "Apple touch icon",
    hint: "180 × 180 PNG, no transparency — iOS puts it on the home screen.",
    plate: "light",
    width: 60,
    height: 60,
  },
];

/**
 * Branding form.
 *
 * Uploading and saving are two separate steps on purpose: picking a file
 * stores it and fills the path field, but nothing on the live site changes
 * until Save is pressed. That makes an accidental click recoverable.
 */
export function BrandingSettingsForm({ initial }: { initial: BrandingSettings }) {
  const [pending, startTransition] = useTransition();
  const [uploading, setUploading] = useState<AssetKey | null>(null);

  const form = useForm<BrandingSettings>({
    resolver: zodResolver(brandingSettingsSchema),
    defaultValues: initial,
    mode: "onBlur",
  });

  const { errors, isDirty } = form.formState;
  // `useWatch` rather than `form.watch()`: the latter returns a new function
  // identity on every render, which the React Compiler cannot memoise. Its
  // return type is partial, so the saved values back-fill any unwatched field.
  const watched = useWatch({ control: form.control });
  const values: BrandingSettings = { ...initial, ...watched };

  function onSubmit(next: BrandingSettings) {
    startTransition(async () => {
      const result = await saveBrandingSettings(next);
      if (result.ok) {
        form.reset(next);
        toast.success("Branding saved", { description: "The public site has been updated." });
        return;
      }
      if (result.issues) {
        for (const [path, message] of Object.entries(result.issues)) {
          form.setError(path as FieldPath<BrandingSettings>, { type: "server", message });
        }
      }
      toast.error(result.message);
    });
  }

  async function handleUpload(key: AssetKey, file: File) {
    setUploading(key);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const result = await uploadBrandingAsset(formData);

      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      form.setValue(key, result.path, { shouldDirty: true, shouldValidate: true });
      toast.success("File uploaded", { description: "Press Save to publish it." });
    } finally {
      setUploading(null);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <Card className="mb-4">
        <CardContent className="pt-6">
          <SectionHeading
            title="Images"
            description="PNG, JPEG, WebP or ICO, up to 512 KB. SVG is not accepted — an SVG can carry script, and serving one from our own domain would be a stored-XSS risk."
          />

          <div className="space-y-5">
            {ASSETS.map((asset) => (
              <AssetRow
                key={asset.key}
                asset={asset}
                value={values[asset.key]}
                error={errors[asset.key]?.message}
                uploading={uploading === asset.key}
                disabled={uploading !== null}
                onUpload={(file) => handleUpload(asset.key, file)}
                onReset={() =>
                  form.setValue(asset.key, defaultBrandingSettings[asset.key], {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
                }
                register={form.register(asset.key)}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <SectionHeading
            title="Colours"
            description="Theme colour tints the browser UI on mobile; the brand colour is the accent used across the site."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <ColourField
              label="Theme colour"
              id="themeColor"
              value={values.themeColor}
              error={errors.themeColor?.message}
              register={form.register("themeColor")}
            />
            <ColourField
              label="Brand colour"
              id="brandColor"
              value={values.brandColor}
              error={errors.brandColor?.message}
              register={form.register("brandColor")}
            />
          </div>
        </CardContent>
      </Card>

      <SaveBar pending={pending} dirty={isDirty} />
    </form>
  );
}

function AssetRow({
  asset,
  value,
  error,
  uploading,
  disabled,
  onUpload,
  onReset,
  register,
}: {
  asset: (typeof ASSETS)[number];
  value: string;
  error?: string;
  uploading: boolean;
  disabled: boolean;
  onUpload: (file: File) => void;
  onReset: () => void;
  register: ReturnType<ReturnType<typeof useForm<BrandingSettings>>["register"]>;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="rounded-lg border border-border p-3 sm:p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div
          className={cn(
            "flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border p-2",
            asset.plate === "dark" ? "bg-[#0b0c10]" : "bg-white",
          )}
        >
          {value ? (
            <Image
              src={value}
              alt=""
              width={asset.width}
              height={asset.height}
              className="max-h-full w-auto object-contain"
              // Admin-only preview of an arbitrary uploaded file; the optimiser
              // would add nothing and would need every path allow-listed.
              unoptimized
            />
          ) : (
            <span className="text-[10px] text-muted-foreground">None</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <Field label={asset.label} htmlFor={asset.key} hint={asset.hint} error={error}>
            <Input id={asset.key} {...register} readOnly className="font-mono text-xs" />
          </Field>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              className="sr-only"
              accept="image/png,image/jpeg,image/webp,image/x-icon,.ico"
              onChange={(event) => {
                const file = event.target.files?.[0];
                // Clear the input so re-picking the same file fires onChange.
                event.target.value = "";
                if (file) onUpload(file);
              }}
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
            >
              <Icon
                icon={uploading ? Loading03Icon : ImageUpload01Icon}
                size={15}
                className={cn(uploading && "animate-spin")}
              />
              {uploading ? "Uploading…" : "Replace"}
            </Button>
            <Button type="button" variant="ghost" size="sm" disabled={disabled} onClick={onReset}>
              <Icon icon={RefreshIcon} size={15} />
              Reset to default
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ColourField({
  label,
  id,
  value,
  error,
  register,
}: {
  label: string;
  id: string;
  value: string;
  error?: string;
  register: ReturnType<ReturnType<typeof useForm<BrandingSettings>>["register"]>;
}) {
  return (
    <Field label={label} htmlFor={id} hint="Six-digit hex, e.g. #FAB304" error={error}>
      <div className="flex items-center gap-2">
        <span
          className="size-9 shrink-0 rounded-md border border-border"
          style={{ backgroundColor: /^#[0-9a-fA-F]{6}$/.test(value) ? value : "transparent" }}
          aria-hidden
        />
        <Input id={id} {...register} className="font-mono" placeholder="#FAB304" maxLength={7} />
      </div>
    </Field>
  );
}
