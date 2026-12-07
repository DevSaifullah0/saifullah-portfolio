import Image from "next/image";
import Link from "next/link";

import { ArrowRight } from "../ui/Icons";

const letters = "SAIFULLAH".split("");

const stack = [
  "React Native CLI",
  "JavaScript",
  "NativeWind",
  "React Navigation",
  "REST APIs",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-7xl overflow-x-clip px-5 pb-16 pt-10 sm:px-8 md:pt-14 lg:pb-24"
    >
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
        {/* ---------- The scoreboard: name, role, intro, actions ---------- */}

        <div className="lg:col-span-7">
          <h1 aria-label="Saifullah, React Native Full Stack Developer">
            {/* One flip cell per letter, like a manual scoreboard */}
            <span aria-hidden="true" className="flex gap-1 sm:gap-2">
              {letters.map((letter, index) => (
                <span
                  key={index}
                  style={{ "--i": index }}
                  className="cell flip h-[clamp(3.4rem,10.5vw,6.6rem)] w-[clamp(2rem,7.4vw,4.7rem)] font-display text-[clamp(2.7rem,8.6vw,5.4rem)] font-black leading-none"
                >
                  {letter}
                </span>
              ))}
            </span>

            <span
              aria-hidden="true"
              style={{ "--d": "620ms" }}
              className="rise mt-6 block font-display text-[clamp(1.9rem,4.6vw,3.2rem)] font-extrabold uppercase leading-[1.02] tracking-[0.01em] text-chalk"
            >
              React Native
              <span className="block text-chalk-dim">Full Stack Developer.</span>
            </span>
          </h1>

          <p
            style={{ "--d": "760ms" }}
            className="rise mt-7 max-w-[34rem] text-lg leading-8 text-chalk-dim md:text-xl md:leading-9"
          >
            Hi, I&apos;m Saifullah. I build modern, responsive and
            user-friendly mobile applications using React Native and
            JavaScript, from the interface to the backend, with a strong focus
            on clean UI, reusable components, smooth navigation and real-world
            full stack experiences.
          </p>

          <div
            style={{ "--d": "880ms" }}
            className="rise mt-9 flex flex-wrap gap-3"
          >
            <Link href="/projects" className="btn btn-primary">
              Explore Projects
              <ArrowRight />
            </Link>

            <Link href="/resume" className="btn btn-ghost">
              View Resume
            </Link>

            <Link href="/contact" className="btn btn-ghost">
              Contact Me
            </Link>
          </div>

          <ul
            aria-label="Core technologies"
            style={{ "--d": "980ms" }}
            className="rise mt-10 flex flex-wrap gap-2"
          >
            {stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- The portrait: Player of the Match board ---------- */}

        <figure className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          {/* a mown pitch strip behind the board, with its two creases */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[9%] -top-5 bottom-14 border-y-2 border-chalk-faint/40 bg-turf"
          />

          <div
            style={{ "--d": "420ms" }}
            className="flip relative"
          >
            <div className="-rotate-[2.5deg] lg:-rotate-[3.2deg]">
              <div className="plate rivets p-3 pb-4">
                <div className="flex items-center justify-between gap-4 px-2 pb-3 pt-1">
                  <p className="flex items-center gap-2.5 font-display text-xl font-extrabold uppercase tracking-[0.12em]">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-live" />
                    Now batting
                  </p>

                  {/* six floodlights */}
                  <span aria-hidden="true" className="flex gap-1.5">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <span key={i} className="h-2.5 w-2.5 rounded-full bg-lamp" />
                    ))}
                  </span>
                </div>

                <div className="seam-frame relative aspect-[4/5.4] overflow-hidden rounded bg-black">
                  <Image
                    src="/images/saifullah-hero.png"
                    alt="Portrait of Saifullah standing in a courtyard"
                    fill
                    priority
                    sizes="(min-width: 1024px) 480px, (min-width: 640px) 448px, 92vw"
                    className="scale-[1.04] object-cover"
                    style={{ objectPosition: "50% 14%" }}
                  />
                </div>

                <figcaption className="mt-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 px-2">
                  <span className="font-display text-4xl font-black uppercase leading-none tracking-[0.03em]">
                    Saifullah
                  </span>

                  <span className="text-sm text-chalk-dim">
                    React Native Full Stack Developer
                  </span>
                </figcaption>
              </div>
            </div>
          </div>

          <div
            style={{ "--d": "1000ms" }}
            className="rise relative mt-5 grid grid-cols-2 gap-3"
          >
            <div className="plate plate-2 p-4">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-chalk-faint">
                Specialization
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight">
                React Native
              </p>
              <p className="text-sm text-chalk-dim">Full Stack Development</p>
            </div>

            <div className="plate plate-2 p-4">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-chalk-faint">
                Platform
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold uppercase leading-tight">
                Android + iOS
              </p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
