import "server-only";

import { cache } from "react";
import { eq } from "drizzle-orm";

import { db } from "@/lib/db";
import { platformSettings } from "@/lib/db/schema";
import { settingsDefaults } from "./defaults";
import { settingsSchemas, type SettingsKey, type SettingsValue } from "./schema";

/**
 * The one place platform settings are read or written.
 *
 * Every surface — public pages, metadata, the admin screen, and any future
 * API or mobile client — goes through here, so the validation rules and the
 * fallback behaviour can never drift between them.
 */

/**
 * Reads one settings group.
 *
 * Fails *open to the bundled defaults* rather than closed, deliberately: these
 * values are public business details (phone numbers, address, logo), and a
 * database blip must not blank the contact section of a live marketing site.
 * This is the opposite of the fail-closed rule for feature flags and auth,
 * which gate capability rather than presentation.
 */
export const getSettings = cache(
  async <K extends SettingsKey>(key: K): Promise<SettingsValue<K>> => {
    try {
      const rows = await db
        .select({ value: platformSettings.value })
        .from(platformSettings)
        .where(eq(platformSettings.key, key))
        .limit(1);

      const stored = rows[0]?.value;
      if (stored == null) return settingsDefaults[key] as SettingsValue<K>;

      const parsed = settingsSchemas[key].safeParse(stored);
      if (!parsed.success) {
        console.error(`[settings] stored "${key}" row failed validation; using defaults`, {
          issues: parsed.error.issues.map((i) => i.path.join(".")),
        });
        return settingsDefaults[key] as SettingsValue<K>;
      }
      return parsed.data as SettingsValue<K>;
    } catch (error) {
      console.error(`[settings] could not read "${key}"; using defaults`, error);
      return settingsDefaults[key] as SettingsValue<K>;
    }
  },
);

/**
 * Writes one settings group.
 *
 * The caller has already authenticated and authorised the actor; this function
 * re-validates the payload against the schema because it is the last gate
 * before the database. The upsert is a single atomic statement, so two admins
 * saving at once cannot produce a half-written row.
 *
 * Returns the field paths that changed, for the audit entry — never the values,
 * which would duplicate personal data into an append-only table.
 */
export async function saveSettings<K extends SettingsKey>(
  key: K,
  value: unknown,
  actorId: number,
): Promise<{ ok: true; changed: string[] } | { ok: false; issues: Record<string, string> }> {
  const parsed = settingsSchemas[key].safeParse(value);
  if (!parsed.success) {
    const issues: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const path = issue.path.join(".") || "_";
      if (!(path in issues)) issues[path] = issue.message;
    }
    return { ok: false, issues };
  }

  const previous = await getStoredRaw(key);
  const changed = diffPaths(previous, parsed.data);

  await db
    .insert(platformSettings)
    .values({ key, value: parsed.data, updatedBy: actorId, updatedAt: new Date() })
    .onDuplicateKeyUpdate({
      set: { value: parsed.data, updatedBy: actorId, updatedAt: new Date() },
    });

  return { ok: true, changed };
}

async function getStoredRaw(key: SettingsKey): Promise<unknown> {
  try {
    const rows = await db
      .select({ value: platformSettings.value })
      .from(platformSettings)
      .where(eq(platformSettings.key, key))
      .limit(1);
    return rows[0]?.value ?? settingsDefaults[key];
  } catch {
    return undefined;
  }
}

/** Shallow-ish path diff used only to name the changed fields in the audit log. */
function diffPaths(before: unknown, after: unknown, prefix = ""): string[] {
  if (before === after) return [];
  if (
    typeof before !== "object" ||
    typeof after !== "object" ||
    before === null ||
    after === null ||
    Array.isArray(before) !== Array.isArray(after)
  ) {
    return [prefix || "value"];
  }

  const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
  const changed: string[] = [];
  for (const k of keys) {
    const path = prefix ? `${prefix}.${k}` : k;
    const a = (before as Record<string, unknown>)[k];
    const b = (after as Record<string, unknown>)[k];
    if (JSON.stringify(a) === JSON.stringify(b)) continue;
    if (typeof a === "object" && typeof b === "object" && a !== null && b !== null) {
      changed.push(...diffPaths(a, b, path));
    } else {
      changed.push(path);
    }
  }
  return changed;
}

export { settingsDefaults };
