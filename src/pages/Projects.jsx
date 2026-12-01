import { useCallback, useState } from "react";
import Lightbox from "../components/Lightbox";
import { PageHero } from "../components/Hero";
import ProjectTile from "../components/ProjectTile";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import { pageMeta, projects } from "../config/business";

export default function Projects() {
  const meta = pageMeta("projects");
  const [activeId, setActiveId] = useState(null);
  const index = projects.findIndex((item) => item.id === activeId);
  const active = index >= 0 ? projects[index] : null;

  const onClose = useCallback(() => setActiveId(null), []);
  const onPrev = useCallback(() => {
    setActiveId((current) => {
      const currentIndex = projects.findIndex((item) => item.id === current);
      const nextIndex = (currentIndex - 1 + projects.length) % projects.length;
      return projects[nextIndex].id;
    });
  }, []);
  const onNext = useCallback(() => {
    setActiveId((current) => {
      const currentIndex = projects.findIndex((item) => item.id === current);
      const nextIndex = (currentIndex + 1) % projects.length;
      return projects[nextIndex].id;
    });
  }, []);

  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <PageHero
        eyebrow="Our projects"
        title="Lagaye hue kaam ki photos"
        lede="Yeh sample photos hain, kisi dukaan ka asli kaam nahi. Apni fitting ki photos yahan laga dena."
      />
      <section className="section">
        <div className="container">
          <div className="gallery">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 60}>
                <ProjectTile project={project} onSelect={() => setActiveId(project.id)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Lightbox project={active} onClose={onClose} onPrev={onPrev} onNext={onNext} />
    </>
  );
}
