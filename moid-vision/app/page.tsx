import Frame from "@/components/chrome/Frame";
import CursorHint from "@/components/chrome/CursorHint";
import UniverseLoader from "@/components/scene/UniverseLoader";
import Hero from "@/components/sections/Hero";
import MapIntro from "@/components/sections/MapIntro";
import Section from "@/components/sections/Section";
import Contact from "@/components/sections/Contact";
import End from "@/components/sections/End";
import { sections } from "@/content/site";

export default function Home() {
  const byId = Object.fromEntries(sections.map((s) => [s.id, s]));

  return (
    <>
      <UniverseLoader />
      <Frame />
      <CursorHint />
      <main className="relative">
        <Hero />
        <MapIntro data={byId.map} />
        <Section data={byId.roundtableci} />
        <Section data={byId.prephelp} />
        <Section data={byId.contextiq} />
        <Section data={byId.athena} />
        <Section data={byId.gradealpha} />
        <Section data={byId.forklore} />
        <Section data={byId.research} />
        <Section data={byId.freelance} />
        <Section data={byId.about} />
        <Contact data={byId.contact} />
        <End data={byId.end} />
      </main>
    </>
  );
}
