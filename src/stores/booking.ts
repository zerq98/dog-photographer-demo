import { atom } from 'nanostores'

export type BookingState = {
  open: boolean
  preselectedPackage: string | null
}

export const $booking = atom<BookingState>({
  open: false,
  preselectedPackage: null,
})

export function openBooking(packageId: string | null = null) {
  $booking.set({ open: true, preselectedPackage: packageId })
}

export function closeBooking() {
  $booking.set({ open: false, preselectedPackage: null })
}
