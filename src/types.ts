export interface Project {
  id: string;
  title: string;
  description: string;
  impact?: string;
  keyTechnicalContributions: string[];
  /** Short pitch shown in the hero carousel: how this kind of work helps a client. */
  clientValue: string;
  image: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  category:
    | "React"
    | "Fullstack"
    | "API-based"
    | "UI/UX"
    | "Next.js"
    | "Frontend";
}

export interface Skill {
  name: string;
  icon: string;
  category: "Languages" | "Frameworks & Libraries" | "Tools & Platforms";
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  employmentType?: "Contract";
  period: string;
  description: string;
  tech: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
