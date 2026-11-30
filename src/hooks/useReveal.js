import { useEffect, useRef } from "react";

export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    const show = () => element.classList.add("is-visible");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      show();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(element);
    const timer = window.setTimeout(show, 2200);

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return ref;
}
