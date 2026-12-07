import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, Download, GitHub } from "../ui/Icons";
import { ptcsScreens } from "../../data/ptcs";

// Up to three recognisable screens for the preview strip.
const wanted = ["Home", "Search", "Group Detail", "Product Details", "Settle", "Cart", "Saved", "Insights", "routes", "Route"];

function previewShots(project) {
  if (project.slug === "ptcs") {
    return ["11-home", "12-routes", "14-saved-routes"]
      .map((key) => ptcsScreens.find((item) => item.src.includes(key)))
      .filter(Boolean)
      .map((item) => ({ src: item.src, alt: item.alt }));
  }

  const images = project.images || [];
  const picked = [];

  for (const word of wanted) {
    const hit = images.find((image) => image.name.includes(word) && !picked.includes(image));
    if (hit) picked.push(hit);
    if (picked.length === 3) break;
  }

  for (const image of images) {
    if (picked.length === 3) break;
    if (!picked.includes(image)) picked.push(image);
  }

  return picked.map((image) => ({ src: image.src, alt: image.alt }));
}

// The columns are shared by the header row and every project row.
const columns = "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)_4.5rem_8.5rem]";

export default function Scorecard({ projects }) {
  return (
    <div className="plate rivets">
      {/* header row: only where the columns exist */}
      <div className="hidden border-b border-line px-8 py-4 lg:grid lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-10">
        <div className={`grid gap-6 ${columns}`}>
          {["Project", "Stack", "Year", "Status"].map((label) => (
            <p
              key={label}
              className="font-display text-lg font-extrabold uppercase tracking-[0.14em] text-chalk-faint"
            >
              {label}
            </p>
          ))}
        </div>

        <p className="font-display text-lg font-extrabold uppercase tracking-[0.14em] text-chalk-faint">
          Screens
        </p>
      </div>

      <div className="divide-y divide-line">
        {projects.map((project) => (
          <ScorecardRow key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

// One project. The title link covers the whole row; quick actions sit above it.
function ScorecardRow({ project }) {
  const shots = previewShots(project);
  const links = project.links || {};
  const live = project.status === "Working app";

  const actions = [
    links.github && { label: "GitHub", href: links.github, Icon: GitHub },
    links.demo && { label: "Demo video", href: links.demo, Icon: ArrowUpRight },
    links.apk && { label: "Download APK", href: links.apk, Icon: Download },
  ].filter(Boolean);

  return (
    <article className="row group relative px-5 py-7 sm:px-8 sm:py-9">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-10">
        <div>
          {/* the scorecard line: title, stack, year, status */}
          <div className={`grid gap-x-6 gap-y-5 ${columns}`}>
            <div>
              <h3 className="text-[clamp(2.4rem,4.6vw,3.6rem)] leading-none">
                <Link href={`/projects/${project.slug}`} className="row-link">
                  {project.title}
                </Link>
              </h3>

              <p className="mt-3 font-semibold text-chalk-dim">{project.category}</p>

              {project.role && (
                <p className="mt-1 text-sm text-chalk-faint">
                  My Role · <span className="text-chalk-dim">{project.role}</span>
                </p>
              )}
            </div>

            {project.techStack?.length > 0 && (
              <ul aria-label="Technologies" className="flex flex-wrap content-start gap-1.5">
                {project.techStack.slice(0, 6).map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            <p className="tabular font-display text-3xl font-black leading-none lg:pt-1">
              <span className="mr-2 text-base font-bold uppercase tracking-[0.14em] text-chalk-faint lg:hidden">
                Year
              </span>
              {project.year || ""}
            </p>

            <p className="flex items-start gap-2 font-display text-2xl font-extrabold uppercase leading-none lg:pt-1">
              <span className="mr-0 text-base font-bold tracking-[0.14em] text-chalk-faint lg:hidden">
                Status
              </span>
              {live && (
                <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-live" />
              )}
              <span className={live ? "text-chalk" : "text-chalk-dim"}>{project.status}</span>
            </p>
          </div>

          <p className="mt-6 max-w-2xl text-chalk-dim">{project.shortDescription}</p>

          <div className="row-act mt-6 flex flex-wrap items-center gap-3">
            {actions.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost arrow-nudge !min-h-11 !px-4 !text-base"
              >
                <Icon className="h-4 w-4" />
                {label}
              </a>
            ))}

            <span className="ml-1 font-display text-lg font-extrabold uppercase tracking-[0.08em] text-chalk-dim transition-colors group-hover:text-chalk">
              {project.status === "Case study" ? "Read case study" : "View project"} →
            </span>
          </div>
        </div>

        {shots.length > 0 && (
          <ul
            aria-label={`${project.title} screens`}
            className="grid grid-cols-3 items-start gap-3"
          >
            {shots.map((shot) => (
              <li key={shot.src} className="phone">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 1024px) 130px, 30vw"
                  className="object-cover object-top"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
