"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { GitHub, LinkedIn, Mail, Menu, Close } from "../ui/Icons";
import { contact, navigation } from "../../data/site";

// The Resume link is the highlighted action, the rest are tabs.
const tabs = navigation.filter((item) => item.href !== "/resume");

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-plate">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8"
      >
        {/* Brand: a live marker, the name on a plate */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex min-h-11 shrink-0 items-center gap-3"
        >
          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-chalk" />

          <span className="font-display text-[1.7rem] font-extrabold uppercase leading-none tracking-[0.04em]">
            Saifullah
          </span>

          <span className="hidden border-l border-line pl-3 text-[13px] leading-tight text-chalk-faint xl:block">
            React Native
            <br />
            Full Stack Developer
          </span>
        </Link>

        {/* Desktop */}

        <div className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-4">
            {tabs.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="nav-link"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <span aria-hidden="true" className="mx-4 h-6 w-px bg-line" />

          <ul className="flex items-center gap-4">
            <li>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet inline-flex min-h-10 items-center gap-2 font-semibold"
              >
                <GitHub className="h-[18px] w-[18px]" />
                GitHub
              </a>
            </li>
            <li>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet inline-flex min-h-10 items-center gap-2 font-semibold"
              >
                <LinkedIn className="h-[18px] w-[18px]" />
                LinkedIn
              </a>
            </li>
          </ul>

          <Link
            href="/resume"
            className="btn btn-primary ml-4 !min-h-10 !px-4 !text-base"
          >
            Resume
          </Link>
        </div>

        {/* Mobile toggle */}

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-chalk lg:hidden"
        >
          {open ? <Close /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu: a scoreboard list */}

      {open && (
        <div
          id="mobile-menu"
          className="fade-in fixed inset-x-0 top-[68px] z-40 h-[calc(100dvh-68px)] overflow-y-auto border-t border-line bg-plate lg:hidden"
        >
          <ul className="mx-auto max-w-7xl px-5 pb-10 pt-2">
            {navigation.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex min-h-16 items-center justify-between font-display text-3xl font-extrabold uppercase tracking-[0.04em] ${
                    isActive(item.href) ? "text-live-hi" : "text-chalk"
                  }`}
                >
                  {item.name}

                  {isActive(item.href) && (
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-live" />
                  )}
                </Link>
              </li>
            ))}

            <li className="pt-8 text-sm text-chalk-faint">Find me online</li>

            {[
              { label: "GitHub", href: contact.github, Icon: GitHub, ext: true },
              { label: "LinkedIn", href: contact.linkedin, Icon: LinkedIn, ext: true },
              { label: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
            ].map(({ label, href, Icon, ext }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex min-h-12 items-center gap-3 break-all text-lg text-chalk"
                >
                  <Icon className="h-[18px] w-[18px] shrink-0 text-chalk-faint" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
