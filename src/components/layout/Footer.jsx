import Link from "next/link";

import { ArrowUp, ArrowUpRight, GitHub, LinkedIn, Mail, Pin } from "../ui/Icons";
import { contact, navigation } from "../../data/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-plate">
      <div className="seam" aria-hidden="true" />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link
            href="/"
            className="inline-flex items-center gap-3 font-display text-4xl font-extrabold uppercase tracking-[0.04em]"
          >
            <span aria-hidden="true" className="h-3 w-3 rounded-full bg-chalk" />
            Saifullah
          </Link>

          <p className="mt-4 max-w-md text-chalk-dim">
            React Native Full Stack Developer focused on building modern,
            responsive and user-friendly mobile applications.
          </p>

          <p className="mt-5 inline-flex items-center gap-3 rounded border border-line bg-plate-2 px-4 py-2 text-sm font-semibold text-chalk">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-live" />
            Open to internships &amp; junior roles
          </p>
        </div>

        <nav aria-label="Footer navigation" className="md:col-span-3">
          <h2 className="font-display text-xl tracking-[0.08em] text-chalk-faint">
            Navigate
          </h2>

          <ul className="mt-4 space-y-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-quiet inline-flex min-h-11 items-center text-lg"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-display text-xl tracking-[0.08em] text-chalk-faint">
            Connect
          </h2>

          <ul className="mt-4 space-y-1">
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="link-quiet inline-flex min-h-11 items-center gap-3 break-all text-lg"
              >
                <Mail className="h-[18px] w-[18px] shrink-0" />
                {contact.email}
              </a>
            </li>
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet arrow-nudge inline-flex min-h-11 items-center gap-3 text-lg"
              >
                <GitHub className="h-[18px] w-[18px]" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet arrow-nudge inline-flex min-h-11 items-center gap-3 text-lg"
              >
                <LinkedIn className="h-[18px] w-[18px]" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3 text-lg text-chalk-dim">
              <Pin className="h-[18px] w-[18px] shrink-0" />
              {contact.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm text-chalk-faint sm:px-8">
          <p>© 2026 Saifullah. All rights reserved.</p>

          <a href="#main" className="link-quiet inline-flex min-h-11 items-center gap-2 font-semibold">
            Back to top
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
