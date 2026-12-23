export interface Link {
  title: string;
  href: string;
  thumbnail: string;
  target?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  username?: string;
  label?: string;
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "award" | "certification" | "competition" | "Award" | "Certification" | "Competition" | string;
  description: string;
  image?: string;
  credentialUrl?: string;
  credentialId?: string;
  skills?: string[];
  featured?: boolean;
  type?: string;
}

export interface BlogPostSummary {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  slug: string;
  category?: string;
  image?: string;
}
