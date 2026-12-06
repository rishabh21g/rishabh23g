import { ENGINEERING_STACK, GTM_STACK, type StackGroup } from "@/constants/STACK";
import { Section } from "./Section";
import { TechChip } from "./TechChip";

const count = (groups: StackGroup[]) => groups.reduce((n, g) => n + g.items.length, 0);

function StackPart({ title, note, groups }: { title: string; note: string; groups: StackGroup[] }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-exa-ink pb-2">
        <h3 className="text-[14.5px] font-medium tracking-[-0.01em] text-exa-ink">
          {title}
          <span className="ml-2 font-normal text-exa-muted">{note}</span>
        </h3>
        <span className="font-mono text-[11px] tabular-nums text-exa-muted">{count(groups)} tools</span>
      </div>

      <dl className="divide-y divide-exa-line">
        {groups.map((group) => (
          <div key={group.label} className="grid gap-2 py-3 sm:grid-cols-[128px_1fr] sm:gap-5">
            <dt className="exa-label sm:pt-[11px]">{group.label}</dt>
            <dd>
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {group.items.map((item) => (
                  <li key={item.name} className="min-w-0">
                    <TechChip name={item.name} size="lg" />
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Stack() {
  return (
    <Section title="Tools I reach for">
      <StackPart title="Engineering" note="what I build with" groups={ENGINEERING_STACK} />
      <StackPart title="GTM" note="what I wire it into" groups={GTM_STACK} />
    </Section>
  );
}
