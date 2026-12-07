import Image from "next/image";
import Link from "next/link";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "../ui/Icons";
import {
  ptcsAdminFeatures,
  ptcsAdminScreens,
  ptcsEngineeringHighlights,
  ptcsPassengerFeatures,
  ptcsScreens,
} from "../../data/ptcs";

const technologies = [
  "React Native",
  "TypeScript",
  "React Navigation",
  "Django REST Framework",
  "PostgreSQL",
  "SQLite",
  "Firebase Cloud Messaging",
];

export default function PTCSCaseStudy() {
  return (
    <main>
      {/* ---------- Hero ---------- */}

      <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 md:pb-20">
        <Link
          href="/projects"
          className="link-quiet inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-[0.08em]"
        >
          <ArrowLeft />
          All projects
        </Link>

        <div className="mt-6 grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="rise text-[clamp(4rem,13vw,9rem)] leading-[0.9]">
              PTCS<span className="text-chalk-dim">.</span>
            </h1>

            <div className="seam mt-6 max-w-xs" aria-hidden="true" />

            <p className="mt-6 max-w-xl font-display text-[clamp(1.7rem,3.6vw,2.6rem)] font-extrabold uppercase leading-[1.05] text-chalk">
              A bilingual route companion for Karachi’s electric bus network.
            </p>

            <p className="mt-5 max-w-xl text-lg text-chalk-dim md:text-xl md:leading-9">
              Helping passengers explore published routes, understand stops,
              plan journeys, and keep useful route information close at hand.
            </p>

            <ul aria-label="Platforms and technologies" className="mt-7 flex flex-wrap gap-2">
              {["iOS", "Android", "React Native", "English · اردو", "Project study · Karachi"].map((item) => (
                <li key={item} className="chip !min-h-10 !px-4 !text-base !text-chalk">
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="rounded border border-line bg-plate-2 px-4 py-2">
                <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-chalk-faint">Role</p>
                <p className="font-display text-2xl font-extrabold uppercase leading-tight">React Native Developer</p>
              </div>

              <div className="rounded border border-line bg-plate-2 px-4 py-2">
                <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-chalk-faint">Status</p>
                <p className="font-display text-2xl font-extrabold uppercase leading-tight">Case study</p>
              </div>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-xs lg:col-span-5 lg:max-w-sm lg:justify-self-center">
            <div className="plate rivets p-3">
              <div className="phone !aspect-[9/19.5] !rounded-[26px] !border-[5px]">
                <Image
                  src="/projects/ptcs/screenshots/11-home.jpeg"
                  alt="PTCS home screen with route search, published Karachi coverage, and trip planning"
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 340px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <figcaption className="mt-3 text-center text-sm text-chalk-faint">
              PTCS passenger home · app screenshot
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Overview ---------- */}

      <Panel title="Overview">
        <p className="max-w-3xl font-display text-[clamp(1.6rem,3vw,2.3rem)] font-extrabold uppercase leading-[1.08]">
          Karachi’s electric bus routes need clear, dependable information that
          passengers can use before they board.
        </p>

        <div className="mt-6 max-w-3xl space-y-5 text-lg text-chalk-dim">
          <p>
            PTCS brings published route and stop details into one bilingual
            passenger app. Riders can explore the network, inspect route
            information, plan journeys, save routes for offline use, and set
            arrival alerts for a chosen route and boarding point.
          </p>

          <p>
            Transit records are sourced and reviewed before publication. PTCS
            presents verified route information and arrival events; it does not
            show live vehicle locations or predict bus arrival times.
          </p>
        </div>
      </Panel>

      {/* ---------- Passenger experience ---------- */}

      <Panel
        title="Built around the journey"
        description="Practical tools for checking a route, getting oriented, and returning to useful information."
      >
        <ul className="grid gap-x-10 md:grid-cols-2">
          {ptcsPassengerFeatures.map((feature) => (
            <li key={feature.title} className="border-t border-line py-5 first:border-t-0 md:[&:nth-child(2)]:border-t-0">
              <h3 className="text-2xl leading-none">{feature.title}</h3>
              <p className="mt-2 text-chalk-dim">{feature.text}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <ScreenshotSection
        title="Passenger app"
        description="Passenger screens are arranged in app-flow order, from first launch through routes, alerts, and settings."
        items={ptcsScreens}
      />

      {/* ---------- Staff-only tools ---------- */}

      <Panel title="Operations stay inside a protected admin area.">
        <p className="max-w-2xl text-lg text-chalk-dim">
          Staff can manage passenger access and maintain transit records. These
          controls are not part of the public passenger experience.
        </p>

        <p className="chip mt-5 !min-h-9 !px-3 !text-chalk">Staff access required</p>

        <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
          {ptcsAdminFeatures.map((feature) => (
            <li key={feature.title} className="border-t border-line py-5 first:border-t-0 md:[&:nth-child(2)]:border-t-0">
              <h3 className="text-2xl leading-none">{feature.title}</h3>
              <p className="mt-2 text-chalk-dim">{feature.text}</p>
            </li>
          ))}
        </ul>
      </Panel>

      <ScreenshotSection
        title="Admin & operations"
        description="These controls are available to staff inside the protected workspace. No admin screenshots were included in this batch."
        items={ptcsAdminScreens}
        staffOnly
      />

      {/* ---------- System map ---------- */}

      <Panel
        title="A clear path from route records to riders"
        description="Passenger requests and transit records move through a small, understandable set of services."
      >
        <figure aria-label="PTCS technical architecture">
          <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <Node label="Passenger app" title="React Native" detail="TypeScript · React Navigation" />
            <Link2 label="HTTPS API" />
            <Node label="Backend" title="Django REST API" detail="Secure bearer-token sessions" />
            <Link2 label="Data access" />
            <Node label="Primary data" title="PostgreSQL" detail="Passenger and transit records" />
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Node label="On-device" title="SQLite cache" detail="Saved routes and offline access" />
            <Node label="Push delivery" title="Firebase Cloud Messaging" detail="Arrival alert notifications" />
          </div>

          <div className="mt-6 rounded border border-line bg-plate-2 p-5">
            <p className="font-display text-xl font-extrabold uppercase tracking-[0.06em]">
              Route-data governance
            </p>

            <ol className="mt-4 flex flex-wrap items-center gap-2">
              {["Sourced route records", "Editor", "Reviewer", "Publisher", "Passenger release"].map((step, index) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="chip !text-chalk">{step}</span>
                  {index < 4 && <ArrowRight className="h-4 w-4 text-chalk-faint" />}
                </li>
              ))}
            </ol>

            <p className="mt-4 text-sm text-chalk-faint">
              Published route datasets are reviewed before they reach passengers.
            </p>
          </div>

          <figcaption className="mt-4 text-sm text-chalk-faint">
            Architecture overview · notifications are sent for verified arrival events; no live vehicle location service is presented.
          </figcaption>
        </figure>
      </Panel>

      {/* ---------- Engineering ---------- */}

      <Panel
        title="Decisions behind the experience"
        description="The product’s core is trustworthy route information, useful offline access, and clear boundaries between passenger and staff tasks."
      >
        <ul>
          {ptcsEngineeringHighlights.map((item) => (
            <li key={item.number} className="grid gap-3 border-t border-line py-5 first:border-t-0 sm:grid-cols-[3rem_1fr] sm:gap-6">
              <span className="cell tabular h-12 w-11 font-display text-2xl font-black">{item.number}</span>

              <div>
                <h3 className="text-2xl leading-none">{item.title}</h3>
                <p className="mt-2 max-w-2xl text-chalk-dim">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul aria-label="Technology stack" className="mt-6 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <li key={tech} className="chip !min-h-10 !px-4 !text-base !text-chalk">
              {tech}
            </li>
          ))}
        </ul>
      </Panel>

      {/* ---------- Next step ---------- */}

      <Panel title="Want to talk about PTCS?">
        <p className="max-w-2xl text-lg text-chalk-dim">
          The source repository and live demo links have not been added yet.
          Contact me to discuss the project.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="/contact" className="btn btn-primary arrow-nudge">
            Contact me
            <ArrowUpRight />
          </Link>

          <span className="chip">GitHub · not supplied</span>
          <span className="chip">Demo · not supplied</span>
          <span className="chip">Email · not supplied</span>
        </div>
      </Panel>
    </main>
  );
}

function Panel({ title, description, children }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
      <div className="plate rivets grid gap-6 p-7 md:p-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="text-[clamp(2rem,3.6vw,3rem)]">{title}</h2>

          {description && <p className="mt-4 text-chalk-dim">{description}</p>}
        </div>

        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

function ScreenshotSection({ title, description, items, staffOnly = false }) {
  const groups = [...new Set(items.map((item) => item.group).filter(Boolean))];
  const hasImages = items.some((item) => item.src);

  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 pt-4 sm:px-8">
      <h2 className="max-w-4xl text-[clamp(2.2rem,5.2vw,4rem)]">{title}</h2>

      

      <p className="mt-6 max-w-2xl text-chalk-dim">{description}</p>

      {staffOnly && <p className="chip mt-4 !min-h-9 !px-3 !text-chalk">Staff only</p>}

      {hasImages ? (
        <div className="mt-10 space-y-12">
          {groups.map((group) => (
            <div key={group}>
              <h3 className="text-3xl leading-none">{group}</h3>

              <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-5">
                {items
                  .filter((item) => item.group === group && item.src)
                  .map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open full-size screenshot: ${item.name}`}
                        className="group block"
                      >
                        <div className="phone !aspect-[9/19.5] !rounded-[20px] !border-4 transition-transform duration-500 group-hover:-translate-y-1">
                          <Image
                            src={item.src}
                            alt={item.alt || `${item.name} screen from the PTCS app`}
                            fill
                            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 220px"
                            className="object-cover object-top"
                          />
                        </div>

                        <p className="mt-3 font-semibold leading-tight">{item.name}</p>

                        {item.caption && (
                          <p className="mt-1 text-sm leading-snug text-chalk-faint">{item.caption}</p>
                        )}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="plate mt-8 p-6 md:p-8">
          <h3 className="text-3xl leading-none">Admin screenshots not supplied yet</h3>

          <p className="mt-3 max-w-2xl text-chalk-dim">
            The staff-only tools are described here, but no admin screen
            captures were included with the passenger app images.
          </p>

          <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
            {items.map((item) => (
              <li key={item.name} className="border-t border-line py-4">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-chalk-faint">{item.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function Node({ label, title, detail }) {
  return (
    <div className="rounded border border-line bg-plate-2 p-4">
      <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-chalk-faint">{label}</p>
      <p className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight">{title}</p>
      <p className="mt-1 text-sm text-chalk-dim">{detail}</p>
    </div>
  );
}

function Link2({ label }) {
  return (
    <div aria-label={label} className="flex items-center justify-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-chalk-faint lg:flex-col">
      <span aria-hidden="true" className="h-px w-8 bg-line-hi lg:h-8 lg:w-px" />
      <span>{label}</span>
      <span aria-hidden="true" className="h-px w-8 bg-line-hi lg:h-8 lg:w-px" />
    </div>
  );
}
