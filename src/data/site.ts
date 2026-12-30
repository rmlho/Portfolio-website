export const profile = {
  name: "João Gabriel Ramalho",
  handle: "rmlho",
  email: "joaogabriel.ejn@gmail.com",
  bio: [
    "I'm a Computer Science student at UEPB building backend systems, APIs, and mobile apps.",
    "I work mainly with Java (Spring Boot & Quarkus), Flutter, AWS, and Docker, running on Linux and Neovim.",
    "I study software architecture and design patterns to understand the <em>why</em> behind every decision, not just the <em>how</em>. Currently looking for a software engineering internship — and occasionally making my own life hard on purpose.",
  ],
} as const;

// TODO: replace with your real profile URLs
export const socialLinks = [
  { label: "Github", href: "https://github.com/rmlho" },
  { label: "Linkedin", href: "https://www.linkedin.com/in/gabrielramalho0" },
] as const;

export interface SkillIcon {
  name: string;
  src: string;
}

export interface SkillGroup {
  title: string;
  icons: SkillIcon[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icons: [
      { name: "Java", src: "/icons/java.svg" },
      { name: "Dart", src: "/icons/dart.svg" },
      { name: "Python", src: "/icons/python.svg" },
      { name: "C", src: "/icons/c.svg" },
      { name: "Swift", src: "/icons/swift.svg" },
    ],
  },
  {
    title: "Frameworks",
    icons: [
      { name: "Spring Boot", src: "/icons/spring.svg" },
      { name: "Quarkus", src: "/icons/quarkus.svg" },
      { name: "Flutter", src: "/icons/flutter.svg" },
    ],
  },
  {
    title: "Data",
    icons: [
      { name: "PostgreSQL", src: "/icons/postgresql.svg" },
      { name: "MySQL", src: "/icons/mysql.svg" },
      { name: "MongoDB", src: "/icons/mongodb.svg" },
      { name: "Redis", src: "/icons/redis.svg" },
    ],
  },
  {
    title: "Infra / Tools",
    icons: [
      { name: "AWS", src: "/icons/aws.svg" },
      { name: "Docker", src: "/icons/docker.svg" },
      { name: "Linux", src: "/icons/linux.svg" },
      { name: "Git", src: "/icons/git.svg" },
      { name: "Shell", src: "/icons/shell.svg" },
      { name: "Nginx", src: "/icons/nginx.svg" },
    ],
  },
];

