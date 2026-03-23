export interface Testimonial {
  id: string
  name: string
  dogName: string
  quote: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Kasia',
    dogName: 'Mango',
    quote:
      'Mango jest szalony na spacerach, a Adrian uchwycił go idealnie — w ruchu, szczęśliwego. Zdjęcia są naturalne i pełne emocji.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Tomek',
    dogName: 'Beza',
    quote:
      'Bałem się, że Beza nie będzie współpracować, ale Adrian potraktował ją jak starego kumpla. Efekt? Najlepsze zdjęcia, jakie mamy.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Ola',
    dogName: 'Reksio',
    quote:
      'Zero pozowania, zero stresu. Reksio był sobą, a zdjęcia oddają dokładnie to, jaki jest na co dzień. Polecam każdemu psiarzowi.',
    rating: 5,
  },
]
