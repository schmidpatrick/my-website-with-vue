export interface Project {
  id: string;
  title: string;
  description: string;
  role: string;
  focus: string;
  scope: string;
  tools: string;
  year: string;
  read: number;
  path: string;
  thumbnail?: string;
}

export const projects: Project[] = [
  {
    id: "mobility-app",
    title: "Do we really need another public transport app?",
    description:
      "Rethinking the information hierarchy of a public transport app.",
    role: "Product Designer",
    focus: "Journey planning, Information hierarchy",
    scope: "Concept redesign",
    tools: "Figma, Miro",
    year: "2025",
    read: 5,
    path: "/projects/mobility-app",
  },
  {
    id: "kombpo",
    title: "Kom[bp]o — a new way to create sound together",
    description:
      "Kom[bp]o is an interactive sound installation in which up to twelve participants create a musical environment in constant change.",
    role: "Project manager, Developer",
    focus: "Music creation",
    scope: "End-to-End Case Study",
    tools: "TypeScript, HTML, CSS, Ionic, Figma, Trello",
    year: "2018",
    read: 0,
    path: "/projects/kombpo",
  },
];
