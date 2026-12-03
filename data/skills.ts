export type SkillCategory = {
  title: string;
  description: string;
  icon: "frontend" | "mobile" | "backend" | "tools";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Fast, accessible and pixel-perfect interfaces for the web.",
    icon: "frontend",
    skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    title: "Mobile",
    description: "Cross-platform apps shipped with a native feel.",
    icon: "mobile",
    skills: ["React Native", "Expo"],
  },
  {
    title: "Backend & Integration",
    description: "Connecting apps to the services that power them.",
    icon: "backend",
    skills: ["Node.js", "REST APIs"],
  },
  {
    title: "Tools",
    description: "A clean workflow from first commit to release.",
    icon: "tools",
    skills: ["Git", "GitHub", "VS Code"],
  },
];
