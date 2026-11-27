
export interface Candidate {
  name: string;
  title: string;
  constituency: string;
  party: string;
  introduction: string;
  portrait: string;
  biography: string;
  experience: {
    role: string;
    organization: string;
    period: string;
  }[];
}

export const demoCandidate: Candidate = {
  name: "Candidate Name",
  title: "Public Representative",
  constituency: "Kathmandu, Nepal",
  party: "RSP",

  introduction:
    "Committed to transparent leadership, accountable governance and building a better future through meaningful public service.",

  portrait:
    "https://placehold.co/800x1000?text=Candidate+Portrait",

  biography:
    "Write a factual introduction to the candidate here. Include their background, professional journey, education and experience in public service. Keep the information accurate and approved by the candidate.",

  experience: [
    {
      role: "Professional Role",
      organization: "Organization Name",
      period: "2020 – 2023",
    },
    {
      role: "Community Involvement",
      organization: "Organization Name",
      period: "2023 – Present",
    },
  ],
};
