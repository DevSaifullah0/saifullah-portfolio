import PageHeader from "../../components/ui/PageHeader";
import Scorecard from "../../components/projects/ScorecardRow";

import { projects } from "../../data/projects";

export const metadata = {
  title: "Projects",

  description:
    "Explore React Native full stack projects built by Saifullah, from mobile UI and navigation to backend services, databases and API integration.",
};

export default function ProjectsPage() {
  return (
    <main>
      <PageHeader
        title="Mobile experiences built with"
        accent="React Native."
      >
        <p>
          A collection of React Native projects that demonstrate my approach
          to mobile UI development, responsive layouts, navigation, reusable
          components, backend services, databases and complete full stack
          application flows.
        </p>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pb-8 sm:px-8">
        <Scorecard projects={projects} />
      </section>

    </main>
  );
}
