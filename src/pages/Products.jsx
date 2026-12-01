import { PageHero } from "../components/Hero";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import Seo from "../components/Seo";
import { pageMeta, products } from "../config/business";

export default function Products() {
  const meta = pageMeta("products");

  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <PageHero
        eyebrow="Products"
        title="Windows, doors aur glass"
        lede="Button dabane par WhatsApp khulega, product ka naam message mein likha hua."
      />
      <section className="section">
        <div className="container">
          <div className="card-grid">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={index * 70}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
