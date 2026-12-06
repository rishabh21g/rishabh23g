/** Mono sub-heading inside a section (e.g. "Tools", "How I work"). */
export function SubLabel({ children }: { children: React.ReactNode }) {
  return <h3 className="exa-label mb-3">{children}</h3>;
}
