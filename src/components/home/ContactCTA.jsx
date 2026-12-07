import Link from "next/link";

import { ArrowRight, Mail } from "../ui/Icons";
import { contact } from "../../data/site";

export default function ContactCTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 pt-8 sm:px-8 md:pt-16">
      <div className="plate rivets px-7 py-14 md:px-14 md:py-20">
        <h2 className="max-w-4xl text-[clamp(2.4rem,6.4vw,5rem)]">
          Looking for a React Native
          <span className="block text-chalk-dim">Full Stack Developer?</span>
        </h2>

        

        <p className="mt-6 max-w-2xl text-lg text-chalk-dim md:text-xl md:leading-9">
          I&apos;m open to React Native full stack internships, junior
          developer roles and mobile application projects where I can build
          responsive interfaces, smooth navigation flows, backend services and
          real-world mobile experiences. Let&apos;s work together.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            Get In Touch
            <ArrowRight />
          </Link>

          <a href={`mailto:${contact.email}`} className="btn btn-ghost">
            <Mail className="h-5 w-5" />
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
