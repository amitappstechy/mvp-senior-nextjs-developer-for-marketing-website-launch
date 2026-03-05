import { z } from 'zod'

export const ContactSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be 100 characters or fewer')
    .trim(),
  email: z
    .string()
    .email('Please enter a valid email address')
    .max(254, 'Email address is too long'),
  company: z
    .string()
    .max(100, 'Company name must be 100 characters or fewer')
    .trim()
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(2000, 'Message must be 2000 characters or fewer')
    .trim(),
})

export type ContactInput = z.infer<typeof ContactSchema>

export type ContactFieldErrors = Partial<Record<keyof ContactInput, string>>

export function parseContactForm(data: unknown):
  | { success: true; data: ContactInput }
  | { success: false; errors: ContactFieldErrors } {
  const result = ContactSchema.safeParse(data)

  if (result.success) {
    return { success: true, data: result.data }
  }

  const errors: ContactFieldErrors = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof ContactInput
    if (field && !errors[field]) {
      errors[field] = issue.message
    }
  }

  return { success: false, errors }
}