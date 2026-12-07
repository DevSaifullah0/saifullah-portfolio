import Link from "next/link";

import { ArrowRight } from "../ui/Icons";
import { skillGroups } from "../../data/skills";

export default function SkillsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
      <h2 className="max-w-4xl text-[clamp(2.4rem,6vw,4.4rem)]">
        Technologies I use to build mobile experiences.
      </h2>


      <p className="mt-6 max-w-2xl text-lg text-chalk-dim">
        My primary focus is React Native full stack development, from
        responsive mobile interfaces and navigation to backend services,
        databases and API integration.
      </p>

      {/* the team sheet: one painted row per group */}
      <dl className="plate rivets mt-12 divide-y divide-line">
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

      <div className="mt-8">
        <Link
          href="/about"
          className="link inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-[0.08em]"
        >
          Explore my skills
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
