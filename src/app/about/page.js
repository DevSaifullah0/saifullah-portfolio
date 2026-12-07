import PageHeader from "../../components/ui/PageHeader";
import { skillGroups } from "../../data/skills";

export const metadata = {
  title: "About",

  description:
    "Learn more about Saifullah, a React Native Full Stack Developer focused on building modern, responsive and user-friendly mobile applications, from the interface to the backend.",
};

const approach = [
  {
    title: "Mobile UI & UX",
    text: "Building clean, responsive and user-friendly mobile interfaces with attention to usability and visual consistency.",
  },
  {
    title: "Navigation & Integration",
    text: "Creating smooth navigation flows and connecting mobile applications with REST APIs, authentication and backend services.",
  },
  {
    title: "Reusable Components",
    text: "Structuring React Native applications with reusable components and organized code that is easier to maintain and scale.",
  },
];

const strengths = [
  "Responsive Mobile UI",
  "React Navigation",
  "Reusable Components",
  "REST API Integration",
  "Authentication Flows",
  "State & Data Handling",
  "NativeWind Styling",
  "Android & iOS UI",
  "Supabase & PostgreSQL",
  "Row Level Security",
  "Offline-First Sync",
  "Push Notifications",
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        title="React Native Full Stack Developer"
        accent="focused on mobile experiences."
      />

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 md:pb-24">
        <div className="plate rivets grid gap-10 p-7 md:p-12 lg:grid-cols-12 lg:gap-14">
          <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] lg:col-span-5">
            Turning ideas into
            <span className="block text-chalk-dim">polished mobile interfaces.</span>
          </h2>

          <div className="max-w-2xl space-y-6 text-lg text-chalk-dim lg:col-span-7">
            <p>
              I&apos;m a Computer Science student and React Native Full Stack
              Developer focused on building modern, responsive and
              user-friendly mobile applications.
            </p>

            <p>
              My primary focus is mobile development using React Native and
              JavaScript, with Supabase and PostgreSQL on the backend. I enjoy
              building clean interfaces, navigation flows, reusable
              components and responsive layouts that provide a smooth user
              experience.
            </p>

            <p>
              I also build the backend side of my apps: databases,
              authentication, APIs and server-side logic, so the mobile
              interface is connected to real application data and
              functionality.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 md:pb-24">
        <h2 className="max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)]">
          How I approach
          <span className="block text-chalk-dim">full stack development.</span>
        </h2>

        

        <p className="mt-6 max-w-2xl text-lg text-chalk-dim">
          I focus on creating mobile apps that are clean, responsive, reusable
          and connected to real application functionality, from the screen to
          the database.
        </p>

        <ul className="plate mt-10 divide-y divide-line">
          {approach.map((item) => (
            <li
              key={item.title}
              className="grid gap-3 p-6 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-10 md:p-8"
            >
              <h3 className="text-3xl leading-none">{item.title}</h3>
              <p className="max-w-2xl text-chalk-dim">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 md:pb-24">
        <h2 className="max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)]">
          What I focus on
          <span className="block text-chalk-dim">while building apps.</span>
        </h2>

        

        <ul className="mt-10 flex flex-wrap gap-2.5">
          {strengths.map((item) => (
            <li key={item} className="chip !min-h-11 !px-4 !text-base !text-chalk">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="skills" className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <h2 className="max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)]">
          Full stack technologies
          <span className="block text-chalk-dim">I work with.</span>
        </h2>

        

        <dl className="plate rivets mt-10 divide-y divide-line">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="grid gap-4 p-6 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-10 md:p-8"
            >
              <div>
                <dt className="font-display text-3xl font-extrabold uppercase leading-none tracking-[0.02em]">
                  {group.title}
                </dt>
                <p className="mt-3 text-sm text-chalk-faint">{group.description}</p>
              </div>

              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill} className="chip !min-h-9 !px-3 !text-[0.95rem] !text-chalk">
                      {skill}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

    </main>
  );
}
