import type { Service } from '../types';

export const services: Service[] = [
  {
    id: 'conseil-strategie',
    number: '01',
    title: 'Conseils & Stratégie',
    description:
      'Audits de marque, positionnement stratégique, architecture de communication et plans d’action sur mesure.',
    icon: 'lightbulb'
  },
  {
    id: 'identite-visuelle',
    number: '02',
    title: 'Identité visuelle et graphique',
    description:
      'Donnez à votre marque une identité forte et mémorable, créant une connexion durable avec votre public.',
    icon: 'pen-tool'
  },
  {
    id: 'multimedia',
    number: '03',
    title: 'Multimédia',
    description:
      'Spot publicitaire (TV et Radio), publi-reportage, signature sonore, jingle, musique de campagne, animatiques.',
    icon: 'video'
  },
  {
    id: 'relation-media',
    number: '04',
    title: 'Relation média',
    description:
      'Contact média, médiaplanning, achat d’espace média, digital et hors média, conférence de presse, pige presse.',
    icon: 'newspaper'
  },
  {
    id: 'digital',
    number: '05',
    title: 'Digital',
    description:
      'Marketing digital, stratégie, exécution, community management, planning éditorial, campagne emailing, Google Ads.',
    icon: 'activity'
  },
  {
    id: 'internet',
    number: '06',
    title: 'Internet',
    description:
      'Site internet, marketing et référencement Internet, hébergement web, réseaux sociaux (création, gestion et animation).',
    icon: 'monitor'
  },
  {
    id: 'evenementiel',
    number: '07',
    title: 'Événementiel',
    description:
      'Events à thème, team buildings, forums, séminaires, lancement de produits, animations commerciales, concerts.',
    icon: 'users'
  },
  {
    id: 'coaching',
    number: '08',
    title: 'Coaching',
    description:
      'Média coaching, prise de parole de dirigeants, structuration du discours institutionnel, prise de parole en public.',
    icon: 'mic'
  },
  {
    id: 'production-audiovisuelle',
    number: '09',
    title: 'Production Audiovisuelle',
    description:
      'Des contenus visuels captivants qui racontent votre histoire de manière immersive : films institutionnels, capsules digitales, motion design et captations d’envergure.',
    icon: 'play',
    wide: true
  }
];

export const processSteps = [
  {
    number: '01',
    title: 'Analyse',
    description:
      'Nous commençons par une analyse approfondie de vos besoins en communication, en comprenant vos objectifs, votre public cible et votre positionnement sur le marché.'
  },
  {
    number: '02',
    title: 'Stratégie',
    description:
      'En utilisant les insights de notre analyse, nous développons une stratégie de communication sur mesure qui maximise votre impact et votre visibilité.'
  },
  {
    number: '03',
    title: 'Mise en œuvre',
    description:
      'Nous mettons en œuvre la stratégie avec précision et efficacité, en utilisant notre expertise et nos ressources pour créer des campagnes percutantes.'
  }
];
