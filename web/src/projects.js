const files = import.meta.glob('./screens/*.webp', {
  eager: true,
  import: 'default',
})

const screens = (name, count) =>
  Array.from(
    { length: count },
    (_, i) => files[`./screens/${name}-${i + 1}.webp`],
  )

/** Shown on the computer, in order */
export const SITES = [
  {
    id: 'mna',
    name: 'Marc Nicolas Architectures',
    color: '#d8c69c',
    description:
      'Refonte complète du site d’une agence d’architecture : ses projets, ses actualités, et une administration pour tout mettre à jour.',
    tech: ['Laravel', 'PHP', 'MySQL', 'JavaScript'],
    links: [{ label: 'Voir le site', url: 'https://www.agence-mna.com' }],
    screens: screens('mna', 3),
  },
  {
    id: 'switup-site',
    name: 'Switup, le site',
    color: '#a78bff',
    description:
      'Le site de l’application Switup, avec sa bibliothèque d’exercices, et le tableau de bord qui sert à la gérer.',
    tech: ['React', 'TypeScript', 'Vite', 'Firebase'],
    links: [{ label: 'Voir le site', url: 'https://switup.com/fr' }],
    screens: screens('switup-site', 4),
  },
  {
    id: 'pocketmuseum-site',
    name: 'PocketMuseum, le site',
    color: '#d99a62',
    description:
      'La page de lancement du jeu : on y déchire un booster en faisant défiler, et les tableaux s’accrochent au mur. En quatre langues.',
    tech: ['React', 'TypeScript', 'Vite', 'Firebase'],
    links: [{ label: 'Voir le site', url: 'https://pocketmuseum.art/fr' }],
    screens: screens('pocketmuseum-site', 3),
  },
]

/** Shown on the phone, in order */
export const APPS = [
  {
    id: 'switup-app',
    name: 'Switup',
    color: '#a78bff',
    description:
      'Un carnet de musculation : programmes, séances guidées, 508 exercices en vidéo, records et progression. Disponible en 11 langues.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/fr/app/switup-suivi-de-musculation/id1551956246',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.switup',
      },
    ],
    screens: screens('switup-app', 4),
  },
  {
    id: 'storya-app',
    name: 'Storya',
    color: '#ff7d7a',
    description:
      'Des histoires à lire comme une conversation. Chaque réponse choisie change la suite, et plusieurs fins sont à découvrir.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
    links: [
      {
        label: 'App Store',
        url: 'https://apps.apple.com/fr/app/id6468874578',
      },
      {
        label: 'Google Play',
        url: 'https://play.google.com/store/apps/details?id=com.switup.stories',
      },
    ],
    screens: screens('storya-app', 4),
  },
  {
    id: 'pocketmuseum-app',
    name: 'PocketMuseum',
    color: '#d99a62',
    status: 'Bientôt disponible',
    description:
      'Un jeu de cartes à collectionner où chaque carte est un vrai tableau. On ouvre des boosters, puis on compose ses expositions.',
    tech: ['React Native', 'Expo', 'Skia', 'Firebase'],
    links: [],
    screens: screens('pocketmuseum-app', 3),
  },
]

export const SKILLS = [
  {
    title: 'Mobile',
    items: [
      ['React Native et Expo', 'Switup, Storya, PocketMuseum'],
      ['TypeScript', 'Switup, Storya, PocketMuseum'],
      ['Animations Reanimated et Skia', 'PocketMuseum'],
      ['Publication App Store et Google Play', 'Switup, Storya'],
      ['Achats intégrés et publicité', 'Switup, Storya'],
    ],
  },
  {
    title: 'Web',
    items: [
      ['React et Vite', 'Switup, PocketMuseum'],
      ['HTML, CSS et JavaScript', 'Tous les sites'],
      ['Laravel et PHP', 'Marc Nicolas Architectures'],
    ],
  },
  {
    title: 'Serveur et données',
    items: [
      ['Firebase', 'Switup, Storya, PocketMuseum'],
      ['Cloud Functions', 'Switup, Storya'],
      ['MySQL', 'Marc Nicolas Architectures'],
    ],
  },
]

export const EMAIL = 'ugohbg+portfolio@gmail.com'
export const GITHUB = 'https://github.com/ugohr'
