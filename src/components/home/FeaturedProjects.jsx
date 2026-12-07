import Link from "next/link";

import Scorecard from "../projects/ScorecardRow";
import { ArrowRight } from "../ui/Icons";
import { getFeaturedProjects } from "../../data/projects";

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h2 className="text-[clamp(2.4rem,6vw,4.4rem)]">
            Featured Mobile Projects.
          </h2>


          <p className="mt-6 text-lg text-chalk-dim">
            React Native projects where I focused on mobile UI development,
            navigation, reusable components, backend services, API integration
            and complete full stack user flows.
          </p>
        </div>

        <Link
          href="/projects"
          className="link inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-[0.08em]"
        >
          View all projects
          <ArrowRight />
        </Link>
      </div>

      <div className="mt-12">
        <Scorecard projects={projects} />
      </div>
    </section>
  );
}
