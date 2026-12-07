import PageHeader from "../../components/ui/PageHeader";
import { ArrowUpRight, Mail } from "../../components/ui/Icons";
import { contact } from "../../data/site";

export const metadata = {
  title: "Contact",

  description:
    "Contact Saifullah for React Native full stack development opportunities, internships and mobile application projects.",
};

const rows = [
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    keepCase: true,
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: contact.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "View GitHub Profile",
    href: contact.github,
    external: true,
  },
  {
    label: "Location",
    value: contact.location,
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHeader title="Let's build" accent="something great.">
        <p>
          I&apos;m open to React Native full stack internships, junior
          developer roles and mobile application projects where I can
          contribute to responsive interfaces, smooth navigation, backend
          services and real-world mobile experiences.
        </p>

        <p className="mt-4">
          Looking for a React Native Full Stack Developer? Feel free to reach
          out for full stack roles, internships or mobile application
          development opportunities.
        </p>

        <a href={`mailto:${contact.email}`} className="btn btn-primary mt-8">
          <Mail className="h-5 w-5" />
          Send Email
        </a>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <ul className="plate rivets divide-y divide-line">
          {rows.map((row) => {
            const inner = (
              <>
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-chalk-faint">
                  {row.label}
                </span>

                <span
                  className={`flex items-center justify-between gap-4 break-all font-display text-[clamp(1.5rem,3.4vw,2.5rem)] font-extrabold leading-tight ${
                    row.keepCase ? "tracking-[0.01em]" : "uppercase"
                  }`}
                >
                  {row.value}
                  {row.href && (
                    <ArrowUpRight className="h-6 w-6 shrink-0 text-chalk-faint transition-colors group-hover:text-chalk" />
                  )}
                </span>
              </>
            );

            return (
              <li key={row.label}>
                {row.href ? (
                  <a
                    href={row.href}
                    {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group grid gap-1 p-6 transition-colors hover:bg-plate-2 md:grid-cols-[10rem_1fr] md:items-center md:gap-8 md:p-8"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="grid gap-1 p-6 md:grid-cols-[10rem_1fr] md:items-center md:gap-8 md:p-8">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
