export const skillGroups = [
  {
    title: "Mobile Development",
    description:
      "Core technologies I use to build modern mobile applications.",
    skills: [
      "React Native CLI",
      "React Navigation",
      "NativeWind",
      "AsyncStorage",
    ],
  },

  {
    title: "Web Development",
    description:
      "Technologies I use to build responsive and interactive user interfaces.",
    skills: [
      "JavaScript",
      "React.js",
      "Next.js",
      "Tailwind CSS",
    ],
  },

  {
    title: "Backend & Integration",
    description:
      "Tools and services I use to build the backend and connect mobile apps with real application data.",
    skills: [
      "Supabase",
      "PostgreSQL",
      "Row Level Security",
      "Edge Functions",
      "REST APIs",
      "Axios",
      "Authentication",
    ],
  },

  {
    title: "Development Tools",
    description:
      "Tools I use during development, testing and version control.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Android Studio",
    ],
  },
];

export const skills = skillGroups.flatMap((group) => group.skills);