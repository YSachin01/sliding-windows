import { useEffect, useRef, useState } from "react";

export default function SmartImage({ src, alt, className = "", priority = false }) {
  const imgRef = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    setStatus("loading");
    const image = imgRef.current;
    if (image?.complete && image.naturalWidth > 0) setStatus("ready");
  }, [src]);

  return (
    <span className={`media ${status} ${className}`.trim()}>
      {status !== "error" && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />
      )}
      {status === "error" && (
        <span className="media__fallback" role="img" aria-label={alt || "Image unavailable"}>
          Photo unavailable
        </span>
      )}
    </span>
  );
}
