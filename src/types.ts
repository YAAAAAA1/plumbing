export interface NavItem {
  label: string;
  href: string;
}

export interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  backgroundImage: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  image: string;
}

export interface ServicesProps {
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export interface AboutProps {
  title: string;
  description: string;
  image: string;
  stats: { label: string; value: string }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface TestimonialsProps {
  title: string;
  testimonials: TestimonialItem[];
}

export interface ContactProps {
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  address: string;
}

export interface FooterProps {
  logoText: string;
  description: string;
  navItems: NavItem[];
  socialLinks: { platform: string; href: string }[];
  copyright: string;
}

export interface WaterEffectProps {
  color1: string;
  color2: string;
  opacity: number;
  blur1: number;
  blur2: number;
  duration1: number;
  duration2: number;
}

export interface NavbarProps {
  logoText: string;
  navItems: NavItem[];
  ctaText: string;
  ctaHref: string;
}
