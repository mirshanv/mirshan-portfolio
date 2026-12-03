export type Experience = {
  company: string;
  position: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: "Cezcon Solutions",
    position: "React Native Developer",
    duration: "4+ Years",
    summary:
      "Designing, building and maintaining business applications used day to day by teams.",
    responsibilities: [
      "Building mobile applications using React Native and Expo.",
      "Developing CRM, HRM and Project Management applications.",
      "Integrating REST APIs.",
      "Implementing authentication and application features.",
      "Debugging and optimizing application performance.",
      "Creating responsive and reusable UI components.",
    ],
    tech: ["React Native", "Expo", "REST APIs", "TypeScript"],
  },
];
