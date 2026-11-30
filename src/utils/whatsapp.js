import { business } from "../config/business";

export function whatsappDigits() {
  return String(business.whatsappNumber || "").replace(/\D/g, "");
}

export function whatsappUrl(message) {
  const digits = whatsappDigits();
  const text = message?.trim()
    ? message.trim()
    : `Hello ${business.name}, I would like to enquire about aluminium windows.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function openWhatsApp(message) {
  const url = whatsappUrl(message);
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  return { url, blocked: !popup };
}

export function generalEnquiry() {
  return `Namaste ${business.name},\n\nMujhe aluminium window / door ka quotation chahiye.\n\nPlease WhatsApp par reply kijiye.\n\nThank you.`;
}

export function productEnquiry(productName) {
  return `Hello ${business.name},\n\nI would like to enquire about ${productName}.\n\nPlease share the available options and a quotation.\n\nThank you.`;
}

export function quoteMessage(values) {
  return [
    `Hello ${business.name}, I would like a free quotation.`,
    "",
    `Name: ${values.name}`,
    `Mobile: ${values.mobile}`,
    `Product type: ${values.product}`,
    `Approximate window dimensions: ${values.dimensions || "Not provided"}`,
    `Project location: ${values.location || "Not provided"}`,
    `Customer requirements: ${values.requirements || "Not provided"}`,
  ].join("\n");
}

export function contactMessage(values) {
  return [
    `Hello ${business.name}, I would like to get in touch.`,
    "",
    `Name: ${values.name}`,
    `Mobile: ${values.phone}`,
    `Email: ${values.email || "Not provided"}`,
    `Message: ${values.message}`,
  ].join("\n");
}
