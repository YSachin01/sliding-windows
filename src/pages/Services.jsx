import CtaBand from "../components/CtaBand";
import { PageHero } from "../components/Hero";
import Icon from "../components/Icon";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import SmartImage from "../components/SmartImage";
import { pageMeta, services } from "../config/business";

export default function Services() {
  const meta = pageMeta("services");

  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <PageHero
        eyebrow="Services"
        title="Workshop se aapke ghar tak"
        lede="Frame banana, lagana, glass, repair, aur custom size. Jo opening hai, usi hisaab se."
      />
      <section className="section">
        <div className="container service-list">
          {services.map((service, index) => (
            <Reveal as="article" className="service-row" key={service.id} delay={index * 60}>
              <div className="service-row__copy">
                <p className="section-heading__index">0{index + 1}</p>
                <h2>
                  <Icon name={service.icon} />
                  {service.name}
                </h2>
                <p>{service.summary}</p>
                <ul>
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <SmartImage className="service-row__media" src={service.image} alt={service.alt} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
