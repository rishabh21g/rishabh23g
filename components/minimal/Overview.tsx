import { Explore } from "./Explore";
import { Founded } from "./Founded";
import { Section } from "./Section";

/** Default tab: the hub of counts beside the two founded products. */
export function Overview() {
  return (
    <Section>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6">
        <Explore />
        <Founded />
      </div>
    </Section>
  );
}
