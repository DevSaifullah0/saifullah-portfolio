import Link from "next/link";

import { ArrowRight } from "../ui/Icons";

const strengths = [
  "Responsive Mobile UI",
  "React Navigation",
  "Reusable Components",
  "REST API Integration",
];

export default function AboutPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-[clamp(2.4rem,6vw,4.4rem)]">
            Building full stack
            <span className="block text-chalk-dim">mobile experiences.</span>
          </h2>

          
        </div>

        <div className="lg:col-span-7">
          <p className="max-w-2xl text-lg text-chalk-dim md:text-xl md:leading-9">
            I&apos;m a React Native Full Stack Developer focused on building
            modern, responsive and user-friendly mobile applications. I work
            with React Native and JavaScript for the interface and with
            Supabase and PostgreSQL for the backend, creating clean
            interfaces, smooth navigation flows and reusable components.
          </p>

          <p className="mt-6 max-w-2xl text-chalk-dim md:text-lg">
            I also build the backend side: databases, authentication and APIs,
            so each app is a complete, real-world experience from the screen
            to the data.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {strengths.map((item) => (
              <li key={item} className="chip !min-h-10 !px-4 !text-base !text-chalk">
                {item}
              </li>
            ))}
          </ul>

          <Link
            href="/about"
            className="link mt-9 inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-[0.08em]"
          >
            More About Me
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
