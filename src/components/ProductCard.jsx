import { productEnquiry, whatsappUrl } from "../utils/whatsapp";
import SmartImage from "./SmartImage";
import WhatsAppIcon from "./WhatsAppIcon";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <SmartImage src={product.image} alt={product.alt} />
      <div className="product-card__body">
        <p className="product-card__category">{product.category}</p>
        <h3>{product.name}</h3>
        <p>{product.summary}</p>
        <a
          className="btn btn--ghost btn--full"
          href={whatsappUrl(productEnquiry(product.name))}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}
