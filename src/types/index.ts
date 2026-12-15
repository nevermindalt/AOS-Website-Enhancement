export type IconName =
  | 'arrow-right'
  | 'arrow-left'
  | 'arrow-up-right'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'sun'
  | 'moon'
  | 'menu'
  | 'close'
  | 'phone'
  | 'mail'
  | 'map-pin'
  | 'globe'
  | 'check'
  | 'star'
  | 'sparkles'
  | 'pen-tool'
  | 'video'
  | 'newspaper'
  | 'activity'
  | 'monitor'
  | 'users'
  | 'mic'
  | 'play'
  | 'layers'
  | 'target'
  | 'lightbulb'
  | 'calendar'
  | 'clock'
  | 'quote'
  | 'external-link'
  | 'facebook'
  | 'instagram'
  | 'x'
  | 'tiktok'
  | 'flickr'
  | 'whatsapp'
  | 'send'
  | 'shield'
  | 'award';

export interface NavItem {
  label: string;
  to: string;
  shortLabel?: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: IconName;
  wide?: boolean;
}

export interface Pole {
  id: string;
  tag: string;
  name: string;
  role: string;
  description: string;
  image: string;
  cursorLabel: string;
}

export type ProjectCategory = 'campagne' | 'branding' | 'institutionnel';

export interface Project {
  id: string;
  slug: string;
  title: string;
  service: string;
  client: string;
  country: string;
  year: string;
  category: ProjectCategory;
  image: string;
  gallery: string[];
  excerpt: string;
  description: string[];
  featured?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface Award {
  year: string;
  title: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  dateLabel: string;
  readingTime: string;
  image: string;
  body: string[];
}

export interface ClientLogo {
  name: string;
  image: string;
  opaque?: boolean;
}

export interface FooterColumn {
  title: string;
  links: Array<{ label: string; to: string; external?: boolean }>;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
}
