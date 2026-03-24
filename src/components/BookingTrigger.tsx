import { openBooking } from '@/stores/booking'
import { Button } from '@/components/ui/button'

interface Props {
  packageId?: string
  label: string
  variant?: 'primary' | 'secondary'
  className?: string
}

export default function BookingTrigger({ packageId, label, variant = 'primary', className = '' }: Props) {
  return (
    <Button
      variant={variant === 'primary' ? 'cta' : 'cta-accent-outline'}
      size="cta"
      onClick={() => openBooking(packageId ?? null)}
      className={className}
    >
      {label}
    </Button>
  )
}
