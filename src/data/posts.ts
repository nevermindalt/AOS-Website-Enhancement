import type { BlogPost } from '../types';

export const posts: BlogPost[] = [
  {
    slug: 'a-la-decouverte-du-monde-de-la-communication',
    title: 'À la découverte du monde de la communication',
    excerpt:
      'Des premiers échanges à la campagne la plus ambitieuse, la communication est un métier de sens, de terrain et de cohérence.',
    category: 'Blog',
    date: '2023-12-08',
    dateLabel: '08 décembre 2023',
    readingTime: '5 min de lecture',
    image:
      '/assets/images/2023/12/developer-headset-computer-screen-or-neon-coding-on-cybersecurity-ransomware-night-phishing-or-co-1024x630.jpg',
    body: [
      'La communication ne se résume pas à produire de beaux supports. C’est un métier de compréhension : comprendre une marque, son public, son territoire, ses contraintes et ses ambitions. C’est aussi un métier de traduction, capable de transformer une stratégie en expériences sensibles et mémorables.',
      'Dans un environnement africain en mouvement rapide, les marques doivent conjuguer ancrage culturel et exigence internationale. Une campagne efficace n’est pas seulement visible : elle est pertinente, cohérente et capable de créer une conversation durable avec ses audiences.',
      'Chez AOS Africa, nous abordons chaque projet comme un écosystème. Le conseil, la création, le digital, l’événementiel et la production audiovisuelle se répondent pour construire une expérience de marque unifiée, du premier contact jusqu’au souvenir laissé au public.'
    ]
  },
  {
    slug: 'le-marketing-strategique-cest-quoi',
    title: 'Le marketing stratégique, c’est quoi ?',
    excerpt:
      'Bien plus qu’un plan d’action, le marketing stratégique définit la façon dont une marque crée, délivre et communique de la valeur.',
    category: 'Blog',
    date: '2024-03-01',
    dateLabel: '01 mars 2024',
    readingTime: '6 min de lecture',
    image:
      '/assets/images/2024/03/professional-development-programmer-cooperating-meeting-and-brainstorming-and-programming-website-1024x682.jpg',
    body: [
      'Le marketing stratégique commence par une question simple : pour qui existons-nous, et pourquoi ? Avant de produire des contenus ou d’acheter de l’espace média, il faut clarifier le positionnement, les publics prioritaires et la promesse de la marque.',
      'Cette démarche s’appuie sur une lecture du marché, des usages et de la concurrence. Elle permet de choisir les bons terrains d’expression, d’arbitrer les investissements et de donner un cap commun aux équipes marketing, création et commerciales.',
      'Une stratégie claire ne rigide pas la créativité : elle la libère. Elle fournit un cadre dans lequel les idées peuvent se déployer avec cohérence, sur tous les points de contact, et produire un impact mesurable dans le temps.'
    ]
  },
  {
    slug: 'reussir-sa-transformation-digitale-que-faut-il-savoir',
    title: 'Réussir sa transformation digitale, que faut-il savoir ?',
    excerpt:
      'La transformation digitale n’est pas un projet technique : c’est une évolution de culture, d’organisation et de relation client.',
    category: 'Blog',
    date: '2024-03-01',
    dateLabel: '01 mars 2024',
    readingTime: '7 min de lecture',
    image:
      '/assets/images/2024/03/representation-of-a-bionic-super-human-with-advanced-technology-parts-1-1024x662.jpg',
    body: [
      'Réussir sa transformation digitale suppose d’abord de comprendre ce que le digital change pour ses clients, ses équipes et son modèle économique. Les outils ne sont qu’une partie de l’équation : sans vision et sans adoption, ils restent des coûts sans effet.',
      'La démarche gagnante commence par des priorités claires, des cas d’usage concrets et une gouvernance qui associe les métiers. Elle avance par itérations, mesure les résultats et ajuste les parcours en fonction des retours utilisateurs.',
      'Enfin, la transformation digitale est un projet de marque. Chaque interface, chaque message et chaque service participent à la perception de l’entreprise. La cohérence entre promesse et expérience est souvent le facteur décisif de la confiance.'
    ]
  }
];

export const getPostBySlug = (slug: string) => posts.find((post) => post.slug === slug);
