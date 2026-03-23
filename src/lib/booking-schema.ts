import { z } from 'zod'

export const PACKAGE_IDS = ['mini', 'standard', 'premium'] as const
export type PackageId = (typeof PACKAGE_IDS)[number]

export const TIME_SLOTS = ['morning', 'noon', 'afternoon'] as const
export type TimeSlot = (typeof TIME_SLOTS)[number]

export const TIME_SLOT_LABELS: Record<TimeSlot, string> = {
  morning: 'Rano (9–12)',
  noon: 'Południe (12–15)',
  afternoon: 'Popołudnie (15–18)',
}

export const CONTACT_METHODS = ['phone', 'email'] as const
export type ContactMethod = (typeof CONTACT_METHODS)[number]

// Step 1: Package
export const stepPackageSchema = z.object({
  packageId: z.enum(PACKAGE_IDS, { required_error: 'Wybierz pakiet' }),
})

// Step 2: Date & time
export const stepDateSchema = z.object({
  date: z.string().min(1, 'Wybierz datę'),
  timeSlot: z.enum(TIME_SLOTS, { required_error: 'Wybierz porę dnia' }),
})

// Step 3: Contact
export const stepContactSchema = z.object({
  name: z.string().min(1, 'Podaj imię'),
  contactMethod: z.enum(CONTACT_METHODS),
  contactValue: z.string().min(1, 'Podaj dane kontaktowe'),
  notes: z.string().optional(),
})

export const bookingSchema = stepPackageSchema
  .merge(stepDateSchema)
  .merge(stepContactSchema)

export type BookingFormData = z.infer<typeof bookingSchema>

// Generate available dates (next 14 days, some unavailable)
export function generateAvailableDates(): { date: string; label: string; available: boolean }[] {
  const dates: { date: string; label: string; available: boolean }[] = []
  const today = new Date()

  for (let i = 1; i <= 14; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)

    const dayOfWeek = d.getDay()
    // Unavailable: Sundays (0) and some random days
    const available = dayOfWeek !== 0 && i !== 4 && i !== 9

    dates.push({
      date: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' }),
      available,
    })
  }

  return dates
}
