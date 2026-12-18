import { useEffect, useRef } from "react";

export default function usePortfolioReveals() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !("IntersectionObserver" in window)) return;

    const targets = Array.from(root.querySelectorAll("[data-reveal]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 1024px)");
    let observer;

    const observe = () => {
      observer?.disconnect();
      if (reduced.matches) {
        targets.forEach((target) => { target.dataset.revealState = "done"; });
        return;
      }

      // Desktop starts in the bottom 15% of the viewport; mobile starts at its edge.
      const inset = desktop.matches ? Math.round(window.innerHeight * 0.15) : 0;
      const nextObserver = new IntersectionObserver((entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.dataset.revealState = "shown";
          nextObserver.unobserve(target);
        });
      }, { rootMargin: `0px 0px -${inset}px 0px` });
      observer = nextObserver;

      targets.forEach((target) => {
        if (["shown", "done"].includes(target.dataset.revealState)) return;
        if (target.getBoundingClientRect().top >= window.innerHeight) {
          target.dataset.revealState = "pending";
        }
        observer.observe(target);
      });
    };

    const endReveal = (event) => {
      if (event.animationName !== "portfolio-rise") return;
      const target = event.target;
      const container = target.matches("[data-reveal]") ? target : target.closest('[data-reveal="title"]');
      if (container && (target === container || target.style.getPropertyValue("--entry-progress") === "1")) {
        container.dataset.revealState = "done";
      }
    };

    const showFocused = ({ target }) => {
      const container = target.closest("[data-reveal]");
      if (!container) return;
      observer?.unobserve(container);
      container.dataset.revealState = "done";
    };

    observe();
    root.addEventListener("animationend", endReveal);
    root.addEventListener("focusin", showFocused);
    window.addEventListener("resize", observe);
    reduced.addEventListener("change", observe);
    return () => {
      observer?.disconnect();
      root.removeEventListener("animationend", endReveal);
      root.removeEventListener("focusin", showFocused);
      window.removeEventListener("resize", observe);
      reduced.removeEventListener("change", observe);
      targets.forEach((target) => { delete target.dataset.revealState; });
    };
  }, []);

  return ref;
}
