export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const faqItems: FaqItem[] = [
  {
    id: '1',
    question: 'Czy mój pies musi być posłuszny?',
    answer:
      'Absolutnie nie. Większość psów na sesjach robi swoje - i właśnie o to chodzi. Nie szukam idealnego "siad", tylko naturalnych momentów. Im bardziej pies jest sobą, tym lepsze zdjęcia.',
  },
  {
    id: '2',
    question: 'Jak się przygotować do sesji?',
    answer:
      'Wystarczy zabrać ulubione smakołyki i dobry humor. Przed sesją ustalimy lokalizację i szczegóły. Nie musisz niczego planować - ja zajmę się resztą.',
  },
  {
    id: '3',
    question: 'Gdzie robimy sesję?',
    answer:
      'Najczęściej w parkach i na łąkach w Warszawie i okolicach. Mogę też przyjechać do Ciebie - sesje w domu są świetne dla psów, które najlepiej czują się na swoim terenie.',
  },
  {
    id: '4',
    question: 'Kiedy dostanę zdjęcia?',
    answer:
      'Obrobione zdjęcia otrzymasz w ciągu 7–10 dni roboczych w prywatnej galerii online. Stamtąd możesz je pobrać w pełnej rozdzielczości.',
  },
  {
    id: '5',
    question: 'Co jeśli mój pies się boi?',
    answer:
      'Dajemy mu czas. Zaczynam od zabawy i poznania się - bez aparatu. Dopiero gdy pies się rozluźni, zaczynam fotografować. Nigdy nie wymuszam kontaktu.',
  },
]
