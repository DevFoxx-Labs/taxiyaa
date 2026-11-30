"use client";

import { useTransition } from "react";
import { useFieldArray, useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Call02Icon,
  Delete02Icon,
  Location01Icon,
  Mail01Icon,
  PlusSignIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons";
import { toast } from "sonner";

import { Field, SaveBar, SectionHeading } from "@/components/admin/field";
import { Icon } from "@/components/admin/icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  contactSettingsSchema,
  type ContactSettings,
  type ContactSettingsInput,
} from "@/lib/settings/schema";

import { saveContactSettings } from "../actions";

/**
 * Contact details form.
 *
 * Validation lives in `lib/settings/schema.ts` and is used here *and* in the
 * Server Action — one schema, two call sites, so the browser and the server can
 * never disagree about what a valid phone number is. The client copy only
 * exists to give immediate feedback; the server decides.
 */
export function ContactSettingsForm({ initial }: { initial: ContactSettings }) {
  const [pending, startTransition] = useTransition();

  // Three generics: what the fields hold, the (unused) context, and what the
  // resolver hands to `onSubmit` after parsing. Latitude/longitude are strings
  // in the inputs and numbers by the time they reach the action.
  const form = useForm<ContactSettingsInput, unknown, ContactSettings>({
    resolver: zodResolver(contactSettingsSchema),
    defaultValues: initial,
    mode: "onBlur",
  });

  const phones = useFieldArray({ control: form.control, name: "phones" });
  const whatsapp = useFieldArray({ control: form.control, name: "whatsapp" });

  const { errors, isDirty } = form.formState;

  function onSubmit(values: ContactSettings) {
    startTransition(async () => {
      const result = await saveContactSettings(values);

      if (result.ok) {
        // Reset to the saved values so the form is no longer "dirty" and the
        // Save button disables again.
        form.reset(values);
        toast.success("Contact details saved", {
          description: "The public site has been updated.",
        });
        return;
      }

      // Map server-side issues back onto the exact fields that produced them.
      if (result.issues) {
        for (const [path, message] of Object.entries(result.issues)) {
          form.setError(path as FieldPath<ContactSettingsInput>, { type: "server", message });
        }
      }
      toast.error(result.message);
    });
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
      {/* ── Phone numbers ───────────────────────────────────────────────── */}
      <Card className="mb-4">
        <CardContent className="pt-6">
          <SectionHeading
            title="Phone numbers"
            description="Shown in the header, the footer and the contact section, and marked up as contact points for Google. The first number is treated as the primary one."
          />

          <div className="space-y-4">
            {phones.fields.map((field, index) => (
              <div
                key={field.id}
                className="rounded-lg border border-border p-3 sm:p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Icon icon={Call02Icon} size={14} />
                    Number {index + 1}
                    {index === 0 && (
                      <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold text-primary">
                        Primary
                      </span>
                    )}
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Remove phone number ${index + 1}`}
                    disabled={phones.fields.length <= 1}
                    onClick={() => phones.remove(index)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Icon icon={Delete02Icon} size={15} />
                  </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <Field
                    label="Label"
                    htmlFor={`phones.${index}.label`}
                    hint="Internal name, e.g. Reservations"
                    error={errors.phones?.[index]?.label?.message}
                  >
                    <Input
                      id={`phones.${index}.label`}
                      {...form.register(`phones.${index}.label`)}
                      placeholder="Reservations"
                    />
                  </Field>

                  <Field
                    label="schema.org contact type"
                    htmlFor={`phones.${index}.role`}
                    hint="e.g. reservations, customer service"
                    error={errors.phones?.[index]?.role?.message}
                  >
                    <Input
                      id={`phones.${index}.role`}
                      {...form.register(`phones.${index}.role`)}
                      placeholder="reservations"
                    />
                  </Field>

                  <Field
                    label="Displayed number"
                    htmlFor={`phones.${index}.display`}
                    hint="Exactly as visitors should read it"
                    error={errors.phones?.[index]?.display?.message}
                  >
                    <Input
                      id={`phones.${index}.display`}
                      {...form.register(`phones.${index}.display`)}
                      placeholder="+91 63927 67985"
                      inputMode="tel"
                    />
                  </Field>

                  <Field
                    label="Dialling number (E.164)"
                    htmlFor={`phones.${index}.e164`}
                    hint="Used for tel: links — no spaces or dashes"
                    error={errors.phones?.[index]?.e164?.message}
                  >
                    <Input
                      id={`phones.${index}.e164`}
                      {...form.register(`phones.${index}.e164`)}
                      placeholder="+916392767985"
                      inputMode="tel"
                    />
                  </Field>
                </div>
              </div>
            ))}
          </div>

          {errors.phones?.root?.message && (
            <p className="mt-2 text-xs text-destructive" role="alert">
              {errors.phones.root.message}
            </p>
          )}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            disabled={phones.fields.length >= 6}
            onClick={() =>
              phones.append({ label: "", display: "", e164: "", role: "customer service" })
            }
          >
            <Icon icon={PlusSignIcon} size={15} />
            Add phone number
          </Button>
        </CardContent>
      </Card>

      {/* ── WhatsApp ────────────────────────────────────────────────────── */}
      <Card className="mb-4">
        <CardContent className="pt-6">
          <SectionHeading
            title="WhatsApp"
            description="Drives the floating WhatsApp button and every wa.me link. The first entry is used by the floating button."
          />

          <div className="space-y-3">
            {whatsapp.fields.map((field, index) => (
              <div key={field.id} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
                <Field
                  label="Label"
                  htmlFor={`whatsapp.${index}.label`}
                  error={errors.whatsapp?.[index]?.label?.message}
                >
                  <Input
                    id={`whatsapp.${index}.label`}
                    {...form.register(`whatsapp.${index}.label`)}
                    placeholder="Bookings"
                  />
                </Field>

                <Field
                  label="Number (E.164)"
                  htmlFor={`whatsapp.${index}.e164`}
                  error={errors.whatsapp?.[index]?.e164?.message}
                >
                  <Input
                    id={`whatsapp.${index}.e164`}
                    {...form.register(`whatsapp.${index}.e164`)}
                    placeholder="+916392767985"
                    inputMode="tel"
                  />
                </Field>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove WhatsApp number ${index + 1}`}
                  onClick={() => whatsapp.remove(index)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Icon icon={Delete02Icon} size={16} />
                </Button>
              </div>
            ))}

            {whatsapp.fields.length === 0 && (
              <p className="text-xs text-muted-foreground">
                No WhatsApp number configured — the floating WhatsApp button will be hidden.
              </p>
            )}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-4"
            disabled={whatsapp.fields.length >= 4}
            onClick={() => whatsapp.append({ label: "", e164: "" })}
          >
            <Icon icon={WhatsappIcon} size={15} />
            Add WhatsApp number
          </Button>
        </CardContent>
      </Card>

      {/* ── Email ───────────────────────────────────────────────────────── */}
      <Card className="mb-4">
        <CardContent className="pt-6">
          <SectionHeading
            title="Email"
            description="Published on the site and used in the structured data."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              label="Support email"
              htmlFor="supportEmail"
              hint="Required — shown wherever visitors are asked to get in touch"
              error={errors.supportEmail?.message}
            >
              <div className="relative">
                <Input
                  id="supportEmail"
                  type="email"
                  className="pr-9"
                  {...form.register("supportEmail")}
                  placeholder="support@taxiyaa.com"
                />
                <Icon
                  icon={Mail01Icon}
                  size={16}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
                />
              </div>
            </Field>

            <Field
              label="Bookings email (optional)"
              htmlFor="bookingEmail"
              hint="Leave empty to show only the support address"
              error={errors.bookingEmail?.message}
            >
              <Input
                id="bookingEmail"
                type="email"
                {...form.register("bookingEmail")}
                placeholder="bookings@taxiyaa.com"
              />
            </Field>
          </div>
        </CardContent>
      </Card>

      {/* ── Address ─────────────────────────────────────────────────────── */}
      <Card>
        <CardContent className="pt-6">
          <SectionHeading
            title="Registered address"
            description="Must match the Google Business Profile exactly — a mismatch costs local search ranking."
          />

          <div className="grid gap-3 sm:grid-cols-2">
            <Field
              label="Street address"
              htmlFor="address.streetAddress"
              className="sm:col-span-2"
              error={errors.address?.streetAddress?.message}
            >
              <div className="relative">
                <Input
                  id="address.streetAddress"
                  className="pr-9"
                  {...form.register("address.streetAddress")}
                  placeholder="Kaveri Mahima Soc, Maharaja Agrasen Marg, Bangur Nagar"
                />
                <Icon
                  icon={Location01Icon}
                  size={16}
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground"
                />
              </div>
            </Field>

            <Field
              label="Locality"
              htmlFor="address.locality"
              error={errors.address?.locality?.message}
            >
              <Input
                id="address.locality"
                {...form.register("address.locality")}
                placeholder="Goregaon West, Mumbai"
              />
            </Field>

            <Field
              label="State / region"
              htmlFor="address.region"
              error={errors.address?.region?.message}
            >
              <Input
                id="address.region"
                {...form.register("address.region")}
                placeholder="Maharashtra"
              />
            </Field>

            <Field
              label="PIN code"
              htmlFor="address.postalCode"
              error={errors.address?.postalCode?.message}
            >
              <Input
                id="address.postalCode"
                inputMode="numeric"
                maxLength={6}
                {...form.register("address.postalCode")}
                placeholder="400104"
              />
            </Field>

            <Field
              label="Country code"
              htmlFor="address.country"
              hint="Two letters, e.g. IN"
              error={errors.address?.country?.message}
            >
              <Input
                id="address.country"
                maxLength={2}
                className="uppercase"
                {...form.register("address.country")}
                placeholder="IN"
              />
            </Field>

            <Field
              label="Latitude"
              htmlFor="address.latitude"
              error={errors.address?.latitude?.message}
            >
              <Input
                id="address.latitude"
                inputMode="decimal"
                {...form.register("address.latitude")}
                placeholder="19.1677"
              />
            </Field>

            <Field
              label="Longitude"
              htmlFor="address.longitude"
              error={errors.address?.longitude?.message}
            >
              <Input
                id="address.longitude"
                inputMode="decimal"
                {...form.register("address.longitude")}
                placeholder="72.8144"
              />
            </Field>

            <Field
              label="Google Maps link (optional)"
              htmlFor="address.mapsUrl"
              className="sm:col-span-2"
              hint="Full https:// URL to the business listing or directions"
              error={errors.address?.mapsUrl?.message}
            >
              <Input
                id="address.mapsUrl"
                type="url"
                {...form.register("address.mapsUrl")}
                placeholder="https://maps.google.com/?cid=…"
              />
            </Field>
          </div>
        </CardContent>
      </Card>

      <SaveBar pending={pending} dirty={isDirty} />
    </form>
  );
}
