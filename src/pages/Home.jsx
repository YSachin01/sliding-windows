import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import Hero from "../components/Hero";
import Icon from "../components/Icon";
import ProductCard from "../components/ProductCard";
import ProjectTile from "../components/ProjectTile";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import { highlights, pageMeta, products, projects, reasons, testimonials } from "../config/business";

export default function Home() {
  const meta = pageMeta("home");
  const featured = products.filter((item) => item.featured);

  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <Hero />

      <section className="highlights" aria-label="How a job runs">
        <div className="container highlights__grid">
          {highlights.map((item, index) => (
            <Reveal as="article" key={item.title} delay={index * 90}>
              <Icon name={item.icon} />
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <SectionHeading
                index="01"
                eyebrow="Dukaan ka maal"
                title="Jo sabse zyada maanga jata hai"
                lede="Pehle yeh teen. Baaki windows aur doors products page par hain."
              />
              <Link className="text-link" to="/products">
                Saare products <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="card-grid">
            {featured.map((product, index) => (
              <Reveal key={product.id} delay={index * 100}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Kyun yahi shop"
              title="Measure, banao, lagaao"
              lede="Koi bada claim nahi. Kaam itna hai: sahi size, sahi roller, aur panel jo haath se chalta ho."
            />
          </Reveal>
          <div className="reason-grid">
            {reasons.map((reason, index) => (
              <Reveal as="article" className="reason-card" key={reason.title} delay={index * 80}>
                <div className="reason-card__top">
                  <span>0{index + 1}</span>
                  <Icon name={reason.icon} />
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <SectionHeading
                index="03"
                eyebrow="Kaam ki photos"
                title="Sample fitting photos"
                lede="Yeh asli dukaan ke kaam nahi hain. Apni installation photos laga dena."
              />
              <Link className="text-link" to="/projects">
                Saari photos <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
          <div className="home-projects">
            {projects.slice(0, 4).map((project, index) => (
              <Reveal key={project.id} delay={index * 80}>
                <ProjectTile project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <SectionHeading
              index="04"
              eyebrow="Graahak ke shabd"
              title="Yahan asli review aayega"
              lede="Yeh cards sample hain, kisi customer ki baat nahi. Jab koi customer permission de, tab apna review likhna."
            />
          </Reveal>
          <div className="card-grid">
            {testimonials.map((item, index) => (
              <Reveal as="blockquote" className="testimonial" key={item.id} delay={index * 90}>
                {item.sample ? <span className="pill">Sample</span> : null}
                <p>“{item.quote}”</p>
                <footer>
                  <strong>{item.name}</strong>
                  <span>{item.detail}</span>
                </footer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
