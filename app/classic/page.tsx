import type { Metadata } from "next";
import ClassicLoader from "./ClassicLoader";

export const metadata: Metadata = {
  title: "Classic desktop",
  description: "The original macOS-style interactive desktop portfolio of Rishabh Gupta.",
  alternates: { canonical: "/classic" },
};

export default function ClassicPage() {
  return <ClassicLoader />;
}
