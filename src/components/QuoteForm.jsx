import { useState } from "react";
import { products } from "../config/business";
import { openWhatsApp, quoteMessage } from "../utils/whatsapp";
import { Field } from "./ContactForm";

const initial = {
  name: "",
  mobile: "",
  product: "",
  dimensions: "",
  location: "",
  requirements: "",
};

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter the customer name.";
  const digits = values.mobile.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) errors.mobile = "Enter a mobile number with 8 to 15 digits.";
  if (!values.product) errors.product = "Select a product type.";
  return errors;
}

export default function QuoteForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setFeedback(null);
    if (Object.keys(nextErrors).length) return;

    setPending(true);
    const { url, blocked } = openWhatsApp(quoteMessage(values));
    window.setTimeout(() => setPending(false), 600);
    setFeedback(
      blocked
        ? { url, text: "The browser blocked the new tab. Use the link below to open WhatsApp." }
        : { url, text: "WhatsApp should open in a new tab with your quotation request." }
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <Field id="quote-name" label="Customer name" name="name" value={values.name} error={errors.name} onChange={update} autoComplete="name" required />
        <Field id="quote-mobile" label="Mobile number" name="mobile" value={values.mobile} error={errors.mobile} onChange={update} autoComplete="tel" inputMode="tel" required />
        <div className="field">
          <label htmlFor="quote-product">
            Product type<span aria-hidden="true"> *</span>
          </label>
          <select
            id="quote-product"
            name="product"
            value={values.product}
            onChange={update}
            required
            aria-invalid={errors.product ? "true" : undefined}
            aria-describedby={errors.product ? "quote-product-error" : undefined}
          >
            <option value="">Select a product</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value="Other / not sure">Other / not sure</option>
          </select>
          {errors.product ? (
            <p className="field__error" id="quote-product-error">
              {errors.product}
            </p>
          ) : null}
        </div>
        <Field
          id="quote-dimensions"
          label="Approximate window dimensions"
          name="dimensions"
          value={values.dimensions}
          onChange={update}
          placeholder="e.g. 6 ft × 4 ft, two tracks"
        />
        <Field
          id="quote-location"
          label="Project location"
          name="location"
          value={values.location}
          onChange={update}
          autoComplete="address-level2"
          className="field--wide"
          placeholder="Neighbourhood and city"
        />
        <Field
          id="quote-requirements"
          label="Customer requirements"
          name="requirements"
          value={values.requirements}
          onChange={update}
          multiline
          className="field--wide"
          maxLength={500}
          placeholder="Glass type, number of openings, shopfront or home, and anything else that matters."
        />
      </div>
      <p className="form-hint">Nothing is stored on a server. Submit opens WhatsApp with these details filled in.</p>
      <button className="btn btn--gold" type="submit" disabled={pending}>
        {pending ? "Opening WhatsApp…" : "Request a quote on WhatsApp"}
      </button>
      {feedback ? (
        <p className="form-feedback" role="status">
          {feedback.text}{" "}
          <a href={feedback.url} target="_blank" rel="noopener noreferrer">
            Open WhatsApp
          </a>
        </p>
      ) : null}
    </form>
  );
}
