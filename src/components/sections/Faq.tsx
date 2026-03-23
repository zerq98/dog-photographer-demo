import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import type { FaqItem } from '@/data/faq'

interface FaqProps {
  items: FaqItem[]
}

export default function Faq({ items }: FaqProps) {
  return (
    <Accordion defaultValue={[]} multiple className="w-full gap-3">
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="overflow-hidden rounded-2xl border border-[rgba(28,26,24,0.14)] bg-surface px-5 shadow-[0_12px_32px_rgba(0,0,0,0.05)] not-last:border-b-0 data-open:border-[rgba(140,94,60,0.5)]"
        >
          <AccordionTrigger className="py-4 text-base leading-snug text-text-primary hover:no-underline **:data-[slot=accordion-trigger-icon]:text-brand-accent">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="pb-5 text-[15px] leading-relaxed text-text-muted">
            <p>{item.answer}</p>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
