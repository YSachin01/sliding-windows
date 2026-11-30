import { business } from "../config/business";
import { generalEnquiry, whatsappUrl } from "../utils/whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappUrl(generalEnquiry())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp ${business.name} on ${business.phoneDisplay}`}
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
