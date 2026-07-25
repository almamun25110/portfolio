import * as z from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(
      2,
      "Name must be at least 2 characters long."
    )
    .max(
      50,
      "Name must be less than 50 characters."
    ),

  email: z.email(
    "Please enter a valid email address."
  ),

  message: z
    .string()
    .trim()
    .min(
      10,
      "Message must be at least 10 characters long."
    )
    .max(
      1000,
      "Message must be less than 1000 characters."
    ),

  website: z
    .string()
    .max(0)
    .optional(),
});

export type ContactFormData =
  z.infer<typeof contactSchema>;