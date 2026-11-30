import { useState } from "react";
import { contactMessage, openWhatsApp } from "../utils/whatsapp";

const initial = { name: "", phone: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter the customer name.";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) errors.phone = "Enter a mobile number with 8 to 15 digits.";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email, or leave it blank.";
  }
  if (values.message.trim().length < 5) errors.message = "Add a short message.";
  return errors;
}

export default function ContactForm() {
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
    const { url, blocked } = openWhatsApp(contactMessage(values));
    window.setTimeout(() => setPending(false), 600);
    setFeedback(
      blocked
        ? { url, text: "The browser blocked the new tab. Use the link below to open WhatsApp." }
        : { url, text: "WhatsApp should open in a new tab with this message filled in." }
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <Field id="contact-name" label="Name" name="name" value={values.name} error={errors.name} onChange={update} autoComplete="name" required />
        <Field id="contact-phone" label="Mobile number" name="phone" value={values.phone} error={errors.phone} onChange={update} autoComplete="tel" inputMode="tel" required />
        <Field id="contact-email" label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={update} autoComplete="email" className="field--wide" />
        <Field id="contact-message" label="Message" name="message" value={values.message} error={errors.message} onChange={update} multiline className="field--wide" required maxLength={500} />
      </div>
      <p className="form-hint">Nothing is stored on a server. Submit opens WhatsApp with your message.</p>
      <button className="btn btn--gold" type="submit" disabled={pending}>
        {pending ? "Opening WhatsApp…" : "Send on WhatsApp"}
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

export function Field({
  id,
  label,
  name,
  value,
  error,
  onChange,
  type = "text",
  required = false,
  multiline = false,
  className = "",
  ...rest
}) {
  const errorId = `${id}-error`;
  const shared = {
    id,
    name,
    value,
    onChange,
    required,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": error ? errorId : undefined,
    ...rest,
  };

  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {multiline ? <textarea {...shared} rows={5} /> : <input {...shared} type={type} />}
      {error ? (
        <p className="field__error" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
