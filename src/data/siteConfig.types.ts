
import type { Candidate } from "./candidates/demoCandidate";

export interface SiteUpdate {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

export interface SitePriority {
  id: string;
  number: string;
  title: string;
  description: string;
  proposedActions: string[];
}

export interface SiteConfig {
  candidate: Candidate;
  tagline: string;
  themeName: "rsp" | "rpp";

  siteTitle: string;
  siteDescription: string;

  contact: {
    email: string;
    phone: string;
    address: string;
  };

  socialLinks: {
    label: string;
    shortLabel: string;
    href: string;
  }[];

  updates: SiteUpdate[];
  priorities: SitePriority[];
}
