export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  imageSrc: string;
  fiverrUrl: string;
  fiverrHandleLabel: string;
  summary: string;
  skills: string[];
}

export const CORE_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "saqlain",
    name: "Saqlain",
    role: "Full Stack Developer",
    specialty: "Web Applications & Backend Systems",
    imageSrc: "/images/dev1.jpeg",
    fiverrUrl: "https://www.fiverr.com/s/VrDdzWx",
    fiverrHandleLabel: "Fiverr Profile",
    summary:
      "Core ThinkStack engineer focused on full-stack web architectures, responsive user interfaces, and reliable backend API integrations.",
    skills: ["Full-Stack Web", "REST APIs", "Database Systems"],
  },
  {
    id: "abdullah-tariq",
    name: "Abdullah Tariq",
    role: "Full Stack Developer",
    specialty: "Custom Software & Modern Frontends",
    imageSrc: "/images/dev2.jpeg",
    fiverrUrl: "https://www.fiverr.com/abdullahabd10/",
    fiverrHandleLabel: "fiverr.com/abdullahabd10",
    summary:
      "Core ThinkStack engineer building modern web applications, interactive client portals, and scalable full-stack software solutions.",
    skills: ["Modern Frontend", "Custom Software", "Scalable UI"],
  },
];
