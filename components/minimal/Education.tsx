import { RESUME } from "@/constants/RESUME";
import { Marked } from "./Marked";

/** Education and recognition lists; the right-hand column of the About tab. */
export function Education() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="exa-label mb-1">Education</h3>
        <ul className="divide-y divide-exa-line">
          {RESUME.education.map((ed) => (
            <li key={ed.degree} className="py-3">
              <p className="text-[14.5px] leading-snug text-exa-ink">{ed.degree}</p>
              <p className="mt-1 text-[13.5px] leading-snug text-exa-muted">{ed.school}</p>
              {ed.start || ed.end ? (
                <p className="mt-1.5 font-mono text-[11.5px] text-exa-muted tabular-nums">
                  {[ed.start, ed.end].filter(Boolean).join(" – ")}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="exa-label mb-1">Recognition</h3>
        <ul className="divide-y divide-exa-line">
          {RESUME.achievements.map((a) => (
            <li key={a.title} className="py-3">
              <p className="text-[14.5px] leading-snug text-exa-ink">{a.title}</p>
              <p className="mt-1 text-[13.5px] leading-snug text-exa-muted">{a.org}</p>
              {a.highlights[0] ? (
                <p className="mt-1.5 text-[13px] leading-snug text-exa-muted">
                  <Marked text={a.highlights[0]} />
                </p>
              ) : null}
              <p className="mt-2 flex flex-wrap items-center gap-x-3 font-mono text-[11.5px] text-exa-muted">
                <span className="tabular-nums">{a.date}</span>
                {a.links?.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="exa-link text-exa-sky"
                  >
                    {l.label}
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
