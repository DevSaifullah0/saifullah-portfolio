import Image from "next/image";
import Link from "next/link";

import ProjectGallery from "./ProjectGallery";
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, GitHub } from "../ui/Icons";

// One painted panel: the heading on the left, the content on the right.
function Panel({ title, children }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
      <div className="plate rivets grid gap-6 p-7 md:p-10 lg:grid-cols-12 lg:gap-12">
        <h2 className="text-[clamp(2rem,3.6vw,3rem)] lg:col-span-4">{title}</h2>

        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function BulletList({ items, columns = false }) {
  return (
    <ul className={columns ? "grid gap-x-10 sm:grid-cols-2" : ""}>
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3 border-t border-line py-3 first:border-t-0 sm:[&:nth-child(2)]:border-t-0"
        >
          <span aria-hidden="true" className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 bg-line-hi" />
          <span className="text-chalk-dim">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectDetails({ project, nextProject }) {
  const links = project.links || {};

  return (
    <main>
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8">
        <Link
          href="/projects"
          className="link-quiet inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-[0.08em]"
        >
          <ArrowLeft />
          All Projects
        </Link>
      </div>

      {/* ---------- Header ---------- */}

      <header className="mx-auto max-w-7xl px-5 pb-10 pt-6 sm:px-8 md:pb-14">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-4xl">
            <h1 className="rise text-[clamp(3rem,9vw,7rem)] leading-[0.95]">
              {project.title}
            </h1>

            <div className="seam mt-6 max-w-xs" aria-hidden="true" />

            <p className="mt-6 text-xl font-semibold text-chalk-dim">{project.category}</p>

            {project.role && (
              <p className="mt-2 text-chalk-faint">
                My Role · <span className="text-chalk-dim">{project.role}</span>
              </p>
            )}

            <p className="mt-5 max-w-2xl text-lg text-chalk-dim md:text-xl md:leading-9">
              {project.shortDescription}
            </p>
          </div>

          <div className="flex gap-3">
            <div className="rounded border border-line bg-plate-2 px-4 py-2">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-chalk-faint">
                Status
              </p>
              <p className="font-display text-2xl font-extrabold uppercase leading-tight">
                {project.status}
              </p>
            </div>

            {project.year && (
              <div className="rounded border border-line bg-plate-2 px-4 py-2">
                <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-chalk-faint">
                  Year
                </p>
                <p className="tabular font-display text-2xl font-extrabold leading-tight">
                  {project.year}
                </p>
              </div>
            )}
          </div>
        </div>

        <ul aria-label="Technologies" className="mt-8 flex flex-wrap gap-2">
          {project.techStack?.slice(0, 6).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>
      </header>

      {project.coverImage && (
        <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-8">
          <div className="plate rivets p-3 sm:p-4">
            <div className="relative aspect-video overflow-hidden rounded bg-black">
              <Image
                src={project.coverImage}
                alt={`${project.title} project showcase`}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 94vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* ---------- The match report ---------- */}

      <Panel title="Overview">
        <p className="max-w-3xl text-lg text-chalk-dim md:text-xl md:leading-9">
          {project.overview}
        </p>
      </Panel>

      <Panel title="The Problem">
        <p className="max-w-3xl text-lg text-chalk-dim md:text-xl md:leading-9">
          {project.problem}
        </p>
      </Panel>

      <Panel title="Development Approach">
        <p className="max-w-3xl text-lg text-chalk-dim md:text-xl md:leading-9">
          {project.solution}
        </p>
      </Panel>

      <Panel title="Features & User Flows">
        <BulletList items={project.features} columns />
      </Panel>

      <Panel title="Full Stack Technologies">
        <p className="max-w-2xl text-chalk-dim">
          The main technologies used to build the mobile interface,
          navigation, application state, backend services and database.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2.5">
          {project.techStack.map((tech) => (
            <li key={tech} className="chip !min-h-10 !px-4 !text-base !text-chalk">
              {tech}
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Project Details">
        <dl>
          {project.details.map((detail) => (
            <div
              key={detail.label}
              className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-line py-3 first:border-t-0"
            >
              <dt className="text-chalk-faint">{detail.label}</dt>
              <dd className="text-right font-semibold text-chalk">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </Panel>

      <ProjectGallery project={project} />

      <Panel title="Full Stack Learnings">
        <p className="max-w-2xl text-chalk-dim">
          Key full stack development concepts and practical skills I
          strengthened while building this project.
        </p>

        <div className="mt-4">
          <BulletList items={project.learnings} />
        </div>
      </Panel>

      <Panel title="Explore Project">
        <p className="max-w-xl text-chalk-dim">
          Explore the source code, application demo or Android build.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary arrow-nudge"
            >
              <GitHub className="h-5 w-5" />
              View GitHub
              <ArrowUpRight />
            </a>
          )}

          {links.demo && (
            <a
              href={links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost arrow-nudge"
            >
              Watch Demo
              <ArrowUpRight />
            </a>
          )}

          {links.apk && (
            <a
              href={links.apk}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="btn btn-ghost"
            >
              <Download />
              Download APK
            </a>
          )}
        </div>
      </Panel>

      {nextProject && (
        <section className="mx-auto max-w-7xl px-5 pb-4 pt-8 sm:px-8">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="plate row group relative flex flex-wrap items-center justify-between gap-4 p-7 md:p-10"
          >
            <span className="font-display text-[clamp(2rem,5vw,4rem)] font-black uppercase leading-none">
              <span className="text-chalk-faint">Next project: </span>
              {nextProject.title}
            </span>

            <span className="inline-flex items-center gap-2 font-display text-xl font-extrabold uppercase tracking-[0.08em] text-chalk-dim transition-colors group-hover:text-live-hi">
              View project
              <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </section>
      )}
    </main>
  );
}
