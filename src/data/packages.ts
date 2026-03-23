export interface Package {
  id: string
  name: string
  price: number
  currency: string
  duration: string
  photos: number
  features: string[]
  featured: boolean
}

export const packages: Package[] = [
  {
    id: 'mini',
    name: 'Mini sesja',
    price: 500,
    currency: 'zł',
    duration: '~30 min',
    photos: 5,
    features: [
      '5 profesjonalnie obrobionych zdjęć',
      'Plener w parku lub w domu',
      'Galeria online do pobrania',
    ],
    featured: false,
  },
  {
    id: 'standard',
    name: 'Sesja standard',
    price: 650,
    currency: 'zł',
    duration: '~60 min',
    photos: 10,
    features: [
      '10 profesjonalnie obrobionych zdjęć',
      'Plener lub dom - do wyboru',
      'Galeria online do pobrania',
      'Konsultacja przed sesją',
    ],
    featured: true,
  },
  {
    id: 'premium',
    name: 'Sesja premium',
    price: 800,
    currency: 'zł',
    duration: '~90 min',
    photos: 20,
    features: [
      '20 profesjonalnie obrobionych zdjęć',
      'Dwie lokalizacje',
      'Galeria online do pobrania',
      'Konsultacja przed sesją',
      'Kilka ujęć z właścicielem',
    ],
    featured: false,
  },
]
