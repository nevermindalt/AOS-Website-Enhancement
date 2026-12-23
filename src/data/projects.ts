import type { Project, ProjectCategory } from '../types';

export const projectCategories: Array<{ id: 'all' | ProjectCategory; label: string }> = [
  { id: 'all', label: 'Tous' },
  { id: 'campagne', label: 'Campagne 360°' },
  { id: 'branding', label: 'Branding & Identité' },
  { id: 'institutionnel', label: 'Institutionnel & Événementiel' }
];

export const projects: Project[] = [
  {
    id: 'afera',
    slug: 'campagne-institutionnelle-afera',
    title: 'Campagne Institutionnelle AFERA',
    service: 'Campagne Institutionnelle',
    client: 'FER CI (Fonds d’Entretien Routier)',
    country: 'Côte d’Ivoire (35 pays)',
    year: '2024',
    category: 'institutionnel',
    image: '/assets/images/2024/09/95a475205689137.66bf4913bcbfb-min-1024x682.jpg',
    gallery: [
      '/assets/images/2024/09/95a475205689137.66bf4913bcbfb-min.jpg',
      '/assets/images/2023/12/e4e066113234097.6023bcc8f2b5d.jpg'
    ],
    excerpt: 'FER CI -- 21ème Assemblée Générale à Abidjan, 35 pays représentés.',
    description: [
      'Notre agence, AOS Africa, a eu l’honneur d’être choisie par le Fonds d’Entretien Routier de Côte d’Ivoire (FER) pour gérer la communication institutionnelle de la 21ème Assemblée Générale de l’Association des Fonds d’Entretien Routier Africains (AFERA), qui s’est tenue du 13 au 16 mai 2024 à Abidjan.',
      'Cet événement majeur a rassemblé plus de 250 décideurs venant de 35 pays, autour du thème central : « Vers un financement durable des fonds routiers pour un meilleur entretien du réseau routier africain ».',
      'Notre mission a consisté à promouvoir cet événement, en soulignant les enjeux cruciaux pour l’avenir des infrastructures routières en Afrique, notamment la mobilisation des ressources pour assurer des routes plus résilientes face aux défis du changement climatique.',
      'La campagne déployée visait à amplifier la visibilité de l’événement et à faciliter le networking entre les différents acteurs présents. Nous avons également mis en avant les discussions stratégiques sur des sujets tels que les partenariats public-privé et la diversification des sources de financement pour garantir la durabilité des fonds d’entretien routier sur le continent.'
    ],
    featured: true
  },
  {
    id: 'roch',
    slug: 'campagne-presidentielle-roch-kabore',
    title: 'Campagne Présidentielle – Roch Kaboré',
    service: 'Campagne Présidentielle & Branding',
    client: 'Roch Marc Christian Kaboré',
    country: 'Burkina Faso',
    year: '2020',
    category: 'campagne',
    image: '/assets/images/2024/03/26ad9b109786169.5fdb86faa3745-1024x576.png',
    gallery: [
      '/assets/images/2024/03/3f52b0109786169.5fdb86faa1f05.png',
      '/assets/images/2023/12/e4e066113234097.6023bcc8f2b5d.jpg'
    ],
    excerpt: 'Burkina Faso -- Identité visuelle et stratégie « En Mouvement avec Roch ».',
    description: [
      'Nous avons eu l’honneur de participer à la campagne présidentielle 2020 au Burkina Faso, où le candidat Roch Marc Christian Kaboré briguait un second mandat après un premier quinquennat à la tête de l’État.',
      'Malgré les défis sécuritaires auxquels le pays faisait face, marqués par des attentats terroristes, des progrès significatifs ont été réalisés dans tous les domaines d’activité.',
      'Dans ce contexte, notre mission était de créer une identité visuelle et de développer un univers graphique pour traduire la stratégie de campagne fondée sur le thème de la résilience : « En Mouvement avec Roch ».',
      'Nous avons développé une identité visuelle percutante qui reflétait la force, la détermination et la résilience du candidat et de son équipe. À travers une série de supports de communication -- affiches, dépliants, bannières et publications sur les réseaux sociaux -- nous avons diffusé le message de la campagne auprès de la population burkinabè.'
    ]
  },
  {
    id: 'yoomee',
    slug: 'campagne-yoomee-mobile',
    title: 'Campagne – Yoomee Mobile',
    service: 'Stratégie de Marque & Campagne 360°',
    client: 'Yoomee Mobile',
    country: 'Cameroun',
    year: '2017',
    category: 'campagne',
    image: '/assets/images/2024/03/0adc06101506347.5f205fec66b3a-1024x435.jpg',
    gallery: ['/assets/images/2024/03/007321101506347.5f205feca3bac-2-min-scaled.jpg'],
    excerpt: 'Cameroun -- Positionnement disruptif et ancrage culturel fort.',
    description: [
      'Nous avons développé un cadre de marque complet, associé à une stratégie de positionnement audacieuse et à des campagnes marketing et publicitaires ciblées conçues pour capturer l’attention des consommateurs.',
      'En tant que premier opérateur mobile d’origine camerounaise, YooMee dégageait un fort sentiment patriotique, qui est devenu un élément clé de son identité de marque. Notre stratégie a exploité le tissu culturel du pays, en mettant en valeur son patrimoine unique pour établir YooMee comme un acteur légitime sur le marché.',
      'En remettant en question le statu quo et en embrassant l’innovation, YooMee a su se différencier de la concurrence et résonner avec les consommateurs sur un niveau plus profond.',
      'Ce projet illustre notre capacité à naviguer dans des paysages de marché difficiles et à proposer des solutions innovantes qui garantissent le succès de nos clients.'
    ]
  },
  {
    id: 'terresiliente',
    slug: 'identite-visuelle-cote-divoire-terresiliente',
    title: 'Identité Visuelle – Côte d’Ivoire Terrésiliente',
    service: 'Identité Visuelle',
    client: 'Far Post Media (Ascending Africa)',
    country: 'Côte d’Ivoire / États-Unis',
    year: '2023',
    category: 'branding',
    image: '/assets/images/2024/03/0d7898189994087.65b3b4e454cd2-1024x1024.png',
    gallery: ['/assets/images/2024/03/d151b3189994087.65b3b4e659e57.png'],
    excerpt: 'Far Post Media -- Campagne internationale Ascending Africa.',
    description: [
      'Dans le cadre de la campagne internationale Ascending Africa menée par Far Post Media, nous avons créé l’identité visuelle « Côte d’Ivoire, Terrésiliente », inspirée des valeurs ivoiriennes : travail, force, partage, hospitalité et résilience.',
      'Une identité qui affirme la fierté d’un pays et la puissance d’un continent en mouvement, pensée pour rayonner sur les supports internationaux comme sur les territoires locaux.',
      'Le système graphique a été conçu pour être déclinable, reconnaissable et porteur de sens, au service d’une campagne de promotion de l’image de la Côte d’Ivoire.'
    ]
  },
  {
    id: 'vases',
    slug: 'branding-vases-dhonneur',
    title: 'Branding Vases d’honneur',
    service: 'Branding & Architecture Visuelle',
    client: 'Vases d’Honneur',
    country: 'Côte d’Ivoire',
    year: '2021',
    category: 'branding',
    image: '/assets/images/2024/03/79de00113233407.6023ba28da4a5-1024x904.jpg',
    gallery: ['/assets/images/2024/03/6f0495113233407.6023ba2d26865.jpg'],
    excerpt: 'Côte d’Ivoire -- Harmonisation d’architecture de marque et identité visuelle.',
    description: [
      'Notre mission consistait à renforcer l’attrait de la marque, harmoniser l’architecture visuelle de l’identité principale et de ses sous-marques, matérialiser davantage l’ancrage spirituel de l’église et légitimer sa mission auprès des chrétiens à travers l’Afrique et le monde.',
      'Notre solution, intitulée « Réaffirmation de la Foi en Notre Seigneur », s’appuie fermement sur la Parole de Dieu. Elle vise à transmettre à la fois l’idée et le sentiment de l’amour insondable et inconditionnel du Christ.',
      'À travers cette identité renouvelée, nous avons réussi à renforcer l’attrait de la marque, à harmoniser l’architecture visuelle, à matérialiser son ancrage spirituel et à projeter une image totalement en phase avec notre époque.'
    ]
  },
  {
    id: 'francophonie',
    slug: 'identite-graphique-civ-un-reve-de-francophonie',
    title: 'Identité Graphique CIV Un Rêve de Francophonie',
    service: 'Identité Graphique',
    client: 'Délégation Ivoirienne -- Francophonie',
    country: 'Côte d’Ivoire',
    year: '2022',
    category: 'branding',
    image: '/assets/images/2024/03/ba51d5159522917.63c95a2f2ab0b-1-min-1024x747.png',
    gallery: ['/assets/images/2024/03/ba51d5159522917.63c95a2f2ab0b-1-min.png'],
    excerpt: 'Francophonie -- Symbolique d’hospitalité ivoirienne et trait digital.',
    description: [
      'Nous sommes Le Pays de l’Hospitalité. L’hospitalité, la valeur multiculturelle qui se traduit par la symbolique de l’eau que l’on offre à ses visiteurs, est pratiquée dans le monde entier et toujours accompagnée du légendaire Akwaba en Côte d’Ivoire.',
      'L’icône créée est inspirée de l’eau offerte en signe d’Akwaba dans une calebasse, dont les ondulations dessinent la Côte d’Ivoire.',
      'Un traité graphique ponctué évoque la technologie et le digital pour la 18e édition de la Francophonie, créant un pont entre tradition et modernité.'
    ]
  },
  {
    id: 'laposte',
    slug: 'rebranding-la-poste-de-cote-divoire',
    title: 'Rebranding – La Poste de Côte d’Ivoire',
    service: 'Campagne Rebranding',
    client: 'La Poste Côte d’Ivoire',
    country: 'Côte d’Ivoire',
    year: '2017',
    category: 'branding',
    image: '/assets/images/2024/03/af31c553829073.594281d84f0ee-2-min-1024x769.png',
    gallery: ['/assets/images/2024/03/af31c553829073.594281d84f0ee-2-min.png'],
    excerpt: 'Côte d’Ivoire -- Modernisation d’image et déploiement national.',
    description: [
      'Refonte et modernisation de l’image institutionnelle et grand public de La Poste de Côte d’Ivoire pour accompagner sa transformation digitale et ses nouveaux services de proximité.',
      'Un travail de fond sur l’identité, les supports et le déploiement national, afin de reconcilier heritage et modernité auprès de toutes les audiences.',
      'Ce rebranding a permis de redonner à la marque une présence contemporaine, lisible et cohérente sur l’ensemble de ses points de contact.'
    ]
  },
  {
    id: 'nivea',
    slug: 'campagne-lancement-nivea',
    title: 'Campagne Lancement – Nivea',
    service: 'Campagne Lancement & Terrain',
    client: 'Nivea',
    country: 'Côte d’Ivoire · Ghana · Nigeria',
    year: '2020',
    category: 'campagne',
    image: '/assets/images/2024/03/1b80b996477081.5eafb4528a649-1-min-1024x768.jpg',
    gallery: ['/assets/images/2024/03/1b80b996477081.5eafb4528a649-1-min.jpg'],
    excerpt: 'Côte d’Ivoire · Ghana · Nigeria -- Activation terrain et affichage multi-pays.',
    description: [
      'Déploiement d’une campagne de lancement multi-pays en Afrique de l’Ouest associant affichage, activation points de vente et expérience consommateur immersive.',
      'Un dispositif 360° pensé pour créer de la proximité avec les consommateurs et installer durablement le nouveau produit dans les habitudes.',
      'Coordination des équipes locales, production des supports et pilotage terrain ont permis d’assurer une exécution homogène sur les trois marchés.'
    ]
  },
  {
    id: 'ferci',
    slug: 'campagne-affichage-fer-ci',
    title: 'Campagne Affichage – FER CI',
    service: 'Campagne Affichage',
    client: 'Fonds d’Entretien Routier (FER)',
    country: 'Côte d’Ivoire',
    year: '2024',
    category: 'institutionnel',
    image: '/assets/images/2024/03/Capture-decran-2024-03-11-a-23.59.54-1024x766.png',
    gallery: ['/assets/images/2024/03/Capture-decran-2024-03-11-a-23.59.54.png'],
    excerpt: 'Fonds d’Entretien Routier -- Campagne nationale de visibilité institutionnelle.',
    description: [
      'Conception et déploiement d’une campagne d’affichage urbain et national valorisant les actions d’entretien et de modernisation du réseau routier ivoirien.',
      'Un dispositif institutionnel clair, pédagogique et visible, destiné à rapprocher les missions du FER du quotidien des citoyens.',
      'La campagne a été déployée sur l’ensemble du territoire avec une attention particulière portée à la cohérence visuelle et à la qualité des supports.'
    ]
  },
  {
    id: 'pathe',
    slug: 'campagne-pathe-cap-sud',
    title: 'Campagne – Pathé Cap Sud',
    service: 'Activation & Digital',
    client: 'Pathé Cap Sud',
    country: 'Côte d’Ivoire',
    year: '2024',
    category: 'campagne',
    image:
      '/assets/images/2024/05/Snapinsta.app_440156145_122135114384233195_116956857833617954_n_1080-1024x1024.jpg',
    gallery: ['/assets/images/2024/05/414200196861177.66290f0a7019a-min.png'],
    excerpt: 'Abidjan -- Activation culturelle et campagne digitale grand public.',
    description: [
      'Dans le prolongement de la campagne de lancement du cinéma PATHÉ CALIFORNIE réalisée par l’Agence Shem’s au Maroc, nous avons développé la base de l’idée créative pour les cinéphiles abidjanais.',
      'Le concept consiste à traduire visuellement le positionnement de la marque : FAIRE VIVRE L’EXPÉRIENCE CINÉMA.',
      'Ainsi, le parti pris graphique plonge littéralement le spectateur dans l’ambiance du film qu’il regarde. À l’aide de l’IA Adobe Firefly, nous nous sommes inspirés de grands films pour générer l’univers de chaque cible.'
    ]
  }
];

export const getProjectBySlug = (slug: string) => projects.find((project) => project.slug === slug);
