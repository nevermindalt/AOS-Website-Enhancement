import type { FooterColumn, NavItem, SocialLink } from '../types';

export const site = {
  name: 'AOS Africa',
  legalName: 'CACE Sarl',
  tagline: 'Unleashing Africa’s Potential',
  description:
    'AOS Africa (CACE Sarl) est une agence de communication intégrée 360° basée à Abidjan : stratégie, identité visuelle, digital, événementiel et production audiovisuelle.',
  url: 'https://www.aos.africa',
  address: {
    line1: 'Villa AOS, 276 Rue les Cassolettes',
    line2: '00214, Cocody - District d’Abidjan',
    line3: 'Côte d’Ivoire'
  },
  phones: ['+225 27 22 59 13 05', '+225 01 71 69 69 35'],
  phoneHrefs: ['tel:+2252722591305', 'tel:+2250171696935'],
  emails: ['abidjan@aos.africa', 'ouagadougou@aos.africa', 'info@aos.africa'],
  hours: 'Lundi - Vendredi, 08h30 - 18h00',
  logos: {
    mark: '/assets/images/elementor/thumbs/AOS-AFRICA-qm4spv6c6xjtknogn3st04ua9b7p4pjbxyhdxiwz5s.png',
    full: '/assets/images/elementor/thumbs/Aos-logo-1-qm4spqh58rdp7qenae1iukqhi0069gltoq8rn9p62o.png'
  }
};

export const navigation: NavItem[] = [
  { label: 'Accueil', to: '/' },
  { label: 'L’Agence', to: '/agence' },
  { label: 'Métiers', to: '/services' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'Équipe', to: '/equipe' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' }
];

export const footerColumns: FooterColumn[] = [
  {
    title: 'AOS Africa',
    links: [
      { label: 'L’Agence', to: '/agence' },
      { label: 'Pôles Spécialisés', to: '/agence#poles' },
      { label: 'Équipe & Distinctions', to: '/equipe' },
      { label: 'Réalisations', to: '/realisations' }
    ]
  },
  {
    title: 'Aide & Métiers',
    links: [
      { label: 'Métiers 360°', to: '/services' },
      { label: 'Témoignages', to: '/#temoignages' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Contact', to: '/contact' }
    ]
  }
];

export const socialLinks: SocialLink[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/AOSAFRICA', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/aosafrica?igsh=MmxiNTVnMDFtbXV4', icon: 'instagram' },
  { label: 'X / Twitter', href: 'https://x.com/aosafrica?s=21', icon: 'x' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@aosafrica?_t=8kI44YFxKBq&_r=1', icon: 'tiktok' },
  { label: 'Flickr', href: 'https://www.flickr.com/photos/groupeaos/', icon: 'flickr' }
];

export const heroImages = {
  home: '/assets/images/2023/12/aos1-min.jpg',
  impact: '/assets/images/2023/12/aos19-min.jpg',
  cta: '/assets/images/2023/12/aos3-min.jpg',
  agencyMain: '/assets/images/2023/12/aos14-min.jpg',
  agencySecondary: '/assets/images/2023/12/aos12-min.jpg',
  servicesBanner: '/assets/images/2024/05/Parlons-business-min.jpg'
};
