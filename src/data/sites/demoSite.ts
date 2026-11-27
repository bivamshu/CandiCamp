
import { demoCandidate } from "../candidates/demoCandidate";
import type { SiteConfig } from "../siteConfig.types";

export const demoSite: SiteConfig = {
  candidate: demoCandidate,

  tagline: "Your representative. Your voice.",

  themeName: "rsp",

  siteTitle: "Candidate Name | Public Representative",

  siteDescription:
    "Learn about Candidate Name, their background, public priorities, community activities and contact information.",

  contact: {
    email: "office@example.com",
    phone: "+977 9800000000",
    address: "Office address, Nepal",
  },

  socialLinks: [
    { label: "Facebook", shortLabel: "FB", href: "#" },
    { label: "Instagram", shortLabel: "IG", href: "#" },
    { label: "YouTube", shortLabel: "YT", href: "#" },
  ],

  updates: [
    {
      id: "update-001",
      category: "Community",
      date: "November 20, 2026",
      title: "Meeting with Local Community Members",
      excerpt:
        "An opportunity to listen to residents, understand local concerns and discuss community priorities.",
      image: "https://placehold.co/800x500?text=Community+Meeting",
    },
    {
      id: "update-002",
      category: "Announcement",
      date: "November 15, 2026",
      title: "A Commitment to Transparent Public Service",
      excerpt:
        "An update on public accountability, accessible information and responsible representation.",
      image: "https://placehold.co/800x500?text=Public+Service",
    },
    {
      id: "update-003",
      category: "Activities",
      date: "November 08, 2026",
      title: "Engaging with Residents Across the Constituency",
      excerpt:
        "Listening to different perspectives and gathering feedback on issues that matter to local residents.",
      image: "https://placehold.co/800x500?text=Community+Engagement",
    },
  ],

  priorities: [
    {
      id: "priority-001",
      number: "01",
      title: "Transparent Governance",
      description:
        "Promoting accountable public institutions, accessible information and responsible use of public resources.",
      proposedActions: [
        "Support transparent public reporting.",
        "Encourage accessible public information.",
        "Promote accountability in local institutions.",
      ],
    },
    {
      id: "priority-002",
      number: "02",
      title: "Education & Opportunity",
      description:
        "Supporting quality education and creating opportunities for young people.",
      proposedActions: [
        "Advocate for improvements in public education.",
        "Support skills development initiatives.",
        "Encourage opportunities for young people.",
      ],
    },
    {
      id: "priority-003",
      number: "03",
      title: "Local Infrastructure",
      description:
        "Advocating for reliable infrastructure and better public services.",
      proposedActions: [
        "Prioritize evidence-based infrastructure planning.",
        "Monitor the quality of public projects.",
        "Promote accessible essential services.",
      ],
    },
    {
      id: "priority-004",
      number: "04",
      title: "Economic Opportunity",
      description:
        "Encouraging local enterprise and employment opportunities.",
      proposedActions: [
        "Support local entrepreneurs and businesses.",
        "Advocate for employment-oriented initiatives.",
        "Encourage practical vocational training.",
      ],
    },
  ],
};
