import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SmartImage from "./SmartImage";

export default function Lightbox({ project, onClose, onPrev, onNext }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrev();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [project, onClose, onNext, onPrev]);

  if (!project) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title} onClick={onClose}>
      <div className="lightbox__dialog" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox__bar">
          <p>{project.sample ? "Sample photograph" : businessLabel(project)}</p>
          <button ref={closeRef} type="button" className="icon-button" onClick={onClose} aria-label="Close gallery">
            <X size={18} />
          </button>
        </div>
        <figure className="lightbox__figure">
          <SmartImage src={project.image} alt={project.alt} priority className="media--contain" />
          <figcaption>
            <strong>{project.title}</strong>
            <span>{project.caption}</span>
          </figcaption>
        </figure>
        <div className="lightbox__bar">
          <button type="button" className="icon-button" onClick={onPrev} aria-label="Previous project">
            <ChevronLeft size={18} />
          </button>
          <button type="button" className="icon-button" onClick={onNext} aria-label="Next project">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function businessLabel() {
  return "Installation photograph";
}
