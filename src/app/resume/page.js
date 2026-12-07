import Link from "next/link";

import PageHeader from "../../components/ui/PageHeader";
import { ArrowLeft, ArrowUpRight, Download } from "../../components/ui/Icons";
import { contact } from "../../data/site";

export const metadata = {
  title: "Resume",

  description:
    "View and download the professional resume of Saifullah, a React Native Full Stack Developer.",
};

export default function ResumePage() {
  return (
    <main>
      <PageHeader title="My" accent="Resume.">
        <p className="font-semibold text-chalk">
          Role <span className="mx-2 text-chalk-faint">·</span>
          React Native Full Stack Developer
        </p>

        <p className="mt-4">
          View my resume to explore my React Native full stack skills, mobile
          development projects, technical experience and education.
        </p>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <div className="flex flex-wrap gap-3">
          <a
            href={contact.resume}
            download="Saifullah-CV.pdf"
            className="btn btn-primary"
          >
            <Download />
            Download Resume
          </a>

          <a
            href={contact.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost arrow-nudge"
          >
            Open in a new tab
            <ArrowUpRight />
          </a>
        </div>

        {/* On phones the PDF opens in the device viewer; from sm up it is embedded. */}
        <div className="plate mt-8 overflow-hidden">
          <div className="flex flex-col items-center gap-4 p-8 text-center sm:hidden">
            <p className="text-chalk-dim">
              The PDF reads best in your phone&apos;s own viewer.
            </p>

            <a
              href={contact.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
            >
              Open Resume
            </a>
          </div>

          <object
            data={`${contact.resume}#view=FitH`}
            type="application/pdf"
            aria-label="Resume of Saifullah"
            className="hidden h-[85dvh] min-h-[640px] w-full sm:block"
          >
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="text-chalk-dim">
                Your browser cannot display the PDF directly.
              </p>

              <a
                href={contact.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Open Resume
              </a>
            </div>
          </object>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="link-quiet inline-flex min-h-11 items-center gap-2 font-display text-xl font-extrabold uppercase tracking-[0.08em]"
          >
            <ArrowLeft />
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
