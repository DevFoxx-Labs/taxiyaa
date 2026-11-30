"use server";

import { revalidatePath } from "next/cache";

import { recordAudit } from "@/lib/audit";
import { assertSameOrigin } from "@/lib/auth/guard";
import { requireAdmin } from "@/lib/auth/guard";
import { MAX_UPLOAD_BYTES, storeBrandingAsset } from "@/lib/media/store";
import { saveSettings } from "@/lib/settings/service";
import type { SettingsKey } from "@/lib/settings/schema";

export type SaveResult =
  | { ok: true }
  | { ok: false; message: string; issues?: Record<string, string> };

/**
 * The public site is served from the ISR cache, so a settings change has to
 * invalidate it explicitly — otherwise the admin sees the new number and
 * visitors keep seeing the old one. `"layout"` covers the root layout, where
 * the metadata and JSON-LD contact details live.
 */
function revalidatePublicSite(): void {
  revalidatePath("/", "layout");
}

async function save(key: SettingsKey, values: unknown): Promise<SaveResult> {
  await assertSameOrigin();
  // Re-authorise inside the action. A Server Action is a public POST endpoint:
  // the layout having checked the session is irrelevant to someone calling the
  // action's id directly.
  const { user } = await requireAdmin();

  const result = await saveSettings(key, values, user.id);

  if (!result.ok) {
    return {
      ok: false,
      message: "Some fields need attention.",
      issues: result.issues,
    };
  }

  await recordAudit({
    action: "settings.updated",
    adminUserId: user.id,
    actorEmail: user.email,
    target: key,
    // Field *names* only — the audit trail does not duplicate the values.
    metadata: { changed: result.changed },
  });

  revalidatePublicSite();
  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function saveContactSettings(values: unknown): Promise<SaveResult> {
  return save("contact", values);
}

export async function saveBrandingSettings(values: unknown): Promise<SaveResult> {
  return save("branding", values);
}

export type UploadResult = { ok: true; path: string } | { ok: false; message: string };

/**
 * Uploads one branding image and returns the path to store in the settings.
 *
 * Uploading does not change the settings by itself: the admin still has to
 * save the form. That keeps "I picked a file" and "the live site changed" as
 * two deliberate steps.
 */
export async function uploadBrandingAsset(formData: FormData): Promise<UploadResult> {
  await assertSameOrigin();
  const { user } = await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { ok: false, message: "No file was received." };
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return { ok: false, message: `Keep the file under ${Math.round(MAX_UPLOAD_BYTES / 1024)} KB.` };
  }

  const stored = await storeBrandingAsset(file);
  if (!stored.ok) return { ok: false, message: stored.error };

  await recordAudit({
    action: "settings.asset_uploaded",
    adminUserId: user.id,
    actorEmail: user.email,
    target: "branding",
    metadata: { path: stored.publicPath, bytes: file.size, type: file.type },
  });

  return { ok: true, path: stored.publicPath };
}
