import { PageHero } from "../components/Hero";
import QuoteForm from "../components/QuoteForm";
import Seo from "../components/Seo";
import { business, pageMeta } from "../config/business";

const steps = [
  { title: "You send the details", text: "WhatsApp opens with your name, number, product, size, location, and notes." },
  { title: "The shop replies", text: "Expect a question, a request for a photo of the opening, or a time to visit and measure." },
  { title: "A price follows measurement", text: "A firm quotation belongs to the real opening, not to a rough size typed into a form." },
];

export default function Quote() {
  const meta = pageMeta("quote");

  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <PageHero
        eyebrow="Get a free quote"
        title="Free quotation maangiye"
        lede="Naam, mobile, product, andaza size, area aur requirement. Sab ek WhatsApp message mein chala jayega."
      />
      <section className="section">
        <div className="container quote-layout">
          <div className="panel">
            <h2>Quotation enquiry</h2>
            <QuoteForm />
          </div>
          <aside className="aside">
            <p className="eyebrow">What happens next</p>
            <ol>
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="aside__phone">
              Prefer to call?{" "}
              <a href={`tel:${business.phoneTel}`}>{business.phoneDisplay}</a>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
