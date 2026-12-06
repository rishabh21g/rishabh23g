import { RESUME, type ResumeProject } from "@/constants/RESUME";
import { SITE_URL } from "@/lib/site";
import { getWritingFeed } from "@/lib/writing";

const { basics, summary, experience, projects, education, achievements, skills } = RESUME;

function linksLine(links: { label: string; href: string }[] | undefined) {
  if (!links?.length) return "";
  return links.map((l) => `[${l.label}](${l.href})`).join(" · ");
}

function projectHeading(p: ResumeProject) {
  return `### ${p.name}${p.subtitle ? ` (${p.subtitle})` : ""}`;
}

/** "## Writing" list: in-repo posts and external pieces. Empty (no heading) when there are none. */
function writingSection() {
  const items = getWritingFeed();
  if (!items.length) return [];
  return [
    "## Writing",
    "",
    ...items.map((i) => {
      const url = i.href.startsWith("/") ? `${SITE_URL}${i.href}` : i.href;
      return `- [${i.title}](${url}) (${i.date}): ${i.summary}`;
    }),
    "",
  ];
}

function header() {
  return [
    `# ${basics.name}`,
    "",
    `> ${summary}`,
    "",
    `${basics.headline}. Based in ${basics.location}. Handle: ${basics.handle}.`,
    "",
    "## Links",
    "",
    `- [Portfolio](${SITE_URL}): minimal single page portfolio and resume`,
    `- [Classic portfolio](${SITE_URL}/classic): interactive desktop style portfolio`,
    `- [Full profile for LLMs](${SITE_URL}/llms-full.txt): every role, project and highlight in one file`,
    ...basics.links
      .filter((l) => l.key !== "portfolio")
      .map((l) => `- [${l.label}](${l.href})`),
  ];
}

/** Short llms.txt: who Rishabh is and a one line view of each role and project. */
export function buildLlmsTxt() {
  return [
    ...header(),
    "",
    "## Experience",
    "",
    ...experience.map(
      (e) =>
        `- **${e.role}, ${e.company}** (${e.start} to ${e.end}, ${e.location}): ${e.highlights[0].replace(/\*\*/g, "")}`,
    ),
    "",
    "## Founded",
    "",
    ...projects.map((p) => {
      const live = p.links.find((l) => l.key === "live");
      const name = live ? `[${p.name}](${live.href})` : p.name;
      return `- **${name}**${p.subtitle ? ` (${p.subtitle})` : ""}: ${p.highlights[0].replace(/\*\*/g, "")}`;
    }),
    "",
    ...writingSection(),
    "## Education",
    "",
    ...education.map((e) => `- ${e.degree}, ${e.school} (${e.start} to ${e.end})`),
    "",
  ].join("\n");
}

/** Full llms-full.txt: everything on the resume. */
export function buildLlmsFullTxt() {
  const skillLine = (label: string, list: { name: string }[]) =>
    `- **${label}:** ${list.map((s) => s.name).join(", ")}`;

  return [
    ...header(),
    "",
    "## Experience",
    "",
    ...experience.flatMap((e) => [
      `### ${e.role}, ${e.company}`,
      "",
      `${e.start} to ${e.end} · ${e.location}${e.links?.length ? ` · ${linksLine(e.links)}` : ""}`,
      "",
      ...(e.summary ? [e.summary, ""] : []),
      ...(e.metrics?.length ? [`Numbers: ${e.metrics.join(" · ")}`, ""] : []),
      ...e.highlights.map((h) => `- ${h}`),
      ...(e.projects?.length
        ? ["", "Projects:", "", ...e.projects.map((p) => `- **${p.name}**: ${p.description}`)]
        : []),
      ...(e.techTags?.length ? ["", `Stack: ${e.techTags.join(", ")}`] : []),
      "",
    ]),
    "## Founded",
    "",
    ...projects.flatMap((p) => [
      projectHeading(p),
      "",
      [p.progress, ...(p.metrics ?? []), linksLine(p.links)].filter(Boolean).join(" · "),
      "",
      ...p.highlights.map((h) => `- ${h}`),
      ...(p.stack?.length ? ["", `Stack: ${p.stack.map((s) => s.name).join(", ")}`] : []),
      "",
    ]),
    ...writingSection(),
    "## Skills",
    "",
    skillLine("Languages", skills.languages),
    skillLine("Libraries and frameworks", skills.librariesFrameworks),
    skillLine("Databases and storage", skills.database),
    skillLine("Tools and platforms", skills.toolsOS),
    `- **Theory:** ${skills.theoretical.join(", ")}`,
    "",
    "## Education",
    "",
    ...education.map((e) => `- ${e.degree}, ${e.school} (${e.start} to ${e.end})`),
    "",
    "## Achievements",
    "",
    ...achievements.flatMap((a) => [
      `- **${a.title}**${a.org ? `, ${a.org}` : ""} (${a.date}): ${a.highlights.join(" ")}`,
    ]),
    "",
  ].join("\n");
}
