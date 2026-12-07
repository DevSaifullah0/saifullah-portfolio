import Image from "next/image";

export default function ProjectGallery({ project }) {
  if (!project.images?.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-5 pb-8 pt-4 sm:px-8">
      <h2 className="max-w-4xl text-[clamp(2.2rem,5.2vw,4rem)]">
        App screens from
        <span className="text-chalk-dim"> {project.title}.</span>
      </h2>


      <p className="mt-6 max-w-2xl text-chalk-dim">
        A closer look at the mobile interfaces, navigation flows and user
        experiences built for the application.
      </p>

      <p className="tabular mt-3 text-sm text-chalk-faint">
        {project.images.length} application screens
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
        {project.images.map((image) => (
          <li key={image.src}>
            <a
              href={image.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${image.name} full size`}
              className="group block"
            >
              <div className="phone !aspect-[9/19.5] !rounded-[22px] !border-4 transition-transform duration-500 group-hover:-translate-y-1">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 280px, (min-width: 768px) 30vw, 46vw"
                  className="object-cover object-top"
                />
              </div>

              <p className="mt-3 text-[0.95rem] font-semibold leading-tight text-chalk-dim transition-colors group-hover:text-chalk">
                {image.name}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
