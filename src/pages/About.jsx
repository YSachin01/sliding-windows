import { PageHero } from "../components/Hero";
import Icon from "../components/Icon";
import SectionHeading from "../components/SectionHeading";
import Seo from "../components/Seo";
import SmartImage from "../components/SmartImage";
import { aboutContent, business, pageMeta } from "../config/business";

export default function About() {
  const meta = pageMeta("about");

  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <PageHero eyebrow="About the workshop" title="Windows, Domal aur glazing, Virar East" lede={aboutContent.lede} />

      <section className="section">
        <div className="container about-intro">
          <div>
            <SectionHeading index="01" eyebrow={business.name} title="A shop that fabricates, then fits" />
            {aboutContent.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body-copy">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="portrait">
            <SmartImage
              className="media--portrait"
              src="/images/about.jpg"
              alt="Sample photo of an aluminium sliding window frame on a workshop bench"
            />
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHeading index="02" eyebrow="The work" title="Windows, Domal, partition and glazing" lede={aboutContent.experience} />
          <div className="card-grid">
            {aboutContent.pillars.map((pillar) => (
              <article className="role-card" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHeading index="03" eyebrow="How a job runs" title="Measure, banao, lagaao" lede={aboutContent.quality} />
          <ol className="process">
            {aboutContent.process.map((step, index) => (
              <li key={step.title}>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading index="04" eyebrow={business.people.join(" · ")} title="Who to call" lede={aboutContent.teamNote} />
          <div className="reason-grid">
            {aboutContent.roles.map((role) => (
              <article className="role-card" key={role.title}>
                <Icon name={role.icon} />
                <h3>{role.title}</h3>
                <p>{role.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
