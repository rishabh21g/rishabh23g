import { Hero } from "@/components/minimal/Hero";
import { Tabs, type TabItem } from "@/components/minimal/Tabs";
import { Overview } from "@/components/minimal/Overview";
import { Engineering } from "@/components/minimal/Engineering";
import { Experience } from "@/components/minimal/Experience";
import { Gtm } from "@/components/minimal/Gtm";
import { Writing } from "@/components/minimal/Writing";
import { Stack } from "@/components/minimal/Stack";
import { About } from "@/components/minimal/About";
import { Footer } from "@/components/minimal/Footer";
import { LazyToaster } from "@/components/minimal/fx/LazyToaster";
import { CommandMenu } from "@/components/showcase/CommandMenu";
import { RESUME } from "@/constants/RESUME";
import { homeTabs, type HomeTabId } from "@/constants/TABS";
import { getWritingFeed } from "@/lib/writing";

/** Old section anchors (and the hero's #top/#overview) → tab ids. */
const ALIASES: Record<string, string> = {
  top: "overview",
  founded: "overview",
  work: "experience",
  education: "about",
};

export default function Home() {
  const feed = getWritingFeed();
  const hasWriting = feed.length > 0;
  const tabList = homeTabs(hasWriting);

  const panels: Record<HomeTabId, React.ReactNode> = {
    overview: <Overview />,
    engineering: <Engineering />,
    experience: <Experience />,
    gtm: <Gtm />,
    writing: <Writing />,
    stack: <Stack />,
    about: <About hasWriting={hasWriting} />,
  };

  // Every panel is rendered here on the server, so all of it is in the HTML;
  // Tabs only decides which one is visible.
  const tabs: TabItem[] = tabList.map((t) => ({ ...t, panel: panels[t.id] }));

  return (
    <main className="exa min-h-screen">
      <Hero
        command={
          <CommandMenu
            tabs={tabList}
            posts={feed.map(({ title, href }) => ({ title, href }))}
            email={RESUME.basics.email}
          />
        }
      />
      <Tabs tabs={tabs} defaultId="overview" aliases={ALIASES} label="Sections" />
      <Footer />
      <LazyToaster />
    </main>
  );
}
