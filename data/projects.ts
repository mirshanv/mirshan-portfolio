/**
 * Editable project data.
 *
 * - `image`: path inside /public (replace the placeholder with a real screenshot,
 *   e.g. "/projects/cezcon-crm.png").
 * - `liveUrl` / `sourceUrl`: leave `null` until you have real links. Buttons are
 *   shown as "coming soon" (disabled) while they are `null`.
 */
export type Project = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  liveUrl: string | null;
  sourceUrl: string | null;
};

export const projects: Project[] = [
  {
    slug: "cezcon-crm",
    title: "Cezcon CRM",
    description:
      "A Customer Relationship Management application for managing customers and day-to-day business operations from a phone.",
    highlights: ["Customer management", "Business management features"],
    tech: ["React Native", "Expo", "REST APIs"],
    image: "/projects/cezcon-crm.svg",
    imageAlt: "Cezcon CRM screenshot placeholder",
    liveUrl: null,
    sourceUrl: null,
  },
  {
    slug: "cezcon-hrm",
    title: "Cezcon HRM",
    description:
      "A Human Resource Management application that keeps employee attendance and leave in one simple mobile experience.",
    highlights: ["Employee attendance", "Leave management"],
    tech: ["React Native", "REST APIs"],
    image: "/projects/cezcon-hrm.svg",
    imageAlt: "Cezcon HRM screenshot placeholder",
    liveUrl: null,
    sourceUrl: null,
  },
  {
    slug: "project-management-app",
    title: "Project Management Application",
    description:
      "A project and task tracking application that helps teams plan work and collaborate effectively.",
    highlights: ["Project & task tracking", "Team collaboration"],
    tech: ["React Native", "API Integration"],
    image: "/projects/project-management.svg",
    imageAlt: "Project Management application screenshot placeholder",
    liveUrl: null,
    sourceUrl: null,
  },
];
