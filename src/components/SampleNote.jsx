import { business } from "../config/business";

export default function SampleNote({ children }) {
  if (!business.demoMode) return null;
  return <p className="sample-note">{children}</p>;
}
