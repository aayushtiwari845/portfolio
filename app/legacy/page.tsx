import { OrreryStage } from "@/components/orrery/orrery-stage";

export const metadata = { title: "Legacy Orrery", alternates: { canonical: "/legacy" } };

export default function LegacyPage() {
  return <main id="main-content" className="legacy-view">
    <header className="legacy-bar"><h1>Legacy Orrery</h1><a href="/">Back to portfolio ↗</a></header>
    <OrreryStage standalone />
    <p className="legacy-fallback">The planetary view needs WebGL. <a href="/portfolio#work">Explore the projects in reading view.</a></p>
  </main>;
}
