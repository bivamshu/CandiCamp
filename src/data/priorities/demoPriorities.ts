
export interface Priority {
    id: string;
    number: string;
    title: string;
    description: string;
    proposedActions: string[];
  }
  
  export const demoPriorities: Priority[] = [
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
        "Supporting quality education and creating opportunities for young people to develop their skills and potential.",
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
        "Advocating for reliable infrastructure and better public services that respond to local needs.",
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
        "Encouraging local enterprise, employment opportunities and a supportive environment for businesses.",
      proposedActions: [
        "Support local entrepreneurs and businesses.",
        "Advocate for employment-oriented initiatives.",
        "Encourage practical vocational training.",
      ],
    },
  ];
  