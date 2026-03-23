import { openBooking } from '@/stores/booking'

interface Props {
  packageId?: string
  label: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function BookingTrigger({ packageId, label, variant = 'primary', className = '' }: Props) {
  const base = variant === 'primary'
    ? 'rounded-full bg-brand-accent px-8 py-4 text-base font-semibold text-white shadow-[var(--shadow-soft)] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-medium)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent'
    : 'rounded-full border-[1.5px] border-[rgba(28,26,24,0.3)] bg-transparent px-8 py-4 text-center text-[15px] font-medium text-text-primary transition-all duration-200 ease-out hover:border-[rgba(28,26,24,0.5)] hover:bg-[rgba(28,26,24,0.02)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent'

  return (
    <button
      type="button"
      onClick={() => openBooking(packageId ?? null)}
      className={`${base} ${className}`}
    >
      {label}
    </button>
  )
}
