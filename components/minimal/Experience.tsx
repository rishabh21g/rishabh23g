import { RESUME } from "@/constants/RESUME";
import { ExperienceRow, type ExperienceRowData } from "./ExperienceRow";
import { Section } from "./Section";
import { TechChip } from "./TechChip";

/**
 * Server component: hands each row only plain data, so RESUME (and its
 * react-icons imports) stays out of the client bundle. The stack chips are
 * rendered here and passed in as a slot, so their brand icons never ship as JS.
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
            summary: job.summary,
            highlights: job.highlights,
            metrics: job.metrics ?? [],
            projects: job.projects ?? [],
            links: (job.links ?? []).map(({ label, href }) => ({ label, href })),
          };
          const stack = job.techTags?.length ? (
            <ul className="flex flex-wrap gap-1.5" aria-label={`Stack at ${job.company}`}>
              {job.techTags.map((t) => (
                <li key={t}>
                  <TechChip name={t} />
                </li>
              ))}
            </ul>
          ) : null;
          return (
            <ExperienceRow
              key={`${job.company}-${job.start}`}
              job={data}
              current={job.end === "Present"}
              stack={stack}
            />
          );
        })}
      </ul>
    </Section>
  );
}
