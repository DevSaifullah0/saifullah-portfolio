import Link from "next/link";

import { ArrowRight } from "../components/ui/Icons";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-68px)] max-w-7xl flex-col justify-center px-5 py-20 sm:px-8">
      <h1 aria-label="Error 404">
        <span aria-hidden="true" className="flex gap-2">
          {["4", "0", "4"].map((digit, index) => (
            <span
              key={index}
              style={{ "--i": index }}
              className="cell flip h-[clamp(5.5rem,22vw,11rem)] w-[clamp(4rem,16vw,8rem)] font-display text-[clamp(4.4rem,18vw,9rem)] font-black leading-none"
            >
              {digit}
            </span>
          ))}
        </span>
      </h1>

      <h2 className="mt-10 text-[clamp(2.2rem,5.6vw,4.4rem)]">
        Page not
        <span className="text-chalk-dim"> found.</span>
      </h2>

      <div className="seam mt-6 max-w-xs" aria-hidden="true" />

      <p className="mt-6 max-w-xl text-lg text-chalk-dim">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved. You can return home or explore my React Native projects.
      </p>

      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>

        <Link href="/projects" className="btn btn-ghost">
          View Projects
          <ArrowRight />
        </Link>
      </div>
    </main>
  );
}
