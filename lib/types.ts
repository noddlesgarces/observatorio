import type { PortableTextBlock } from "next-sanity";

export type SanityImage = {
  _type?: string;
  asset?: { _ref: string; _type: string };
  alt?: string;
  hotspot?: { x: number; y: number };
};

export type Post = {
  _id: string;
  title: string;
  slug: string;
  publishedAt: string;
  category?: string;
  excerpt?: string;
  coverImage?: SanityImage;
  body?: PortableTextBlock[];
};

export type TeamLinks = {
  website?: string;
  scholar?: string;
  linkedin?: string;
  orcid?: string;
};

export type TeamMember = {
  _id: string;
  name: string;
  slug?: string;
  role?: string;
  photo?: SanityImage;
  degrees?: string[];
  bio?: PortableTextBlock[];
  researchAreas?: string;
  links?: TeamLinks;
  order?: number;
};

export type AboutPage = {
  title?: string;
  intro?: string;
  mission?: PortableTextBlock[];
  vision?: PortableTextBlock[];
  history?: PortableTextBlock[];
  coverImage?: SanityImage;
};

export type ResourceType =
  | "vinculo"
  | "archivo"
  | "investigacion"
  | "publicacion"
  | "dato";

export type ResourceItem = {
  _id: string;
  title: string;
  slug?: string;
  type: ResourceType;
  description?: string;
  url?: string;
  date?: string;
  coverImage?: SanityImage;
  body?: PortableTextBlock[];
};

export type SiteSettings = {
  title?: string;
  shortTitle?: string;
  mission?: string;
  email?: string;
  socials?: { platform?: string; url?: string }[];
};

export type HomePage = {
  heroBadge?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroCtaPrimary?: string;
  heroCtaSecondary?: string;
  missionEyebrow?: string;
  missionTitle?: string;
  missionText?: string;
  missionLinkLabel?: string;
  newsEyebrow?: string;
  newsTitle?: string;
  newsText?: string;
  newsLinkLabel?: string;
  resourcesEyebrow?: string;
  resourcesTitle?: string;
  resourceCards?: { title?: string; description?: string; href?: string }[];
  contactTitle?: string;
  contactText?: string;
  contactButton?: string;
};

export type SectionText = { eyebrow?: string; title?: string; intro?: string };

export type SectionsSettings = {
  archiveTimelineUrl?: string;
  vinculo?: SectionText;
  archivo?: SectionText;
  investigacion?: SectionText;
  publicacion?: SectionText;
  dato?: SectionText;
};
