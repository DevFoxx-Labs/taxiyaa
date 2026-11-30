import { z } from "zod";

/**
 * Sign-in input contract. Shared by the Server Action and the client form so
 * the two can never disagree — but the server is the one that decides: the
 * client-side copy is a convenience, and the action re-parses every field.
 */
export const loginSchema = z.object({
  email: z.email("Enter a valid email address").max(190).trim().toLowerCase(),
  // No complexity rules on *sign-in* — they belong on password creation. A
  // minimum length here only exists to reject obviously empty submissions
  // before spending a scrypt hash on them.
  password: z.string().min(1, "Enter your password").max(256),
});

export type LoginInput = z.infer<typeof loginSchema>;

/** Password rules enforced wherever a password is *set*. */
export const passwordSchema = z
  .string()
  .min(12, "Use at least 12 characters")
  .max(256, "That is too long")
  .regex(/[a-z]/, "Include a lower-case letter")
  .regex(/[A-Z]/, "Include an upper-case letter")
  .regex(/[0-9]/, "Include a digit")
  .regex(/[^A-Za-z0-9]/, "Include a symbol");
