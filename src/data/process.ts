export interface ProcessStep {
  id: string
  number: number
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    id: '1',
    number: 1,
    title: 'Umawiamy się',
    description:
      'Wybierasz pakiet i termin. Rozmawiamy o Twoim psie - co lubi, czego nie, gdzie czuje się najlepiej.',
  },
  {
    id: '2',
    number: 2,
    title: 'Spotykamy się',
    description:
      'Na początku dajemy psu czas. Zabawy, smakołyki, poznanie się. Potem naturalnie przechodzę do fotografowania.',
  },
  {
    id: '3',
    number: 3,
    title: 'Dostajesz zdjęcia',
    description:
      'W ciągu 7–10 dni otrzymujesz galerię online z obrobionymi zdjęciami do pobrania w pełnej rozdzielczości.',
  },
]
