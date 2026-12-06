import { RESUME } from "@/constants/RESUME";
import { ExperienceRow, type ExperienceRowData } from "./ExperienceRow";
import { Section } from "./Section";

/**
 * Server component: hands each row only plain data, so RESUME (and its
 * react-icons imports) stays out of the client bundle.
 */
export function Experience() {
  return (
    <Section title="From freelance builds to CTO">
      <ul className="divide-y divide-exa-line border-y border-exa-line">
        {RESUME.experience.map((job) => {
          const data: ExperienceRowData = {
            role: job.role,
            company: job.company,
            location: job.location,
            start: job.start,
            end: job.end,
            highlights: job.highlights,
            links: (job.links ?? []).map(({ label, href }) => ({ label, href })),
          };
          return <ExperienceRow key={`${job.company}-${job.start}`} job={data} current={job.end === "Present"} />;
        })}
      </ul>
    </Section>
  );
}
